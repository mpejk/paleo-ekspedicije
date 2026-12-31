// Na današnji dan: provjereni datumi iz povijesti paleontologije i geologije.
import {h,ikona} from './ui.js';
import {odDanas,poRedu,prije,MJESECI,MJ} from './kalendar.js';
import {oblik} from './ui.js';
import {smije} from './podaci.js';
import {smijeVeza} from './app.js';
export const zaDana=n=>n===0?'Danas':n===1?'Sutra':n===2?'Prekosutra':`Za ${n} ${oblik(n,'dan','dana','dana')}`;
export const obljetnica=x=>{if(!x.g)return'';const k=new Date();k.setDate(k.getDate()+x.za);const n=prije(x.g,k);return`Prije ${n} ${oblik(n,'godinu','godine','godina')}`;};
export function kalendar(_,app){const zna=q=>smije(app.st.d,q.n,q.t),L=odDanas().filter(zna),x=L[0],kar=q=>h('article.dog',h('div.dog-d',h('b',String(q.d)),h('span',MJESECI[q.m-1])),h('div',h('h3',q.n),q.g&&h('p.god',String(q.g)+'.'),h('p',q.t),smijeVeza(q.v)&&h('a',{href:q.v},q.vn)));let zadnji=0;
  return{naslov:'Povijest otkrića',el:h('div.sir',h('h1',x.za===0?'Na današnji dan':'Povijest otkrića'),h('section.veliki-dan',h('div.list',h('span',MJ[x.m-1]),h('b',String(x.d)),h('i',zaDana(x.za))),h('div',x.g&&h('p.god',`Godine ${x.g}., ${obljetnica(x).toLowerCase()}`),h('h2',x.n),h('p',x.t),smijeVeza(x.v)&&h('a.gumb',{href:x.v},x.vn))),h('h2','Uskoro'),h('div.dogadaji',L.slice(1,4).map(kar)),h('h2','Cijela godina'),h('p.uvod','Pronađi svoj rođendan! Ako tog dana nema ničega, možda ćeš jednoga dana ti nešto otkriti.'),h('div.godina',poRedu().filter(zna).map(q=>{const g=q.m!==zadnji&&(zadnji=q.m);return[g&&h('h3.mjesec',MJ[q.m-1]),h('details.dan'+(q.id===x.id?'.sad':''),h('summary',h('b',`${q.d}.`),' ',q.n),h('p',q.g&&h('b',`${q.g}. `),q.t),smijeVeza(q.v)&&h('p',h('a',{href:q.v},q.vn)))];})),h('p.sitno',ikona('knjiga'),' Datumi su provjereni u muzejskim i enciklopedijskim izvorima.'))};}
