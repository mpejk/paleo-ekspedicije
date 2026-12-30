// Prava karta: slika reljefa s imenima na točnim koordinatama, mjerilom, sjeverom i ravnalom za udaljenosti.
import {h,br,zvuk} from './ui.js';
const R=6371,rad=Math.PI/180;
export const km=(a,b,c,d)=>{const p=(c-a)*rad/2,q=(d-b)*rad/2,s=Math.sin(p)**2+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin(q)**2;return 2*R*Math.asin(Math.sqrt(s));};
export const okruglo=x=>x<10?br(x,1):x<100?String(Math.round(x)):br(Math.round(x/10)*10);
let _k;export const karte=()=>_k||(_k=fetch('data/karte.json').then(r=>r.json()).then(d=>Object.fromEntries(d.mjesta.map(m=>[m.id,m]))));
export const koord=(la,lo)=>`${br(Math.abs(la),2)}° ${la<0?'j.':'s.'} š., ${br(Math.abs(lo),2)}° ${lo<0?'z.':'i.'} d.`;
/** karta({src,g:[z,i,j,s],m:[[ime,šir,duž,vrsta]],pin,alt,ravnalo}) ; vrsta 1 grad, 4 grad s natpisom slijeva, 2 područje, 5 duboko more, 3 mjesto ekspedicije */
export function karta({src,g,m=[],pin=null,alt='',ravnalo=true,n=''}){const[w,e,s,nn]=g,X=lo=>(lo-w)/(e-w)*100,Y=la=>(nn-la)/(nn-s)*100,sir=(e-w)*111.32*Math.cos((s+nn)/2*rad);
  const pl=h('div.karta-pl',h('img',{src,alt,loading:'lazy',decoding:'async'}));for(const[t,la,lo,v]of m){const x=X(lo);pl.append(h(`span.kt.v${v===4?1:v===5?'2.sv':v}`+(x>78||v===4?'.li':''),{style:`left:${x}%;top:${Y(la)}%`},t));}
  if(pin){const[la,lo,t,r]=pin;if(r){const q=r/sir*200;pl.append(h('span.krug',{style:`left:${X(lo)}%;top:${Y(la)}%;width:${q}%`}));}pl.append(h('span.zas'+(X(lo)>62?'.li':''),{style:`left:${X(lo)}%;top:${Y(la)}%`},h('b',t)));}
  const kor=[1,2,5,10,20,50,100,200,500,1000].filter(k=>k/sir<.3).pop()||1;pl.append(h('span.mjerilo',{style:`width:${kor/sir*100}%`,'aria-label':`Mjerilo: ${kor} kilometara`},h('i',`${kor} km`)),h('span.sjever',{'aria-label':'Sjever je gore'},'S'));
  const el=h('figure.karta',n&&h('figcaption',n),pl);let on=false,t=[],zn=[];const cisti=()=>{zn.forEach(z=>z.remove());zn=[];t=[];};
  if(ravnalo){const b=h('button.gumb.ravnalo',{type:'button','aria-pressed':'false'},'Izmjeri udaljenost'),iz=h('output.sitno',{'aria-live':'polite'});b.onclick=()=>{on=!on;zvuk.klik();b.setAttribute('aria-pressed',String(on));pl.classList.toggle('mjeri',on);cisti();iz.textContent=on?'Dodirni dva mjesta na karti.':'';b.textContent=on?'Spremi ravnalo':'Izmjeri udaljenost';};
    pl.addEventListener('click',ev=>{if(!on)return;ev.preventDefault();ev.stopPropagation();const q=pl.getBoundingClientRect(),x=(ev.clientX-q.left)/q.width*100,y=(ev.clientY-q.top)/q.height*100;if(t.length===2)cisti();t.push([nn-y/100*(nn-s),w+x/100*(e-w),x,y]);const d=h('i.rt',{style:`left:${x}%;top:${y}%`});pl.append(d);zn.push(d);zvuk.klik();if(t.length===2){const[a,c]=t,D=km(a[0],a[1],c[0],c[1]),dx=(c[2]-a[2])*q.width/100,dy=(c[3]-a[3])*q.height/100;const l=h('i.crta',{style:`left:${a[2]}%;top:${a[3]}%;width:${Math.hypot(dx,dy)/q.width*100}%;transform:rotate(${Math.atan2(dy,dx)}rad)`}),v=h('b.kmo',{style:`left:${(a[2]+c[2])/2}%;top:${(a[3]+c[3])/2}%`},`${okruglo(D)} km`);pl.append(l,v);zn.push(l,v);iz.textContent=`Zračna udaljenost je ${okruglo(D)} km. Pješice bi hodao najmanje ${br(Math.max(1,Math.round(D/4)))} h.`;}else iz.textContent='Sad dodirni drugo mjesto.';},true);
    el.append(h('div.rav-r',b,iz));}
  el.pl=pl;el.X=X;el.Y=Y;return el;}
/** globus s putem od Zagreba do ekspedicije */
export function globusPut(m){const[ax,ay,bx,by,k]=m.globus;return h('figure.gl-put',h('div',h('img',{src:`img/karte/${m.id}-svijet.webp`,alt:`Globus: ${m.drzava}, ${okruglo(k)} kilometara od Zagreba`,width:620,height:620}),k>400&&h('span.zas.mali',{style:`left:${ax}%;top:${ay}%`},h('b','Zagreb')),h('span.zas'+(bx>62?'.li':''),{style:`left:${bx}%;top:${by}%`},h('b',m.ime||m.drzava))));}
