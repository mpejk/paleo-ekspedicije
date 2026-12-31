// Male pomoćne funkcije za sučelje.
import {ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
export {ikona,zvuk};
/** h('div.klasa#id',{atributi},djeca...) — sve se umeće kao tekst, nikad kao HTML */
export function h(t,a,...k){const m=t.split(/(?=[.#])/),e=document.createElement(m[0]);for(const x of m.slice(1))x[0]==='.'?e.classList.add(x.slice(1)):e.id=x.slice(1);
  if(a&&(typeof a!=='object'||a instanceof Node||Array.isArray(a))){k.unshift(a);a=null;}
  for(const n in a||{}){const v=a[n];if(v==null||v===false)continue;if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else if(n==='style')e.style.cssText=v;else if(n in e&&typeof v!=='string')e[n]=v;else e.setAttribute(n,v===true?'':v);}
  const add=x=>{if(x==null||x===false)return;Array.isArray(x)?x.forEach(add):e.append(x);};k.forEach(add);if(m[0]==='form')obrazac(e);return e;}
/** obrazac radi i ondje gdje preglednik ne dopušta pravo slanje (okvir bez allow-forms) */
export function obrazac(f){const salji=ev=>{ev.preventDefault();if(f.reportValidity&&!f.reportValidity())return;f.dispatchEvent(new Event('submit',{cancelable:true}));};f.addEventListener('click',ev=>{const b=ev.target.closest?.('button,input');if(b&&f.contains(b)&&b.type==='submit')salji(ev);});f.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing&&ev.target.tagName==='INPUT')salji(ev);});}
/** slika koju smijemo čitati i slati na grafičku karticu bez obzira na podrijetlo stranice */
export const bitmapa=async u=>createImageBitmap(await(await fetch(u)).blob(),{colorSpaceConversion:'none'});
export const svg=(s,a={})=>{const d=document.createElement('div');d.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${s}</svg>`;const e=d.firstChild;for(const n in a)e.setAttribute(n,a[n]);return e;};
export const put=(a,b)=>'#'+a+(b?'-'+String(b).replace(/_/g,'-'):'');
export const slicica=(id,alt='')=>{if(id==='otisak'){const s=svg('<path fill="#a08b62" d="M0 0h200v150H0z"/><g fill="#7a673f"><path d="M100 128c-15 0-21-12-17-26l-34-46c-4-8 2-14 9-9l37 34-2-60c1-13 13-13 14 0l1 60 34-35c7-6 14 1 9 9l-32 47c4 14-4 26-19 26Z"/></g>',{viewBox:'0 0 200 150'});s.style.cssText='width:100%;height:100%';return s;}const i=h('img',{src:`img/z/${id}.webp`,alt,loading:'lazy',decoding:'async'});return i;};
export const slusaj=(t,l='en-GB',txt='Čuj na engleskom')=>{const b=h('button.slusaj',{type:'button',onclick:()=>zvuk.reci(t,l)},ikona('zvuk'),txt);return b;};
/** odlomak koji prvo pokaže samo početak; ostatak se otvori dodirom */
export function vise(t,n=1){const R=(Array.isArray(t)?t.join(' '):String(t||'')).replace(/([.!?”])\s+(?=[A-ZČĆŽŠĐ„])/g,'$1\u0001').split('\u0001'),p=h('p',R.slice(0,n).join(' ')),ost=R.slice(n).join(' ');if(ost.length<12){if(ost)p.append(' '+ost);return p;}const b=h('button.vise',{type:'button','aria-expanded':'false',onclick:()=>{b.replaceWith(ost);}},'Više');p.append(' ',b);return p;}
let _p;export function poruka(t,ms=3600){_p?.remove();const e=_p=h('div.poruka',{role:'status'},t,h('button.iks',{type:'button','aria-label':'Zatvori obavijest',onclick:()=>e.remove()}));(document.querySelector('dialog[open]')||document.body).append(e);setTimeout(()=>e.remove(),ms);}
/** dijalog; vraća redni broj gumba ili -1 */
/** provjeri(i) može vratiti poruku: tada prozor ostaje otvoren i ništa upisano ne nestaje */
export function dijalog(naslov,tekst,gumbi=['U redu'],provjeri=null){return new Promise(res=>{let fali=null;const d=h('dialog',h('h2',naslov),...(Array.isArray(tekst)?tekst:[h('p',tekst)]),h('div.red',gumbi.map((g,i)=>h('button.gumb'+(i===gumbi.length-1?'.glavni':''),{type:'button',onclick:()=>{const m=provjeri?.(i);if(m){if(!fali)d.lastChild.before(fali=h('p.fali',{role:'alert'}));fali.textContent=m;fali.scrollIntoView?.({block:'nearest'});return;}d._r=i;d.close();}},g))));d._r=-1;d.addEventListener('close',()=>{d.remove();res(d._r);});document.body.append(d);d.showModal();});}
/** izbor jedne od nekoliko radnji: gumbi jedan ispod drugog, prvi je glavni. Vraća redni broj ili -1. */
export function izbor(naslov,tekst,stavke,kl=''){return new Promise(res=>{const d=h('dialog.izbor-d'+(kl?'.'+kl:''),h('h2',naslov),tekst&&(typeof tekst==='string'?h('p',tekst):tekst),h('div.stup-g',stavke.map(([t,ik,p],i)=>h('button.gumb'+(i?'':'.glavni'),{type:'button',onclick:()=>{zvuk.klik();d._r=i;d.close();}},ik&&ikona(ik),h('span',t,p&&h('small',p))))));d._r=-1;d.addEventListener('close',()=>{d.remove();res(d._r);});document.body.append(d);d.showModal();});}
export const br=(x,d=0)=>Number(x).toLocaleString('hr-HR',{minimumFractionDigits:d,maximumFractionDigits:d});
export const datum=t=>new Date(t).toLocaleDateString('hr-HR',{day:'numeric',month:'long',year:'numeric'});
/** hrvatski oblik uz broj: 1 otisak, 2 otiska, 5 otisaka */
export const oblik=(n,a,b,c)=>{const d=n%10,e=n%100;return d===1&&e!==11?a:d>1&&d<5&&(e<12||e>14)?b:c;};
export {izmijesaj} from './ikone.js';
