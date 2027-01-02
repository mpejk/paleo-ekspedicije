// Stablo života: grananja, obilježja po kojima se bira grana i mjesto svake životinje.
// Redoslijed grananja: Benton i dr. 2015., Chiari i dr. 2012. (kornjače), Nesbitt 2011. (arhosauri), Nesbitt i dr. 2009. (jadac).
/** razdoblja: vanjski polumjer u metrima, ime, kad, boja iz međunarodne karte geoloških razdoblja */
export const DOBA=[
 {r:13,n:'Prije dinosaura',t:'prije više od 252 milijuna godina',c:'#8fb58a'},
 {r:22.4,n:'Trijas',t:'prije 252 do 201 milijun godina',c:'#a05cc0'},
 {r:31,n:'Jura',t:'prije 201 do 145 milijuna godina',c:'#34b2c9'},
 {r:40,n:'Kreda',t:'prije 145 do 66 milijuna godina',c:'#7fc64e'},
 {r:46,n:'Poslije dinosaura',t:'od prije 66 milijuna godina do danas',c:'#fda75f'}];
export const RUB=46,UDAR=40;
/** grananje: o = roditelj, i = mjesto u krugu, r = polumjer, n = ime skupine, dio = što gledaš, h = pomoć, g = djeca i njihova obilježja */
export const CVOR={
 korijen:{i:1,r:0,n:'Zajednički predak',dio:'Tijelo',h:'Gdje je tvrdi dio: izvana ili iznutra?',s:'Svi ovdje potječu od njega. Živio je u moru.',kad:'više od 500 milijuna godina',pr:'Vjerojatno je bio malen i mekan.',g:{prot:['izvana'],deut:['iznutra']}},
 prot:{o:'korijen',i:1,r:5.2,n:'Oklop izvana',dio:'Tijelo',h:'Kolutići ili ljuska?',s:'Njima je oklop izvana.',g:{trilobit:['rezanj'],mekusci:['ljustura']}},
 mekusci:{o:'prot',i:1.5,r:9,n:'Mekušci',dio:'Ljuska',h:'Ima li ljuska pregrade ili dva dijela?',s:'Ljuska im raste zajedno s njima.',g:{amonit:['komore'],rudist:['ljusture']}},
 deut:{o:'korijen',i:20,r:3.4,n:'Kostur iznutra',dio:'Tijelo',h:'Zvijezda ili kralježnica?',s:'Kostur im je ispod kože.',kad:'više od 500 milijuna godina',pr:'Vjerojatno je bio malen i mekan.',g:{jezinac:['pet'],kraljeznjaci:['kraljez']}},
 kraljeznjaci:{o:'deut',i:20.5,r:6.2,n:'Kralježnjaci',dio:'Kostur',h:'Je li to prava kost ili hrskavica s kolutovima?',s:'Svi imaju kralježnicu. Opipaj svoju!',kad:'više od 400 milijuna godina',pr:'Bila je to riba.',g:{hrskavicnjace:['hrskavica'],amnioti:['kost']}},
 hrskavicnjace:{o:'kraljeznjaci',i:4.5,r:11,n:'Morski psi i raže',dio:'Škrge',h:'Jesu li prorezi sa strane ili s donje strane?',s:'Kostur im je od hrskavice, kao tvoje uho.',g:{megalodon:['skrgestrana'],onchopristis:['skrgetrbuh']}},
 amnioti:{o:'kraljeznjaci',i:21,r:9.4,n:'Sisavci i gmazovi',dio:'Glava i koža',h:'Broji rupe iza oka. Ili pogledaj: dlaka ili ljuske?',s:'Ovdje su se razišli sisavci i gmazovi.',kad:'oko 320 milijuna godina',pr:'Bio je malen i nalik na guštera.',g:{sisavci:['jedna','dlaka'],gmazovi:['dvije','ljuske']}},
 sisavci:{o:'amnioti',i:7.4,r:35.9,n:'Sisavci',dio:'Zubi',h:'Jesu li prednji zubi izrasli u kljove?',s:'Stisni zube i opipaj sljepoočnicu: mišić prolazi kroz tvoju jednu rupu.',kad:'',pr:'Živio je vjerojatno još uz dinosaure. Bio je malen i dlakav.',g:{mamut:['kljove'],boreo:['bezkljova']}},
 boreo:{o:'sisavci',i:8.2,r:37.3,n:'Ljudi, psi i kitovi',dio:'Noga ili ruka',h:'Ima li nokte i palac?',s:'Psu si bliži rod nego mamutu!',g:{ti:['nokti'],zvijeri:['sapa','peraja','papak']}},
 zvijeri:{o:'boreo',i:9.4,r:38.7,n:'Rođaci kitova i pasa',dio:'Noga ili ruka',h:'Šapa? Ili papak, odnosno peraja?',s:'Kitovi i psi bliži su rod nego što izgleda.',g:{mesojedi:['sapa'],papkari:['peraja','papak']}},
 mesojedi:{o:'zvijeri',i:8.5,r:41.9,n:'Zvijeri',dio:'Očnjak',h:'Je li okrugao ili plosnat kao nož?',s:'Psi i mačke imaju istog davnog pretka.',g:{pas:['ocnjakstozac'],homoterij:['ocnjaknoz']}},
 papkari:{o:'zvijeri',i:10.5,r:41,n:'Papkari i kitovi',dio:'Noga ili ruka',h:'Papak ili peraja?',s:'Preci kitova hodali su na papcima.',g:{bizon:['papak'],kit:['peraja']}},
 gmazovi:{o:'amnioti',i:23.7,r:11.2,n:'Gmazovi',dio:'Kralježak',h:'Traži dvije male kukice uz rub.',s:'Gušteri, kornjače, krokodili i dinosauri.',g:{titanoboa:['kukice'],arhe:['obican']}},
 arhe:{o:'gmazovi',i:24.3,r:12.6,n:'Kornjače i arhosauri',dio:'Rebra',h:'Jesu li rebra slobodna ili srasla?',s:'Kornjači je krokodil bliži rod nego gušter.',g:{kornjaca:['srasla'],arhosauri:['rebra']}},
 arhosauri:{o:'arhe',i:25,r:14.2,n:'Arhosauri',dio:'Gležanj',h:'Strši li peta prema natrag?',s:'Krokodili, pterosauri i dinosauri.',g:{krokodil:['peta'],orni:['sarka']}},
 orni:{o:'arhosauri',i:25.7,r:16,n:'Ravne noge',dio:'Kuk ili krilo',h:'Dugačak prst ili rupa u kuku?',s:'Noge su im stajale ravno ispod tijela.',g:{pterosauri:['prst4'],dinosauri:['rupa']}},
 pterosauri:{o:'orni',i:15.6,r:25.6,n:'Pterosauri',dio:'Rep',h:'Dug ili kratak?',s:'Krilo im je od kože, razapeto uz jedan dugačak prst.',g:{rhamphorhynchus:['dugrep'],pterosaur:['kratakrep']}},
 dinosauri:{o:'orni',i:26.3,r:17.8,n:'Dinosauri',dio:'Donja čeljust',h:'Ima li na vrhu čeljusti još jedna mala kost?',s:'Svi imaju rupu u kuku za glavu bedrene kosti.',g:{pticokuki:['brada'],gusterokuki:['celjust']}},
 pticokuki:{o:'dinosauri',i:21,r:24.2,n:'Ornithischia',dio:'Koža',h:'Jesu li u koži koštane ploče?',s:'Svi imaju dodatnu kost na vrhu donje čeljusti.',g:{stitonose:['ploce'],rogkljun:['koza']}},
 stitonose:{o:'pticokuki',i:17.5,r:27.6,n:'Oklopljeni dinosauri',dio:'Rep',h:'Šiljci ili batina?',s:'U koži su im rasle koštane ploče.',g:{stegosaurus:['siljci'],euoplocephalus:['batina']}},
 rogkljun:{o:'pticokuki',i:22,r:27.4,n:'Kljunasti biljojedi',dio:'Kljun',h:'Je li svinut kao u papige?',s:'Kljunom su kidali tvrdo bilje.',g:{ornitopodi:['pacji','ravni'],rogati:['papiga']}},
 ornitopodi:{o:'rogkljun',i:20,r:30,n:'Ornithopoda',dio:'Kako melje biljke',h:'Zubima ili kamenčićima u trbuhu?',s:'Jedni su mljeli zubima, drugi su gutali kamenčiće.',g:{gasparinisaura:['kamencici'],kljunasi:['stotine']}},
 kljunasi:{o:'ornitopodi',i:20.5,r:34,n:'Hadrosauri',dio:'Glava',h:'Pogledaj vrh glave.',s:'Iza kljuna su im bile stotine zuba.',g:{parasaurolophus:['krijesta'],edmontosaurus:['bezkrijeste']}},
 rogati:{o:'rogkljun',i:23,r:32.4,n:'Ceratopsi',dio:'Glava',h:'Vidiš li rogove?',s:'Svi imaju kljun kao papiga i koštani ovratnik.',g:{protoceratops:['bezrogova'],ceratopsidi:['rogovi']}},
 ceratopsidi:{o:'rogati',i:23.5,r:35.2,n:'Veliki rogati dinosauri',dio:'Rogovi',h:'Koji je rog najveći?',s:'Svaka je vrsta imala drukčije rogove.',g:{centrosaurus:['nos'],triceratops:['celo']}},
 gusterokuki:{o:'dinosauri',i:32.4,r:19.8,n:'Saurischia',dio:'Kosti i tragovi',h:'Dug vrat ili jadac i tri prsta?',s:'Dugovrati divovi i grabežljivci na dvije noge.',g:{sauropodi:['vrat'],teropodi:['jadac','trag3']}},
 sauropodi:{o:'gusterokuki',i:26,r:25.4,n:'Sauropodi',dio:'Što je nađeno',h:'Kakav je rep? Ili imamo samo otisak?',s:'Najveće životinje koje su ikad hodale.',g:{diplodocus:['bic'],titanosaur:['kuglica'],sauropod:['tragS']}},
 teropodi:{o:'gusterokuki',i:32.9,r:21.7,n:'Teropodi',dio:'Ruka ili otisak',h:'Broji na ruci: četiri ili najviše tri? Ili imamo samo otisak?',s:'Imaju jadac, kao pile.',g:{aucasaurus:['cetiri'],tetanure:['najtri'],teropod:['trag3']}},
 tetanure:{o:'teropodi',i:33.4,r:23.3,n:'Tetanurae',dio:'Zub ili zglob',h:'Ima li zub nazubljen rub? Ili je nađen zglob?',s:'Na ruci im nikad nema više od tri prsta.',g:{spinosaurus:['stozac'],avetero:['nazubljen','polumjesec']}},
 avetero:{o:'tetanure',i:33.9,r:24.8,n:'Alozauri i celurosauri',dio:'Ruka ili noga',h:'Broji prste na ruci. A na nozi usporedi bedro i potkoljenicu.',s:'Zubi su im imali oštar, nazubljen rub.',g:{alozauri:['tripandze','tripandze','kratkapotk'],celurosauri:['dvaprsta','dugaruka','dugapotk']}},
 alozauri:{o:'avetero',i:30.5,r:28.4,n:'Alozauri i rođaci',dio:'Lubanja ili zub',h:'Roščići iznad očiju ili nabori na zubu?',s:'Veliki lovci s tri pandže.',g:{allosaurus:['rozici'],carcharodontosaurus:['nabori']}},
 celurosauri:{o:'avetero',i:34.7,r:26.2,n:'Celurosauri',dio:'Ruka ili zubi',h:'Dva prsta, zglob kao polumjesec ili dvije vrste zuba?',s:'Mnogi su od njih imali perje.',g:{compsognathus:['dvijevrste'],tirani:['dvaprsta'],maniraptori:['polumjesec']}},
 tirani:{o:'celurosauri',i:33.5,r:35.4,n:'Tiranosauri',dio:'Lubanja odozgo',h:'Koliko je lubanja široka straga?',s:'Na svakoj ruci samo dva prsta.',g:{gorgosaurus:['uska'],trex:['siroka']}},
 maniraptori:{o:'celurosauri',i:36,r:27.6,n:'Maniraptori',dio:'Kljun i kuk',h:'Kljun bez zuba ili kost kuka koja gleda natrag?',s:'Zglob im je savijao ruku kao krilo.',g:{citipati:['kljun'],paravi:['kuknatrag']}},
 paravi:{o:'maniraptori',i:36.9,r:28.7,n:'Najbliži pticama',dio:'Noga ili ruka',h:'Srpasta pandža ili krilo za let?',s:'Odavde potječu ptice.',g:{velociraptor:['srp'],ptice:['krilolet']}},
 ptice:{o:'paravi',i:37.6,r:29.5,n:'Ptice',dio:'Rep',h:'Dug niz kostiju ili kratak i srastao?',s:'Prve su ptice još imale zube i dug koščat rep.',g:{archaeopteryx:['koscatrep'],vrabac:['kratkirep']}}};
