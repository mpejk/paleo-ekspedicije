// Ocjena snimaka: tri stvari koje ima dobra fotografija životinje. Bez 3D-a, da je mogu čitati i obične stranice.
import {NALAZI} from './podaci.js';
import {TREN_K,VRSTE_K} from './krajevi.js';
/** t: što se dogodilo na snimci, h: što treba pričekati */
export const TREN={
  teropod:{t:'Gleda ravno u tebe',h:'Priđi mu blizu i pričekaj da te pogleda.'},
  sauropod:{t:'Spustio je vrat i jede',h:'Pričekaj da spusti vrat i jede.'},
  pterosaur:{t:'Jedri raširenih krila',h:'Pričekaj da prestane mahati krilima.'},
  trex:{t:'Otvorio je čeljusti',h:'Pričekaj da otvori čeljusti. Ako smiješ.'},
  edmontosaurus:{t:'Uhvaćen usred posla',h:'Pričekaj da jede ili da potrči.'},
  triceratops:{t:'Uhvaćen usred posla',h:'Pričekaj da jede ili da potrči.'},
  krokodil:{t:'Vreba nepomično',h:'Pričekaj da se umiri i vreba.'},
  kornjaca:{t:'Pliva',h:'Pričekaj da zapliva.'},
  titanoboa:{t:'Podigla je glavu iz vode',h:'Pričekaj da podigne glavu iz vode.'},
  kit:{t:'Mladunče i odrasli zajedno',h:'Uhvati mladunče i odraslog zajedno.'},
  morska_kornjaca:{t:'Pliva ravno prema tebi',h:'Pričekaj da okrene glavu prema tebi.'},
  megalodon:{t:'Prošao je tik uz tebe',h:'Pričekaj da ti priđe sasvim blizu.'}};
Object.assign(TREN,TREN_K);
export const VRSTE_SNIMKI=Object.keys(TREN);
/** ocjena 0–3; starije snimke bez ocjene vrijede kao jedna */
export const ocj=z=>z.oc??1;
/** najbolja snimka neke vrste (kod iste ocjene novija) */
export const najbolja=(d,id)=>(d.zapisi||[]).filter(z=>z.tip==='foto'&&z.vrsta===id).sort((a,b)=>ocj(b)-ocj(a)||b.kad-a.kad)[0]||null;
/** dnevnik čuva deset najboljih snimki svake vrste: vraća one koje su viška (najslabije pa najstarije; savršene ostaju do dvadeset) */
export const NAJ_VRSTE=10;
export function viska(d,vrsta,nova){const L=(d.zapisi||[]).filter(z=>z.tip==='foto'&&z.vrsta===vrsta&&z.id!==nova).sort((a,b)=>ocj(a)-ocj(b)||a.kad-b.kad),V=[];while(L.length+1>NAJ_VRSTE&&L.length&&(ocj(L[0])<3||L.length+1>2*NAJ_VRSTE))V.push(L.shift());return V;}
export const savrsene=d=>VRSTE_SNIMKI.filter(id=>ocj(najbolja(d,id)||{oc:0})===3).length;
/** sljedeća vrsta kojoj nedostaje savršena snimka: ona kojoj fali najmanje */
export const zaBolju=d=>VRSTE_SNIMKI.map(id=>[id,najbolja(d,id)]).filter(([,z])=>z&&ocj(z)<3).sort((a,b)=>ocj(b[1])-ocj(a[1]))[0]?.[0]||null;
/** svijet u kojem vrsta živi: po tri u svakom */
export const svijetVrste=id=>VRSTE_K.find(v=>v.id===id)?.eksp||['istra','hellcreek','cerrejon','more'][VRSTE_SNIMKI.indexOf(id)/3|0];
export const imeVrste=id=>NALAZI[id]?.naziv||id;
