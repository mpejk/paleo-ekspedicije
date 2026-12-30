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
  /** iPhone: jedan potez prema gore skupi Safarijeve trake. Pokaži ga samo dok trake smetaju; i običan dodir vodi dalje. */
  klizi(){if(!this.iphone)return()=>{};let el=null,tm=0;E.classList.add('klizi');
    const skloni=()=>{if(!el)return;const x=el;el=null;x.classList.add('ide');setTimeout(()=>x.remove(),260);};
    const ponudi=()=>{if(el||this.trake<24)return;el=h('div.povuci',{role:'button','aria-label':'Povuci prema gore za veći zaslon'},h('div',ikona('cijeli'),h('b','Povuci prema gore'),h('span','i igra je veća')),h('i',{'aria-hidden':'true'}));el.addEventListener('touchend',()=>setTimeout(skloni,scrollY>30?350:60));el.addEventListener('click',skloni);D.body.append(el);};
    const okret=()=>{clearTimeout(tm);tm=setTimeout(ponudi,700);};const mq=matchMedia('(orientation:portrait)');mq.addEventListener('change',okret);tm=setTimeout(ponudi,300);
    return()=>{clearTimeout(tm);mq.removeEventListener('change',okret);el?.remove();el=null;E.classList.remove('klizi');scrollTo(0,0);};},
  uputa(){return dijalog('Igra preko cijelog zaslona',[h('ol.zas-u',h('li',ikona('podijeli'),h('span','Dodirni ',h('b','Podijeli'),' u Safarijevoj traci ili izborniku.')),h('li',ikona('dodaj'),h('span','Odaberi ',h('b','Dodaj na početni zaslon'),'.')),h('li',ikona('cijeli'),h('span','Otvori igru s nove ikone. Trake više nema!'))),h('p','Ondje jednom upiši svoje ime i životinju.')],['Razumijem']);}
};
for(const n of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(n,()=>slus.forEach(f=>f(zaslon.aktivan)));
