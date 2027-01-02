// Zadatak dana: svaki dan drukčiji posao u kraju koji igrač već poznaje. Ovdje je samo izbor i poziv; posao je u dan-teren.js.
import {KRAJEVI} from './krajevi.js';
/** redni broj dana po mjesnom vremenu */
export const dan=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
/** tjedan počinje ponedjeljkom */
export const tjedan=(D=dan())=>Math.floor((D+3)/7);
export const VRSTE=['foto','koraci','oluja'];
export const poznat=(d,k)=>k.koraci.filter(([q])=>q!=='foto'&&d.koraci?.[k.id]?.[q]).length>=3;
export const rijeseno=d=>Object.keys(d.dnz||{}).length;
/** današnji zadatak: isti je za sve koji poznaju iste krajeve */
export function danas(d,D=dan()){const L=KRAJEVI.filter(k=>poznat(d,k));if(!L.length)return null;return{D,v:VRSTE[D%3],k:L[(D+Math.floor(D/3))%L.length],gotov:!!d.dnz?.[D]};}
/* godina stare fotografije i bilježnice: tada su u tim krajevima doista kopale velike ekspedicije */
export const GODINA={k_gobi:1923,k_alberta:1913,k_morrison:1909,k_kemkem:1948,k_patagonija:1997,k_solnhofen:1861,k_yukon:1966,k_krapina:1899};
export const ZOVE={
 foto:g=>[{t:`Našli smo fotografiju iz ${g}. Na njoj je iskop koji više nitko ne zna naći!`},{t:'Usporedi sliku s krajolikom i nađi ga. Dolaziš?'}],
 koraci:g=>[{t:`Imam staru bilježnicu iz ${g}. U njoj je put do zaboravljenog iskopa!`},{t:'Zapisani su samo smjerovi i koraci. Trebam nekoga s kompasom. Dolaziš?'}],
 oluja:()=>[{t:'Stiže oluja, a četiri kosti leže otkrivene!'},{t:'Trebaju ceradu prije prve kiše. Dolaziš?'}]};
