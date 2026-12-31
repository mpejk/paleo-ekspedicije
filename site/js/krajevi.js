// Novi krajevi: svaki je dodatak za sebe. Ovdje je samo ono što trebaju dnevnik, karte i muzej; sam se svijet učita tek kad igrač onamo krene.
export const KRAJEVI=[
{id:'k_gobi',kraj:1,ime:'Dvoboj u pijesku',naziv:'Gobi',mjesto:'pustinja Gobi, Mongolija',ma:75,doba:'Gornja kreda',dobaEn:'Late Cretaceous',boja:'#c9e26a',uzorak:'pijesak',stijena:'crveni pješčenjak',lat:44.14,lon:103.73,
 kratko:'Vjetar je u crvenim liticama otkrio kosti. Tko se ovdje borio?',alat:'Praćka, sanjke i oluja',
 koraci:[['a','Osiguraj liticu i otkopaj lubanju'],['b','Otkrij čija su jaja'],['c','Pročitaj vjetar iz stijene'],['d','Preživi pješčanu oluju'],['e','Vrati ukradenu kost'],['f','Izmjeri starost litice'],['foto','Snimi tri dinosaura']],
 lik:'bolor',zove:[{t:'Halo, muzej? Ovdje Bolor, geologinja iz Mongolije! Vjetar je u Gobiju srušio komad litice.'},{t:'Kosti vire na sve strane, a oluja se vraća. Sama ne stignem. Dolaziš?'}],
 vrste:['velociraptor','protoceratops','citipati'],skriveno:['ljuska_jajeta','lubanja_sisavca','ostoderm_pinacosaurus'],znacka:['Gobi','Dvoboj u pijesku je riješen'],
 pecat:{oblik:'sest',boja:'smeda',gore:'GOBI',dolje:'MONGOLIJA',redak:'ULAZ NA TEREN',slika:'kandza_velociraptor',kut:5},viza:{oblik:'krug',boja:'crvena',gore:'PUSTINJA · KREDA',dolje:'75 MIL. GODINA',slika:'protoceratops',kut:-6}}
];
/* ime se smije spomenuti tek kad ga je igrač sam otkrio */
export const TAJNA_K=[['k_gobi','uvod',/\bgobi|mongol/i],['k_gobi','a',/protoceratops/i],['k_gobi','b',/citipati|oviraptor/i],['k_gobi','d',/velociraptor/i]];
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
 nez:'Što je jeo? Kljun mu je bio jak, ali nitko još nije našao ostatke njegova ručka.'}
];
export const FOSILI_K=[
{id:'lubanja_protoceratops',naziv:'Lubanja protoceratopsa',lat:'Protoceratops andrewsi',en:'Protoceratops skull',ma:'75 do 71',m:['Duljina',45,'cm'],t:'Kljun sprijeda čupao je tvrde biljke, a iza njega su redovi zuba koji režu poput škara. Velike rupe u ovratniku činile su ga lakšim.',g:'Pronađi kljun, očnu šupljinu i dvije rupe u ovratniku.',e:'k_gobi'},
{id:'gnijezdo',naziv:'Gnijezdo s jajima',lat:'Elongatoolithidae',en:'dinosaur nest',ma:'75 do 71',m:['Širina',55,'cm'],t:'Duguljasta jaja složena su u krug, u dva kata. Dugo se mislilo da su od protoceratopsa. Zametak u jednom takvom jajetu pokazao je da su ih nesli dinosauri slični ptici.',g:'Zašto je sredina prazna? Tko je ondje sjedio?',e:'k_gobi'},
{id:'kandza_velociraptor',naziv:'Pandža velociraptora',lat:'Velociraptor mongoliensis',en:'sickle claw',ma:'75 do 71',m:['Duljina',6.5,'cm'],t:'Pandža s drugog prsta noge. Preko kosti je bio rožnati omotač, pa je bila još dulja i oštrija.',g:'Pronađi žlijeb uz rub: ondje je sjedio rožnati omotač.',e:'k_gobi'},
{id:'podlaktica_velociraptor',naziv:'Podlaktica s kvržicama',lat:'Velociraptor mongoliensis',en:'ulna with quill knobs',ma:'75 do 71',m:['Kvržice',6,'na kosti'],t:'Na ovoj su kosti 2007. otkrivene kvržice u pravilnom razmaku. Ista takva mjesta imaju ptice, a na njima sjede velika pera.',g:'Izbroji kvržice uz rub kosti. Koliko ih je?',e:'k_gobi'},
{id:'ljuska_jajeta',naziv:'Ljuska dinosaurova jajeta',lat:'Elongatoolithidae',en:'eggshell',ma:'75 do 71',m:['Duljina',4,'cm'],t:'Tanka je kao kovanica, a po njoj teku sitne brazde. Takvih je komadića u Gobiju mnogo, ali lako ih je zamijeniti s kamenčićima.',g:'Prijeđi pogledom po brazdama. Kokošje je jaje glatko.',e:'k_gobi'},
{id:'lubanja_sisavca',naziv:'Lubanja malog sisavca',lat:'Zalambdalestes',en:'mammal skull',ma:'75 do 71',m:['Duljina',5,'cm'],t:'Zalambdalestes je bio malen i imao dugu njušku. Živio je među dinosaurima. Lubanja je velika kao orah i jako ju je teško uočiti.',g:'Vidiš li duge prednje zube?',e:'k_gobi'},
{id:'ostoderm_pinacosaurus',naziv:'Oklopna pločica',lat:'Pinacosaurus',en:'osteoderm',ma:'75 do 71',m:['Duljina',8,'cm'],t:'Pinakosaur je bio oklopljeni biljojed. Ovakve su mu koštane pločice rasle u koži, kao danas krokodilima.',g:'Pronađi greben na sredini. On je gledao prema van.',e:'k_gobi'}
];
export const GDJE_K={'sitno-gobi':['lubanja_protoceratops','gnijezdo','kandza_velociraptor','podlaktica_velociraptor','ljuska_jajeta','lubanja_sisavca','ostoderm_pinacosaurus']};
/* bočne slike za usporedbu veličina: širina i visina u metrima */
export const BOK_K={velociraptor:[2.13,.78],protoceratops:[2.27,.83],citipati:[2.75,1.59]};
export const TREN_K={
 velociraptor:{t:'Perje mu se nakostriješilo',h:'Gledaj ga dok ne stane i ne raširi ruke.'},
 protoceratops:{t:'Uhvaćen usred posla',h:'Pričekaj da jede ili da potrči.'},
 citipati:{t:'Sjedi na gnijezdu',h:'Snimi roditelja na jajima.'}};
export const kraj=id=>KRAJEVI.find(k=>k.id===id);
const uradjeno=(d,k)=>k.koraci.filter(([s])=>d.koraci?.[k.id]?.[s]).length;
/** krajevi u koje je igrač pozvan i koji mu je pozive prihvatio */
export const pozvan=d=>KRAJEVI.filter(k=>d.pozivi?.[k.id]||d.koraci?.[k.id]?.uvod).map(k=>k.id);
/** tko sad zove: prvi kraj zove kad je gotova ijedna stara ekspedicija, svaki sljedeći kad je u prethodnom riješeno barem troje */
export function poziv(d,gotovih){let ok=gotovih>0;for(const k of KRAJEVI){if(!ok)return null;if(!d.pozivi?.[k.id]&&!d.koraci?.[k.id]?.uvod)return k;ok=uradjeno(d,k)>=3;}return null;}
