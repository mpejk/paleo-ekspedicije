// Dosje Čudno: zbirka neobičnih pojava s ekspedicija.
import {h,ikona,put,datum,oblik} from './ui.js';
import {CUDNO,rijeseno} from './cudno.js';
import {EKSPEDICIJE} from './podaci.js';
const kamo=c=>c.skup==='muzej'?['#teren-muzej','Otvori muzej']:[put('teren',c.skup),'Kreni na teren'];
const pec=(c,s)=>h('span.karton-p'+(c.otv?'.otv':''),c.otv?'Otvoreno':'Riješeno',h('small',datum(s.kad)));
export function cudno(p,app){const d=app.st.d,D=d.cudno||{},n=rijeseno(d),N=CUDNO.length;
  const rj=(c,i)=>{const s=D[c.id],o=c.otv&&h('fieldset.misljenje',h('legend','Tvoja pretpostavka'),c.p.o.map((t,j)=>h('label',h('input',{type:'radio',name:c.id,checked:s.h===j,onchange:()=>{s.h=j;s.kad=Date.now();app.st.spremi();od.textContent=c.p.svi[j];}}),h('span',t)))),od=c.otv&&h('p.sitno',{role:'status'},s.h!=null?c.p.svi[s.h]:'');
    return h('article.slucaj'+(c.otv?'.otv':''),{id:'sl-'+c.id},pec(c,s),h('p.sl-b',`Slučaj ${i+1}`),h('h3',c.n),h('p.sl-m',c.mj,h('br'),h('span.en',c.en)),h('p',h('b',c.p.t)),o||h('p',c.p.o[c.p.tocno]+'. ',c.p.zasto.replace(/^(Točno!|Da!)\s*/,'')),od,h('p',h('b','Kako znamo? '),c.zn),h('p.sl-d',h('b','Probaj kod kuće: '),c.doma));};
  const za=(c,i)=>{const[u,t]=kamo(c),e=EKSPEDICIJE.find(x=>x.id===c.skup);return h('a.slucaj.zatv',{id:'sl-'+c.id,href:u},h('h3',`Slučaj ${i+1}`),h('p.sl-m',c.id==='zadnji_dan'?e.mjesto:c.mj),h('p',c.trag),h('b',t));};
  return{naslov:'Dosje Čudno',el:h('div.sir.dosje',h('a.natrag',{href:'#pocetna'},'Početna'),h('h1','Dosje Čudno'),h('p.uvod',n===0?'Na ekspedicijama se ponekad dogodi nešto što nema smisla. Kad primijetiš čudnu pojavu, pritisni „Istraži pojavu” i zatvori slučaj.':n===N?`Svih ${N} slučajeva je u dosjeu! Jedan je još otvoren, i ondje znanost čeka novi dokaz.`:`U dosjeu ${oblik(n,'je','su','je')} ${n} ${oblik(n,'slučaj','slučaja','slučajeva')} od ${N}. Pojave dolaze bez najave: šeći terenom i drži oči otvorene.`),h('div.sl-traka',{role:'img','aria-label':`${n} od ${N}`},CUDNO.map(c=>h('i'+(D[c.id]?c.otv?'.otv':'.da':'')))),h('div.slucajevi',CUDNO.map((c,i)=>D[c.id]?rj(c,i):za(c,i))))};}
