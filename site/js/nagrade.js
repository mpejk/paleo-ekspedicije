// Oprema koja se ne može kupiti: dobije se samo znanjem. Izgled u 3D je u oprema.js, a slike u img/op.
// uvjet: ['v',kraj] za kostur u dvorani, ['m',metoda,razina] ili ['o',broj otkrića] ili ['u',kraj] za zlato na utrci ili ['c',kraj,list] za čuvarski ispit ili ['n',kraj,broj] za noćna otkrića ili ['d',broj] za riješene zadatke dana ili ['e',broj] za kosture složene s ekipom ili ['k',broj] za nađene kutije ili ['l',broj] za životinje na stablu života ili ['b',životinja] za jednu određenu
export const NAGRADE=[
 {id:'naocale',s:'lice',n:'Pustinjske naočale',t:'Pijesak ti više ne smeta.',u:['m','vjetar',1]},
 {id:'plast',s:'leda',n:'Vjetrovni plašt',t:'Vijori kad trčiš.',u:['m','vjetar',3]},
 {id:'cizme',s:'noge',n:'Magnetske čizme',t:'Svijetle pri svakom koraku.',u:['m','magnet',1]},
 {id:'iskre',s:'trag',n:'Trag od iskri',t:'Ostaje iza tebe dok trčiš.',u:['m','magnet',3]},
 {id:'kostur',s:'majica',n:'Majica kostur',t:'Rebra koja svijetle.',u:['m','tafonomija',1]},
 {id:'kaciga',s:'glava',n:'Kaciga protoceratops',t:'Prava lubanja na glavi.',u:['m','tafonomija',3]},
 {id:'krijesta',s:'glava',n:'Pernata krijesta',t:'Kao u citipatija.',u:['m','srodstvo',1]},
 {id:'krila',s:'ruke',n:'Pernata krila',t:'Pera sjede kao na podlaktici velociraptora.',u:['m','srodstvo',3]},
 {id:'rendgen',s:'auto',n:'Rendgensko vozilo',t:'Svijetli kao uređaj za kosti.',u:['m','otisak',1]},
 {id:'zlatno',s:'auto',n:'Zlatno vozilo',t:'Vidi se s druge strane pustinje.',u:['m','otisak',3]},
 {id:'robo',s:'prat',n:'Robo-raptor',t:'Trči za tobom kamo god kreneš.',u:['m','pokus',1]},
 {id:'zrobo',s:'prat',n:'Zlatni robo-raptor',t:'Jedini takav.',u:['m','pokus',3]},
 {id:'holo',s:'prat',n:'Hologram protoceratopsa',t:'Mladunac od svjetla.',u:['o',3]},
 {id:'holorex',s:'prat',n:'Hologram T. rexa',t:'Mali kralj, od svjetla.',u:['o',6]},
 {id:'rep',s:'rep',n:'Pernati rep',t:'Lepeza od pera. Maše dok trčiš.',u:['z','k_gobi',3]},
 {id:'mladunac',s:'prat',n:'Mladunac protoceratopsa',t:'Slijedi te kamo god kreneš.',u:['z','k_gobi',9]},
 {id:'batina',s:'rep',n:'Rep s batinom',t:'Koštana batina njiše se za tobom.',u:['z','k_alberta',3]},
 {id:'citi',s:'prat',n:'Mali Citipes',t:'Brz je kao ti. Možda i brži.',u:['z','k_alberta',9]},
 {id:'ploce',s:'leda',n:'Ploče stegosaura',t:'Zacrvene se dok trčiš.',u:['z','k_morrison',3]},
 {id:'diplo',s:'prat',n:'Mladi diplodocus',t:'Najduži vrat među pratiteljima.',u:['z','k_morrison',9]},
 {id:'jedro',s:'leda',n:'Jedro spinosaura',t:'Trči i jedro će se raširiti.',u:['z','k_kemkem',3]},
 {id:'spinko',s:'prat',n:'Mladi spinosaurus',t:'Jedro mu tek raste.',u:['z','k_kemkem',9]},
 {id:'ljuska',s:'glava',n:'Kapa od ljuske',t:'Pola jajeta, puno kvržica.',u:['z','k_patagonija',3]},
 {id:'titi',s:'prat',n:'Mladi titanosaur',t:'Na njušci ima sitan rog.',u:['z','k_patagonija',9]},
 {id:'crnopero',s:'glava',n:'Crno pero za šešir',t:'Uža strana reže zrak.',u:['z','k_solnhofen',3]},
 {id:'praptica',s:'prat',n:'Praptica',t:'Potrči i poletjet će za tobom.',u:['z','k_solnhofen',9]},
 {id:'mamutka',s:'glava',n:'Kapa mamut',t:'Kljove, uši i surla koja maše.',u:['z','k_yukon',3]},
 {id:'mamo',s:'prat',n:'Mali mamut',t:'Kad staneš, podigne surlu i miriše te.',u:['z','k_yukon',9]},
 {id:'medka',s:'glava',n:'Kapa medvjed',t:'Topla je kao medvjeđe krzno.',u:['z','k_krapina',3]},
 {id:'medo',s:'prat',n:'Mali medvjed',t:'Kad staneš, uspravi se i njuši.',u:['z','k_krapina',9]},
 {id:'ovratnik',s:'leda',n:'Ovratnik centrosaura',t:'Koštani štit sa šiljcima.',u:['m','broj',1]},
 {id:'rogovi',s:'glava',n:'Kaciga centrosaurus',t:'Lubanja s rogom na nosu.',u:['m','broj',3]},
 {id:'cijev',s:'glava',n:'Krijesta truba',t:'Duga i šuplja, kao u parasaurolofa.',u:['m','truba',1]},
 {id:'parko',s:'prat',n:'Mladi parasaurolof',t:'Krijesta mu tek počinje rasti.',u:['m','truba',3]},
 {id:'godovi',s:'majica',n:'Majica godovi',t:'Svijetli jedan krug za svaku godinu.',u:['m','godovi',1]},
 {id:'gorgi',s:'prat',n:'Mladi gorgosaurus',t:'Brzonogi pratitelj.',u:['m','godovi',3]},
 {id:'kristal',s:'lice',n:'Kristalne naočale',t:'Stakla su brušena kao cirkon.',u:['m','cirkon',1]},
 {id:'kristali',s:'trag',n:'Kristalni trag',t:'Kristali niču iza tebe dok trčiš.',u:['m','cirkon',3]},
 {id:'cuvar',s:'glava',n:'Čuvarski šešir',t:'Brončani list na prednjoj strani.',u:['c','k_alberta',1]},
 {id:'lisica',s:'prat',n:'Mala lisica',t:'Iz jazbine u Alberti. Prati te posvuda.',u:['c','k_alberta',2]},
 {id:'zmajic',s:'prat',n:'Mali ledeni zmaj',t:'Cryodrakon koji leti iznad ramena.',u:['c','k_alberta',3]},
 {id:'malgai',s:'glava',n:'Mongolska kapa',t:'Krzneni rub za ledene pustinjske noći.',u:['c','k_gobi',1]},
 {id:'skocko',s:'prat',n:'Mongolski skočimiš',t:'Skače za tobom, a kad stane, osluškuje.',u:['c','k_gobi',2]},
 {id:'shuvu',s:'prat',n:'Mala Shuvuuia',t:'Noćni lovac veličine kokoši.',u:['c','k_gobi',3]},
 {id:'kosko',s:'prat',n:'Živi kostur protoceratopsa',t:'Čegrće za tobom kamo god kreneš.',u:['v','k_gobi']},
 {id:'kospar',s:'prat',n:'Živi kostur parasaurolofa',t:'Mali div od samih kostiju.',u:['v','k_alberta']},
 {id:'skorpo',s:'prat',n:'Svjetleći škorpion',t:'Bezopasan je. Sjaji zeleno kao pod UV svjetlom.',u:['n','k_gobi',10]},
 {id:'sismo',s:'prat',n:'Mali šišmiš',t:'Leti oko tebe i lovi komarce.',u:['n','k_alberta',10]},
 {id:'pruge',s:'auto',n:'Trkaće pruge',t:'Za najbrže u pustinji.',u:['u','k_gobi']},
 {id:'kabanica',s:'leda',n:'Žuta kabanica',t:'Za poslove kad se sprema oluja.',u:['d',3]},
 {id:'stari',s:'glava',n:'Šešir starih istraživača',t:'Kao na fotografijama od prije sto godina.',u:['d',7]},
 {id:'trike',s:'prat',n:'Mladunac triceratopsa',t:'Mali, tvrdoglav i uvijek iza tebe.',u:['d',15]},
 {id:'malirex',s:'prat',n:'Mladunac T. rexa',t:'Još je malen. Zasad.',u:['d',30]},
 {id:'propeler',s:'glava',n:'Kapa s propelerom',t:'Što brže trčiš, to se brže vrti.',u:['e',1]},
 {id:'skrinjica',s:'prat',n:'Živa kutija',t:'Skakuće za tobom i ponekad zine.',u:['k',3]},
 {id:'vijenac',s:'glava',n:'Vijenac od lišća',t:'Nosi ga tko gradi stablo života.',u:['l',4]},
 {id:'vrabac',s:'prat',n:'Vrabac',t:'Pravi živi dinosaur!',u:['b','vrabac']},
 {id:'lisce',s:'trag',n:'Trag od lišća',t:'Lišće leti za tobom dok trčiš.',u:['l',16]}];
