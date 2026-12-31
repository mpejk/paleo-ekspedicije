// Medalja na kraju utrke ili života u prošlosti: bronca, srebro, zlato i dva gumba.
import {el,ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
import {RAZ_IME} from './nagrade.js';
/** vraća 1 za glavni gumb, 0 za drugi */
export async function medalja(w,{med,naslov,redak,tekst='',da='Još jednom',ne='Dosta za sad'}){const p=el('div','nova-k utr-k'),m=el('div','utr-m m'+med),r=el('div','red'),b1=el('button','gumb',ne),b2=el('button','gumb glavni',da);p.setAttribute('role','dialog');m.append(ikona('zvijezda'));b1.type=b2.type='button';r.append(b1,b2);p.append(el('b','nova-k-n',naslov||`${RAZ_IME[med]}!`),m,el('h3','',redak),el('p','',tekst),r);w.ui.append(p);zvuk.nalaz();b2.focus({preventScroll:true});const q=await new Promise(res=>{b1.onclick=()=>res(0);b2.onclick=()=>res(1);});zvuk.klik();p.remove();return q;}
