// Priručnik paleontologa: metode naučene na terenu (s vježbom na novim podacima), kartice znanja i otkrića.
import {h,ikona,zvuk,oblik} from './ui.js';
import {METODE,radi,zna} from './metode.js';
import {razM,RAZ_IME,NAGRADE,imaNagradu,bodoviZ} from './nagrade.js';
import {ZAP,VRSTE_Z,CUVAR,zapisano,svaZap,ispitSpreman,trebaZa} from './zap-podaci.js';
import {KRAJEVI} from './krajevi.js';
import {moc,kartice,otvorena,spremna,slikaKartice,ploca} from './kartice.js';
/** dnevnik ovaj dio pokazuje tek kad u njemu ima nešto */
export const imaZnanja=(d,smije)=>smije&&(Object.keys(METODE).some(i=>zna(d,i))||kartice(d).length>0||Object.keys(ZAP).some(k=>zapisano(d,k)>0));
const zv=n=>h('span.medalja.m'+n,{role:'img','aria-label':RAZ_IME[n]},ikona('zvijezda'),h('small',RAZ_IME[n]));
const iduca=(d,i)=>NAGRADE.find(q=>q.u[0]==='m'&&q.u[1]===i&&!imaNagradu(d,q));
/** terenska bilježnica jednog kraja: zapisano se može otvoriti, a za ostalo piše samo koliko čeka */
function biljeznica(app,k,osvj){const d=app.st.d,Z=d.koraci[k],n=zapisano(d,k),S=svaZap(k),c=Z.cuv||0,i=ispitSpreman(d,k),q=NAGRADE.find(x=>x.u[0]==='c'&&x.u[1]===k&&!imaNagradu(d,x)),K=KRAJEVI.find(x=>x.id===k);const slika=v=>{const s=h('span.zap-i');s.style.setProperty('--zb',VRSTE_Z[v][1]);import('./zapazanja.js').then(m=>s.append(m.ikonaZ(v)));return s;};
  return h('details.pogl.bilj-k',{open:true},h('summary',h('span.pogl-i',ikona('knjiga')),h('span.pogl-n',h('b',`Bilježnica: ${K?.naziv||''}`),h('small',`${n} od ${S.length}`))),h('div.pogl-t',
    i>=0?h('button.gumb.glavni',{type:'button',onclick:async()=>{zvuk.klik();const{ispit}=await import('./zapazanja.js');await ispit(app,document.body,k,i);osvj();}},`Na ispit: ${CUVAR[i][2].toLowerCase()}`):c<3&&h('p.bilj-n',`Do ispita: još ${trebaZa(k,c)-n}`),
    q&&h('p.pogl-n2',h('img',{src:`img/op/${q.id}.webp`,alt:'',width:52,height:52}),h('span',`Za ispit dobiješ: ${q.n.toLowerCase()}`)),
    Object.keys(VRSTE_Z).map(v=>{const L=S.filter(x=>x[1]===v),I=L.filter(x=>Z.zap[x[0]]);return L.length&&h('div',h('h3',`${VRSTE_Z[v][2]} ${I.length}/${L.length}`),I.length>0&&h('ul.bilj',I.map(x=>h('li',h('details',h('summary',slika(v),h('span',x[2])),h('p',x[4]))))));})));}
export function znanje(app,okvir){const d=app.st.d,m=h('div.prir');
  const osvj=()=>{const M=Object.keys(METODE).filter(i=>zna(d,i)),K=kartice(d),O=otvorena(d),R=spremna(d);
    const pogl=(i,br)=>{const x=METODE[i];return h('details.pogl',{open:M.length===1},h('summary',h('span.pogl-i',ikona(x.ik)),h('span.pogl-n',h('b',`${br}. ${x.n}`),h('small',x.en)),zv(razM(d,i))),h('div.pogl-t',h('p',x.ideja),h('ol',x.kako.map(k=>h('li',k))),h('p.pogl-z',h('b','Zamka: '),x.zamka),h('p.sitno',x.tko),h('button.gumb.glavni',{type:'button',onclick:async()=>{zvuk.klik();const z=await radi(app,document.body,i);if(z)osvj();}},razM(d,i)<3?`Teži krug: ${RAZ_IME[razM(d,i)+1].toLowerCase()}`:'Vježbaj s novim podacima'),iduca(d,i)&&h('p.pogl-n2',h('img',{src:`img/op/${iduca(d,i).id}.webp`,alt:'',width:52,height:52}),h('span','Za zlato dobiješ tajnu opremu.'))));};
    m.replaceChildren(...[
      app.mozeOrmar&&(M.length>0||O.some(o=>moc(d,o.id)))&&h('a.or-v',{href:'#ormar'},h('img',{src:'img/op/robo.webp',alt:'',width:64,height:64}),h('span',h('b','Oprema'),h('small',`Bodovi znanja: ${bodoviZ(d)}`))),h('h2','Priručnik paleontologa'),M.length?h('div.pogl-l',M.map((i,n)=>pogl(i,n+1))):h('p','Prvo poglavlje dobiješ kad na terenu naučiš novu metodu.'),
      ...Object.keys(ZAP).filter(k=>zapisano(d,k)>0).map(k=>biljeznica(app,k,osvj)),
      O.length>0&&h('h2','Ploča otkrića'),O.length>0&&h('ul.otk-l',O.map(o=>h('li'+(moc(d,o.id)?'.da':''),h('b',o.p),moc(d,o.id)?h('span',o.z,h('em',ikona(o.m[2]),`${o.m[0]}: ${o.m[1]}`)):h('span',R.includes(o)?'Imaš sva tri dokaza!':`Dokazi: ${o.d.filter(k=>K.includes(k)).length} od 3`)))),
      O.length>0&&h('p',h('button.gumb',{type:'button',onclick:async()=>{zvuk.klik();const w={app,ui:document.body,zamrzni(){},govor:async()=>true};await ploca(w);osvj();}},'Otvori ploču')),
      K.length>0&&h('h2',`${K.length} ${oblik(K.length,'kartica znanja','kartice znanja','kartica znanja')}`),K.length>0&&h('div.kar-l',K.map(i=>slikaKartice(i,'div')))].filter(Boolean));};
  osvj();return{naslov:'Dnevnik',el:okvir(app,'znanje',m)};}
