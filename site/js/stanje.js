// Spremanje napretka igrača koji sada igra (localStorage + IndexedDB za slike). Prijenos na druge uređaje vodi oblak.js.
import {igraci} from './igraci.js';
import {IZBOR} from './spoji.js';
const K=igraci.kljuc,PR=igraci.slikePredmetak,ZAD={v:1,ime:'',lab:'',izgled:{lik:'m',friz:0,koza:0,kosa:1,majica:1,sesir:0,bezSesira:false},koraci:{},nalazi:[],vjestine:{},znacke:[],zapisi:[],kviz:{},rijeci:{},zvuk:true,glazba:true,roditelj:{},obr:{},_t:{},mentor:'',mentorPovijest:[]};
const klon=x=>JSON.parse(JSON.stringify(x));
export const prazan=()=>klon(ZAD);
export class Stanje{
  constructor(){/** ključ dnevnika koji je učitan */this.k=K;let d=null;try{d=JSON.parse(localStorage.getItem(K));}catch{}this.d={...klon(ZAD),...(d||{})};this.sl=new Set();this.zad=this.izbori();}
  izbori(){return Object.fromEntries([...IZBOR,'pas'].map(k=>[k,JSON.stringify(this.d[k])]));}
  /** svaki izbor (izgled, ime laboratorija, pas) pamti kad je promijenjen, da na drugom uređaju pobijedi noviji */
  spremi(){const t=this.d._t||(this.d._t={}),n=Date.now(),I=this.izbori();for(const k in I)if(I[k]!==this.zad[k])t[k]=n;this.zad=I;t.sve=n;this.zapisi();this.sl.forEach(f=>f(this.d));}
  /** samo zapis na uređaj, bez javljanja (poslije spajanja s drugim uređajem) */
  zapisi(){try{localStorage.setItem(K,JSON.stringify(this.d));}catch(e){this.greska=true;}}
  spojeno(){this.zad=this.izbori();this.zapisi();}
  obrisan(id){(this.d.obr||(this.d.obr={}))[id]=Date.now();}
  postavi(k,v){this.d[k]=v;this.spremi();}
  koraci(e){return this.d.koraci[e]||(this.d.koraci[e]={});}
  korak(e,k,v=1){this.koraci(e)[k]=v;this.spremi();}
  naPromjenu(f){this.sl.add(f);return()=>this.sl.delete(f);}
  obrisi(){this.d=klon(ZAD);this.spremi();return slike.ocisti();}
  async izvoz(){const s=await slike.sve();const o=[];for(const[k,b]of s)o.push([k,typeof b==='string'?b:await b64(b)]);return JSON.stringify({vrsta:'paleo-dnevnik',datum:new Date().toISOString(),stanje:this.d,slike:o});}
  async uvoz(t){const o=JSON.parse(t);if(o.vrsta!=='paleo-dnevnik'||!o.stanje)throw new Error('Ovo nije datoteka dnevnika.');this.d={...klon(ZAD),...o.stanje};for(const[k,v]of o.slike||[])if(typeof v==='string'&&v.startsWith('data:image/'))await slike.stavi(k,v);this.spremi();}
}
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b);});
let db=null;const otv=()=>db||(db=new Promise((res,rej)=>{const r=indexedDB.open('paleo-slike',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));
const RAM=new Map();const tx=async(m,f)=>{const d=await otv();return new Promise((res,rej)=>{const t=d.transaction('s',m),q=f(t.objectStore('s'));t.oncomplete=()=>res(q?.result);t.onerror=()=>rej(t.error);});};
/* slike prvog igrača nemaju predmetak, ostale nose oznaku svojeg igrača */
const moja=(k,pr)=>pr?String(k).startsWith(pr):!String(k).includes('|');
export const slike={daleko:null,
  async stavi(k,v){RAM.set(k,v);try{await tx('readwrite',s=>s.put(v,PR+k));}catch{}},async uzmi(k){if(RAM.has(k))return RAM.get(k);let v=null;try{v=await tx('readonly',s=>s.get(PR+k));}catch{}/* slika snimljena na drugom uređaju */if(!v&&this.daleko)v=await Promise.resolve(this.daleko(k)).then(x=>{if(x)this.stavi(k,x);return x;}).catch(()=>null);if(v)RAM.set(k,v);return v;},
  /** slika drugog igrača na ovom uređaju */
  async odIgraca(pr,k){try{return await tx('readonly',s=>s.get(pr+k));}catch{return null;}},
  async brisi(k){RAM.delete(k);try{await tx('readwrite',s=>s.delete(PR+k));}catch{}},async ocisti(pr=PR){RAM.clear();try{const L=(await tx('readonly',s=>s.getAllKeys())).filter(x=>moja(x,pr));await tx('readwrite',s=>{L.forEach(x=>s.delete(x));});}catch{}},
  async sve(){try{const k=await tx('readonly',s=>s.getAllKeys()),v=await tx('readonly',s=>s.getAll());return k.map((x,i)=>[x,v[i]]).filter(([x])=>moja(x,PR)).map(([x,q])=>[x.slice(PR.length),q]);}catch{return[...RAM];}}
};
/** smanji fotografiju prije spremanja */
export const smanji=(file,max=1280)=>new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.84));};i.onerror=()=>rej(new Error('Slika se ne može otvoriti.'));i.src=u;});
