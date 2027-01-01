// Na današnji dan: [mjesec, dan, godina, naslov, tekst, poveznica, natpis poveznice]
// Svaki je datum provjeren. Gdje se izvori ne slažu, to piše u tekstu ili datum nije uvršten.
export const DANI=[
[1,6,1912,'Kontinenti se miču!','Alfred Wegener prvi je put objasnio kolegama u Frankfurtu da su kontinenti nekoć bili spojeni. Gotovo mu nitko nije vjerovao. Danas znamo da je bio u pravu.','#karte-globus','Zavrti globus'],
[1,11,1638,'Rođen je Nicolas Steno','Ljudi su okamenjene zube zvali „kamenim jezicima”. Steno je razrezao glavu velikog morskog psa i vidio iste takve zube. Danas znamo da su mnogi od njih pripadali megalodonu.','#lab-zub-megalodon','Pogledaj zub'],
[1,23,1857,'Rođen je Andrija Mohorovičić','Rodio se u Voloskom kraj Opatije. Iz zapisa potresa otkrio je gdje prestaje Zemljina kora, a počinje plašt. Granica se u cijelom svijetu zove Moho, po njemu.','#karte','Otvori karte'],
[1,26,1884,'Rođen je Roy Chapman Andrews','Vodio je velike ekspedicije u pustinju Gobi. Ondje su njegovi suradnici našli dinosaure i cijela gnijezda jaja.','#iskra','Pitaj Iskru'],
[2,3,1790,'Rođen je Gideon Mantell','Liječnik koji je u slobodno vrijeme skupljao fosile. Godine 1825. opisao je Iguanodona, jednog od prvih poznatih dinosaura.','#dnevnik-crtaj','Nacrtaj zub'],
[2,4,1922,'Rođena je Joan Wiffen','Govorili su da na Novom Zelandu nema dinosaura. Joan Wiffen, koja je sve naučila sama, 1975. ih je pronašla.','#istrazivanja','Pokreni svoje istraživanje'],
[2,5,2009,'Svijet upoznaje Titanobou','Časopis Nature objavio je opis zmije duge gotovo 13 metara. Kosti su ležale u rudniku Cerrejón u Kolumbiji.','#teren-cerrejon','Kreni u Cerrejón'],
[2,6,1913,'Rođena je Mary Leakey','Vodila je istraživanje tragova u Laetoliju u Tanzaniji. Naši su preci ondje hodali po vulkanskom pepelu prije oko 3,6 milijuna godina.','#lab-tragovi','Pročitaj trag'],
[2,11,1905,'Rođen je Zdeněk Burian','Češki slikar koji je naslikao stotine prizora iz davne prošlosti. Njegove su slike i danas među najpoznatijima na svijetu.','#dnevnik-crtaj','Nacrtaj svoj prizor'],
[2,12,1873,'Rođen je Barnum Brown','Godine 1902. u Hell Creeku pronašao je prvi kostur po kojem je opisan T. rex. Istog je dana, ali 1809., rođen Charles Darwin.','#teren-hellcreek','Kreni u Hell Creek'],
[2,20,1824,'Prvi dinosaur dobiva ime','William Buckland predstavio je Megalosaurusa. Riječ „dinosaur” tada još nije postojala. Smišljena je osamnaest godina poslije.','#atlas','Životinje koje poznaješ'],
[3,3,null,'Svjetski dan divljih vrsta','Dan za životinje i biljke koje danas žive u prirodi. I one će jednom biti nečija prošlost.','#atlas','Životinje koje poznaješ'],
[3,23,1769,'Rođen je William Smith','Kopao je kanale i primijetio da svaki sloj ima svoje fosile. Po tome je nacrtao prvu geološku kartu cijele Engleske i Walesa.','#pocetna','Pogledaj geološki stup'],
[4,25,1925,'Rođena je Zofia Kielan-Jaworowska','Poljska paleontologinja koja je vodila ekspedicije u Gobi. Njezini su timovi našli dinosaure i sitne sisavce koji su živjeli uz njih.','#kviz','Riješi kviz'],
[5,12,1905,'London dobiva Dippyja','U Prirodoslovnom muzeju otkriven je odljev kostura diplodoka. Dijelovi su stigli brodom u 36 sanduka.','#lab-kostur','Složi kostur'],
[5,13,1888,'Rođena je Inge Lehmann','Danska znanstvenica koja je iz valova potresa zaključila da u središtu Zemlje postoji čvrsta jezgra.','#iskra','Pitaj Iskru'],
[5,17,2000,'Sue izlazi pred publiku','Muzej u Chicagu prvi je put pokazao Sue, jedan od najpotpunijih kostura T. rexa na svijetu.','#teren-hellcreek','Kreni u Hell Creek'],
[5,21,1799,'Rođena je Mary Anning','Kao djevojčica skupljala je fosile na obali Engleske i prodavala ih. Pronašla je ihtiosaure i plesiosaura. Znanstvenici su dolazili k njoj po savjet.','#istrazivanja','Pokreni svoje istraživanje'],
[5,23,1707,'Rođen je Carl Linnaeus','Smislio je da svaka vrsta ima ime od dvije riječi. Zato pišemo Tyrannosaurus rex i Homo sapiens.','#atlas','Čitaj latinska imena'],
[6,6,1980,'Asteroid pod sumnjom','Luis i Walter Alvarez s kolegama su objavili da u tankom sloju gline ima neobično mnogo iridija. Zaključili su: udario je asteroid.','#pocetna','Pronađi taj sloj'],
[6,11,1993,'U kina stiže Jurski park','Film je oduševio svijet. Ali velociraptor je bio malen, imao je perje, a većina dinosaura iz filma živjela je u kredi, a ne u juri.','#kviz','Riješi kviz'],
[6,15,1850,'Rođen je Charles Sternberg','Sa sedamnaest je odlučio da će tražiti fosile. Kad bi naišao na bogato mjesto, pisao je, hodao je po zraku noseći nalaze kući. A kad bi se vratio praznih ruku, jedva je vukao noge.','#dnevnik-biljeske','Zapiši svoj nalaz'],
[6,16,null,'Svjetski dan morskih kornjača','Morske kornjače plivaju oceanima više od 100 milijuna godina. Preživjele su i asteroid.','#atlas','Pronađi kornjaču'],
[6,30,1908,'Eksplozija iznad Sibira','Svemirsko tijelo raspalo se iznad rijeke Tunguske i srušilo šumu. Zato je danas Međunarodni dan asteroida.','#karte-globus','Zavrti globus'],
[7,13,1923,'Gnijezdo u Gobiju','Ekspedicija Roya Chapmana Andrewsa našla je gnijezdo dinosaurovih jaja. Mislili su da su od protoceratopsa. Tek je zametak nađen 1993. pokazao da takva jaja pripadaju oviraptoridima.','#kviz','Riješi kviz'],
[7,14,null,'Dan morskih pasa','Morski psi stariji su od dinosaura, pa čak i od prvih šuma. Većina vrsta čovjeku nije opasna.','#atlas-megalodon','Upoznaj megalodona'],
[7,16,null,'Svjetski dan zmija','Danas živi oko četiri tisuće vrsta zmija. I najdulji izmjereni pitoni jedva prelaze polovicu Titanoboe.','#atlas-titanoboa','Upoznaj Titanobou'],
[7,28,1840,'Rođen je Edward Drinker Cope','S Othnielom Marshom natjecao se tko će naći više dinosaura. Zbog žurbe su obojica griješila: jednom je glavu stavio na kraj repa!','#lab-kostur','Složi kostur bez greške'],
[7,30,1920,'Rođena je Marie Tharp','Nacrtala je kartu oceanskog dna i u sredini Atlantika otkrila golemu pukotinu. Ondje se dno i danas razmiče.','#karte-globus','Pogledaj Atlantik'],
[8,12,1990,'Pronađena je Sue','Autu je pukla guma, pa je Sue Hendrickson otišla razgledati stijene. Vidjela je kosti u litici i pronašla golemog T. rexa.','#teren-hellcreek','Traži i ti'],
[8,17,1909,'Zid pun dinosaura','Earl Douglass u Utahu je ugledao kralješke golemog sauropoda. Oko 1500 kostiju i danas viri iz te stijene.','#teren-alat-iskop','Kreni kopati'],
[8,23,1899,'Pronađen je krapinski pračovjek','Dragutin Gorjanović-Kramberger došao je vlakom iz Zagreba i na Hušnjakovu prepoznao važno nalazište. Ondje su nađene stotine kostiju neandertalaca.','#zadaci-krapina','Isplaniraj izlet'],
[8,30,1909,'Životinje koje nitko nije vidio','Krajem kolovoza Charles Walcott pronašao je u Kanadi Burgess Shale. Ondje su sačuvane i mekane životinje iz kambrija, stare oko 508 milijuna godina.','#karte-globus-508','Vidi Zemlju u kambriju'],
[9,12,1940,'Otkrivena je špilja Lascaux','Mladić Marcel Ravidat pronašao je u Francuskoj špilju punu slika konja, bikova i jelena starih oko 17 000 godina. Priča kaže da je ulaz otkrio njegov pas Robot.','#dnevnik-crtaj','Nacrtaj svoju špilju'],
[10,4,1915,'Zaštićen je zid s kostima','Nalazište Earla Douglassa postalo je nacionalni spomenik. Posjetitelji ondje i danas mogu dodirnuti prave kosti u stijeni.','#karte-istra','Zaštićena mjesta u Istri'],
[10,6,null,'Međunarodni dan georaznolikosti','UNESCO-ov dan za stijene, fosile, špilje i krajolike. Hrvatska ima tri geoparka: Papuk, Vis te Biokovo s Imotskim jezerima.','#zadaci-grad','Traži fosile u gradu'],
[10,8,1909,'Potres koji je otkrio Moho','Potres u Pokuplju zatresao je i Zagreb. Andrija Mohorovičić iz njegovih je valova otkrio granicu između Zemljine kore i plašta.','#iskra','Pitaj Iskru'],
[10,21,1874,'Rođen je Charles R. Knight','Slikao je dinosaure onako kako su ih tada zamišljali. Slabo je vidio, pa je radio s licem tik uz platno.','#dnevnik-crtaj','Nacrtaj dinosaura'],
[10,25,1856,'Rođen je Dragutin Gorjanović-Kramberger','Rođen je u Zagrebu. Istražio je Krapinu, a proučavao je i ribe i kitove iz mora koje je bilo nad Zagrebom.','#karte-mjesta','Pogledaj nalazišta'],
[11,1,1880,'Rođen je Alfred Wegener','Proučavao je vrijeme i led, a proslavio se zamisli o kontinentima koji putuju.','#karte-globus','Zavrti globus'],
[11,9,1880,'Veliki zagrebački potres','Jačina mu je bila oko 6,3. Oštetio je katedralu i velik dio grada. Poslije njega znanstvenici su počeli ozbiljno pratiti potrese u Hrvatskoj.','#iskra','Pitaj Iskru'],
[11,14,1797,'Rođen je Charles Lyell','Tvrdio je da Zemlju polako mijenjaju iste sile koje vidimo i danas: kiša, rijeke i vulkani. Trebalo im je samo jako mnogo vremena.','#zadaci-vrpca','Izradi vremensku traku'],
[11,24,1974,'Pronađena je Lucy','Donald Johanson i Tom Gray u Etiopiji su našli kostur naše davne srodnice koja je hodala na dvije noge prije 3,2 milijuna godina. Istog je dana 1859. objavljena Darwinova knjiga O podrijetlu vrsta.','#rjecnik','Otvori rječnik'],
[12,5,null,'Svjetski dan tla','U tlu žive milijarde sićušnih bića. Od nekadašnjih tala nastale su i stijene u kojima tražimo dinosaure.','#zadaci','Izađi van'],
[12,8,2016,'Rep u jantaru','Objavljeno je otkriće komadića repa malog dinosaura u jantaru starom oko 99 milijuna godina. Na njemu se i danas vidi perje.','#kviz','Riješi kviz'],
[12,10,1823,'Mary Anning nalazi plesiosaura','Prvi gotovo potpun kostur bio je tako neobičan da su neki mislili da je krivotvorina. Nije bio.','#iskra','Pitaj Iskru'],
[12,22,1938,'Živi fosil iz mreže','Marjorie Courtenay-Latimer u ulovu ribara u Južnoj Africi našla je latimeriju. Mislilo se da je ta skupina riba izumrla još s dinosaurima.','#atlas','Životinje koje poznaješ'],
[12,27,1831,'Darwin kreće na put','Brod Beagle isplovio je iz Engleske. Darwin je na putu skupljao i fosile golemih izumrlih ljenivaca.','#teren-istra','Kreni i ti'],
[12,31,1853,'Večera u iguanodonu','Kipar Benjamin Waterhouse Hawkins pozvao je znanstvenike na novogodišnju večeru. Stol je stajao u kalupu iguanodona prirodne veličine!','#dnevnik-crtaj','Nacrtaj tu večeru']
];
const DM=[31,29,31,30,31,30,31,31,30,31,30,31],rb=(m,d)=>DM.slice(0,m-1).reduce((a,b)=>a+b,0)+d;
export const MJESECI=['siječnja','veljače','ožujka','travnja','svibnja','lipnja','srpnja','kolovoza','rujna','listopada','studenoga','prosinca'];
export const MJ=['Siječanj','Veljača','Ožujak','Travanj','Svibanj','Lipanj','Srpanj','Kolovoz','Rujan','Listopad','Studeni','Prosinac'];
const obj=(a,za)=>({m:a[0],d:a[1],g:a[2],n:a[3],t:a[4],v:a[5],vn:a[6],za,id:`${a[0]}-${a[1]}`});
/** događaji poredani od danas nadalje; `za` je broj dana do njih */
export const odDanas=(kad=new Date())=>{const D=new Date(kad.getFullYear(),kad.getMonth(),kad.getDate());return DANI.map(a=>{let q=new Date(D.getFullYear(),a[0]-1,a[1]);if(q<D)q=new Date(D.getFullYear()+1,a[0]-1,a[1]);return obj(a,Math.round((q-D)/864e5));}).sort((a,b)=>a.za-b.za);};
export const poRedu=()=>[...DANI].sort((a,b)=>rb(a[0],a[1])-rb(b[0],b[1])).map(a=>obj(a,0));
export const prije=(g,kad=new Date())=>kad.getFullYear()-g;
