// Cijeli zaslon. iPad, Android i računalo: pravi cijeli zaslon. iPhone to stranicama ne dopušta, pa ondje igra
// ide ispod Safarijevih traka, a potpuno bez njih radi kad se otvori s početnog zaslona.
import {h,ikona,dijalog} from './ui.js';
const E=document.documentElement,D=document;let sam=false,slus=new Set();
export const zaslon={
  get samostalno(){return matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches||navigator.standalone===true;},
  get moze(){return!!(D.fullscreenEnabled||D.webkitFullscreenEnabled)&&!!(E.requestFullscreen||E.webkitRequestFullscreen);},
  get aktivan(){return!!(D.fullscreenElement||D.webkitFullscreenElement);},
  /** iPhone u Safariju: nema cijelog zaslona, ali postoji početni zaslon */
  get iphone(){return!this.moze&&!this.samostalno&&/iPhone|iPod/.test(navigator.userAgent);},
  naPromjenu(f){slus.add(f);return()=>slus.delete(f);},
  async udji(){if(!this.moze||this.aktivan||this.samostalno)return false;try{sam=true;await(E.requestFullscreen?E.requestFullscreen({navigationUI:'hide'}):E.webkitRequestFullscreen());return true;}catch{return false;}},
  async izadji(){if(!this.aktivan)return;try{await(D.exitFullscreen?D.exitFullscreen():D.webkitExitFullscreen());}catch{}},
  /** gumb u igri: uključi, isključi ili pokaži put preko početnog zaslona */
  async gumb(){if(this.moze)return this.aktivan?this.izadji():this.udji();if(this.iphone)return this.uputa();},
  /** iPhone: koliko piksela Safarijeve trake sada uzimaju igri */
  get trake(){if(window.__trake!==undefined)return window.__trake;const m=h('div',{style:'position:fixed;top:0;height:100lvh;width:1px;visibility:hidden'});D.body.append(m);const v=m.offsetHeight-innerHeight;m.remove();return v;},
  /** iPhone u Safariju. Ono što je „position: fixed” Safari odreže na rubu svojih traka i ostavi jednobojne pruge, a sadržaj stranice crta i ispod
      sata i ispod adrese. Zato je igra ovdje dio visoke stranice, veća od vidljivog dijela, a sučelje se drži unutra (--gore, --dolje).
      Jedan potez prema gore usput skupi trake. */
  klizi(igra,prikaz){if(!this.iphone)return()=>{};let el=null,tm=0,g=0,d=0;E.classList.add('klizi');const st=igra.style,mq=matchMedia('(orientation:portrait)');
    const smjesti=()=>{const u=innerHeight>innerWidth,H=u?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height),e=Math.max(0,H-innerHeight);g=u?Math.min(e,H>750?62:20):e;d=(u?e-g:e)+16;if(scrollY<g+4)scrollTo(0,g+80);
      st.top=scrollY-g+'px';st.height=g+innerHeight+d+'px';st.setProperty('--gore',g+8+'px');st.setProperty('--dolje',d+8+'px');D.body.style.minHeight=scrollY+innerHeight+d+900+'px';};
    const skloni=()=>{if(!el)return;const x=el;el=null;igra.classList.remove('potez');x.classList.add('ide');setTimeout(()=>x.remove(),260);smjesti();};
    const ponudi=()=>{if(el||this.trake<24)return;el=h('div.povuci',{role:'button','aria-label':'Povuci prema gore za veći zaslon'},h('div',ikona('cijeli'),h('b','Povuci prema gore'),h('span','i igra je veća')),h('i',{'aria-hidden':'true'}));let y0=scrollY;el.addEventListener('touchend',()=>setTimeout(skloni,Math.abs(scrollY-y0)>30?350:60));el.addEventListener('click',skloni);igra.classList.add('potez');igra.append(el);};
    const okret=()=>{clearTimeout(tm);tm=setTimeout(()=>{smjesti();ponudi();},700);};D.body.style.minHeight=innerHeight*3+'px';smjesti();
    addEventListener('scroll',smjesti,{passive:true});addEventListener('resize',smjesti);mq.addEventListener('change',okret);tm=setTimeout(ponudi,300);
    /* Safari rub iza sata boji pozadinom stranice: neka to bude boja neba koje se upravo vidi, s malo boje tla jer ista boja ide i iza adrese */
    const mali=h('canvas',{width:1,height:1}),c2=mali.getContext('2d',{willReadFrequently:true});let rb='';
    if(prikaz)prikaz.rub=cv=>{let b='';if(!el&&!igra.querySelector('.ucitavanje')){const w=cv.width,v=Math.max(1,cv.height*.05|0);c2.drawImage(cv,0,0,w,v,0,0,1,1);const q=c2.getImageData(0,0,1,1).data;c2.drawImage(cv,0,cv.height-v,w,v,0,0,1,1);const t=c2.getImageData(0,0,1,1).data;b=`rgb(${[0,1,2].map(i=>(q[i]*.7+t[i]*.3)>>2<<2).join()})`;}if(b===rb)return b?4000:500;rb=b;b?E.style.setProperty('--rub',b):E.style.removeProperty('--rub');return 1500;};
    return()=>{if(prikaz)prikaz.rub=null;E.style.removeProperty('--rub');clearTimeout(tm);removeEventListener('scroll',smjesti);removeEventListener('resize',smjesti);mq.removeEventListener('change',okret);el?.remove();el=null;igra.classList.remove('potez');for(const k of['top','height','--gore','--dolje'])st.removeProperty(k);D.body.style.minHeight='';E.classList.remove('klizi');scrollTo(0,0);};},
  uputa(){return dijalog('Igra preko cijelog zaslona',[h('ol.zas-u',h('li',ikona('podijeli'),h('span','Dodirni ',h('b','Podijeli'),' u Safarijevoj traci ili izborniku.')),h('li',ikona('dodaj'),h('span','Odaberi ',h('b','Dodaj na početni zaslon'),'.')),h('li',ikona('cijeli'),h('span','Otvori igru s nove ikone. Trake više nema!'))),h('p','Ondje jednom upiši svoje ime i životinju.')],['Razumijem']);}
};
for(const n of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(n,()=>slus.forEach(f=>f(zaslon.aktivan)));
