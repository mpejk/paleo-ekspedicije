// Prvo pogodi, pa provjeri: igrač kaže što misli prije dokaza, a poslije smije ostati pri svojem ili promijeniti mišljenje.
// Prva misao nikad nije „kriva”, a nagrada je ista za oba puta.
import {el,izmijesaj} from './ikone.js';
import {zvuk} from './zvuk.js';
import './trenutak.js';/* isti css */
const M=(w,k)=>{const d=w.app.st.d;return(d.misli||(d.misli={}))[k]||(d.misli[k]={});};
/** je li ovo mjesto već prošlo prvu misao */
export const imaMisao=(w,k)=>w.app.st.d.misli?.[k]?.a!=null;
function ploca(w,{t,o,sl,uz,moja,gore},na){w.zamrzni(true);return new Promise(res=>{const p=el('div','pitanje misao'+(sl?' sl':''));p.setAttribute('role','dialog');if(gore)p.append(el('p','misao-g',gore));p.append(el('p','pitanje-t',t));const g=el('div','pitanje-o'),f=el('div','pitanje-z');f.setAttribute('role','status');if(uz)f.textContent=uz;const t0=performance.now(),B=[];
  for(const i of izmijesaj(o.map((_,i)=>i))){const b=el('button','odgovor');b.type='button';if(sl){const im=new Image();im.src=sl[i];im.alt='';b.append(im);}b.append(el('span','',o[i]));if(moja===i)b.append(el('em','','tvoja prva misao'));b.onclick=e=>{if(b.disabled||(e.isTrusted&&performance.now()-t0<280))return;na(i,{p,g,f,b,B,kraj(tekst){B.forEach(q=>{q.disabled=true;if(q!==b)q.remove();});b.classList.add('mis');f.textContent=tekst;const d=el('button','gumb glavni','Dalje');d.type='button';d.onclick=()=>{zvuk.klik();p.remove();w.zamrzni(false);res(i);};f.append(d);d.focus({preventScroll:true});}});};B.push(b);g.append(b);}
  p.append(g,f);w.ui.append(p);});}
/** prije dokaza. o = odgovori, sl = slike uz njih. Ako je misao već zapisana, samo je vrati */
export async function prvo(w,k,{t,o,sl,uz='Nema krivog odgovora. Što ti misliš?',hvala='Zapisano! Sad potražimo dokaz.'}){const m=M(w,k);if(m.a!=null)return+m.a;return ploca(w,{t,o,sl,uz},(i,{kraj})=>{zvuk.klik();m.a=String(i);w.app.st.spremi();kraj(hvala);});}
/** poslije dokaza. tocno = što dokaz kaže, dokaz = jedna kratka rečenica o tome što smo vidjeli. U dnevnik ode i prva misao i dokaz. */
export async function opet(w,k,{t,o,sl,tocno=0,dokaz}){const m=M(w,k),a=m.a==null?null:+m.a;const i=await ploca(w,{t,o,sl,moja:a,gore:'Dokaz: '+dokaz},(i,{kraj,f,b})=>{if(i!==tocno){/* dokaz još nije uvjerio: bez crvenog, samo ga pogledaj opet */zvuk.klik();b.disabled=true;b.classList.add('blijedo');f.textContent=a===i?'To je tvoja prva misao. Slaže li se s dokazom gore?':'Pogledaj dokaz još jednom. Što on kaže?';return;}zvuk.tocno();kraj(a==null||a===i?'I dokaz se slaže s tobom! Sad to više nije samo ideja.':'Dokaz te uvjerio. Tako radi znanost!');});
  if(m.b==null){m.b=String(i);w.app.vjestina('zakljucivanje',3);const d=w.app.st.d,id='misao_'+k;if(!d.zapisi.some(z=>z.id===id))d.zapisi.push({id,tip:'biljeska',kad:Date.now(),t:a==null?`${t} ${o[i]}. Dokaz: ${dokaz}`:a===i?`${t} Moja prva misao: ${o[a]}. Dokaz ju je potvrdio: ${dokaz}`:`${t} Moja prva misao: ${o[a]}. Onda sam vidio dokaz: ${dokaz} Zato sad mislim: ${o[i]}.`.replace('sam vidio',d.izgled?.lik==='z'?'sam vidjela':'sam vidio')});w.app.st.spremi();}return a!==i;}
