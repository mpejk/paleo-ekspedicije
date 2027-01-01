// Ekipa: braća, sestre i prijatelji koji dijele istu dvoranu. Šifra je šest slika. Iz nje se na uređaju izračunaju ključ i mjesto zapisa,
// a u spremište odlazi samo šifriran tekst. Nema razgovora ni nepoznatih: u dvoranu može samo tko zna šifru.
import {igraci} from './igraci.js';
import {oblak} from './oblak.js';
import {IZDANJE} from './izdanje.js';
import {slike} from './stanje.js';
import {dan,tjedan} from './dan.js';
const STAZA='/v'+IZDANJE.epoha+'/',S=globalThis.crypto?.subtle,NAJ=10;
/** slike od kojih se slaže šifra: znak i njegovo ime */
export const ZNAK=[['srce','srce'],['munja','munja'],['sunce','sunce'],['mjesec','mjesec'],['zvijezda','zvijezda'],['strelica','strelica'],['val','val'],['sapa','šapa'],['ruka','ruka'],['oko','oko'],['knjiga','knjiga'],['globus','globus'],['karta','karta'],['stit','štit'],['dalekozor','dalekozor'],['foto','fotoaparat'],['auto','auto'],['razgovor','oblačić'],['sanjke','sanjke'],['radio','radio'],['nota','nota'],['torba','torba'],['muzej','muzej'],['kopaj','čekić'],['vrijeme','sat'],['mjera','ravnalo'],['slojevi','slojevi'],['kuca','šator'],['kartica','kartica'],['stambilj','pečat']];
const SL='abcdefghijklmnopqrstuvwxyz0123',DUG=6;
export const novaSifra=()=>{const o=[],L=[...SL];while(o.length<DUG){const i=crypto.getRandomValues(new Uint8Array(1))[0];if(i<240)o.push(L[i%30]);}return o.join('');};
export const znakovi=k=>[...String(k||'')].map(c=>ZNAK[SL.indexOf(c)]).filter(Boolean);
export const sifraOd=L=>L.map(i=>SL[i]).join('');
const u8=t=>new TextEncoder().encode(t),b64=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);},iz64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const KLJ=new Map(),kljuc=async k=>{if(!KLJ.has(k))KLJ.set(k,(async()=>{const c=await oblak.izImena('obitelj'+k,'ekipa');return{id:c.id,a:await S.importKey('raw',iz64(c.kljuc),'AES-GCM',false,['encrypt','decrypt'])};})());return KLJ.get(k);};
const zakljucaj=async(c,t)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},c.a,u8(t))),o=new Uint8Array(12+d.length);o.set(iv);o.set(d,12);return b64(o);};
const otkljucaj=async(c,t)=>{const a=iz64(t);return new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:a.subarray(0,12)},c.a,a.subarray(12)));};
const adresa=()=>{try{return localStorage.getItem('paleo-spremiste')||'';}catch{return'';}};
const zovi=async(m,p,b,rok=12000)=>{const k=new AbortController(),t=setTimeout(()=>k.abort(),rok);try{const r=await fetch(adresa()+STAZA+p,{method:m,headers:b?{'Content-Type':'application/json'}:undefined,body:b?JSON.stringify(b):undefined,signal:k.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});let j=null;try{j=await r.json();}catch{}return{s:r.status,j};}finally{clearTimeout(t);}};
const PRAZNO=()=>({v:1,cl:{},ku:{},tj:{},go:{}}),PAM=k=>'paleo-ekipa-'+k.slice(0,3);
/** kosturi koji se slažu: svaki tjedan drugi */
export const KOS=[{v:'trex',ime:'T. rex',a:-6.6,b:5.3,h:5.0,pos:.34,sir:3.2},{v:'protoceratops',ime:'Protoceratops',a:-.95,b:1.27,h:.8,pos:.78,sir:1.7},{v:'parasaurolophus',ime:'Parasaurolophus',a:-5.17,b:4.7,h:3.95,pos:.34,sir:3.0}];
export const kosturTjedna=(T=tjedan())=>KOS[T%KOS.length];
const klon=x=>JSON.parse(JSON.stringify(x));
/** spoji dva zapisa ekipe: noviji član i novija kutija vrijede, a pronađeno i skupljeno nikad se ne gubi */
export function spojiE(a,b){for(const[k,y]of Object.entries(b.cl||{})){const x=a.cl[k];if(!x||(y.kad||0)>(x.kad||0))a.cl[k]=klon(y);}
  for(const[k,y]of Object.entries(b.ku||{})){const x=a.ku[k];if(!x||(y.kad||0)>(x.kad||0))a.ku[k]=klon(y);else if((y.kad||0)===(x.kad||0))x.n={...y.n,...x.n};}
  a.go={...b.go,...a.go};
  for(const[t,y]of Object.entries(b.tj||{})){const x=a.tj[t]||(a.tj[t]={});for(const m in y)x[m]=Math.max(x[m]||0,y[m]);}
  const T=Object.keys(a.tj).map(Number).sort((x,y)=>y-x);for(const t of T.slice(30))delete a.tj[t];return a;}
