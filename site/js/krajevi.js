// Novi krajevi: svaki je dodatak za sebe. Ovdje je samo ono što trebaju dnevnik, karte i muzej; sam se svijet učita tek kad igrač onamo krene.
export const KRAJEVI=[
{id:'k_gobi',kraj:1,ime:'Dvoboj u pijesku',naziv:'Gobi',mjesto:'pustinja Gobi, Mongolija',ma:75,doba:'Gornja kreda',dobaEn:'Late Cretaceous',boja:'#c9e26a',uzorak:'pijesak',stijena:'crveni pješčenjak',lat:44.14,lon:103.73,
 kratko:'Vjetar je u crvenim liticama otkrio kosti. Tko se ovdje borio?',alat:'Praćka, sanjke i oluja',
 koraci:[['a','Osiguraj liticu i otkopaj lubanju'],['b','Otkrij čija su jaja'],['c','Pročitaj vjetar iz stijene'],['d','Preživi pješčanu oluju'],['e','Vrati ukradenu kost'],['f','Izmjeri starost litice'],['foto','Snimi tri dinosaura']],
 lik:'bolor',zove:[{t:'Halo, muzej? Ovdje Bolor, geologinja iz Mongolije! Vjetar je u Gobiju srušio komad litice.'},{t:'Kosti vire na sve strane, a oluja se vraća. Sama ne stignem. Dolaziš?'}],
 vrste:['velociraptor','protoceratops','citipati'],skriveno:['ljuska_jajeta','lubanja_sisavca','ostoderm_pinacosaurus'],znacka:['Gobi','Dvoboj u pijesku je riješen'],
 pecat:{oblik:'sest',boja:'smeda',gore:'GOBI',dolje:'MONGOLIJA',redak:'ULAZ NA TEREN',slika:'kandza_velociraptor',kut:5},viza:{oblik:'krug',boja:'crvena',gore:'PUSTINJA · KREDA',dolje:'75 MIL. GODINA',slika:'protoceratops',kut:-6}},
{id:'k_alberta',kraj:1,ime:'Krdo u pijesku',naziv:'Alberta',mjesto:'Provincijski park dinosaura, Kanada',ma:76,doba:'Gornja kreda',dobaEn:'Late Cretaceous',boja:'#ffb14a',uzorak:'pijesak',stijena:'riječni pijesak i glina',lat:50.76,lon:-111.49,
 kratko:'Cijelo krdo dinosaura leži na istom mjestu. Što se dogodilo?',alat:'Dron, splav i bujica',
 koraci:[['a','Izbroji krdo u polju kostiju'],['b','Otkrij čemu služi cijev na lubanji'],['c','Izvadi batinu prije bujice'],['d','Spasi lubanju splavom'],['e','Vrati ukradeni zub'],['f','Izmjeri starost pepela'],['foto','Snimi četiri dinosaura']],
 lik:'tom',zove:[{t:'Halo, muzej! Ovdje Tom, čuvar parka u Kanadi. Oluja je isprala cijelo brdo kostiju!'},{t:'Imam dron, vozilo i splav. Fali mi samo dobar paleontolog. Dolaziš?'}],
 vrste:['centrosaurus','parasaurolophus','euoplocephalus','gorgosaurus'],skriveno:['jantar','ploca_kornjace','kost_ornitomima'],znacka:['Alberta','Tajna izgubljenog krda je riješena'],
 pecat:{oblik:'sest',boja:'plava',gore:'ALBERTA',dolje:'KANADA',redak:'ULAZ NA TEREN',slika:'lubanja_centrosaurus',kut:5},viza:{oblik:'krug',boja:'crvena',gore:'RIJEKE · KREDA',dolje:'76 MIL. GODINA',slika:'centrosaurus',kut:-6}}
];
/* ime se smije spomenuti tek kad ga je igrač sam otkrio */
export const TAJNA_K=[['k_gobi','uvod',/\bgobi|mongol/i],['k_gobi','a',/protoceratops/i],['k_gobi','b',/citipati|oviraptor/i],['k_gobi','d',/velociraptor/i],['k_alberta','uvod',/\balbert|kanad/i],['k_alberta','a',/centrosaur/i],['k_alberta','b',/parasaurol/i],['k_alberta','c',/euoploc/i],['k_alberta','e',/gorgosaur/i]];
export const VRSTE_K=[
{id:'velociraptor',naziv:'Velociraptor',lat:'Velociraptor mongoliensis',en:'Velociraptor',zn:'brzi kradljivac',ma:[75,71],doba:'gornja kreda',d:2,m:'oko 15 kg',jede:'meso',gdje:'Mongolija i Kina',eksp:'k_gobi',
 t:['Grabežljivac velik kao puran, s dugim ukočenim repom. Na svakoj je nozi imao zavinutu pandžu koju je pri hodu držao podignutu, pa se nije tupila.','U filmovima je visok kao čovjek i gol. Pravi je bio mnogo manji i imao je perje.'],
 kako:[['Imao je pera','Na kosti podlaktice niz je kvržica. U ptica se ondje drže velika pera krila.'],['Borio se s protoceratopsom','Godine 1971. nađena su dva kostura zatrpana usred borbe. Velociraptorova je pandža kod vrata protoceratopsa, a protoceratops ga drži za ruku.']],
 nez:'Je li lovio u čoporu? Tako se često priča, ali za velociraptora to još nitko nije dokazao.'},
{id:'protoceratops',naziv:'Protoceratops',lat:'Protoceratops andrewsi',en:'Protoceratops',zn:'prvo rogato lice',ma:[75,71],doba:'gornja kreda',d:2,m:'60 do 225 kg (procjene)',jede:'biljke',gdje:'Mongolija i Kina',eksp:'k_gobi',
 t:['Biljojed velik kao ovca, s kljunom poput papagajeva i koštanim ovratnikom. Rogova nije imao, ali srodnik je triceratopsa.','U Gobiju je nađeno toliko njegovih kostura da su ga paleontolozi prozvali „ovcom krede”.'],
 kako:[['Znamo kako je rastao','Nađene su lubanje svih veličina, od mladunaca do odraslih. Ovratnik se s godinama širio.'],['Mladunci su bili zajedno','U jednom je gnijezdu nađeno petnaest mladih životinja.']],
 nez:'Čemu je služio ovratnik? Možda se njime pokazivao drugima, kao paun repom.'},
{id:'citipati',naziv:'Citipati',lat:'Citipati osmolskae',en:'Citipati',zn:'gospodar pogrebnih lomača',ma:[75,71],doba:'gornja kreda',d:2.5,m:'oko 80 kg (procjena)',jede:'nije sigurno',gdje:'Mongolija',eksp:'k_gobi',
 t:['Dinosaur nalik na veliku pticu: kljun bez zuba, visoka krijesta i duge ruke s perjem.','Nađen je kostur koji sjedi točno na gnijezdu, s rukama raširenim oko jaja. Umro je grijući ih.'],
 kako:[['Znamo čija su jaja','U jednom jajetu nađene su sitne kosti zametka. Po njima su znanstvenici prepoznali roditelja.'],['Grijao je jaja','Sjedio je u praznoj sredini kruga, a jaja su bila oko njega.']],
 nez:'Što je jeo? Kljun mu je bio jak, ali nitko još nije našao ostatke njegova ručka.'},
{id:'centrosaurus',naziv:'Centrosaurus',lat:'Centrosaurus apertus',en:'Centrosaurus',zn:'šiljasti gušter',ma:[77,75],doba:'gornja kreda',d:5.5,m:'oko 2,3 t',jede:'biljke',gdje:'Alberta, Kanada',eksp:'k_alberta',
 t:['Rogati biljojed velik kao nosorog. Imao je jedan velik rog na nosu, a s ruba ovratnika visjele su dvije kuke.','Živio je u golemim krdima. U Alberti je nađeno više polja s tisućama njihovih kostiju.'],
 kako:[['Živjeli su u krdu','U istom sloju leže kosti mladunaca, mladih i odraslih. Prekrio ih je isti riječni pijesak.'],['Mladi su imali drukčiji rog','Mladima je rog sitan. Naraste i savije se tek kad životinja odraste.']]},
{id:'parasaurolophus',naziv:'Parasaurolophus',lat:'Parasaurolophus walkeri',en:'Parasaurolophus',zn:'gotovo kao Saurolophus',ma:[76.5,74.5],doba:'gornja kreda',d:9.5,m:'2,5 do 5 t (procjene)',jede:'biljke',gdje:'Kanada i SAD',eksp:'k_alberta',
 t:['Biljojed s krijestom dugom gotovo kao cijela lubanja. Kroz krijestu prolaze nosne cijevi: gore, oko vrha i natrag.','Kad bi puhnuo, zrak u cijevima je zatitrao kao u trubi. Glas mu je bio dubok i čuo se daleko.'],
 kako:[['Trubio je','Računalni model krijeste pokazao je koje tonove cijev pojačava: duboke, oko 48 titraja u sekundi.'],['Mladi su zvučali drukčije','Mladunac nazvan Joe imao je tek kvrgu na glavi, pa mu je glas bio viši.']]},
{id:'euoplocephalus',naziv:'Euoplocephalus',lat:'Euoplocephalus tutus',en:'Euoplocephalus',zn:'dobro oklopljena glava',ma:[76.5,75],doba:'gornja kreda',d:5.5,m:'oko 2,5 t (procjena)',jede:'biljke',gdje:'Alberta i Montana',eksp:'k_alberta',
 t:['Hodajući tenk. Leđa su mu pokrivale koštane ploče, a na kraju repa bila je teška batina.','Čak su i kapci imali koštanu pločicu!'],
 kako:[['Batina je mogla slomiti kost','Izračunano je kolikom silom udara. Velika batina mogla je slomiti kost, a mala nije.'],['Nosio je oklop','U kamenu su nađeni kosturi s pločama još na svojem mjestu u koži.']]},
{id:'gorgosaurus',naziv:'Gorgosaurus',lat:'Gorgosaurus libratus',en:'Gorgosaurus',zn:'strašni gušter',ma:[76.6,75.1],doba:'gornja kreda',d:8.5,m:'2 do 3 t (procjene)',jede:'meso',gdje:'Alberta i Montana',eksp:'k_alberta',
 t:['Stariji i vitkiji rođak T. rexa. Imao je dva sitna prsta na ruci i zube nazubljene kao nož za kruh.','Mladi je bio lagan i brz, a odrasli težak i snažan. Zato su lovili različit plijen.'],
 kako:[['Mladi su lovili sitne dinosaure','U trbuhu mladog gorgosaura nađene su noge dvaju mladih Citipesa, dinosaura velikih kao puran.'],['Naglo je izrastao','Godovi u kostima pokazuju da je kao tinejdžer rastao najbrže.']]}
];
export const FOSILI_K=[
{id:'lubanja_protoceratops',naziv:'Lubanja protoceratopsa',lat:'Protoceratops andrewsi',en:'Protoceratops skull',ma:'75 do 71',m:['Duljina',45,'cm'],t:'Kljun sprijeda čupao je tvrde biljke, a iza njega su redovi zuba koji režu poput škara. Velike rupe u ovratniku činile su ga lakšim.',g:'Pronađi kljun, očnu šupljinu i dvije rupe u ovratniku.',e:'k_gobi'},
{id:'gnijezdo',naziv:'Gnijezdo s jajima',lat:'Elongatoolithidae',en:'dinosaur nest',ma:'75 do 71',m:['Širina',55,'cm'],t:'Duguljasta jaja složena su u krug, u dva kata. Dugo se mislilo da su od protoceratopsa. Zametak u jednom takvom jajetu pokazao je da su ih nesli dinosauri slični ptici.',g:'Zašto je sredina prazna? Tko je ondje sjedio?',e:'k_gobi'},
{id:'kandza_velociraptor',naziv:'Pandža velociraptora',lat:'Velociraptor mongoliensis',en:'sickle claw',ma:'75 do 71',m:['Duljina',6.5,'cm'],t:'Pandža s drugog prsta noge. Preko kosti je bio rožnati omotač, pa je bila još dulja i oštrija.',g:'Pronađi žlijeb uz rub: ondje je sjedio rožnati omotač.',e:'k_gobi'},
{id:'podlaktica_velociraptor',naziv:'Podlaktica s kvržicama',lat:'Velociraptor mongoliensis',en:'ulna with quill knobs',ma:'75 do 71',m:['Kvržice',6,'na kosti'],t:'Na ovoj su kosti 2007. otkrivene kvržice u pravilnom razmaku. Ista takva mjesta imaju ptice, a na njima sjede velika pera.',g:'Izbroji kvržice uz rub kosti. Koliko ih je?',e:'k_gobi'},
{id:'ljuska_jajeta',naziv:'Ljuska dinosaurova jajeta',lat:'Elongatoolithidae',en:'eggshell',ma:'75 do 71',m:['Duljina',4,'cm'],t:'Tanka je kao kovanica, a po njoj teku sitne brazde. Takvih je komadića u Gobiju mnogo, ali lako ih je zamijeniti s kamenčićima.',g:'Prijeđi pogledom po brazdama. Kokošje je jaje glatko.',e:'k_gobi'},
{id:'lubanja_sisavca',naziv:'Lubanja malog sisavca',lat:'Zalambdalestes',en:'mammal skull',ma:'75 do 71',m:['Duljina',5,'cm'],t:'Zalambdalestes je bio malen i imao dugu njušku. Živio je među dinosaurima. Lubanja je velika kao orah i jako ju je teško uočiti.',g:'Vidiš li duge prednje zube?',e:'k_gobi'},
{id:'ostoderm_pinacosaurus',naziv:'Oklopna pločica',lat:'Pinacosaurus',en:'osteoderm',ma:'75 do 71',m:['Duljina',8,'cm'],t:'Pinakosaur je bio oklopljeni biljojed. Ovakve su mu koštane pločice rasle u koži, kao danas krokodilima.',g:'Pronađi greben na sredini. On je gledao prema van.',e:'k_gobi'},
{id:'lubanja_centrosaurus',naziv:'Lubanja centrosaura',lat:'Centrosaurus apertus',en:'Centrosaurus skull',ma:'77 do 75',m:['Duljina',1,'m'],t:'Velik rog na nosu, kljun kao u papige i ovratnik s dvije goleme rupe. Kukice s vrha ovratnika svinute su prema naprijed.',g:'Pronađi nosni rog i kuke na vrhu ovratnika.',e:'k_alberta'},
{id:'rog_centrosaurus',naziv:'Nosni rog centrosaura',lat:'Centrosaurus apertus',en:'nasal horn',ma:'77 do 75',m:['Visina',40,'cm'],t:'Ovo je samo koštana jezgra. Za života ju je pokrivala rožina, pa je rog bio još dulji. Svaka životinja imala je samo jedan, pa se po njima broji krdo.',g:'Pogledaj brazde. Ondje su tekle žile koje su hranile rožinu.',e:'k_alberta'},
{id:'lubanja_parasaurolophus',naziv:'Lubanja parasaurolofa',lat:'Parasaurolophus walkeri',en:'Parasaurolophus skull',ma:'76,5 do 74,5',m:['Duljina s krijestom',1.6,'m'],t:'Krijesta izgleda kao rog, ali iznutra je šuplja. Kroz nju prolaze nosne cijevi duge više od dva metra.',g:'Prati krijestu od nosnica do vrha.',e:'k_alberta'},
{id:'batina_euoplocephalus',naziv:'Batina s repa',lat:'Euoplocephalus tutus',en:'tail club',ma:'76,5 do 75',m:['Širina',45,'cm'],t:'Zadnji repni kralješci srasli su u krut držak. Na kraju su velike koštane kugle.',g:'Pronađi dvije velike kugle i srasle kralješke.',e:'k_alberta'},
{id:'zub_gorgosaurus',naziv:'Zub gorgosaura',lat:'Gorgosaurus libratus',en:'Gorgosaurus tooth',ma:'76,6 do 75,1',m:['Duljina s korijenom',10,'cm'],t:'Oba su ruba nazubljena kao nož za kruh. Istrošeni bi zub ispao, a ispod njega već je rastao novi.',g:'Povećaj rub i pronađi nazupke.',e:'k_alberta'},
{id:'jantar',naziv:'Jantar iz Alberte',lat:'fosilna smola',en:'amber',ma:'76,5 do 74,5',m:['Duljina',3,'cm'],t:'Smola četinjača stara kao dinosauri. U jantaru iz Alberte nađeni su kukci, pauci, pa čak i pera.',g:'Pogledaj kroz njega. Vidiš li mjehuriće?',e:'k_alberta'},
{id:'ploca_kornjace',naziv:'Ploča kornjačina oklopa',lat:'Trionychidae',en:'softshell turtle shell',ma:'76,5 do 74,5',m:['Duljina',12,'cm'],t:'Mekušna kornjača nema rožnate ploče, nego kožu preko izbrazdane kosti. Takve kornjače i danas žive u toplim rijekama.',g:'Prati brazde. Za njih se držala koža.',e:'k_alberta'},
{id:'kost_ornitomima',naziv:'Kost ornitomima',lat:'Ornithomimidae',en:'ornithomimid bone',ma:'76,5 do 74,5',m:['Duljina',30,'cm'],t:'Ornitomim je izgledao kao noj s dugim repom i rukama. Kosti su mu bile lagane i šuplje.',g:'Usporedi je s ptičjom kosti: obje su cijevi tankih stijenki.',e:'k_alberta'}
];
export const GDJE_K={'sitno-gobi':['lubanja_protoceratops','gnijezdo','kandza_velociraptor','podlaktica_velociraptor','ljuska_jajeta','lubanja_sisavca','ostoderm_pinacosaurus'],'sitno-alberta':['lubanja_centrosaurus','rog_centrosaurus','lubanja_parasaurolophus','batina_euoplocephalus','zub_gorgosaurus','jantar','ploca_kornjace','kost_ornitomima']};
/* bočne slike za usporedbu veličina: širina i visina u metrima */
export const BOK_K={velociraptor:[2.13,.78],protoceratops:[2.27,.83],citipati:[2.75,1.59],centrosaurus:[6.05,2.19],parasaurolophus:[10.11,4.2],euoplocephalus:[6.01,1.63],gorgosaurus:[8.9,3.61]};
export const TREN_K={
 velociraptor:{t:'Perje mu se nakostriješilo',h:'Gledaj ga dok ne stane i ne raširi ruke.'},
 protoceratops:{t:'Uhvaćen usred posla',h:'Pričekaj da jede ili da potrči.'},
 citipati:{t:'Sjedi na gnijezdu',h:'Snimi roditelja na jajima.'},
 centrosaurus:{t:'Uhvaćen usred ručka',h:'Pričekaj da spusti glavu i jede.'},
 parasaurolophus:{t:'Baš je zatrubio',h:'Čekaj dok ne podigne glavu i zatrubi.'},
 euoplocephalus:{t:'Oklop izbliza',h:'Pričekaj da spusti glavu i jede.'},
 gorgosaurus:{t:'Otvorio je čeljusti',h:'Snimi ga dok riče. Ali iz skrovišta!'}};
export const kraj=id=>KRAJEVI.find(k=>k.id===id);
const uradjeno=(d,k)=>k.koraci.filter(([s])=>d.koraci?.[k.id]?.[s]).length;
/** krajevi u koje je igrač pozvan i koji mu je pozive prihvatio */
export const pozvan=d=>KRAJEVI.filter(k=>d.pozivi?.[k.id]||d.koraci?.[k.id]?.uvod).map(k=>k.id);
/** tko sad zove: prvi kraj zove kad je gotova ijedna stara ekspedicija, svaki sljedeći kad je u prethodnom riješeno barem troje */
export function poziv(d,gotovih){let ok=gotovih>0;for(const k of KRAJEVI){if(!ok)return null;if(!d.pozivi?.[k.id]&&!d.koraci?.[k.id]?.uvod)return k;ok=uradjeno(d,k)>=3;}return null;}