/** životinje: o = roditelj, i = mjesto u krugu, r = dokle živi, d = duljina u metrima, e = drukčiji trag na pojedinom grananju */
export const LIST={
 trilobit:{o:'prot',i:0,r:13,f:1,t:'Trilobiti su gledali kroz leće od kamena!'},
 amonit:{o:'mekusci',i:1,r:40,f:1,t:'Ljuska kao u puža, a bliži su mu lignja i hobotnica.'},
 rudist:{o:'mekusci',i:2,r:40,f:1,t:'Školjka koja je gradila grebene, i to usred današnje Istre.'},
 jezinac:{n:'Ježinac',o:'deut',i:3,r:46,f:1,ziv:1,t:'Ježinac ti je bliži rod nego rak ili puž. Kostur mu je ispod kože, kao tvoj!'},
 megalodon:{o:'hrskavicnjace',i:4,r:45.4,d:16,t:'Zmija ti je bliži rod nego morski pas!'},
 onchopristis:{o:'hrskavicnjace',i:5,r:36.7,d:3.6,t:'Izgleda kao morski pas s pilom, a zapravo je raža!'},
 mamut:{o:'sisavci',i:6,r:45.9,d:4.6,e:{amnioti:'dlaka'},t:'Najbliži mu je živi rođak azijski slon.'},
 ti:{o:'boreo',i:7,r:46,ziv:1,d:1.4},
 pas:{o:'mesojedi',i:8,r:46,ziv:1,d:1,e:{amnioti:'dlaka'},t:'Pas i kit bliži su rod jedan drugome nego tebi!'},
 homoterij:{o:'mesojedi',i:9,r:45.8,d:1.9,e:{amnioti:'dlaka'},t:'Daleki je rođak tigra. Odvojili su se prije više od 20 milijuna godina!'},
 bizon:{o:'papkari',i:10,r:45.9,d:3,e:{boreo:'papak',zvijeri:'papak'},t:'Bliži je rod kitu nego konju!'},
 kit:{o:'papkari',i:11,r:45,d:6,e:{boreo:'peraja'},t:'Prsti u peraji! Preci kitova hodali su kopnom.'},
 titanoboa:{o:'gmazovi',i:12,r:41.4,d:12.8,e:{amnioti:'ljuske'},t:'Zmije potječu od guštera koji su izgubili noge.'},
 kornjaca:{o:'arhe',i:13,r:41.4,d:2.3,e:{amnioti:'ljuske'},t:'Oklop su joj rebra. Zato iz njega nikad ne može izaći!'},
 krokodil:{o:'arhosauri',i:14,r:41.4,d:5.5,t:'Najbliži živi rođaci krokodila su ptice!'},
 rhamphorhynchus:{o:'pterosauri',i:15,r:30.3,d:1.26,t:'Na kraju dugog repa ima list od kože. Kasnijim pterosaurima rep je kratak.'},
 pterosaur:{o:'pterosauri',i:16,r:40,d:1.8,t:'Letio je, ali nije ni ptica ni dinosaur.'},
 stegosaurus:{o:'stitonose',i:17,r:30.3,d:7,t:'Kad se pojavio T. rex, stegosauri su već dugo bili fosili.'},
 euoplocephalus:{o:'stitonose',i:18,r:38.8,d:5.5,t:'Čak su mu i kapci bili oklopljeni!'},
 gasparinisaura:{o:'ornitopodi',i:19,r:38.4,d:1.7,e:{rogkljun:'ravni'},t:'Duga kao krevet, a rod joj je golemi Edmontosaurus.'},
 parasaurolophus:{o:'kljunasi',i:20,r:38.8,d:9.5,t:'Krijesta mu je šuplja. Kroz nju je trubio.'},
 edmontosaurus:{o:'kljunasi',i:21,r:40,d:10.2,t:'Živio je do samog udara asteroida.'},
 protoceratops:{o:'rogati',i:22,r:39.2,d:2,t:'Velik kao ovca, a rođak mu je Triceratops.'},
 centrosaurus:{o:'ceratopsidi',i:23,r:38.8,d:5.5,t:'Najveći mu je rog bio na nosu.'},
 triceratops:{n:'Triceratops',o:'ceratopsidi',i:24,r:40,d:8.5,t:'Bio je među zadnjim velikim dinosaurima.'},
 diplodocus:{o:'sauropodi',i:25,r:30.3,d:25,t:'Dug kao dva autobusa, a glava velika kao konjska.'},
 titanosaur:{o:'sauropodi',i:26,r:38.4,d:12,t:'Jaje mu je veliko kao grejp, a majka duga dvanaest metara.'},
 sauropod:{o:'sauropodi',i:27,r:35.5,d:16,nz:1,sk:['amnioti','gmazovi','arhe','arhosauri','orni','dinosauri'],t:'Znamo mu skupinu, ali vrstu još ne. Možda je nađeš ti!'},
 aucasaurus:{o:'teropodi',i:28,r:38.4,d:5.8,t:'Sitne ruke ima i T. rex, a nisu bliski rod. Smanjile su se dvaput!'},
 spinosaurus:{o:'tetanure',i:29,r:36.7,d:14.3,t:'Njuška kao u krokodila, a rod mu je vrabac!'},
 allosaurus:{o:'alozauri',i:30,r:30.3,d:8.5,t:'Živio je oko 80 milijuna godina prije T. rexa.'},
 carcharodontosaurus:{o:'alozauri',i:31,r:36.7,d:12.8,t:'Ime mu kaže: gušter sa zubima velike bijele psine.'},
 compsognathus:{o:'celurosauri',i:32,r:30.3,d:.9,e:{avetero:'dugapotk'},t:'Nije veći od kokoši, a rod mu je T. rex!'},
 gorgosaurus:{o:'tirani',i:33,r:38.8,d:8.5,t:'Stariji i vitkiji rođak T. rexa.'},
 trex:{o:'tirani',i:34,r:40,d:12.3,t:'Jedan mu rođak i danas skakuće po prozorima. Pogodi koji!'},
 citipati:{o:'maniraptori',i:35,r:39.2,d:2.5,t:'Sjedio je na jajima kao ptica.'},
 velociraptor:{o:'paravi',i:36,r:39.2,d:2,e:{tetanure:'polumjesec',avetero:'dugaruka'},t:'Imao je prava pera, kao ptica.'},
 archaeopteryx:{o:'ptice',i:37,r:30.6,d:.5,e:{tetanure:'polumjesec',avetero:'dugaruka'},t:'Jedan je njegov kostur prvo bio zapisan kao Compsognathus. Toliko su slični!'},
 vrabac:{o:'ptice',i:38,r:46,ziv:1,d:.5,e:{amnioti:'ljuske',tetanure:'polumjesec',avetero:'dugaruka'}},
 teropod:{o:'teropodi',i:39,r:35.5,d:5.7,nz:1,sk:['amnioti','gmazovi','arhe','arhosauri','orni','dinosauri'],e:{gusterokuki:'trag3'},t:'Trag kaže: grabežljivac na dvije noge. Koji točno, to još nitko ne zna.'}};
