// Spremanje napretka: samo na uređaju (localStorage + IndexedDB za slike). Ništa se ne šalje.
const K='paleo-ekspedicije-1',ZAD={v:1,ime:'',lab:'',izgled:{koza:0,kosa:1,majica:1,sesir:0,bezSesira:false},koraci:{},nalazi:[],vjestine:{},znacke:[],zapisi:[],kviz:{},rijeci:{},zvuk:true,citaj:false,roditelj:{},mentor:'',mentorPovijest:[]};
let mem=null;const klon=x=>JSON.parse(JSON.stringify(x));
export class Stanje{
  constructor(){let d=null;try{d=JSON.parse(localStorage.getItem(K));}catch{}this.d={...klon(ZAD),...(d||{})};this.sl=new Set();}
  spremi(){mem=this.d;try{localStorage.setItem(K,JSON.stringify(this.d));}catch(e){this.greska=true;}this.sl.forEach(f=>f(this.d));}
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
export const slike={
  async stavi(k,v){RAM.set(k,v);try{await tx('readwrite',s=>s.put(v,k));}catch{}},async uzmi(k){if(RAM.has(k))return RAM.get(k);try{const v=await tx('readonly',s=>s.get(k));if(v)RAM.set(k,v);return v;}catch{return null;}},
  async brisi(k){RAM.delete(k);try{await tx('readwrite',s=>s.delete(k));}catch{}},async ocisti(){RAM.clear();try{await tx('readwrite',s=>s.clear());}catch{}},
  async sve(){try{const k=await tx('readonly',s=>s.getAllKeys()),v=await tx('readonly',s=>s.getAll());return k.map((x,i)=>[x,v[i]]);}catch{return[...RAM];}}
};
/** smanji fotografiju prije spremanja */
export const smanji=(file,max=1280)=>new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.84));};i.onerror=()=>rej(new Error('Slika se ne može otvoriti.'));i.src=u;});
