// Iskra, mentorica: igrač izabere temu, pa pitanje. Odgovori su unaprijed napisani i provjereni.
// Vidi se samo ono do čega je igrač već došao.
import {h,ikona,zvuk,slicica,izmijesaj} from './ui.js';
import {TEME_I,ZNANJE,VICEVI,ZAGONETKE,CUDA} from './iskra-teme.js';
import {smije,nadjen,bio} from './podaci.js';
import {smijeVeza} from './app.js';
const IKONE=['globus','kist','zvijezda'];
export function iskra(p,app){const st=app.st,d=st.d,cuo=d.mentorPovijest||(d.mentorPovijest=[]);
  const moze=z=>smije(d,z.t,z.o,z.m?.flat(2))&&(!z.n||nadjen(d,z.n))&&(!z.c||!!d.cudno?.[z.c])&&(!z.tm.startsWith('k_')||bio(d,z.tm)),Z=ZNANJE.filter(moze),uTemi=t=>Z.filter(z=>z.tm===t),novih=t=>uTemi(t).filter(z=>!cuo.includes(z.id)).length;
  const mozeT=x=>typeof x==='string'?smije(d,x):!x[1]||typeof x[1]!=='string'||bio(d,x[1]),VIC=VICEVI.filter(mozeT).map(x=>typeof x==='string'?x:x[0]).filter(x=>smije(d,x)),ZAG=ZAGONETKE.filter(z=>smije(d,z)),CU=CUDA.filter(x=>smije(d,x)),T=TEME_I.filter(([i])=>i==='zabava'||uTemi(i).length);
  const S=h('div.isk'),lice=(i='')=>h('img.isk-l',{src:`img/iskra${i}.webp`,alt:'Iskra',width:72,height:72}),kaze=(i,...o)=>h('div.isk-b',lice(i),h('div.isk-o',o.map(x=>typeof x==='string'?h('p',x):x)));
  /* svaki je korak svoj zaslon i počinje od vrha */
  const stavi=(...k)=>{S.replaceChildren(...k.flat().filter(Boolean));const t=S.closest('.svezak-t');if(t)t.scrollTop=0;else if(S.isConnected)scrollTo(0,0);const n=S.querySelector('h1,h2');if(n&&S.isConnected){n.tabIndex=-1;n.focus({preventScroll:true});}};
  const g=(t,f,k='',i)=>h('button.gumb'+k,{type:'button',onclick:()=>{zvuk.klik();f();}},i&&ikona(i),t),natrag=(t,f)=>h('button.isk-n',{type:'button',onclick:()=>{zvuk.klik();f();}},ikona('lijevo'),t);
  const slika=([i,n,s])=>i==='iskra'?h('span.isk-f.puna',h('img',{src:'img/iskra.webp',alt:''})):IKONE.includes(s)?h('span.isk-f.isk-i',ikona(s)):h('span.isk-f'+(s==='otisak'?'.puna':''),slicica(s));
  const teme=()=>stavi(h('h1','Razgovor s Iskrom'),kaze('',cuo.length?'O čemu ćemo danas?':'Bok! Izaberi temu, pa me pitaj što te zanima. Što više istražiš, to ćemo imati više tema.'),
    h('div.isk-t',T.map(t=>{const n=t[0]==='zabava'?0:novih(t[0]),sve=t[0]!=='zabava'&&!n;return h('button',{type:'button','data-t':t[0],onclick:()=>{zvuk.klik();tema(t[0]);}},slika(t),h('span',h('b',t[1]),n?h('small',`Novo: ${n}`):sve?h('small.da',ikona('kvacica'),'Sve znaš'):h('small','Za smijeh i glavu')));})));
  const red=(z,t)=>h('button',{type:'button',onclick:()=>{zvuk.klik();pitaj(z,t);}},h('span',z.t),cuo.includes(z.id)?ikona('kvacica'):ikona('desno'));
  const tema=t=>{const x=T.find(q=>q[0]===t);if(!x)return teme();if(t==='zabava')return zabava();const L=uTemi(t);stavi(natrag('Sve teme',teme),h('h2',x[1]),h('div.isk-p',[...L.filter(z=>!cuo.includes(z.id)),...L.filter(z=>cuo.includes(z.id))].map(z=>red(z,t))));};
  const pitaj=(z,t)=>{/* katkad prvo pita igrača, a i to se može preskočiti */if(z.m&&!cuo.includes(z.id)&&cuo.length%4===2){const[q,o,r]=z.m;stavi(natrag(ime(t),()=>tema(t)),h('h2',z.t.replace('T. rex','T.\u00a0rex')),kaze('-smijeh',`Prvo reci ti meni! ${q}`),h('div.isk-p.izb',o.map((x,i)=>h('button',{type:'button',onclick:()=>{zvuk.klik();odgovor(z,t,r[i]);}},h('span',x)))),h('div.isk-d',g('Samo mi reci',()=>odgovor(z,t))));return;}odgovor(z,t);};
  const ime=t=>T.find(q=>q[0]===t)?.[1]||'Sve teme';
  const odgovor=(z,t,uvod)=>{if(!cuo.includes(z.id)){cuo.push(z.id);app.vjestina('zakljucivanje',1);}const jos=uTemi(t).filter(q=>!cuo.includes(q.id)).slice(0,3);stavi(natrag(ime(t),()=>tema(t)),h('h2',z.t.replace('T. rex','T.\u00a0rex')),kaze('',uvod&&h('p.isk-u',uvod),...z.o,z.v&&smijeVeza(z.v[0])&&h('p',h('a',{href:z.v[0]},z.v[1]))),jos.length?[h('h3','Pitaj još'),h('div.isk-p',jos.map(q=>red(q,t)))]:h('p.isk-k','O ovoj temi sad znaš sve što i ja.'),h('div.isk-d',g('Sve teme',teme,jos.length?'':'.glavni')));};
  /* ---------- vicevi i zagonetke: ne ponavljaju se dok se ne potroše ---------- */
  const spil={};const izvuci=(k,L)=>{if(!spil[k]?.length)spil[k]=izmijesaj([...L]);return spil[k].pop();};
  const dalje=()=>h('div.isk-d',g('Vic',vic,'','zvijezda'),g('Zagonetka',zag,'','pitanje'),g('Iznenadi me',cudo,'','oko'));
  const zabava=()=>stavi(natrag('Sve teme',teme),h('h2','Vicevi i zagonetke'),kaze('-smijeh','Ozbiljni paleontolozi najviše vole loše viceve. Što ćemo?'),dalje());
  const vic=()=>{const[q,a]=(s=>{const i=s.indexOf('?')+1;return[s.slice(0,i),s.slice(i).trim()];})(izvuci('v',VIC));stavi(natrag('Sve teme',teme),h('h2','Vic'),kaze('',q),h('div.isk-d',g('Ne znam! Reci.',()=>{zvuk.tocno();stavi(natrag('Sve teme',teme),h('h2','Vic'),kaze('-smijeh',q,h('p.isk-v',a)),h('h3','Još nešto?'),dalje());},'.glavni')));};
  const zag=()=>{const[q,o,z]=izvuci('z',ZAG),moj=x=>{const ok=x===o[0];ok?zvuk.tocno():zvuk.netocno();stavi(natrag('Sve teme',teme),h('h2','Zagonetka'),kaze(ok?'-smijeh':'',q,h('p.isk-v',ok?z:`Lukavo pitanje! ${z}`)),h('h3','Još nešto?'),dalje());};stavi(natrag('Sve teme',teme),h('h2','Zagonetka'),kaze('',q),h('div.isk-p.izb',izmijesaj([...o]).map(x=>h('button',{type:'button',onclick:()=>moj(x)},h('span',x)))));};
  const cudo=()=>{const c=izvuci('c',CU);stavi(natrag('Sve teme',teme),h('h2','Čudno, a istina'),kaze('-cudi',c),h('h3','Još nešto?'),dalje());};
  const t0=String(p||'').replace(/-/g,'_');T.some(t=>t[0]===t0)?tema(t0):teme();
  return{naslov:'Iskra',el:h('div.sir',S)};}
