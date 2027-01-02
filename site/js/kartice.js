// Kartice znanja: skupljaju se na terenu, a na ploči se po tri spajaju u otkriće. Otkriće daje sposobnost koja vrijedi u igri.
// Kartica: [naziv, rečenica, vrsta, (d)=>već zaslužena u prve četiri ekspedicije]. Vrste: kost, trag, zemlja, zivot.
import {el,ikona,izmijesaj} from './ikone.js';
import {zvuk} from './zvuk.js';
/** izgled krajeva i malih igara učita se tek kad zatreba */
export const stil=new Promise(r=>{if(document.querySelector('link[data-kraj]'))return r();const l=document.createElement('link');l.rel='stylesheet';l.href='css/kraj.css';l.dataset.kraj='1';l.onload=l.onerror=()=>r();document.head.append(l);});
const K=(d,e)=>d.koraci?.[e]||{},ima=(d,id)=>!!d.nalazi?.some(n=>n.id===id);
export const KARTICE={
 spuzva:['Kost kao spužva','Fosilna kost iznutra je puna sitnih rupica.','kost',d=>K(d,'hellcreek').kom>=1],
 nizbrdo:['Komadići idu nizbrdo','Kiša ih ispere, a ostatak kostura leži iznad.','trag',d=>K(d,'hellcreek').kom>=3],
 opseg:['Debela bedrena kost','Što je deblja, to nosi teže tijelo.','kost',d=>K(d,'hellcreek').masa],
 crta:['Crna crta s iridijem','Iznad nje nema velikih dinosaura.','zemlja',d=>K(d,'hellcreek').kpg],
 korak:['Razmak otisaka','Dug korak uz malo stopalo znači brz hod.','trag',d=>K(d,'istra').izracun],
 rep:['Nema brazde od repa','Uz otiske nema traga repa. Držao se u zraku.','trag',d=>K(d,'istra').izracun],
 toplina:['Zmija treba toplinu','Golema zmija raste samo ondje gdje je vruće.','zivot',d=>K(d,'cerrejon').duljina],
 pila:['Zub kao pila','Nazubljen rub reže meso, a tup drobi.','kost',d=>K(d,'more').duljina],
 zarasla:['Zarasla kost','Nova kost oko rane: životinja je preživjela.','kost',d=>ima(d,'rebro_ugriz')],
 /* Gobi */
 jezik:['Kost se lijepi za jezik','Rupice u kosti upijaju slinu. Kamen se ne lijepi.','kost'],
 dina:['Kosi slojevi pijeska','Ovako se slaže samo padina pješčane dine.','zemlja'],
 kod:['Crtični kod litice','Pijesak pamti kad su se sjever i jug zamijenili.','zemlja'],
 polozaj:['Kosti još na svojem mjestu','Nitko ih nije raznio. Zatrpane su vrlo brzo.','kost'],
 borba:['Dvoboj u pijesku','Dva dinosaura zatrpana usred borbe.','zivot'],
 prsten:['Jaja složena u krug','Sredina je prazna: ondje je sjedio roditelj.','trag'],
 zametak:['Zametak u jajetu','Sitne kosti u jajetu otkrile su čije je.','kost'],
 zagrljaj:['Kostur na gnijezdu','Ruke su raširene oko jaja, kao krila kvočke.','zivot'],
 kandza:['Podignuta pandža','U otiscima se vide samo dva prsta. Treći je bio u zraku.','trag'],
 kvrzice:['Kvržice na podlaktici','Iste ima ptica, ondje gdje sjede velika pera.','kost'],
 rodjaci:['Rođaci s otiskom perja','U Kini su nađeni bliski rođaci s perjem u kamenu.','trag'],
 jadac:['Kost jadac','Imaju je kokoš i Velociraptor.','kost'],
 sisavac:['Lubanja mala kao orah','Uz dinosaure su živjeli i sitni sisavci.','zivot'],
 /* Alberta */
 rogovi:['Pet nosnih rogova','Svaka životinja ima samo jedan. Bilo ih je barem pet.','kost'],
 uzrast:['Mladi i stari zajedno','U istom su sloju kosti svih veličina.','zivot'],
 poplava:['Kosti u riječnom pijesku','Slojevi pokazuju da ih je nanijela velika voda.','zemlja'],
 cijev:['Šuplja krijesta','U njoj su cijevi, savijene kao u trube.','kost'],
 racunalo:['Glas iz računala','Znanstvenici su cijev snimili i izračunali ton: dubok je.','trag'],
 uho:['Uho za duboke tonove','Duboki se glas u šumi čuje daleko.','zivot'],
 batina:['Batina na repu','Kosti u repu srasle su u čvrst držak.','kost'],
 kapak:['Oklopljeni kapci','Čak su i kapci imali koštanu pločicu.','kost'],
 oklop:['Ploče u koži','Oklop raste u koži, kao krokodilu na leđima.','kost'],
 godovi:['Godovi u kosti','Jedna tamna crta, jedna godina života.','kost'],
 pepeo:['Datum u pepelu','Kristal iz vulkana pamti kad je pepeo pao.','zemlja'],
 trbuh:['Ručak u trbuhu','U mladom gorgosauru nađene su noge manjeg dinosaura.','zivot'],
 /* Morrison */
 siljak:['Šiljak s repa','Stegosaur je njime mahao u visini tuđih bokova.','kost'],
 rupa:['Rupa u kralješku','Baš u nju pristaje šiljak stegosaura.','trag'],
 zracenje:['Kost koja zrači','Fosil je iz vode upio uranij. Uređaj ga čuje.','zemlja'],
 suplja:['Šuplji kralješci','Zračne komore čine dugi vrat lakim.','kost'],
 olovke:['Zubi kao olovke','Stoje samo sprijeda i čupaju lišće.','kost'],
 ploce:['Ploče na leđima','Dva reda visokih ploča. Vjerojatno su služile za pokazivanje.','kost'],
 paprat:['Nigdje trave','U juri su rasle paprati, cikasi i četinjače.','zivot'],
 /* Kem Kem */
 stozac:['Zub kao čunj','Okrugao je i gladak. Probode ribu, a ne reže meso.','kost'],
 crvena:['Crveni riječni pijesak','Golema rijeka nosila ga je prije 95 milijuna godina.','zemlja'],
 veslo:['Rep visok kao veslo','Dugi trnovi drže širok i plosnat rep.','kost'],
 plutaca:['Tijelo koje izranja','Model pun zraka iskoči čim ga pustiš.','zivot'],
 puna:['Gotovo puna kost','Takvu imaju pingvin i vodenkonj. Teška je kao uteg.','kost'],
 ljepilo:['Ljepilo svijetli','Ljubičasta svjetlost pokaže gdje je fosil sastavljen.','trag'],
 adresa:['Kamen je adresa','Mrvice stijene na kosti govore odakle je.','zemlja'],
 /* Patagonija */
 ljuskica:['Kvržice na ljusci','Kamenčić je gladak, a ljuska jaja puna kvržica.','trag'],
 uzbrdo:['Kiša nosi nizbrdo','Zato se izvor ljusaka uvijek traži uzbrdo.','trag'],
 razmak:['Gnijezdo do gnijezda','Između njih su samo dva do tri metra.','trag'],
 cvijet:['Kvržice kao cvijet','Koža nerođenog dinosaura sačuvala se u jajetu.','kost'],
 klinovi:['Zubići od dva milimetra','Tanki su kao klinovi. Takve imaju dugovrati biljojedi.','kost'],
 cetiri:['Četiri sloja jaja','Majke su se vraćale na isto mjesto.','zemlja'],
 sjever:['Zemljin magnet se okretao','Zrnca u glini pamte kamo je tada gledao sjever.','zemlja'],
 pore:['Jaje diše kroz rupice','Zakopano jaje treba ih puno više nego jaje na otvorenom.','zivot'],
 bezhvata:['Ruka bez pandži','Rame se okreće, ali prsti ne mogu ništa stisnuti.','kost'],
 /* Solnhofen */
 stranica:['Kamen se otvara kao knjiga','Tanke ploče razdvoje se po mekanoj crti.','zemlja'],
 dvije:['Dvije polovice fosila','Kost ostane na jednoj ploči, a otisak na drugoj.','trag'],
 kristal:['Crtež bez biljke','Dendrit je mineral. Naraste iz pukotine.','zemlja'],
 zadnji:['Trag s krajem','Potkovnjak je hodao gotovo deset metara i ostao na kraju traga.','trag'],
 slano:['Slana voda na dnu','Teža je, pa ostane ispod i ne miješa se.','zemlja'],
 nitko:['Dno bez ikoga','Bez kisika nema rakova ni crva da raznesu kosti.','zivot'],
 uztijelo:['Pera uz samo tijelo','Otkrila ih je tek ljubičasta svjetlost.','kost'],
 crno:['Boja iz zrnaca','Duguljasta zrnca u peru znače crnu boju.','zivot'],
 nalet:['Krilo kao u fazana','Takve kosti služe za kratke i nagle letove.','kost'],
 /* Klondike */
 otopi:['Voda umjesto čekića','Mlaz otopi smrznuto blato, a kost ostane cijela.','zemlja'],
 navlaka:['Navlaka na rogu','Od iste je tvari kao nokti. Inače istrune, a u ledu ostane.','kost'],
 turpija:['Zub kao turpija','Tanki grebeni melju travu. Takav zub treba stepu.','kost'],
 kvrge:['Zub s kvrgama','Kvrge drobe grančice. Takav zub treba šumu.','kost'],
 smocnica:['Smočnica ispod zemlje','Sjemenke iz gnijezda kažu što je nekad raslo.','zivot'],
 datum:['Pepeo je datum','Ispod bijele crte starije je, iznad nje mlađe.','zemlja'],
 hladno:['Hladno i cijelo','Smrznuto tijelo ne istrune. Kad se otopi, počne se kvariti.','zivot'],
 kljovnik:['Kljova je dnevnik','Svaki dan raste nov sloj, tanak kao papir.','kost'],
 adresa2:['Trava ima adresu','Tlo se razlikuje od kraja do kraja. Trag tla uđe u travu, pa u kljovu.','trag'],
 zavjetrina:['Topli veliki susjed','Male uši, kratak rep i gusta vuna čuvaju toplinu.','zivot'],
 /* Krapina */
 kipar:['Potok je kipar','Krapinica je izdubila špilju, a onda se urezala dvadeset pet metara niže.','zemlja'],
 zaobljen:['Zaobljen kamen','Kamen zaobli samo voda. Gdje leže oblutci, nekad je tekao potok.','trag'],
 tri_boje:['Tri boje ognjišta','Bijeli pepeo, pod njim crni ugljen, a dolje crvena zemlja.','zemlja'],
 nagib:['Nagib crta na zubu','Dešnjak i ljevak ostave crte nagnute na različite strane.','trag'],
 korijen:['Korijen još raste','Djetetu je korijen zuba kratak i na dnu otvoren.','kost'],
 koso:['Svjetlo sa strane','Svjetlo odozgo sakrije ureze, a svjetlo sa strane ih otkrije.','trag'],
 ladica:['Ladica puna tajni','Stara zbirka čeka nekoga tko će je ponovno dobro pogledati.','kost'],
 klinovi_lica:['Klinovi na lubanji','Duljina klina kaže koliko je mesa bilo na kosti.','kost'],
 radari:['Uši kao radari','Nosorog slabije vidi, ali uši okreće svaku na svoju stranu.','zivot'],
 rub_kamena:['Udarac po rubu','Oštar odbojak odleti samo kad udariš blizu ruba.','trag']};