export const SLOT={lice:'Naočale',glava:'Na glavi',majica:'Majica',ruke:'Ruke',leda:'Leđa',noge:'Čizme',trag:'Trag',rep:'Rep',prat:'Pratitelj',auto:'Vozilo'};
export const nagrada=id=>NAGRADE.find(q=>q.id===id);
/** razina metode: 1 naučeno na terenu, 2 i 3 teži krugovi */
export const razM=(d,id)=>d.metraz?.[id]||(d.metode?.[id]?1:0);
export const RAZ_IME=['','Bronca','Srebro','Zlato'];
/** noćna otkrića u kraju: sitne kosti i noćne životinje */
export const nocnih=(d,k)=>Object.keys(d.koraci?.[k]?.nocn||{}).length+Object.keys(d.koraci?.[k]?.nocz||{}).length;
export const imaNagradu=(d,q)=>{const[v,a,b]=q.u;return v==='m'?razM(d,a)>=b:v==='o'?Object.keys(d.spojeno||{}).length>=a:v==='z'?zivota(d,a)>=b:v==='c'?(d.koraci?.[a]?.cuv||0)>=b:v==='v'?!!d.koraci?.[a]?.veliko?.otvoren:v==='n'?nocnih(d,a)>=b:v==='d'?Object.keys(d.dnz||{}).length>=a:v==='e'?Object.keys(d.ekG||{}).length>=a:v==='k'?Object.keys(d.kuN||{}).length>=a:v==='l'?Object.keys(d.stb?.l||{}).length>=a:v==='b'?!!d.stb?.l?.[a]:(d.koraci?.[a]?.utrka||0)>=3;};
/** zvjezdice iz života u prošlosti jednog kraja */
export const zivota=(d,k)=>Object.values(d.koraci?.[k]?.ziv||{}).reduce((a,b)=>a+b,0);
export const mojeNagrade=d=>NAGRADE.filter(q=>imaNagradu(d,q));
/** što igrač nosi: samo ono što je zaista zaslužio */
export const nosi=(d,s)=>{const q=nagrada(d.izgled?.op?.[s]);return q&&imaNagradu(d,q)?q.id:'';};
/** bodovi znanja: razine metoda, otkrića s ploče i medalje s utrka */
export const bodoviZ=d=>Object.keys(d.metode||{}).reduce((a,i)=>a+razM(d,i),0)+Object.keys(d.spojeno||{}).length*2+Object.values(d.koraci||{}).reduce((a,k)=>a+(k?.utrka||0)+(k?.cuv||0)*2+(k?.veliko?.otvoren?6:0)+Math.floor((Object.keys(k?.nocn||{}).length+Object.keys(k?.nocz||{}).length)/2)+Object.keys(k?.pon||{}).length+Object.values(k?.ziv||{}).reduce((x,y)=>x+y,0),0);
export function obuci(app,id,on=true){const q=nagrada(id),iz=app.st.d.izgled={...app.st.d.izgled};iz.op={...iz.op,[q.s]:on?id:''};app.st.spremi();const w=window.w;if(w?.igrac){w.igrac.oboji(iz);w.novaOprema?.(q.s);}}
/** kratko slavlje: slika nove opreme i odmah na sebe */
export async function slaviNagrade(app,host,prije){const{el,ikona}=await import('./ikone.js'),{zvuk}=await import('./zvuk.js');await(await import('./kartice.js')).stil;for(const q of mojeNagrade(app.st.d).filter(q=>!prije.includes(q.id))){const p=el('div','nova-k nova-op');p.setAttribute('role','dialog');p.setAttribute('aria-label',q.n);const im=new Image();im.src=`img/op/${q.id}.webp`;im.alt='';im.width=im.height=220;const z=el('div','op-z');z.append(im);const r=el('div','red'),b1=el('button','gumb','Poslije'),b2=el('button','gumb glavni',q.s==='prat'?'Povedi ga':q.s==='auto'?'Obojaj vozilo':'Stavi na sebe');b1.type=b2.type='button';r.append(b1,b2);p.append(el('b','nova-k-n','Nova oprema!'),z,el('h3','',q.n),el('p','',q.t),r);host.append(p);zvuk.nalaz();b2.focus({preventScroll:true});const da=await new Promise(res=>{b1.onclick=()=>res(0);b2.onclick=()=>res(1);});zvuk.klik();p.remove();if(da)obuci(app,q.id);}}
