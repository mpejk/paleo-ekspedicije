// Prvo što se učita: počisti dnevnike iz starije epohe, pa pusti u igru ako je otvorena ili ako igrač ima lozinku.
import {IZDANJE as I} from './izdanje.js';
import {prizor} from './prizor.js';
import './ravno.js';
const EP='paleo-epoha',PR='paleo-proba',nas=/^(paleo-igraci-1|paleo-ekspedicije-1(:.*)?|paleo-spremiste|paleo-p)$/;
const uc=k=>{try{return localStorage.getItem(k);}catch{return null;}},pisi=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
/* na računalu na kojem se igra razvija nema ni čišćenja ni lozinke, osim uz ?vrata */
const razvoj=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!/vrata/.test(location.search);
const ocisti=async()=>{try{for(const k of Object.keys(localStorage))if(nas.test(k))localStorage.removeItem(k);sessionStorage.removeItem('paleo-igra');}catch{}
  await new Promise(r=>{try{const q=indexedDB.deleteDatabase('paleo-slike');q.onsuccess=q.onerror=q.onblocked=()=>r();setTimeout(r,2500);}catch{r();}});pisi(EP,I.epoha);};
const otisak=async t=>{const S=crypto.subtle,k=await S.importKey('raw',new TextEncoder().encode(t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')),'PBKDF2',false,['deriveBits']);return[...new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('paleo-ulaz-2'),iterations:300000},k,256))].map(x=>x.toString(16).padStart(2,'0')).join('');};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;};
const cekaj=()=>new Promise(pusti=>{document.querySelector('.vrh').hidden=document.querySelector('.dno').hidden=true;document.body.classList.add('prvi');const d=el('div','ulaz'),k=el('div','ulaz-k');
  k.append(el('h1','','Ekspedicija uskoro kreće'),el('p','','Oprema se još pakira. Vrata se otvaraju kad voditelj da znak.'));
  const f=el('form'),l=el('label','','Lozinka za voditelja'),u=el('input'),g=el('button','gumb glavni','Uđi'),m=el('p','fali');l.htmlFor=u.id='ulaz-l';u.type='text';u.autocomplete='off';u.autocapitalize='none';u.spellcheck=false;m.setAttribute('role','status');f.append(l,u,g,m);f.hidden=true;const o=el('button','veza','Imam lozinku');o.type='button';o.onclick=()=>{f.hidden=false;o.remove();u.focus();};
  f.onsubmit=async e=>{e.preventDefault();if(!u.value.trim())return;g.disabled=true;m.textContent='';const h=await otisak(u.value).catch(()=>'');g.disabled=false;if(h===I.kljuc){pisi(PR,h);document.querySelector('.vrh').hidden=document.querySelector('.dno').hidden=false;document.body.classList.remove('prvi');P.makni();pusti();}else{m.textContent='To nije prava lozinka.';u.select();}};
  k.append(o,f);const P=prizor(k,{uputa:'Što je ispod pijeska?'});d.append(P.el);document.getElementById('str').replaceChildren(d);window.spremno=1;});
if(!razvoj){if(uc(EP)!==String(I.epoha))await ocisti();if(!I.otvoreno&&uc(PR)!==I.kljuc)await cekaj();}
await import('./app.js');
