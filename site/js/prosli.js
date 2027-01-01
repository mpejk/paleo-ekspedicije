// Pozivi iz prošlosti: šest stvarnih ljudi javi se na radio. Svaki poziv traži jednu radnju, može se preskočiti i ponoviti.
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
import {stilP} from './prosli-stil.js';
/* uvjet: poziv ima smisla tek kad igrač poznaje taj posao; redoslijed je redoslijed javljanja */
export const LJUDI=[
 {id:'buckland',ko:'William i Mary Buckland',zove:'Zove kuhinja u Engleskoj. Kod njih su dva ujutro!',n:'Kornjača u dva ujutro',uvjet:d=>d.nalazi.some(n=>n.id==='otisak_teropod'),
  radi:async w=>(await import('./prosli-buckland.js')).buckland(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Engleska, prije dvjestotinjak godina',tekst:['Buckland je 1828. zaključio da su tragove na kamenu iz Škotske ostavile kornjače.','Danas znamo još više: taj je kamen stariji od prvih kornjača. Trag je vjerojatno ostavio daleki rođak sisavaca.'],izvor:'E. O. Gordon: Život Williama Bucklanda, 1894., str. 217'},
  dn:'Pokus kod Bucklandovih: kornjača je prošla preko tijesta, a njezini otisci nalik su na trag u kamenu. Ludu zamisao treba pošteno isprobati!',vj:['tragovi',3]},
 {id:'sue',ko:'Sue Hendrickson',zove:'Zove Južna Dakota. Nekome je pukla guma!',n:'Pukla guma',uvjet:d=>d.nalazi.some(n=>n.id==='bedrena_trex'),
  radi:async w=>(await import('./prosli-sue.js')).sue(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Južna Dakota, SAD, 12. kolovoza 1990.',tekst:['Sue Hendrickson prvo je vidjela komadiće na tlu, a onda kosti u litici iznad njih. Bio je to T. rex, jedan od najpotpunijih ikad nađenih.','Kostur danas stoji u muzeju u Chicagu i nosi njezino ime: Sue.'],izvor:'Field Museum, Chicago'},
  dn:'Šetnja sa Sue Hendrickson: komadići na tlu pali su odozgo. Zato uvijek pogledam i gore!',vj:['trazenje',3]},
 {id:'zofia',ko:'Zofia Kielan-Jaworowska',zove:'Zove pustinja Gobi. Netko kleči i gleda u pijesak!',n:'Mala kao orah',uvjet:d=>d.nalazi.some(n=>/protoceratops|gnijezdo|velociraptor|ljuska_jajeta|pinacosaurus/.test(n.id)),
  radi:async w=>(await import('./prosli-zofia.js')).zofia(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Pustinja Gobi, Mongolija, 1963. do 1971.',tekst:['Zofia Kielan-Jaworowska vodila je poljsko-mongolske ekspedicije. Donijeli su goleme dinosaure, ali i tada najveću zbirku lubanja sisavaca iz doba dinosaura.','Tko traži samo veliko, propusti pola priče.'],izvor:'Institut za paleobiologiju Poljske akademije znanosti'},
  dn:'Na koljenima sa Zofijom Kielan-Jaworowskom: velike kosti vide svi, a lubanju malu kao orah treba tražiti polako.',vj:['promatranje',3]},
 {id:'wiffen',ko:'Joan Wiffen',zove:'Zove muzej u Australiji. Netko nosi zagonetnu kost!',n:'Čija si?',uvjet:d=>d.nalazi.length>=6,
  radi:async w=>(await import('./prosli-wiffen.js')).wiffen(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Brisbane, Australija, 1979.',tekst:['Joan Wiffen sama je naučila tražiti fosile. Na stolu znanstvenika Ralpha Molnara ugledala je kralježak jednak svojoj kosti.','Bio je to prvi dokaz da su na Novom Zelandu živjeli dinosauri.'],izvor:'Te Ara, enciklopedija Novog Zelanda'},
  dn:'Za stolom s Joan Wiffen: nepoznatu kost okrećem i uspoređujem dok ne nađem istu. Tako se prepozna čija je.',vj:['prepoznavanje',3]},
 {id:'kramberger',ko:'Krapina, 1899.',zove:'Zove Krapina iz 1899. godine. Treba upisati brojeve!',n:'Svaki nalaz ima broj',uvjet:d=>['otisak_teropod','bedrena_trex','kraljezak_titanoboa','zub_megalodon'].filter(k=>d.nalazi.some(n=>n.id===k)).length>=2,
  radi:async w=>(await import('./prosli-krapina.js')).krapina(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Hušnjakovo u Krapini, 1899. do 1905.',tekst:['Dragutin Gorjanović-Kramberger razlikovao je u stijeni devet slojeva. Na mnoge je nalaze upisao iz kojeg su.','Na dnu su bili ostaci dabra, a iznad njih oruđe i nosorozi. Njegovi se nalazi istražuju i danas.'],izvor:'Hrčak i Virginia Tech: Dragutin Gorjanović-Kramberger'},
  dn:'Krapina, 1899.: svaki nalaz dobio je broj na mjestu na kojem je ležao. Tako znam što je starije.',vj:['slojevi',3]},
 {id:'anning',ko:'Mary Anning',zove:'Zove engleska obala. Oluja je upravo prošla!',n:'Poslije oluje',uvjet:d=>d.nalazi.some(n=>n.id==='zub_megalodon'),
  radi:async w=>(await import('./prosli-anning.js')).anning(w),
  kraj:{naslov:'To se zaista dogodilo',god:'Lyme Regis, Engleska, 1823.',tekst:['Mary Anning našla je gotovo cijeli kostur pleziosaura. Georges Cuvier, slavni znanstvenik, sumnjao je u prijevaru: vrat je bio predug, a na njegovu dnu bila je pukotina.','Kostur je bio pravi. Danas je u Prirodoslovnom muzeju u Londonu.'],izvor:'Geološko društvo i Prirodoslovni muzej u Londonu'},
  dn:'Obala s Mary Anning: poslije oluje traži se ispod litice, ali kad kamenčići cure, odmah natrag. A čudan nalaz provjeri dvaput!',vj:['trazenje',3]}];
export const covjek=id=>LJUDI.find(q=>q.id===id);
export const otvoreni=d=>LJUDI.filter(q=>q.uvjet(d));
export const javioSe=(d,id)=>!!d.prosli?.[id];
/** sljedeći koji se još nije javio */
export const sljedeci=d=>otvoreni(d).find(q=>!javioSe(d,q.id))||null;
/** tko smije zvati sada: između dva poziva prođe barem šest minuta */
const RAZMAK=36e4;
export const naRedu=d=>Date.now()-(d.pozivi?.pr||0)>RAZMAK?sljedeci(d):null;
/** poziv je stigao: sljedeći se ne javlja odmah za njim */
export const stigao=(st)=>{(st.d.pozivi||(st.d.pozivi={})).pr=Date.now();st.spremi();};
/** popis ljudi koji su se već javili: dodir ponovno otvara njihov prizor */
export async function popis(w){const L=LJUDI.filter(q=>javioSe(w.app.st.d,q.id));if(!L.length)return false;await stilP();w.zamrzni(true);const k=el('div','pregled pros-k pros-p');k.setAttribute('role','dialog');k.append(el('h3','','Pozivi iz prošlosti'));const g=el('div','pros-l');let r=null;const sl=new Promise(f=>{r=f;});
  for(const q of L){const b=el('button','pros-b');b.type='button';const i=el('img');i.src=`img/lik-${q.id}.webp`;i.alt='';const t=el('span');t.append(el('b','',q.ko),el('span','',q.n));b.append(i,t);b.onclick=()=>{zvuk.klik();r(q.id);};g.append(b);}
  const red=el('div','red'),x=el('button','gumb','Zatvori');x.type='button';x.onclick=()=>{zvuk.klik();r(null);};red.append(x);k.append(g,red);w.ui.append(k);const id=await sl;k.remove();w.zamrzni(false);if(!id||w.gotovo)return false;return poziv(w,id);}
/** cijeli poziv: prizor, kartica, zapis. Vraća true ako je odigran do kraja. */
export async function poziv(w,id){const q=covjek(id),st=w.app.st,d=st.d;const r=await q.radi(w);if(!r||w.gotovo)return false;
  await kartica(w,q.kraj);if(w.gotovo)return false;const prvi=!javioSe(d,id);(d.prosli||(d.prosli={}))[id]||(d.prosli[id]=Date.now());if(prvi){w.app.vjestina(...q.vj);st.d.zapisi.push({id:'prosli_'+id,tip:'biljeska',kad:Date.now(),t:q.dn});}st.spremi();return true;}
/** što se zaista dogodilo i odakle to znamo */
async function kartica(w,{naslov,god,tekst,izvor}){w.zamrzni(true);const k=el('div','pregled pros-k');k.setAttribute('role','dialog');k.append(el('h3','',naslov));if(god)k.append(el('p','en',god));for(const t of tekst)k.append(el('p','',t));k.append(el('p','izvor',`Izvor: ${izvor}`));const red=el('div','red'),b=el('button','gumb glavni','Zapiši u dnevnik');b.type='button';red.append(b);k.append(red);w.ui.append(k);zvuk.nalaz();b.focus({preventScroll:true});await new Promise(r=>{b.onclick=()=>{zvuk.klik();r();};});k.remove();w.zamrzni(false);}