export const OTKRICA=[
 {id:'nisan',p:'Što sve možeš saznati iz jedne kosti ili jednog traga?',d:['opseg','pila','korak'],z:'Opseg daje težinu, zub jelovnik, a korak brzinu. Mjerenje je supermoć!',m:['Mirna ruka','Praćka ti pokazuje dvostruko dulju putanju.','pracka']},
 {id:'oko',p:'Kako u hrpi kamenja prepoznati kost?',d:['spuzva','nizbrdo','jezik'],z:'Pratiš komadiće uzbrdo, tražiš rupice, a na kraju pomaže i jezik.',m:['Oštro oko','Skriveni nalazi zablistaju već izdaleka.','oko']},
 {id:'oluja',p:'Zašto su kosturi u Gobiju tako cijeli?',d:['dina','polozaj','borba'],z:'Pijesak dine zatrpao ih je u trenu, prije nego što ih je itko raznio.',m:['Čitaš vjetar','Pješčanu oluju osjetiš puno ranije.','struja']},
 {id:'sat',p:'Kako znamo koliko je star neki fosil?',d:['crta','kod','dina'],z:'Slojevi su kao kalendar: iridij, magnetski zapis i vrsta pijeska govore koja je stranica.',m:['Sat u kamenu','Na karti vidiš gdje su skriveni nalazi.','slojevi']},
 {id:'gips',p:'Je li Oviraptor bio kradljivac jaja?',d:['prsten','zametak','zagrljaj'],z:'Nije! Takva su jaja nesli on i njegovi rođaci, i grijali ih. Gotovo 70 godina krivo smo ga optuživali.',m:['Čvrst gips','Fosil na putu trpi upola manje štete.','stit']},
 {id:'pogled',p:'Kako znamo da je Velociraptor imao perje?',d:['kvrzice','rodjaci','jadac'],z:'Kvržice za pera, pernati rođaci i ptičji jadac. Sve vodi do ptica.',m:['Pogled zvijeri','Grabežljivac te se dulje boji napasti.','dalekozor']},
 {id:'krdo',p:'Kako znamo da su centrosauri živjeli u krdu?',d:['rogovi','uzrast','poplava'],z:'Stotine životinja svih uzrasta, u istom sloju. Utopile su se zajedno.',m:['Osluškuješ tlo','Zvečarku i odron čuješ puno prije.','val']},
 {id:'rog',p:'Kako se glasao Parasaurolophus?',d:['cijev','racunalo','uho'],z:'Trubio je dubokim tonom koji se čuo daleko kroz šumu.',m:['Rog od krijeste','U prošlosti dubokim tonom možeš umiriti krdo.','nota']},
 {id:'oklop',p:'Kako se Euoplocephalus branio?',d:['batina','kapak','oklop'],z:'Oklop od glave do repa, čak i na kapcima. A velika batina mogla je slomiti kost.',m:['Čvrst ruksak','Prvi udarac na terenu ne oduzme ti srce.','stit']},
 {id:'gorgo',p:'Jesu li mladi i odrasli gorgosauri lovili isto?',d:['godovi','trbuh','pila'],z:'Nisu! Mladi od šest godina lovio je sitan i brz plijen. Tek je velik mogao na krupnog.',m:['Brz oporavak','Srca ti se na terenu vraćaju dvostruko brže.','srce']},
 {id:'korak',p:'Kako znamo da su se alosaur i stegosaur borili?',d:['siljak','rupa','zarasla'],z:'Šiljak pristaje u rupu, a kost je zarasla. Alosaur je preživio udarac!',m:['Siguran korak','Možeš skočiti s veće visine bez ozljede.','sapa']},
 {id:'vrat',p:'Kako je Diplodocus nosio tako dug vrat?',d:['suplja','olovke','paprat'],z:'Kosti su bile šuplje, glava sitna, a hrana posvuda oko njega.',m:['Lagana torba','Trčiš brže, čak i s teretom.','torba']},
 {id:'rijeka',p:'Je li Spinosaurus živio uz vodu?',d:['stozac','veslo','puna'],z:'Jest! Zub za ribu, rep kao veslo i teška kost. Samo se o ronjenju još raspravlja.',m:['Korak kroz rijeku','Kroz vodu hodaš puno brže.','val']},
 {id:'adresa',p:'Kako otkriti odakle je fosil bez zapisa?',d:['ljepilo','adresa','crvena'],z:'Prvo provjeri je li pravi. Zatim usporedi mrvice stijene na njemu s liticama.',m:['Znaš put','Tvoje terensko vozilo ide brže.','auto']},
 {id:'rodiliste',p:'Kako su titanosauri čuvali jaja?',d:['razmak','pore','cetiri'],z:'Gradili su gnijezda jedno do drugoga i vraćali se. Jesu li jaja pokrili, o tome se još raspravlja.',m:['Siguran u krdu','Uz velikog biljojeda grabežljivac te teže primijeti.','stit']},
 {id:'zametak2',p:'Kako znamo čija su jaja iz Patagonije?',d:['ljuskica','cvijet','klinovi'],z:'Ljuska nije dovoljna. Tek su koža i zubići u jajetu odali dugovratog biljojeda.',m:['Oko mikroskopa','Dalekozor ti jače približi daleka mjesta.','dalekozor']},
 {id:'knjiga',p:'Zašto su fosili iz Solnhofena tako cijeli?',d:['stranica','slano','nitko'],z:'Na slanom dnu bez kisika nitko ih nije dirao, a sitan mulj pokrio je i najtanje ticalo.',m:['Široki kist','Nalaz očistiš puno brže.','kist']},
 {id:'krilo',p:'Je li Archaeopteryx mogao letjeti?',d:['uztijelo','nalet','dvije'],z:'Najvjerojatnije jest, ali kratko i naglo, kao fazan. Kako je polijetao, još se ne zna.',m:['Sokolovo oko','Fotoaparat ti još jače približi životinju.','foto']},
 {id:'stepa',p:'Kakav je Klondike bio u ledeno doba?',d:['turpija','smocnica','datum'],z:'Hladna i suha stepa puna trave, gotovo bez drveća. To kažu zub, sjemenke i slojevi uz isti pepeo.',m:['Krznena kapa','Na hladnoći izdržiš dvostruko dulje.','srce']},
 {id:'ledenica',p:'Zašto su nalazi iz Klondikea tako cijeli?',d:['otopi','navlaka','hladno'],z:'Tlo se nije otopilo trideset tisuća godina. U ledu su ostali i koža, i dlaka, i navlaka roga.',m:['Jaka svjetiljka','Svjetiljka ti noću svijetli puno jače.','sunce']},
 {id:'tragovi130',p:'Kako znamo što su ljudi radili u špilji?',d:['tri_boje','nagib','rub_kamena'],z:'Nitko nije ništa zapisao, ali tragovi govore. Ognjište, crte na zubima i kameno oruđe pričaju o jednom običnom danu.',m:['Tih korak','Životinje oko krapinske špilje čuju te dvostruko slabije.','sapa']},
 {id:'zbirka',p:'Može li stara ladica dati novo otkriće?',d:['koso','ladica','korijen'],z:'Može! Orlove su kandže u ladici čekale više od sto godina. Novo svjetlo ili rendgen otkriju ono što nitko prije nije vidio.',m:['Pas istražitelj','Pas ti nanjuši skrivene nalaze iz dvostruko veće daljine.','sapa']}];
