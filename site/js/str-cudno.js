// Dosje Čudno: zbirka neobičnih pojava s ekspedicija.
import {h,datum} from './ui.js';
import {CUDNO,naDohvatu} from './cudno.js';
const pec=(c,s)=>h('span.karton-p'+(c.otv?'.otv':''),c.otv?'Otvoreno':'Riješeno',h('small',datum(s.kad)));
/** sadržaj dnevnika: riješeno i tragovi za koje igrač već ima put. Koliko ih još ima, ne piše nigdje. */
export function cudno(app){const d=app.st.d,D=d.cudno||{},L=naDohvatu(d).slice(0,2),R=CUDNO.filter(c=>D[c.id]);
  const rj=(c,i)=>{const s=D[c.id],o=c.otv&&h('fieldset.misljenje',h('legend','Tvoja pretpostavka'),c.p.o.map((t,j)=>h('label',h('input',{type:'radio',name:c.id,checked:s.h===j,onchange:()=>{s.h=j;s.kad=Date.now();app.st.spremi();od.textContent=c.p.svi[j];}}),h('span',t)))),od=c.otv&&h('p.sitno',{role:'status'},s.h!=null?c.p.svi[s.h]:'');
    return h('article.slucaj'+(c.otv?'.otv':''),{id:'sl-'+c.id},pec(c,s),h('p.sl-b',`Slučaj ${i+1}`),h('h3',c.n),h('p.sl-m',c.mj,h('br'),h('span.en',c.en)),h('p',h('b',c.p.t)),o||h('p',c.p.o[c.p.tocno]+'. ',c.p.zasto.replace(/^(Točno!|Da!)\s*/,'')),od,h('p',h('b','Kako znamo? '),c.zn),h('p.sl-d',h('b','Probaj kod kuće: '),c.doma));};
  const za=c=>h('article.slucaj.zatv',{id:'sl-'+c.id},h('h3','Trag'),h('p.sl-m',c.id==='zadnji_dan'?'Hell Creek':c.mj),h('p',c.trag));
  return[h('div.dosje',!R.length&&!L.length?h('div.prazno',h('p','Još se ništa čudno nije dogodilo. Drži oči otvorene.')):null,L.length>0&&h('p.uvod','Nešto se čudno događa. Ovo su tragovi:'),h('div.slucajevi',L.map(za),R.map((c,i)=>rj(c,i)).reverse()))];}
