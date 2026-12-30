// Mjerna vrpca: dva hvataljke na slici, prava udaljenost u stvarnom prostoru.
import {THREE,damp} from './jezgra.js';
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
/** koliko strogo mjerimo; postavlja se iz razine istraživača */
export const STROGO={f:1,zadnje:null};
/** cam gleda ravninu; vraća izmjerenu vrijednost kad je unutar dopuštenog odstupanja */
export function mjeri(ui,cam,plane,{a,b,cilj,tol=.09,naslov,uputa,savjet,jedinica='cm',faktor=100,dec=0,naUI}){
  tol=Math.max(.03,tol*STROGO.f);
  return new Promise(res=>{
    const box=h('div','mjera');const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');const L0=document.createElementNS(ns,'line'),L=document.createElementNS(ns,'line');L0.setAttribute('class','vrpca-sjena');L.setAttribute('class','vrpca');svg.append(L0,L);const ti=document.createElementNS(ns,'g');svg.append(ti);box.append(svg);
    const val=h('output','mjera-broj');box.append(val);const card=h('div','mjera-kartica');card.append(h('h3','',naslov),h('p','',uputa));const msg=h('p','mjera-savjet');const ok=h('button','gumb glavni','Zapiši mjeru');card.append(msg,ok);box.append(card);ui.append(box);
    const P=[a.clone(),b.clone()],el=P.map((_,i)=>{const e=h('button','hvataljka');e.setAttribute('aria-label',i?'Kraj vrpce':'Početak vrpce');e.append(h('i'));box.append(e);return e;});
    const ray=new THREE.Raycaster(),n2=new THREE.Vector2(),q=new THREE.Vector3();const scr=p=>{q.copy(p).project(cam);return[(q.x*.5+.5)*box.clientWidth,(-q.y*.5+.5)*box.clientHeight];};
    naUI?.(card);
    // hvataljke moraju početi na vidljivom mjestu, i na uskom zaslonu
    /* hvataljke uvijek ostaju u vidljivom dijelu, ne pod satom ili adresom preglednika */
    const cs=getComputedStyle(box),rub=k=>parseFloat(cs.getPropertyValue(k))||0,uz=(x,m,M)=>Math.min(Math.max(x,m),M);
    {const W=box.clientWidth,H=box.clientHeight-rub('--dolje'),kr=card.getBoundingClientRect(),bo=box.getBoundingClientRect(),strana=kr.left-bo.left>W*.38,mx=(strana?kr.left-bo.left:W)-44,my=(strana?H:kr.top-bo.top)-44;P.forEach(p=>{const s=scr(p),x=Math.min(Math.max(s[0],44),mx),y=Math.min(Math.max(s[1],100+rub('--gore')),my);if(x===s[0]&&y===s[1])return;n2.set(x/W*2-1,-(y/box.clientHeight*2-1));ray.setFromCamera(n2,cam);const t=ray.ray.intersectPlane(plane,q.clone());if(t)p.copy(t);});if(P[0].distanceTo(P[1])*faktor<cilj*.12){const s=scr(P[0]);n2.set(Math.min(s[0]+90,mx)/W*2-1,-(s[1]/box.clientHeight*2-1));ray.setFromCamera(n2,cam);const t=ray.ray.intersectPlane(plane,q.clone());if(t)P[1].copy(t);}}
    let live=true;const D=()=>P[0].distanceTo(P[1])*faktor;const draw=()=>{if(!live)return;const s=P.map(scr);s.forEach(([x,y],i)=>{el[i].style.transform=`translate(${x}px,${y}px)`;});for(const l of[L0,L]){l.setAttribute('x1',s[0][0]);l.setAttribute('y1',s[0][1]);l.setAttribute('x2',s[1][0]);l.setAttribute('y2',s[1][1]);}
      const d=D(),dx=s[1][0]-s[0][0],dy=s[1][1]-s[0][1],l=Math.hypot(dx,dy)||1,step=d>150?50:d>60?10:d>12?5:1;ti.replaceChildren();for(let v=step;v<d;v+=step){const k=v/d,x=s[0][0]+dx*k,y=s[0][1]+dy*k,w=(v/step)%2?6:10,t=document.createElementNS(ns,'line');t.setAttribute('class','crtica');t.setAttribute('x1',x-dy/l*w);t.setAttribute('y1',y+dx/l*w);t.setAttribute('x2',x+dy/l*w);t.setAttribute('y2',y-dx/l*w);ti.append(t);}
      val.textContent=d.toFixed(dec).replace('.',',')+' '+jedinica;const off=l<150?46:0;val.style.transform=`translate(${(s[0][0]+s[1][0])/2}px,${(s[0][1]+s[1][1])/2-34-off}px) translate(-50%,-50%)`;requestAnimationFrame(draw);};
    el.forEach((e,i)=>{let ox=0,oy=0;const mv=ev=>{const r=box.getBoundingClientRect(),x=uz(ev.clientX-r.left-ox,26,r.width-26),y=uz(ev.clientY-r.top-oy,rub('--gore')+26,r.height-rub('--dolje')-30);n2.set(x/r.width*2-1,-(y/r.height*2-1));ray.setFromCamera(n2,cam);const hit=ray.ray.intersectPlane(plane,q.clone());if(hit)P[i].copy(hit);msg.textContent='';};
      e.addEventListener('pointerdown',ev=>{ev.preventDefault();e.setPointerCapture(ev.pointerId);const r=box.getBoundingClientRect(),s=scr(P[i]);ox=ev.clientX-r.left-s[0];oy=ev.clientY-r.top-s[1];e.onpointermove=mv;e.classList.add('drzim');});const up=()=>{e.onpointermove=null;e.classList.remove('drzim');};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
      e.addEventListener('keydown',ev=>{const k={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[ev.key];if(!k)return;ev.preventDefault();const s=scr(P[i]);n2.set((s[0]+k[0])/box.clientWidth*2-1,-((s[1]+k[1])/box.clientHeight*2-1));ray.setFromCamera(n2,cam);const hit=ray.ray.intersectPlane(plane,q.clone());if(hit)P[i].copy(hit);});});
    let n=0;ok.onclick=()=>{const d=D(),e=(d-cilj)/cilj;if(Math.abs(e)<=tol){live=false;box.remove();STROGO.zadnje=Math.abs(e);res(d);}else{n++;msg.textContent=(e>0?'Malo previše. ':'Malo premalo. ')+(savjet||'Postavi krajeve vrpce točno na rubove.')+(n>2?` Pokušaj oko ${Math.round(cilj)} ${jedinica}.`:'');}};
    box._cilj=(x,y)=>{P[0].copy(x);P[1].copy(y);};draw();
  });
}
