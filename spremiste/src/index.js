// Spremište dnevnika. Stranica šalje samo šifriran tekst pod ključem koji uređaj izračuna iz imena igrača
// i njegove životinje. Ovdje nema ni imena, ni lozinki, ni sadržaja. Svaki igrač ima svoju malu bazu.
import { DurableObject } from 'cloudflare:workers';
const ID = /^[A-Za-z0-9_-]{43}$/, SL = /^[A-Za-z0-9_-]{1,40}$/, NAJ = 900_000, NAJ_SLIKA = 300;
const odg = (x, s = 200) => ({ x, s });

export class Dnevnik3 extends DurableObject {
  async radi(m, sto, s, b) {
    const B = this.ctx.storage, sada = Date.now();
    if (!sto) {
      const r = await B.get('dnevnik');
      if (m === 'GET') return r ? odg(r) : odg({ greska: 'nema' }, 404);
      if (m === 'DELETE') { await B.deleteAll(); return odg({ obrisano: true }); }
      // Zapis prolazi samo ako se u međuvremenu nije promijenio. Inače vraćamo noviji pa ga uređaj spoji sa svojim.
      if (r ? r.v !== b.v : b.v !== 0) return r ? odg(r, 409) : odg({ greska: 'nema' }, 404);
      const n = { v: b.v + 1, d: b.d, t: sada }; await B.put('dnevnik', n); return odg({ v: n.v, t: sada });
    }
    const L = await B.get('slike') || [];
    if (!s) return odg({ slike: L });
    if (m === 'GET') { const d = await B.get('s:' + s); return d ? odg({ d }) : odg({ greska: 'nema' }, 404); }
    if (m === 'DELETE') { await B.delete('s:' + s); await B.put('slike', L.filter(x => x !== s)); return odg({ obrisano: true }); }
    if (L.includes(s)) return odg({ spremljeno: true });
    if (L.length >= NAJ_SLIKA || !await B.get('dnevnik')) return odg({ spremljeno: false });
    await B.put('s:' + s, b.d); await B.put('slike', [...L, s]); return odg({ spremljeno: true });
  }
}

/* prethodno spremište: prazni ga drugi korak, node alati/ispocetka.mjs 2 */
export class Dnevnik2 extends Dnevnik3 {}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', smije = (env.STRANICE || '').split(',').map(x => x.trim()).includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
    const H = { 'Access-Control-Allow-Origin': smije ? o : 'null', 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET,PUT,DELETE', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store' };
    const j = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { ...H, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const P = new URL(req.url).pathname.split('/').filter(Boolean);
    if (!P.length) return j({ spremiste: 'paleo', radi: true });
    if (P[0] !== 'v3' || !ID.test(P[1] || '') || P.length > 4 || P[2] && P[2] !== 'slike' || P[3] && !SL.test(P[3])) return j({ greska: 'nepoznato' }, 404);
    if (o && !smije) return j({ greska: 'stranica' }, 403);
    const popis = P.length === 3; if (!['GET', 'PUT', 'DELETE'].includes(req.method) || popis && req.method !== 'GET') return j({ greska: 'nepoznato' }, 405);
    let b = null;
    if (req.method === 'PUT') { b = await tijelo(req); if (!b || typeof b.d !== 'string' || !P[2] && !(Number.isInteger(b.v) && b.v >= 0)) return j({ greska: 'oblik' }, 400); }
    try { const r = await env.DNEVNICI.get(env.DNEVNICI.idFromName(P[1])).radi(req.method, !!P[2], P[3] || '', b); return j(r.x, r.s); }
    catch (e) { console.error(e); return j({ greska: 'baza' }, 500); }
  }
};
async function tijelo(req) { if (+(req.headers.get('Content-Length') || 0) > NAJ + 200) return null; const t = await req.text(); if (t.length > NAJ + 200) return null; try { return JSON.parse(t); } catch { return null; } }
