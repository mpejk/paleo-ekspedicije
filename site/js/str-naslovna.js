// Prva stranica: ono što igrač vidi kad igru otvori prvi put.
import {h,zvuk} from './ui.js';
import {prizor} from './prizor.js';
export function naslovna(kreni){
  const vodi=h('p.pv',{'aria-live':'polite'},'Nešto ovdje čeka već 160 milijuna godina.');
  const g=h('button.gumb.glavni',{type:'button',onclick:()=>{zvuk.start();zvuk.klik();P.el.classList.add('ode');setTimeout(()=>{P.makni();kreni();},matchMedia('(prefers-reduced-motion: reduce)').matches?0:520);}},'Kreni u ekspediciju');
  const P=prizor(h('div',h('h1','Paleo Ekspedicije'),vodi,h('p.po','Kopaj na pravim nalazištima, izmjeri trag dinosaura i skoči milijune godina u prošlost.'),g),{cetka:()=>{zvuk.start();zvuk.cetka();},nalaz:()=>{zvuk.nalaz();vodi.classList.add('novo');vodi.textContent='Amonit! Plivao je morem u doba dinosaura. Tvoj prvi nalaz.';}});
  return P;}
