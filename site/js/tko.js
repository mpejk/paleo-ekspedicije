// Ime na natpisu: tko je našao izložak i tko je pomogao. Ime igrača ostaje u njegovu dnevniku, ovdje se samo ispisuje.
import {NALAZ_EKSP} from './podaci.js';
import {igraci} from './igraci.js';
const I=['Iskra Kremen','z'],B=['Bolor Ganbat','z'],T=['Tom Whitford','m'],L=['jedan lisičić','m'];
/* tko je zaista bio ondje i pomogao. Što nije na popisu, igrač je našao sam. */
const POMOC={otisak_teropod:[I],bedrena_trex:[I],kostur_trex:[I],oklop_kornjaca:[I],kraljezak_titanoboa:[I],zub_megalodon:[I],lubanja_protoceratops:[B],gnijezdo:[B],kandza_velociraptor:[B],podlaktica_velociraptor:[B],kostur_protoceratops:[B],
 lubanja_centrosaurus:[T],rog_centrosaurus:[T],lubanja_parasaurolophus:[T],batina_euoplocephalus:[T],zub_gorgosaurus:[T,L],kostur_parasaurolophus:[T]};
/* nalazi do kojih vodi pas */
const PAS={istra:['stromatolit','pukotine','riplovi'],hellcreek:['riblja_ljuska','zub_raze','kraljezak_champsosaura'],cerrejon:['list_grickan','list_mahunarke','ugljen']};
/* glagol prema onome što je igrač stvarno napravio: [on, ona] */
const RADNJA={amonit:['Iz kamena izvadio','Iz kamena izvadila'],trilobit:['Iz kamena izvadio','Iz kamena izvadila'],kostur_trex:['Sastavio','Sastavila'],podlaktica_velociraptor:['Vratio','Vratila'],kostur_protoceratops:['Iskopao i sastavio','Iskopala i sastavila'],kostur_parasaurolophus:['Iskopao i sastavio','Iskopala i sastavila']};
const pasPomogao=(d,id)=>{const e=Object.keys(PAS).find(k=>PAS[k].includes(id)),n=d.nalazi?.find(n=>n.id===id),z=d.koraci?.[e]?.skrPas?.[id];if(!e||!d.pas?.ime||!n)return false;return z!=null?!!z:!(d.pas.od>n.kad);};
/** „Našla: Ime. Pomogli: Bolor Ganbat i pas.” ili prazno ako izložak igrač nije našao */
export function tkoJeNasao(d,id){if(id==='bedrenaD')id='bedrena_trex';/* ista kost pod imenom iz kostura */if(!id.startsWith('kostur_')&&!d.nalazi?.some(n=>n.id===id)||!NALAZ_EKSP[id]&&!POMOC[id]&&!RADNJA[id])return'';const ime=igraci.akt?.ime||d.ime||d.lab||'';if(!ime)return'';const z=d.izgled?.lik==='z'?1:0,P=[...(POMOC[id]||[])];if(pasPomogao(d,id))P.push([`pas ${d.pas.ime}`,'m']);
  const gl=(RADNJA[id]||['Našao','Našla'])[z],im=P.map(p=>p[0]);return`${gl}: ${ime}${P.length?`. ${P.length>1?'Pomogli':P[0][1]==='z'?'Pomogla':'Pomogao'}: ${im.length>1?im.slice(0,-1).join(', ')+' i '+im.at(-1):im[0]}`:''}`;}