const ctx={k:'',ja:'',E:null,kad:0,rad:null};
/** oznaka člana: ista na svakom njegovu uređaju, a iz nje se ne može saznati ključ dnevnika */
async function oznaka(){const p=igraci.akt;if(!p)return'';const c=p.c||await oblak.izImena(p.ime,p.ziv);return b64(await S.digest('SHA-256',u8('ekipa|'+c.id))).replace(/[^A-Za-z0-9]/g,'').slice(0,10);}
/** koliko je kostiju ovaj igrač donio ovaj tjedan: zadaci dana, nađene kutije i do tri nova nalaza */
export function doprinos(d,T=tjedan()){const od=T*7-3,uT=q=>q>=od&&q<od+7,dz=Object.keys(d.dnz||{}).filter(k=>uT(+k)).length,ku=Object.values(d.kuN||{}).filter(uT).length,pom=new Date().getTimezoneOffset()*6e4,nn=(d.nalazi||[]).filter(n=>uT(Math.floor(((n.kad||0)-pom)/864e5))).length;return dz+ku+Math.min(3,nn);}
export const ekipa={
  /** može li se ekipa uopće koristiti na ovom uređaju */
  get moze(){return!!S&&!!igraci.akt&&oblak.ima;},
  get E(){return ctx.E;},get ja(){return ctx.ja;},
  sifra:d=>typeof d.ekipa==='string'&&d.ekipa.length===DUG?d.ekipa:'',
  /** članovi redom kojim su došli */
  clanovi(){return Object.entries(ctx.E?.cl||{}).filter(([,c])=>!c.van).map(([id,c])=>({id,...c})).sort((a,b)=>(a.od||0)-(b.od||0)).slice(0,NAJ);},
  /** ekipe drugih igrača na ovom uređaju */
  naUredaju(d){const L=[];for(const p of igraci.svi){if(p===igraci.akt)continue;const k=this.sifra(igraci.stanje(p));if(k&&k!==this.sifra(d)&&!L.some(q=>q.k===k))L.push({k,ime:p.ime});}return L;},
  /** učitaj ono što je zadnje viđeno, da sve radi i bez veze */
  async otvori(st){const d=st.d,k=this.sifra(d);if(!k||!this.moze)return null;if(ctx.k!==k){ctx.k=k;ctx.E=PRAZNO();ctx.kad=0;ctx.ja=await oznaka();try{const z=JSON.parse(localStorage.getItem(PAM(k)+ctx.ja));if(z?.cl)ctx.E=spojiE(PRAZNO(),z);}catch{}}return ctx.E;},
  async postoji(k){const c=await kljuc(k),r=await zovi('GET',c.id);if(r.s===404)return false;if(r.s!==200)throw new Error('veza');try{return!!JSON.parse(await otkljucaj(c,r.j.d)).cl;}catch{return false;}},
  async udji(st,k){st.postavi('ekipa',k);await this.otvori(st);return this.uskladi(st,true);},
  async izadji(st){const c=ctx.E?.cl[ctx.ja];if(c){ctx.E.cl[ctx.ja]={i:c.i,van:1,kad:Date.now()};await this.uskladi(st,true,true);}st.postavi('ekipa','-');ctx.k='';ctx.E=null;},
  /** upiši sebe: ime, izgled, ponos zbirke i doprinos ovom tjednu */
  upisi(st){const d=st.d,E=ctx.E,x=E.cl[ctx.ja]||{},z={...d.izgled},n={i:igraci.akt.ime,g:z,p:d.ekP||x.p||'',s:x.s||'',od:x.od||Date.now(),kad:x.kad||0},isto=q=>JSON.stringify([q.i,q.g,q.p,q.s,!!q.van]);if(isto(n)!==isto(x)||!x.kad)E.cl[ctx.ja]={...n,kad:Date.now()};const T=tjedan(),m=doprinos(d,T);if(m){const t=E.tj[T]||(E.tj[T]={});t[ctx.ja]=Math.max(t[ctx.ja]||0,m);}if(!E.go[T]&&this.skupljeno(T)>=this.cilj())E.go[T]=kosturTjedna(T).v;},
  /** razmjena s ostalima; bez veze ostaje ono što je na uređaju */
  async uskladi(st,odmah=false,samo=false){if(!await this.otvori(st))return false;if(!odmah&&Date.now()-ctx.kad<20000)return true;if(ctx.rad)await ctx.rad;
    ctx.rad=(async()=>{try{if(!adresa())await oblak.trazi?.();if(!samo)this.upisi(st);if(!adresa())return false;const c=await kljuc(ctx.k);let r=await zovi('GET',c.id);for(let i=0;i<5;i++){let v=0,tamo='';if(r.s===200||r.s===409){v=r.j.v;tamo=await otkljucaj(c,r.j.d);spojiE(ctx.E,JSON.parse(tamo));}else if(r.s!==404)return false;if(!samo)this.upisi(st);const s=JSON.stringify(ctx.E);if(s===tamo)break;r=await zovi('PUT',c.id,{v,d:await zakljucaj(c,s)});if(r.s===200)break;if(r.s!==409)return false;}ctx.kad=Date.now();return true;}catch{return false;}finally{this.pamti();}})();const r=await ctx.rad;ctx.rad=null;return r;},
  pamti(){if(ctx.E)try{localStorage.setItem(PAM(ctx.k)+ctx.ja,JSON.stringify(ctx.E));}catch{}},
  /* ---------- slika na zidu: samo snimke iz igre i crteži ---------- */
  async objesi(st,zid){const u=await slike.uzmi(zid);if(typeof u!=='string'||u.length>640000)return false;const c=await kljuc(ctx.k),k=ctx.ja+'-'+Date.now().toString(36),x=ctx.E.cl[ctx.ja],stara=x.s;const r=await zovi('PUT',`${c.id}/slike/${k}`,{d:await zakljucaj(c,u)},40000);if(r.s!==200||!r.j?.spremljeno)return false;ctx.E.cl[ctx.ja]={...x,s:k,kad:Date.now()};slike.stavi('ek:'+k,u);await this.uskladi(st,true);if(stara)zovi('DELETE',`${c.id}/slike/${stara}`).catch(()=>{});return true;},
  async slika(k){if(!k)return null;const im='ek:'+k,v=await slike.uzmi(im);if(v)return v;try{const c=await kljuc(ctx.k),r=await zovi('GET',`${c.id}/slike/${k}`,null,20000);if(r.s!==200)return null;const u=await otkljucaj(c,r.j.d);slike.stavi(im,u);return u;}catch{return null;}},
  /* ---------- skrivene kutije ---------- */
  /** kutije drugih članova u ovom kraju koje ovaj igrač još nije našao */
  zaNaci(kraj){const E=ctx.E;return E?Object.entries(E.ku).filter(([,q])=>q.kraj===kraj&&q.od!==ctx.ja&&!q.n?.[ctx.ja]&&E.cl[q.od]&&!E.cl[q.od].van).map(([id,q])=>({id,...q,ime:E.cl[q.od].i})):[];},
  moja:kraj=>ctx.E?.ku[ctx.ja+':'+kraj]||null,
  async sakrij(st,kraj,q){ctx.E.ku[ctx.ja+':'+kraj]={...q,od:ctx.ja,kraj,kad:Date.now(),n:{}};return this.uskladi(st,true);},
  async nadjena(st,id){const q=ctx.E.ku[id];if(!q)return;(q.n||(q.n={}))[ctx.ja]=dan();(st.d.kuN||(st.d.kuN={}))[id.replace(/\W/g,'_')+'_'+(q.kad||0).toString(36)]=dan();st.spremi();return this.uskladi(st,true);},
  /** tko je našao moju kutiju, a još nisam čuo za to */
  novosti(d){const L=[];for(const[id,q]of Object.entries(ctx.E?.ku||{})){if(q.od!==ctx.ja)continue;for(const m in q.n||{}){const k='n_'+q.kraj+'_'+m+'_'+(q.kad||0).toString(36);if(!d.ekC?.[k]&&ctx.E.cl[m])L.push({k,ime:ctx.E.cl[m].i,kraj:q.kraj});}}return L;},
  /* ---------- kostur tjedna ---------- */
  cilj(){return Math.min(12,Math.max(3,this.clanovi().length*3));},
  skupljeno(T=tjedan()){return Object.values(ctx.E?.tj[T]||{}).reduce((a,b)=>a+b,0);}
};
