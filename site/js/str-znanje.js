// Priručnik paleontologa: metode naučene na terenu (s vježbom na novim podacima), kartice znanja i otkrića.
import {h,ikona,zvuk,oblik} from './ui.js';
import {METODE,radi,zna} from './metode.js';
import {razM,RAZ_IME,NAGRADE,imaNagradu,bodoviZ} from './nagrade.js';
import {moc,kartice,otvorena,spremna,slikaKartice,ploca} from './kartice.js';
/** dnevnik ovaj dio pokazuje tek kad u njemu ima nešto */
export const imaZnanja=(d,smije)=>smije&&(Object.keys(METODE).some(i=>zna(d,i))||kartice(d).length>0);
const zv=n=>h('span.medalja.m'+n,{role:'img','aria-label':RAZ_IME[n]},ikona('zvijezda'),h('small',RAZ_IME[n]));
const iduca=(d,i)=>NAGRADE.find(q=>q.u[0]==='m'&&q.u[1]===i&&!imaNagradu(d,q));
export function znanje(app,okvir){const d=app.st.d,m=h('div.prir');
  const osvj=()=>{const M=Object.keys(METODE).filter(i=>zna(d,i)),K=kartice(d),O=otvorena(d),R=spremna(d);
    const pogl=(i,br)=>{const x=METODE[i];return h('details.pogl',{open:M.length===1},h('summary',h('span.pogl-i',ikona(x.ik)),h('span.pogl-n',h('b',`${br}. ${x.n}`),h('small',x.en)),zv(razM(d,i))),h('div.pogl-t',h('p',x.ideja),h('ol',x.kako.map(k=>h('li',k))),h('p.pogl-z',h('b','Zamka: '),x.zamka),h('p.sitno',x.tko),h('button.gumb.glavni',{type:'button',onclick:async()=>{zvuk.klik();const z=await radi(app,document.body,i);if(z)osvj();}},razM(d,i)<3?`Teži krug: ${RAZ_IME[razM(d,i)+1].toLowerCase()}`:'Vježbaj s novim podacima'),iduca(d,i)&&h('p.pogl-n2',h('img',{src:`img/op/${iduca(d,i).id}.webp`,alt:'',width:52,height:52}),h('span','Za zlato dobiješ tajnu opremu.'))));};
    m.replaceChildren(...[
      app.mozeOrmar&&(M.length>0||O.some(o=>moc(d,o.id)))&&h('a.or-v',{href:'#ormar'},h('img',{src:'img/op/robo.webp',alt:'',width:64,height:64}),h('span',h('b','Oprema'),h('small',`Bodovi znanja: ${bodoviZ(d)}`))),h('h2','Priručnik paleontologa'),M.length?h('div.pogl-l',M.map((i,n)=>pogl(i,n+1))):h('p','Prvo poglavlje dobiješ kad na terenu naučiš novu metodu.'),
      O.length>0&&h('h2','Ploča otkrića'),O.length>0&&h('ul.otk-l',O.map(o=>h('li'+(moc(d,o.id)?'.da':''),h('b',o.p),moc(d,o.id)?h('span',o.z,h('em',ikona(o.m[2]),`${o.m[0]}: ${o.m[1]}`)):h('span',R.includes(o)?'Imaš sva tri dokaza!':`Dokazi: ${o.d.filter(k=>K.includes(k)).length} od 3`)))),
      O.length>0&&h('p',h('button.gumb',{type:'button',onclick:async()=>{zvuk.klik();const w={app,ui:document.body,zamrzni(){},govor:async()=>true};await ploca(w);osvj();}},'Otvori ploču')),
      K.length>0&&h('h2',`${K.length} ${oblik(K.length,'kartica znanja','kartice znanja','kartica znanja')}`),K.length>0&&h('div.kar-l',K.map(i=>slikaKartice(i,'div')))].filter(Boolean));};
  osvj();return{naslov:'Dnevnik',el:okvir(app,'znanje',m)};}
