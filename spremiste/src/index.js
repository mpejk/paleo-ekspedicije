// Spremište dnevnika. Stranica šalje samo šifriran tekst pod nasumičnim ključem koji uređaj izračuna iz
// imena igrača i njegove životinje. Ovdje nema ni imena, ni lozinki, ni adresa.
const ID = /^[A-Za-z0-9_-]{43}$/, SL = /^[A-Za-z0-9_-]{1,40}$/;
const NAJ = { dnevnik: 900_000, slika: 900_000, slika_po_igracu: 300, igraca: 2000 };
let spremno = null;
const tablice = db => spremno || (spremno = db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS dnevnik (id TEXT PRIMARY KEY, v INTEGER NOT NULL, d TEXT NOT NULL, t INTEGER NOT NULL)'),
  db.prepare('CREATE TABLE IF NOT EXISTS slika (id TEXT NOT NULL, s TEXT NOT NULL, d TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (id, s))'),
]).catch(e => { spremno = null; throw e; }));

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', smije = (env.STRANICE || '').split(',').map(x => x.trim()).includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
    const H = { 'Access-Control-Allow-Origin': smije ? o : 'null', 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET,PUT,DELETE', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Cache-Control': 'no-store' };
    const j = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: { ...H, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    const P = new URL(req.url).pathname.split('/').filter(Boolean);
    if (!P.length) return j({ spremiste: 'paleo', radi: true });
    if (P[0] !== 'v1' || !ID.test(P[1] || '')) return j({ greska: 'nepoznato' }, 404);
    if (o && !smije) return j({ greska: 'stranica' }, 403);
    const id = P[1], db = env.DB;
    try {
      await tablice(db);
      if (P.length === 2) {
        if (req.method === 'GET') { const r = await db.prepare('SELECT v, d, t FROM dnevnik WHERE id = ?').bind(id).first(); return r ? j(r) : j({ greska: 'nema' }, 404); }
        if (req.method === 'DELETE') { await db.batch([db.prepare('DELETE FROM dnevnik WHERE id = ?').bind(id), db.prepare('DELETE FROM slika WHERE id = ?').bind(id)]); return j({ obrisano: true }); }
        if (req.method === 'PUT') {
          const b = await tijelo(req, NAJ.dnevnik); if (!b || typeof b.d !== 'string' || !Number.isInteger(b.v) || b.v < 0) return j({ greska: 'oblik' }, 400);
          const t = Date.now();
          // Zapis prolazi samo ako se u međuvremenu nije promijenio. Inače vraćamo noviji pa ga uređaj spoji sa svojim.
          if (b.v === 0) { const n = await db.prepare('INSERT INTO dnevnik (id, v, d, t) SELECT ?, 1, ?, ? WHERE (SELECT COUNT(*) FROM dnevnik) < ? ON CONFLICT (id) DO NOTHING').bind(id, b.d, t, NAJ.igraca).run(); if (n.meta.changes) return j({ v: 1, t }); }
          else { const n = await db.prepare('UPDATE dnevnik SET v = v + 1, d = ?, t = ? WHERE id = ? AND v = ?').bind(b.d, t, id, b.v).run(); if (n.meta.changes) return j({ v: b.v + 1, t }); }
          const r = await db.prepare('SELECT v, d, t FROM dnevnik WHERE id = ?').bind(id).first(); return r ? j(r, 409) : j({ greska: b.v ? 'nema' : 'puno' }, b.v ? 404 : 507);
        }
      }
      if (P[2] === 'slike') {
        if (P.length === 3 && req.method === 'GET') { const r = await db.prepare('SELECT s FROM slika WHERE id = ?').bind(id).all(); return j({ slike: r.results.map(x => x.s) }); }
        const s = P[3]; if (P.length !== 4 || !SL.test(s)) return j({ greska: 'nepoznato' }, 404);
        if (req.method === 'GET') { const r = await db.prepare('SELECT d FROM slika WHERE id = ? AND s = ?').bind(id, s).first(); return r ? j(r) : j({ greska: 'nema' }, 404); }
        if (req.method === 'DELETE') { await db.prepare('DELETE FROM slika WHERE id = ? AND s = ?').bind(id, s).run(); return j({ obrisano: true }); }
        if (req.method === 'PUT') {
          const b = await tijelo(req, NAJ.slika); if (!b || typeof b.d !== 'string') return j({ greska: 'oblik' }, 400);
          const n = await db.prepare('INSERT INTO slika (id, s, d, t) SELECT ?1, ?2, ?3, ?4 WHERE EXISTS (SELECT 1 FROM dnevnik WHERE id = ?1) AND (SELECT COUNT(*) FROM slika WHERE id = ?1) < ?5 ON CONFLICT (id, s) DO NOTHING').bind(id, s, b.d, Date.now(), NAJ.slika_po_igracu).run(); return j({ spremljeno: !!n.meta.changes });
        }
      }
      return j({ greska: 'nepoznato' }, 405);
    } catch (e) { console.error(e); return j({ greska: 'baza' }, 500); }
  }
};
async function tijelo(req, naj) { if (+(req.headers.get('Content-Length') || 0) > naj + 200) return null; const t = await req.text(); if (t.length > naj + 200) return null; try { return JSON.parse(t); } catch { return null; } }
