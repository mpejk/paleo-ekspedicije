// Isti dnevnik na svim uređajima. Na uređaju se iz imena igrača i njegove životinje izračunaju ključ i šifra,
// a u spremište odlazi samo šifriran tekst. Bez interneta sve radi dalje, a promjene odu čim se veza vrati.
import {igraci,kljucImena} from './igraci.js';
import {spoji,zaPut,otisak} from './spoji.js';
import {slike,prazan} from './stanje.js';
import {IZDANJE} from './izdanje.js';
const STAZA='/v'+IZDANJE.epoha+'/';
const S=globalThis.crypto?.subtle,u8=t=>new TextEncoder().encode(t);
const b64=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);},iz64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const KS='paleo-spremiste';
let adrese=[],trazim=null,trazenKad=0,slusa=false,adresa='',app=null,slus=new Set(),tm=0,prvi=0,uTijeku=null,opet=false;
const kljucevi=new Map();const kljuc=async t=>{if(!kljucevi.has(t))kljucevi.set(t,await S.importKey('raw',iz64(t),'AES-GCM',false,['encrypt','decrypt']));return kljucevi.get(t);};
const zakljucaj=async(c,t)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},await kljuc(c.kljuc),u8(t))),o=new Uint8Array(12+d.length);o.set(iv);o.set(d,12);return b64(o);};
const otkljucaj=async(c,t)=>{const a=iz64(t);return new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},await kljuc(c.kljuc),a.subarray(12)));};
const zovi=async(m,p,b,o={})=>{const k=new AbortController(),t=setTimeout(()=>k.abort(),o.rok||12000);try{const r=await fetch(adresa+p,{method:m,headers:b||o.kljuc?{...(b&&{'Content-Type':'application/json'}),...(o.kljuc&&{'X-Kljuc':o.kljuc})}:undefined,body:b?JSON.stringify(b):undefined,signal:k.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});let j=null;try{j=await r.json();}catch{}return{s:r.status,j};}finally{clearTimeout(t);}};
const javi=(s)=>{oblak.stanje=s;if(s==='ok')oblak.kad=Date.now();slus.forEach(f=>f(s));};
/* u spremište ide samo dnevnik igrača koji je stvarno učitan; dok se igrač mijenja, tuđi napredak ne smije pod novo ime */
const svoj=()=>{const p=igraci.akt;return p?.c&&p.k===app.st.k?p:null;};
export const oblak={stanje:'',kad:0,nov:false,get radi(){return!!adresa&&!!S;},
  /** ima li igra spremište, makar se trenutačno ne javlja */
  get ima(){return!!adrese.length&&!!S;},
  naPromjenu(f){slus.add(f);return()=>slus.delete(f);},
  async namjesti(a){app=a;let zn='';try{const j=await(await fetch('data/spremiste.json',{cache:'no-cache'})).json();adrese=[j.adrese,j.adresa].flat().filter(Boolean).map(x=>x.replace(/\/$/,''));zn=localStorage.getItem(KS)||'';}catch{}
    slike.daleko=k=>this.radi?this.slika(k):null;if(adrese.includes(zn))adresa=zn;else this.trazi();
    /* spremište još nije otvoreno: pogledaj opet kad se igrač vrati na stranicu */
    if(!adresa&&adrese.length){const opet=()=>{if(!adresa&&!document.hidden&&Date.now()-trazenKad>20000)this.trazi();};document.addEventListener('visibilitychange',opet);addEventListener('online',opet);const t=setInterval(()=>adresa?clearInterval(t):opet(),90000);}
    return this.radi;},
  /** nađe spremište koje se javlja i spoji igrače koji već postoje na uređaju */
  trazi(){if(adresa||!adrese.length||!S)return Promise.resolve(this.radi);return trazim||(trazim=(async()=>{trazenKad=Date.now();for(const x of adrese){const k=new AbortController(),t=setTimeout(()=>k.abort(),6000);try{const r=await fetch(x+'/',{signal:k.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'}),j=await r.json();if(r.ok&&j?.spremiste==='paleo'){adresa=x;this.nov=true;try{localStorage.setItem(KS,x);}catch{}break;}}catch{}finally{clearTimeout(t);}}
    trazim=null;if(adresa){if(window.spremno!==undefined){this.pokreni().catch(e=>console.warn(e));slus.forEach(f=>f(this.stanje));}}return this.radi;})());},
  /** proba cijelog puta: šifriraj, spremi, pročitaj, obriši */
  async proba(){const t=Date.now();if(!await this.trazi())return{ok:false,sto:'Spremište se još ne javlja.'};let c=null;try{c=await this.izImena('proba'+b64(crypto.getRandomValues(new Uint8Array(12))),'proba');const p=STAZA+c.id,tekst='dinosaur '+t;let r=await zovi('PUT',p,{v:0,d:await zakljucaj(c,tekst)});if(r.s!==200)return{ok:false,sto:`Spremanje nije uspjelo (${r.s}).`};r=await zovi('GET',p);if(r.s!==200||await otkljucaj(c,r.j.d)!==tekst)return{ok:false,sto:`Čitanje nije uspjelo (${r.s}).`};r=await zovi('DELETE',p);return r.s===200?{ok:true,ms:Date.now()-t}:{ok:false,sto:`Brisanje nije uspjelo (${r.s}).`};}catch{return{ok:false,sto:'Nema veze sa spremištem.'};}},
  /** prijave grešaka nemaju veze s dnevnikom igrača, samo idu istim putem; null kad spremišta nema */
  async posalji(m,p,b,kljuc){return await this.trazi()?zovi(m,p,b,{kljuc,rok:20000}):null;},
  /** ključ iz imena i životinje; isti na svakom uređaju */
  async izImena(ime,ziv){if(!S)return null;const p=await S.importKey('raw',u8(kljucImena(ime)+'|'+ziv),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:u8('paleo-ekspedicije-'+IZDANJE.epoha),iterations:150000},p,512));return{id:b64(b.subarray(0,32)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),kljuc:b64(b.subarray(32))};},
  /** postoji li već dnevnik; null ako nema, inače sažetak */
  async potrazi(c){const r=await zovi('GET',STAZA+c.id);if(r.s===404)return null;if(r.s!==200)throw new Error('spremiste '+r.s);return JSON.parse(await otkljucaj(c,r.j.d));},
  /** pokreni praćenje promjena za igrača koji sada igra */
  async pokreni(){const p=igraci.akt;if(!this.radi)return;if(!p)return this.ostali();if(!p.c){p.c=await this.izImena(p.ime,p.ziv);igraci.spremi();}
    if(slusa)return this.uskladi();slusa=true;app.st.naPromjenu(()=>this.uskoro());document.addEventListener('visibilitychange',()=>{if(document.hidden){if(tm)this.uskladi();}else this.uskladi();});addEventListener('online',()=>this.uskladi());addEventListener('pagehide',()=>{if(tm)this.uskladi();});
    setInterval(()=>{if(!document.hidden)this.uskladi();},120000);const ok=await this.uskladi();if(ok)this.ostali();return ok;},
  uskoro(){const n=Date.now();if(!tm)prvi=n;clearTimeout(tm);if(this.stanje!=='ceka')javi('ceka');tm=setTimeout(()=>this.uskladi(),Math.max(300,Math.min(4000,prvi+15000-n)));},
  uskladi(){if(!this.radi||!svoj())return Promise.resolve(false);clearTimeout(tm);tm=0;if(uTijeku){opet=true;return uTijeku;}
    uTijeku=(async()=>{try{let p;do{opet=false;p=svoj();if(!p)return false;await krug(p,app.st.d,m=>{app.st.spojeno();app.osvjezi?.(m);},()=>app.napredak?.());}while(opet);javi('ok');slikeGore(p,app.st.d,k=>slike.uzmi(k)).catch(()=>{});return true;}catch(e){if(!/abort|fetch|network|load failed/i.test(e.message+e.name))console.warn('oblak',e);javi('bez');return false;}finally{uTijeku=null;}})();return uTijeku;},
  /** ostala djeca na ovom uređaju: i njihovi dnevnici odlaze u spremište i stižu s drugih uređaja */
  async ostali(){if(!this.radi||ostaliRade)return false;ostaliRade=true;let novo=false;try{for(const p of igraci.svi){if(p===igraci.akt)continue;const d={...prazan(),...igraci.stanje(p)};if(!p.c){if(!d.lab&&!d.nalazi.length)continue;p.c=await this.izImena(p.ime,p.ziv);igraci.spremi();}
      await krug(p,d,()=>{novo=true;try{localStorage.setItem(p.k,JSON.stringify(d));}catch{}});await slikeGore(p,d,k=>slike.odIgraca(igraci.predmetak(p),k)).catch(()=>{});}}catch(e){if(!/abort|fetch|network|load failed/i.test(e.message+e.name))console.warn('oblak',e);}finally{ostaliRade=false;}if(novo)slus.forEach(f=>f(this.stanje));return novo;},
  async slika(k){const p=igraci.akt;if(!p?.c||!p.sl.includes(k)&&!app.st.d.zapisi.some(z=>z.id===k))return null;const r=await zovi('GET',`${STAZA}${p.c.id}/slike/${k}`);if(r.s!==200)return null;if(!p.sl.includes(k)){p.sl.push(k);igraci.spremi();}return otkljucaj(p.c,r.j.d);},
  /** sigurnosne kopije: zadnje stanje svakog dana u kojem se igralo, za zadnjih 7 takvih dana */
  async kopije(){const p=igraci.akt;if(!this.radi||!p?.c)return[];const r=await zovi('GET',`${STAZA}${p.c.id}/kopije`);if(r.s!==200)throw new Error('spremiste '+r.s);return r.j.kopije||[];},
  async kopija(dan){const p=igraci.akt,r=await zovi('GET',`${STAZA}${p.c.id}/kopije/${dan}`);if(r.s!==200)throw new Error('spremiste '+r.s);return JSON.parse(await otkljucaj(p.c,r.j.d));},
  /** briše dnevnik iz spremišta; njegove kopije nestaju tjedan dana poslije */
  async obrisi(p=igraci.akt){if(!this.radi||!p?.c)return true;const r=await zovi('DELETE',STAZA+p.c.id);return r.s===200;}
};
let ostaliRade=false;
async function krug(p,D,spojeno,mjera){let r=await zovi('GET',STAZA+p.c.id);
  for(let i=0;i<5;i++){let v=0,tamo='';if(r.s===200||r.s===409){v=r.j.v;const b=JSON.parse(await otkljucaj(p.c,r.j.d));tamo=otisak(zaPut(b));const prije=otisak(zaPut(D)),m=mjera?.();spoji(D,b,p.baza);if(otisak(zaPut(D))!==prije)spojeno(m);}else if(r.s!==404)throw new Error('spremiste '+r.s);
    const ovdje=zaPut(D),o=otisak(ovdje),V={...D.vjestine};if(o===tamo){p.v=v;p.baza=V;igraci.spremi();return;}
    r=await zovi('PUT',STAZA+p.c.id,{v,d:await zakljucaj(p.c,JSON.stringify(ovdje))});if(r.s===200){p.v=r.j.v;p.baza=V;igraci.spremi();return;}if(r.s!==409)throw new Error('spremiste '+r.s);}
  throw new Error('spremiste: previše sukoba');}
/* slike iz igre i crteži; vlastite fotografije ostaju na uređaju na kojem su dodane */
let saljem=false;async function slikeGore(p,D,uzmi){if(saljem||!p?.c)return;saljem=true;try{for(const z of[...D.zapisi]){if(!(z.tip==='crtez'||z.tip==='foto'&&z.vrsta)||p.sl.includes(z.id))continue;const u=await uzmi(z.id);if(typeof u!=='string'||u.length>640000)continue;const r=await zovi('PUT',`${STAZA}${p.c.id}/slike/${z.id}`,{d:await zakljucaj(p.c,u)},{rok:40000});if(r.s!==200)break;p.sl.push(z.id);igraci.spremi();}
  for(const k of[...p.sl])if(D.obr?.[k]){const r=await zovi('DELETE',`${STAZA}${p.c.id}/slike/${k}`);if(r.s===200){p.sl=p.sl.filter(x=>x!==k);igraci.spremi();}}}finally{saljem=false;}}
