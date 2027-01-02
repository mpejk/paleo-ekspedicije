// U kojoj je 3D datoteci koji predmet i kakav mu materijal pristaje.
import {GDJE_K} from './krajevi.js';
export const GDJE={kosti:['kraljezak_titanoboa','kraljezak_anakonda','zub_megalodon','zub_trex'],'trex-kostur':['glava','bedrenaD','rukaD','stopaloD','zdjelica'],stijene:['amonit','rudist','nerinea','jezinac','trilobit','numulit','konkrecija'],'sitno-istra':['stromatolit','pukotine','riplovi'],'sitno-hellcreek':['riblja_ljuska','zub_raze','kraljezak_champsosaura'],'sitno-cerrejon':['list_grickan','list_mahunarke','ugljen'],'sitno-more':['usna_kost','zub_chubutensis','rebro_ugriz'],...GDJE_K};
export const datoteka=id=>Object.keys(GDJE).find(k=>GDJE[k].includes(id));
export const MAT={kosti:{scale:2,bump:.2,cell:.1},'trex-kostur':{scale:2.2,bump:.28,cell:.1},stijene:{scale:4,bump:.12,cell:0},sitno:{scale:4,bump:.10,cell:0}};
export const materijal=f=>MAT[/^(sitno|rijetko)/.test(f)?'sitno':f];
/** zubi stoje šiljkom prema gore, osim plosnatog zuba raže */
export const naopako=id=>id.startsWith('zub')&&!['zub_raze','zub_plucasice'].includes(id);
/** plosnati predmeti gledaju se odozgo */
export const odozgo=id=>['numulit','trilobit','jezinac','pukotine','riplovi','riblja_ljuska','zub_raze','list_grickan','list_mahunarke','gnijezdo','ljuska_jajeta','list_ginka','zub_plucasice','jaje_zametak','otisak_koze','kukuljice','list_vodene_biljke','otisak_kemkem','ploca_krokodila','ljuska_titanosaur','gnijezdo_titanosaur','koza_zametka','celjust_zametka','kamencici_zeluca','otisak_ptice','sakokoma','riba_ploca','amonit_ploca','dendrit','trag_potkovnjaka','praptica','pero','kozica','vilin_konjic','lumbrikarija','potkovnjak','meduza','ramforinh','gnijezdo_tekunice','mamutic_led','krilca_kornjasa','vucic','ognjiste','kandze_orla','strugalo_krapina'].includes(id);