LIST.citipati.e={tetanure:'polumjesec',avetero:'dugaruka'};
export const UKUP=40;
/** put od sredine do životinje: imena grananja pa ona sama */
export const put=id=>{const L=[id];let o=(LIST[id]||CVOR[id]).o;while(o){L.unshift(o);o=CVOR[o].o;}return L;};
/** zadnji zajednički predak */
export const predak=(a,b)=>{const A=put(a),B=put(b);let k=0;while(A[k]===B[k]&&k<A.length)k++;return A[k-1];};
/** trag koji životinja pokazuje na grananju */
export const trag=(id,c)=>{const P=put(id),n=P[P.indexOf(c)+1];return LIST[id]?.e?.[c]||CVOR[c].g[n][0];};
/** tko već stoji na stablu: ti uvijek */
export const naStablu=d=>new Set(['ti',...Object.keys(d.stb?.l||{}).filter(i=>LIST[i])]);
/** tko čeka: sve što je igrač snimio ili našao; vrabac i pas dođu sami */
export function cekaju(d){const ima=new Set((d.nalazi||[]).map(n=>n.id)),s=naStablu(d),L=Object.keys(LIST).filter(i=>i!=='ti'&&!s.has(i)&&(i==='vrabac'?s.has('trex')||s.has('velociraptor')||s.has('citipati'):i==='pas'?s.size>3:ima.has(i)));
  const red=['trex','triceratops','pterosaur','vrabac','pas'];return L.sort((a,b)=>(red.includes(a)?red.indexOf(a):9)-(red.includes(b)?red.indexOf(b):9));}
