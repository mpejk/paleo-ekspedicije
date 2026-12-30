// Isti dnevnik na svim uređajima. Na uređaju se iz imena igrača i njegove životinje izračunaju ključ i šifra,
// a u spremište odlazi samo šifriran tekst. Bez interneta sve radi dalje, a promjene odu čim se veza vrati.
import {igraci,kljucImena} from './igraci.js';
import {spoji,zaPut,otisak} from './spoji.js';
import {slike} from './stanje.js';
const S=globalThis.crypto?.subtle,u8=t=>new TextEncoder().encode(t);
const b64=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);},iz64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
let adresa='',app=null,slus=new Set(),tm=0,prvi=0,uTijeku=null,opet=false;
const kljucevi=new Map();const kljuc=async t=>{if(!kljucevi.has(t))kljucevi.set(t,await S.importKey('raw',iz64(t),'AES-GCM',false,['encrypt','decrypt']));return kljucevi.get(t);};
const zakljucaj=async(c,t)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},await kljuc(c.kljuc),u8(t))),o=new Uint8Array(12+d.length);o.set(iv);o.set(d,12);return b64(o);};
const otkljucaj=async(c,t)=>{const a=iz64(t);return new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},await kljuc(c.kljuc),a.subarray(12)));};
const zovi=async(m,p,b,o={})=>{const k=new AbortController(),t=setTimeout(()=>k.abort(),o.rok||12000);try{const r=await fetch(adresa+p,{method:m,headers:b?{'Content-Type':'application/json'}:undefined,body:b?JSON.stringify(b):undefined,signal:k.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});let j=null;try{j=await r.json();}catch{}return{s:r.status,j};}finally{clearTimeout(t);}};
const javi=(s)=>{oblak.stanje=s;if(s==='ok')oblak.kad=Date.now();slus.forEach(f=>f(s));};
export const oblak={stanje:'',kad:0,get radi(){return!!adresa&&!!S;},
  naPromjenu(f){slus.add(f);return()=>slus.delete(f);},
  async namjesti(a){app=a;try{adresa=(await(await fetch('data/spremiste.json',{cache:'no-cache'})).json()).adresa?.replace(/\/$/,'')||'';}catch{adresa='';}slike.daleko=this.radi?k=>this.slika(k):null;return this.radi;},
  /** ključ iz imena i životinje; isti na svakom uređaju */
  async izImena(ime,ziv){if(!S)return null;const p=await S.importKey('raw',u8(kljucImena(ime)+'|'+ziv),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u8('paleo-ekspedicije-1'),iterations:150000},p,512));return{id:b64(b.subarray(0,32)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),kljuc:b64(b.subarray(32))};},
  /** postoji li već dnevnik; null ako nema, inače sažetak */
  async potrazi(c){const r=await zovi('GET','/v1/'+c.id);if(r.s===404)return null;if(r.s!==200)throw new Error('spremiste '+r.s);return JSON.parse(await otkljucaj(c,r.j.d));},
  /** pokreni praćenje promjena za igrača koji sada igra */
  async pokreni(){const p=igraci.akt;if(!this.radi||!p)return;if(!p.c){p.c=await this.izImena(p.ime,p.ziv);igraci.spremi();}
    app.st.naPromjenu(()=>this.uskoro());document.addEventListener('visibilitychange',()=>{if(document.hidden){if(tm)this.uskladi();}else this.uskladi();});addEventListener('online',()=>this.uskladi());addEventListener('pagehide',()=>{if(tm)this.uskladi();});
    setInterval(()=>{if(!document.hidden)this.uskladi();},120000);return this.uskladi();},
  uskoro(){const n=Date.now();if(!tm)prvi=n;clearTimeout(tm);if(this.stanje!=='ceka')javi('ceka');tm=setTimeout(()=>this.uskladi(),Math.max(300,Math.min(4000,prvi+15000-n)));},
  uskladi(){if(!this.radi||!igraci.akt?.c)return Promise.resolve(false);clearTimeout(tm);tm=0;if(uTijeku){opet=true;return uTijeku;}
    uTijeku=(async()=>{try{do{opet=false;await krug();}while(opet);javi('ok');slikeGore().catch(()=>{});return true;}catch(e){if(!/abort|fetch|network|load failed/i.test(e.message+e.name))console.warn('oblak',e);javi('bez');return false;}finally{uTijeku=null;}})();return uTijeku;},
  async slika(k){const p=igraci.akt;if(!p?.c||!p.sl.includes(k)&&!app.st.d.zapisi.some(z=>z.id===k))return null;const r=await zovi('GET',`/v1/${p.c.id}/slike/${k}`);if(r.s!==200)return null;if(!p.sl.includes(k)){p.sl.push(k);igraci.spremi();}return otkljucaj(p.c,r.j.d);},
  /** trajno briše dnevnik iz spremišta */
  async obrisi(p=igraci.akt){if(!this.radi||!p?.c)return true;const r=await zovi('DELETE','/v1/'+p.c.id);return r.s===200;}
};
async function krug(){const p=igraci.akt,st=app.st;let r=await zovi('GET','/v1/'+p.c.id);
  for(let i=0;i<5;i++){let v=0,tamo='';if(r.s===200||r.s===409){v=r.j.v;const b=JSON.parse(await otkljucaj(p.c,r.j.d));tamo=otisak(zaPut(b));const prije=otisak(zaPut(st.d));spoji(st.d,b,p.baza);if(otisak(zaPut(st.d))!==prije){st.spojeno();app.osvjezi?.();}}else if(r.s!==404)throw new Error('spremiste '+r.s);
    const ovdje=zaPut(st.d),o=otisak(ovdje),V={...st.d.vjestine};if(o===tamo){p.v=v;p.baza=V;igraci.spremi();return;}
    r=await zovi('PUT','/v1/'+p.c.id,{v,d:await zakljucaj(p.c,JSON.stringify(ovdje))});if(r.s===200){p.v=r.j.v;p.baza=V;igraci.spremi();return;}if(r.s!==409)throw new Error('spremiste '+r.s);}
  throw new Error('spremiste: previše sukoba');}
/* slike iz igre i crteži; vlastite fotografije ostaju na uređaju na kojem su dodane */
let saljem=false;async function slikeGore(){const p=igraci.akt;if(saljem||!p?.c)return;saljem=true;try{for(const z of[...app.st.d.zapisi]){if(!(z.tip==='crtez'||z.tip==='foto'&&z.vrsta)||p.sl.includes(z.id))continue;const u=await slike.uzmi(z.id);if(typeof u!=='string'||u.length>640000)continue;const r=await zovi('PUT',`/v1/${p.c.id}/slike/${z.id}`,{d:await zakljucaj(p.c,u)},{rok:40000});if(r.s!==200)break;p.sl.push(z.id);igraci.spremi();}
  for(const k of[...p.sl])if(app.st.d.obr?.[k]){const r=await zovi('DELETE',`/v1/${p.c.id}/slike/${k}`);if(r.s===200){p.sl=p.sl.filter(x=>x!==k);igraci.spremi();}}}finally{saljem=false;}}
