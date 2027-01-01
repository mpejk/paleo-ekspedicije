// Veliko iskapanje: u svakom kraju čeka jedan cijeli kostur. Ovdje su mjesta, slojevi i kratki tekstovi.
export const VELIKO={
k_gobi:{vrsta:'protoceratops',nalaz:'kostur_protoceratops',ime:'protoceratops',koga:'protoceratopsa',mj:[13,25],kut:.35,A:3.3,B:2.5,hum:.95,kosti:'#fff0d2',trag:[14,62],lik:['Bolor Ganbat','bolor'],
 boje:['#cf7a4c','#b85c36','#dd9a68','#9c4a2c'],slojevi:[['crveni pijesak','#c96f45'],['svijetli pijesak','#e0a873'],['crvena glina','#a04a2c']],biljeg:['bijela kora','#f4ead6'],dno:['tvrdi pješčenjak','#96482b'],
 zove:'Našao se komad kosti dug kao prst. Nije sam!',izvor:'To nije jedna kost. Ovo je cijeli kostur!',
 glava:'Stiže pješčana oluja',godine:8,velicina:'Ovce krede',
 prica:['Neki su protoceratopsi nađeni uspravni, kao da su se pokušali iskopati. Zatrpala ih je dina koja se urušila.','Nađeni su i cijeli mladunci, pa znamo kako je rastao ovratnik.'],
 lom:'Lubanja je pukla pod teškim pijeskom. Složi je!',rebro:'Zaraslo rebro! Životinja je preživjela jak udarac.',natpis:'Protoceratops andrewsi'},
k_alberta:{vrsta:'parasaurolophus',nalaz:'kostur_parasaurolophus',ime:'parasaurolof',koga:'parasaurolofa',mj:[70,40],kut:-.5,A:11.8,B:5.8,hum:1.35,kosti:'#ffe9c4',trag:[28,66],lik:['Tom Whitford','tom'],
 boje:['#b3a488','#8d8069','#a08f72','#6f6453'],slojevi:[['riječni pijesak','#cbb78f'],['siva glina','#9a9384'],['smeđi pješčenjak','#a3814f']],biljeg:['bijeli pepeo','#f3f0e6'],dno:['siva glina','#6d6253'],
 zove:'Bujica je isprala komad kosti dug kao ruka. Odakle je došao?',izvor:'Ovo je cijeli kostur! Velik je kao autobus.',
 glava:'Stiže oluja s tučom',godine:9,velicina:'Div s trubom',
 prica:['Prvi parasaurolof na svijetu nađen je baš u ovom kraju 1920. Nedostajali su mu potkoljenice i gotovo cijeli rep.','Ovaj tvoj ima i rep!'],
 lom:'Krijesta je pukla na komade. Složi je!',rebro:'Zaraslo rebro! Nešto ga je jako udarilo, ali je ozdravio.',natpis:'Parasaurolophus walkeri'}};
export const RED=['rep','noge','rebra','glava'];
export const IME={rep:['Rep','tail'],noge:['Zdjelica i noga','pelvis and leg'],rebra:['Rebra i leđa','ribs and back'],glava:['Glava i vrat','skull and neck']};
/** gdje je igrač stao; 0 nije pozvan … 9 kostur stoji u dvorani */
export function faza(Z){const v=Z?.veliko;if(!v)return 0;if(v.otvoren)return 9;if(v.slozen)return 8;if(RED.every(k=>v.lab?.[k]))return 7;if(v.let)return 6;if(RED.every(k=>v.dio?.[k]))return 5;if(v.bus)return 4;if(v.mreza)return 3;if(v.izvor)return 2;return 1;}
/** krajevi čiji su oklopi stigli u muzej */
export const uRadionici=d=>Object.keys(VELIKO).filter(k=>faza(d.koraci?.[k])>=6);
