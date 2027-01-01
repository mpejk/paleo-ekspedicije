// Vaga dokaza: svaki dokaz igrač sam stavi na stranu na koju mu se čini da vuče. Nema pogrešnog odgovora, jer se o tome spore i znanstvenici.
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
import {stilK} from './kem-stil.js';
import {mirno} from './trenutak.js';
/* 1 ronilac, 2 ne zna se, 3 čaplja */
export const DOKAZI={a:['Zubi','U rijeci je gotovo pola zuba njegovih.'],rep:['Rep','Gura vodu kao veslo.'],plut:['Plutanje','Model stalno izranja.'],kost:['Kosti','Teške su kao u pingvina.'],rib:['Lov','Stoji u plićaku i čeka ribu.']};
const STR={1:['Ronilac','kem-ron'],3:['Čaplja','kem-cap']};
const nagib=V=>{let n=0;for(const k in V)n+=V[k]===3?1:V[k]===1?-1:0;return n;};
export async function vaga(w,Z,id){await stilK;const V=Z.vag||(Z.vag={}),[ime,tx]=DOKAZI[id];w.zamrzni(true);const p=el('div','kem-v'),n=el('p','kem-vt',`Na koju stranu vuče ovaj dokaz?`),M=el('div','kem-vm'),gr=el('div','kem-vg'),k=el('div','kem-vk');p.setAttribute('role','dialog');p.setAttribute('aria-label','Vaga dokaza');k.append(el('b','',ime),el('span','',tx));
  const pl={};let gotovo=false,res;const kr=new Promise(r=>{res=r;});const nag=d=>{const s=Math.max(-3,Math.min(3,nagib(V)+d))*2.6;gr.style.setProperty('--n',s.toFixed(1)+'deg');gr.style.setProperty('--h',(Math.tan(s*Math.PI/180)*gr.offsetWidth/4).toFixed(1)+'px');};
  for(const s of[1,3]){const b=el('button','kem-vp'),i=new Image(),t=el('span','kem-vz');b.type='button';i.src=`img/${STR[s][1]}.webp`;i.alt='';for(const q in V)if(V[q]===s&&q!==id)t.append(el('i','',DOKAZI[q][0]));b.append(i,el('b','',STR[s][0]),t);b.onclick=()=>stavi(s);pl[s]=b;gr.append(b);}
  const ne=el('button','gumb','Ne znam još');ne.type='button';ne.onclick=()=>stavi(2);M.append(gr);p.append(n,M,k,ne);w.ui.append(p);delete V[id];nag(0);requestAnimationFrame(()=>nag(0));
  function stavi(s){if(gotovo)return;gotovo=true;V[id]=s;w.app.st.spremi();zvuk.udar?.();const c=(s===2?ne:pl[s]).getBoundingClientRect(),a=k.getBoundingClientRect();k.style.transition=mirno()?'none':'transform .45s cubic-bezier(.3,0,.3,1),opacity .3s .35s';k.style.transform=`translate(${c.left+c.width/2-a.left-a.width/2}px,${c.top+c.height*.5-a.top-a.height/2}px) scale(.5)`;k.style.opacity='0';if(s!==2)setTimeout(()=>{pl[s].lastChild.append(el('i','nov',ime));nag(0);zvuk.dubok?.(.3,120);},430);n.textContent=s===2?'I to je pošten odgovor.':'Zapisano!';setTimeout(()=>res(s),1700);}
  /* karticu se može i povući */let x0=0,y0=0,on=false;k.onpointerdown=e=>{if(gotovo)return;on=true;x0=e.clientX;y0=e.clientY;k.setPointerCapture?.(e.pointerId);k.style.transition='none';};k.onpointermove=e=>{if(!on||gotovo)return;const dx=e.clientX-x0,dy=e.clientY-y0;k.style.transform=`translate(${dx}px,${dy}px) rotate(${(dx*.03).toFixed(1)}deg)`;nag(Math.max(-1,Math.min(1,dx/150)));};k.onpointerup=k.onpointercancel=e=>{if(!on||gotovo)return;on=false;const q=Object.entries(pl).find(([,b])=>{const r=b.getBoundingClientRect();return e.clientX>r.left-12&&e.clientX<r.right+12&&e.clientY>r.top-20&&e.clientY<r.bottom+20;});if(q)return stavi(+q[0]);k.style.transition='transform .25s';k.style.transform='';nag(0);};
  const r=await kr;p.remove();w.zamrzni(false);w.app.vjestina('zakljucivanje',1);return r;}
/** koliko je dokaza na kojoj strani */
export const zbroj=Z=>{const V=Object.values(Z.vag||{});return{ron:V.filter(v=>v===1).length,cap:V.filter(v=>v===3).length,n:V.length};};