/** zagonetka: kome je a bliži rod, b ili c; prednost imaju parovi koji varaju izgledom */
const VARA=[['krokodil','vrabac','titanoboa'],['kit','pas','megalodon'],['kit','ti','megalodon'],['pterosaur','stegosaurus','titanoboa'],['vrabac','trex','pterosaur'],['trex','vrabac','krokodil'],['trex','vrabac','triceratops'],['ti','jezinac','amonit'],['ti','titanoboa','megalodon'],['kornjaca','krokodil','titanoboa'],['krokodil','triceratops','titanoboa'],['velociraptor','vrabac','allosaurus'],['protoceratops','triceratops','velociraptor'],['ti','kit','titanoboa'],['triceratops','stegosaurus','trex'],['gorgosaurus','vrabac','allosaurus'],['euoplocephalus','stegosaurus','krokodil'],['diplodocus','trex','stegosaurus'],['pas','kit','kornjaca'],['edmontosaurus','parasaurolophus','trex'],['citipati','vrabac','protoceratops'],['spinosaurus','vrabac','krokodil'],['carcharodontosaurus','allosaurus','spinosaurus'],['onchopristis','megalodon','titanoboa'],['ti','titanoboa','onchopristis'],['trex','vrabac','aucasaurus'],['aucasaurus','vrabac','krokodil'],['gasparinisaura','edmontosaurus','velociraptor'],['titanosaur','diplodocus','edmontosaurus'],['archaeopteryx','vrabac','pterosaur'],['archaeopteryx','velociraptor','rhamphorhynchus'],['rhamphorhynchus','pterosaur','archaeopteryx'],['compsognathus','trex','gasparinisaura'],['vrabac','archaeopteryx','velociraptor'],['bizon','kit','pas'],['kit','bizon','megalodon'],['ti','pas','mamut'],['homoterij','pas','bizon'],['mamut','bizon','triceratops']];
export function zagonetke(d,n=5,r=Math.random){const s=naStablu(d),I=[...s],V=VARA.filter(t=>t.every(i=>s.has(i))),out=[],vid=new Set();const dod=(a,b,c)=>{const k=a+b+c;if(vid.has(k)||out.length&&out.at(-1).a===a)return;vid.add(k);out.push({a,b,c,kr:r()<.5});};
  const M=V.map(v=>[r(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);for(const v of M)if(out.length<n-1)dod(...v);for(let i=0;i<400&&out.length<n;i++){const[a,b,c]=[0,0,0].map(()=>I[r()*I.length|0]);if(new Set([a,b,c]).size<3)continue;const x=put(predak(a,b)).length,y=put(predak(a,c)).length;if(x>y)dod(a,b,c);else if(y>x)dod(a,c,b);}return out;}
/* ---------- raspored u prostoru ---------- */
export const MJ=1.25,KORAK=Math.PI*2/UKUP,SKRET=12,cvor=id=>LIST[id]||CVOR[id];
/** smjer mjesta i: dinosauri leže ravno naprijed od ulaza */
export const smjer=i=>Math.PI/2+(20.5-i)*KORAK;
export const tockaNa=(r,i)=>{const a=smjer(i);return[Math.cos(a)*r*MJ,-Math.sin(a)*r*MJ];};
/** mjesto u krugu na grani do djeteta c kad je od sredine udaljena r: odmah skrene, a onda ide ravno van */
export function kutNa(c,r){const C=cvor(c),o=CVOR[C.o];if(o.r===0)return C.i;const D=Math.min(SKRET,(C.r-o.r)*.86),t=Math.min(1,Math.max(0,(r-o.r)/D));return o.i+(C.i-o.i)*(1-Math.pow(1-t,2.3));}
/** točke grane od roditelja do djeteta, na jednakim razmacima: [x,z,r] */
export function staza(c,dl=.4){const C=cvor(c),r0=CVOR[C.o].r,P=[],N=900;let px=0,pz=0,s=0,q=0;for(let k=0;k<=N;k++){const u=k/N,r=r0+(C.r-r0)*u*u*(.35)+(C.r-r0)*u*.65,[x,z]=tockaNa(r,kutNa(c,r));if(k){s+=Math.hypot(x-px,z-pz);if(s>=q+dl||k===N){P.push([x,z,r]);q=s;}}else P.push([x,z,r]);px=x;pz=z;}P.dl=s;return P;}
