// Sve ekspedicije na jednom mjestu: četiri osnovne i novi krajevi.
import {EKSPEDICIJE} from './podaci.js';
import {KRAJEVI} from './krajevi.js';
export const SVE=[...EKSPEDICIJE,...KRAJEVI];
export const eksp=id=>SVE.find(e=>e.id===id);
export const jeKraj=id=>KRAJEVI.some(k=>k.id===id);
