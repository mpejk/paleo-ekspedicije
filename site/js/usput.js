// Govor u hodu: lik kaže rečenicu dvije preko radija, a igra se ne zaustavlja. Dodir preskače.
import {el,izraz} from './svijet.js';
import {zvuk} from './zvuk.js';
/** L: rečenice (tekst ili {t,tko,sl}); red čeka dok je igrač zauzet nečim drugim */
export function usput(w,L,{k=''}={}){L=(Array.isArray(L)?L:[L]).map(l=>typeof l==='string'?{t:l}:l);const Q=w._usput||(w._usput=[]);if(k&&Q.some(q=>q.k===k))return;L.forEach(l=>Q.push({...l,k,sc:w.lvl}));if(w._usputT)return;let e=null,ost=0,pauza=.5;
  w._usputT=setInterval(()=>{const kraj=()=>{clearInterval(w._usputT);w._usputT=null;w._usput=[];e?.remove();};if(w.gotovo)return kraj();if(e&&!e.isConnected){/* svijet se promijenio */e=null;ost=0;w._usput.length=0;}
    const miran=!w.zauzet&&!w.studio&&!w._stoji&&!w.q('.bljesak').classList.contains('pun');if(e)e.hidden=!miran;if(!miran)return;
    if(e){if((ost-=.2)<=0){e.remove();e=null;pauza=.25;}return;}if((pauza-=.2)>0)return;const l=w._usput.shift();if(!l)return kraj();
    e=el('div','usput');e.setAttribute('role','status');const i=new Image(),d=el('div');i.alt='';i.src=l.sl?`img/lik-${l.sl}.webp`:`img/iskra${izraz(l.t)}.webp`;d.append(el('b','',(l.tko||'Iskra').split(' ')[0]),el('span','',l.t));e.append(i,d);e.onclick=()=>{ost=0;};w.ui.append(e);const o=e;new ResizeObserver(()=>{if(o.offsetHeight)w.ui.style.setProperty('--us',o.offsetHeight+'px');}).observe(o);/* obavijesti stanu ispod oblačića */zvuk.ton(720,.05,.05);setTimeout(()=>zvuk.ton(980,.06,.045),70);ost=Math.max(2.8,1.5+l.t.length*.058);},200);}