/** ima li igrač sposobnost iz otkrića */
export const moc=(d,id)=>!!d.spojeno?.[id];
export const imaKarticu=(d,id)=>!!d.kartice?.[id]||!!KARTICE[id]?.[3]?.(d);
export const kartice=d=>Object.keys(KARTICE).filter(id=>imaKarticu(d,id));
/** pitanja koja su se već otvorila: imaš barem jedan dokaz */
export const otvorena=d=>OTKRICA.filter(o=>moc(d,o.id)||o.d.some(k=>imaKarticu(d,k)));
export const spremna=d=>OTKRICA.filter(o=>!moc(d,o.id)&&o.d.every(k=>imaKarticu(d,k)));
const IKV={kost:'kopaj',trag:'sapa',zemlja:'slojevi',zivot:'oko'};
export const slikaKartice=(id,o='button')=>{const[n,t,v]=KARTICE[id],b=el(o,'zn-k v-'+v);if(o==='button')b.type='button';b.dataset.id=id;const i=el('span','zn-i');i.append(ikona(IKV[v]));b.append(i,el('b','',n),el('span','zn-t',t));return b;};
/** nova kartica: doleti na zaslon; kad su skupljena tri dokaza, odmah nudi spajanje */
export async function dajKarticu(w,...L){const d=w.app.st.d,D=d.kartice||(d.kartice={}),N=L.filter(id=>KARTICE[id]&&!imaKarticu(d,id));if(!N.length)return 0;const prije=new Set(spremna(d).map(o=>o.id));for(const id of N)D[id]=1;w.app.st.spremi();w.zamrzni(true);const p=el('div','nova-k');p.append(el('b','nova-k-n',N.length>1?'Nove kartice znanja':'Nova kartica znanja'));const r=el('div','nova-k-r');N.forEach((id,i)=>{const k=slikaKartice(id,'div');k.style.setProperty('--i',i);r.append(k);});const b=el('button','gumb glavni','Spremi');b.type='button';p.append(r,b);w.ui.append(p);zvuk.nalaz();b.focus({preventScroll:true});await new Promise(res=>{b.onclick=()=>{zvuk.klik();res();};});p.remove();w.zamrzni(false);
  const s=spremna(d).find(o=>!prije.has(o.id));if(s)w.obavijest('Imaš tri dokaza!',s.p,'zvijezda',{gumb:'Složi otkriće',radnja:()=>ploca(w,s.id),traje:20,k:'otk'});return N.length;}
