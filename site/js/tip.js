// „Kakav si paleontolog?” Kartica opisuje što igrač najviše radi. Ništa ne otključava, mijenja se s igrom i nijedna vrsta nije bolja.
import {h,ikona} from './ui.js';
import {EKSPEDICIJE,gotovaE} from './podaci.js';
/* n: [on, ona]; v: vještine koje govore o toj vrsti; m: koliko ih se skupi u cijeloj igri, da rjeđe vještine vrijede jednako */
export const TIPOVI=[
 {id:'tragac',n:['Tragač','Tragačica'],en:'prospector',i:'dalekozor',v:['trazenje'],m:22,t:'Tvoje oko hvata sitnice na tlu. Bez takvog oka fosil ostane u zemlji.'},
 {id:'promatrac',n:['Promatrač','Promatračica'],en:'observer',i:'oko',v:['promatranje','mjerenje','prepoznavanje'],m:44,t:'Gledaš, mjeriš i uspoređuješ. Tako se vidi ono što drugima promakne.'},
 {id:'detektiv',n:['Detektiv','Detektivka'],en:'detective',i:'sapa',v:['zakljucivanje','tragovi','slojevi'],m:50,t:'Pratiš tragove i tražiš dokaze. Iz malo znakova složiš cijeli događaj.'},
 {id:'preparator',n:['Preparator','Preparatorica'],en:'preparator',i:'kopaj',v:['iskopavanje','anatomija'],m:30,t:'Tvoje su ruke strpljive. Zbog takvih ruku kost stigne u muzej cijela.'},
 {id:'pripovjedac',n:['Pripovjedač','Pripovjedačica'],en:'storyteller',i:'razgovor',v:['jezik'],m:20,t:'Kod tebe kosti progovore. Zbog tvojih natpisa i drugi razumiju što gledaju.'}];
/** koliko je čega, u istoj mjeri za sve vrste */
export function omjeri(d){const V=d.vjestine||{},n=Object.keys(d.natpisi||{}).length,b=(d.zapisi||[]).filter(z=>/^b\d/.test(z.id)).length,/* svako zapažanje nosi bod za traženje, pa ga ovdje brojimo slabije */zap=Object.values(d.koraci||{}).reduce((a,k)=>a+Object.keys(k?.zap||{}).length,0);
  return TIPOVI.map(t=>({t,x:Math.max(0,t.v.reduce((a,k)=>a+(+V[k]||0),0)+(t.id==='pripovjedac'?n+b*2:t.id==='tragac'?-.7*zap:0))/t.m}));}
/** tek kad ima dovoljno igre iza sebe: dvije dovršene ekspedicije i dosta vještina */
export const poznat=d=>EKSPEDICIJE.filter(e=>gotovaE(d,e.id)).length>=2&&Object.values(d.vjestine||{}).reduce((a,x)=>a+(+x||0),0)>=40;
export function tipKartica(d){if(!poznat(d))return null;if(!document.querySelector('link[data-tip]')){const l=document.createElement('link');l.rel='stylesheet';l.href='css/tip.css';l.dataset.tip='1';document.head.append(l);}
  const L=omjeri(d),naj=[...L].sort((a,b)=>b.x-a.x)[0],z=d.izgled?.lik==='z'?1:0;
  return h('section.tip',{'aria-label':'Kakav si paleontolog?'},h('div.tip-z',{'aria-hidden':'true'},ikona(naj.t.i)),h('h2',z?'Kakva si paleontologinja?':'Kakav si paleontolog?'),h('h3',naj.t.n[z],h('span.en',naj.t.en)),h('p',naj.t.t),h('ul',L.map(q=>h('li',ikona(q.t.i),q.t.n[z],h('i',{'aria-hidden':'true',style:`width:${Math.round(8+46*q.x/naj.x)}px`})))),
    h('p.tip-a','Kartica se mijenja kako igraš. Svaka ekspedicija treba sve ove vrste ljudi.'),h('p.tip-a','U jednoj anketi otprilike pola paleontologa taj je posao željelo oduvijek. Ostali su do njega stigli drugim putem.'));}
