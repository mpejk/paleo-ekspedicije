// Prozori zajedničke dvorane: ulaz, slikovna šifra, izbor izloška i slike za zid.
import {el,ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
import {NALAZI} from './podaci.js';
import {slike} from './stanje.js';
import {slicica} from './ui.js';
import {ocj} from './snimke.js';
import {ekipa,novaSifra,znakovi,sifraOd,ZNAK} from './obitelj.js';
export const stilE=new Promise(r=>{const l=document.createElement('link');l.rel='stylesheet';l.href='css/obitelj.css';l.onload=l.onerror=()=>r();document.head.append(l);});
/* svaka slika u šifri ima svoju boju, pa se lakše pamti */
const BOJE=['#c8402f','#d9822b','#b8921e','#4d8a3f','#1f8a84','#2f6fb0','#6a55b5','#a8467f','#6b5a48','#37505a'];
export const bojaZ=n=>BOJE[ZNAK.findIndex(z=>z[0]===n)%BOJE.length];
const gumb=(t,kl,f)=>{const b=el('button','gumb '+(kl||''),t);b.type='button';b.onclick=()=>{zvuk.klik();f();};return b;};
const znak=([i,n],oz='div')=>{const b=el(oz,'ek-z');if(oz==='button'){b.type='button';b.setAttribute('aria-label',n);}b.style.setProperty('--b',bojaZ(i));b.append(ikona(i),el('small','',n));return b;};
/** prozor preko svijeta; fn dobije tijelo i funkciju za zatvaranje */
export async function prozor(w,naslov,fn){await stilE;const z0=w.zauzet;w.zauzet=true;w.zamrzni(true);const p=el('div','ek');p.setAttribute('role','dialog');p.setAttribute('aria-label',naslov);const gl=el('header','ek-g'),x=el('button','okrugli mala-x','×'),t=el('div','ek-t');x.type='button';x.setAttribute('aria-label','Zatvori');gl.append(el('h2','',naslov),x);p.append(gl,t);w.ui.append(p);
  try{return await new Promise(res=>{x.onclick=()=>{zvuk.klik();res(null);};fn(t,res,{naslov:n=>{gl.firstChild.textContent=n;}});});}finally{p.remove();w.zauzet=z0;w.zamrzni(false);}}
/** prvi ulazak: nova dvorana, šifra ili ekipa koja već postoji na ovom uređaju. Vraća šifru ili null. */
export function ulaz(w,st){return prozor(w,'Zajednička dvorana',(t,res,o)=>{
  const pocetak=()=>{o.naslov('Zajednička dvorana');const L=ekipa.naUredaju(st.d),r=el('div','ek-r');t.replaceChildren(el('p','ek-v','Braća, sestre i prijatelji ovdje grade jedan muzej. Ulazi samo tko zna šifru od šest slika.'),r);for(const q of L)r.append(gumb(`Uđi s igračem: ${q.ime}`,'glavni',()=>res(q.k)));r.append(gumb('Nova dvorana',L.length?'':'glavni',nova),gumb('Imam šifru','',upis));};
  const nova=()=>{const k=novaSifra();o.naslov('Vaša šifra');t.replaceChildren(el('p','ek-v','Ovih šest slika otvara vrata. Reci ih samo svojoj ekipi!'),red(k),el('p','ek-s','Šifra uvijek piše na ploči u dvorani.'),gumbi(k,[gumb('Otvori vrata','glavni',()=>res(k))]));};
  const upis=()=>{o.naslov('Upiši šifru');const L=[],mj=el('div','ek-m'),msg=el('p','ek-v','Dodirni šest slika, pravim redom.'),G=el('div','ek-k');msg.setAttribute('role','status');let radi=false;const crt=()=>mj.replaceChildren(...Array.from({length:6},(_,i)=>{if(L[i]===undefined){return el('div','ek-z pr',String(i+1));}const b=znak(ZNAK[L[i]],'button');b.onclick=()=>{if(radi)return;zvuk.klik();L.splice(i);crt();};return b;}));
    ZNAK.forEach((z,i)=>{const b=znak(z,'button');b.onclick=async()=>{if(radi||L.length>5)return;zvuk.klik();L.push(i);crt();if(L.length<6)return;radi=true;msg.textContent='Provjeravam…';const k=sifraOd(L);try{if(await ekipa.postoji(k)){zvuk.tocno();msg.textContent='Točno! Vrata se otvaraju.';setTimeout(()=>res(k),700);return;}zvuk.netocno();msg.textContent='Takve dvorane nema. Provjeri slike i njihov red.';}catch{zvuk.netocno();msg.textContent='Nema veze s internetom. Pokušaj poslije.';}L.length=0;crt();radi=false;};G.append(b);});
    crt();t.replaceChildren(msg,mj,G,gumb('Natrag','ek-n',pocetak));};
  pocetak();});}
const red=k=>{const r=el('div','ek-m');r.append(...znakovi(k).map(z=>znak(z)));return r;};
const gumbi=(k,L)=>{const r=el('div','ek-r'),b=gumb('Pošalji šifru','',async()=>{const t='Šifra naše dvorane u Paleo ekspediciji: '+znakovi(k).map(z=>z[1]).join(', ')+'.';try{if(navigator.share){await navigator.share({text:t});return;}await navigator.clipboard.writeText(t);b.textContent='Šifra je kopirana';}catch{}});r.append(b,...L);return r;};
/** ploča u dvorani: šifra i izlaz iz ekipe */
export const ploca=(w,st)=>prozor(w,'Šifra dvorane',(t,res)=>{const k=ekipa.sifra(st.d),crt=()=>t.replaceChildren(el('p','ek-v','Tko upiše ovih šest slika na svojem uređaju, ulazi u vašu dvoranu.'),red(k),gumbi(k,[gumb('Zatvori','glavni',()=>res(null))]),gumb('Napusti dvoranu','ek-n',()=>{const r=el('div','ek-r');r.append(gumb('Odustani','glavni',crt),gumb('Napusti','',()=>res('van')));t.replaceChildren(el('p','ek-v','Tvoj izložak i slika nestat će iz ove dvorane. Tvoj muzej ostaje cijel.'),r);}));crt();});
/** izbor jednog svojeg nalaza */
export const izborNalaza=(w,naslov,uputa,L)=>prozor(w,naslov,(t,res)=>{const g=el('div','ek-i');for(const id of L){const b=el('button','ek-f');b.type='button';b.append(slicica(NALAZI[id]?.slika||id),el('span','',NALAZI[id]?.naziv||id));b.onclick=()=>{zvuk.klik();res(id);};g.append(b);}t.replaceChildren(el('p','ek-v',uputa),g);});
/** izbor gotove poruke; L su parovi [tekst, broj]. Vraća broj ili null. */
export const izborPoruke=(w,L)=>prozor(w,'Poruka u kutiji',(t,res)=>{const r=el('div','ku-o');for(const[x,i]of L){const b=gumb(x,'',()=>res(i));r.append(b);}t.replaceChildren(el('p','ek-v','Što će pročitati tko je nađe?'),r);});
/** poruka koju je netko ostavio */
export const porukaKutije=(w,ime,tekst)=>prozor(w,'U kutiji je poruka',(t,res)=>{const p=el('div','ku-p',tekst);p.append(el('small','',ime));t.replaceChildren(p,gumb('Što je još unutra?','glavni',()=>res(1)));});
/** izbor slike za zid: samo snimke iz igre i crteži, nikad vlastite fotografije */
export const zaZid=d=>[...(d.zapisi||[])].filter(z=>z.tip==='crtez'||z.tip==='foto'&&z.vrsta).sort((a,b)=>ocj(b)-ocj(a)||(b.kad||0)-(a.kad||0)).slice(0,40);
export const izborSlike=(w,d)=>prozor(w,'Slika za zid',(t,res)=>{const g=el('div','ek-i sl');for(const z of zaZid(d)){const b=el('button','ek-f'),im=new Image();b.type='button';im.alt='';b.append(im,el('span','',z.tip==='crtez'?'Crtež':NALAZI[z.vrsta]?.naziv||z.naslov||'Snimka'));slike.uzmi(z.id).then(u=>{if(typeof u==='string')im.src=u;else b.remove();});b.onclick=()=>{zvuk.klik();res(z.id);};g.append(b);}t.replaceChildren(el('p','ek-v','Koju svoju snimku ili crtež vješaš za ekipu?'),g);});
/** slika preko cijelog prozora */
export const velika=(w,naslov,src)=>prozor(w,naslov,(t,res)=>{const im=new Image();im.src=src;im.alt=naslov;im.className='ek-v1';t.replaceChildren(im,gumb('Zatvori','glavni',()=>res(null)));});
export {gumb};