/** ploča otkrića: pitanje, tri mjesta za dokaze i sve skupljene kartice */
export function ploca(w,prvo){const d=w.app.st.d,O=otvorena(d);if(w._ploca)return Promise.resolve();if(!O.length)return w.govor([{t:'Ploča je još prazna. Na terenu ćeš skupljati kartice znanja, a ovdje ih spajaš u otkrića.',gumb:'Dobro'}]);w._ploca=1;w.zamrzni(true);return new Promise(res=>{let i=Math.max(0,O.findIndex(o=>prvo?o.id===prvo:spremna(d).includes(o)));if(!prvo&&!spremna(d).length)i=Math.max(0,O.findIndex(o=>!moc(d,o.id)));let S=[];const p=el('div','ploca');p.setAttribute('role','dialog');p.setAttribute('aria-label','Ploča otkrića');w.ui.append(p);
  const van=()=>{zvuk.klik();p.remove();w._ploca=0;w.zamrzni(false);w.osvjezi?.();res();};
  const crt=()=>{const o=O[i],ri=moc(d,o.id);const v=el('header','pl-v'),l=el('button','okrugli'),r=el('button','okrugli'),x=el('button','okrugli');l.append(ikona('izlaz'));l.setAttribute('aria-label','Prethodno pitanje');r.append(ikona('igraj'));r.setAttribute('aria-label','Sljedeće pitanje');x.textContent='×';x.className='okrugli pl-x';x.setAttribute('aria-label','Zatvori ploču');for(const b of[l,r,x])b.type='button';l.onclick=()=>{zvuk.klik();i=(i+O.length-1)%O.length;S=[];crt();};r.onclick=()=>{zvuk.klik();i=(i+1)%O.length;S=[];crt();};x.onclick=van;l.hidden=r.hidden=O.length<2;v.append(l,el('b','',`Ploča otkrića ${i+1}/${O.length}`),r,x);
    const pi=el('h3','',o.p),mj=el('div','pl-m');const prik=ri?o.d:S;for(let k=0;k<3;k++){const id=prik[k];if(id){const c=slikaKartice(id);if(!ri)c.onclick=()=>{zvuk.klik();S.splice(k,1);crt();};else c.disabled=true;mj.append(c);}else mj.append(el('div','pl-prazno',`${k+1}. dokaz`));}
    const do_=el('div','pl-d');if(ri){do_.append(el('p','pl-z',o.z));const m=el('p','pl-s');m.append(ikona(o.m[2]),el('span','',`${o.m[0]}: ${o.m[1]}`));do_.append(m);}else{const ka=kartice(d).filter(k=>!S.includes(k)),fali=o.d.filter(k=>!imaKarticu(d,k)).length;const g=el('button','gumb glavni',S.length<3?`Odaberi još ${3-S.length}`:'Provjeri dokaze');g.type='button';g.disabled=S.length<3;g.onclick=()=>provjeri(o);do_.append(g);if(fali)do_.append(el('p','pl-f',fali===1?'Jedan dokaz još te čeka na terenu.':`Na terenu te čekaju još ${fali} dokaza.`));const R=el('div','pl-k');ka.forEach(id=>{const c=slikaKartice(id);c.onclick=()=>{if(S.length>=3)return;zvuk.klik();S.push(id);crt();};R.append(c);});do_.append(R);}
    const y=p.querySelector('.pl-k')?.scrollTop||0;p.replaceChildren(v,pi,mj,do_);const q=p.querySelector('.pl-k');if(q)q.scrollTop=y;};
  const provjeri=o=>{const ok=S.filter(k=>o.d.includes(k));if(ok.length===3){(d.spojeno||(d.spojeno={}))[o.id]=1;w.app.st.spremi();w.app.vjestina('zakljucivanje',3);zvuk.nalaz();S=[];crt();p.classList.add('slavi');setTimeout(()=>p.classList.remove('slavi'),1600);const b=el('button','gumb glavni','Odlično!');b.type='button';b.onclick=van;p.querySelector('.pl-d').append(b);b.focus({preventScroll:true});}else{zvuk.netocno();S=ok;crt();p.querySelector('.pl-m').classList.add('trese');const f=el('p','pl-f',ok.length?`${ok.length===1?'Jedan dokaz vrijedi':'Dva dokaza vrijede'}. Što još odgovara na pitanje?`:'Nijedan ne odgovara baš na ovo pitanje. Pročitaj ga još jednom.');p.querySelector('.pl-d .gumb')?.after(f);}};
  w._plocaT={O,odaberi(L){S=[...L];crt();},provjeri:()=>provjeri(O[i]),van};crt();});}
export const promijesane=d=>izmijesaj(kartice(d));
