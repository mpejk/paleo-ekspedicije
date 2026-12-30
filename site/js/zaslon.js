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
  uputa(){return dijalog('Igra preko cijelog zaslona',[h('ol.zas-u',h('li',ikona('podijeli'),h('span','Dodirni ',h('b','Podijeli'),' u Safarijevoj traci ili izborniku.')),h('li',ikona('dodaj'),h('span','Odaberi ',h('b','Dodaj na početni zaslon'),'.')),h('li',ikona('cijeli'),h('span','Otvori igru s nove ikone. Trake više nema!'))),h('p','Ondje jednom upiši svoje ime i životinju.')],['Razumijem']);}
};
for(const n of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(n,()=>slus.forEach(f=>f(zaslon.aktivan)));
