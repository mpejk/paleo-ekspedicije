// Okvir stranice: izbornik, usmjeravanje, sučelje prema 3D svijetu.
import {pisi} from './zapisnik.js';
import {viska} from './snimke.js';
import {Stanje,slike} from './stanje.js';
import {igraci} from './igraci.js';
import {oblak} from './oblak.js';
import {zaslon} from './zaslon.js';
import {h,ikona,poruka,dijalog,zvuk,put} from './ui.js';
import {ucitajPakete,osvjeziPakete,strogost} from './rast.js';
import {SVE,eksp} from './svi.js';
import {pokreni as novaInacica,naPutu} from './svjeze.js';
import {NALAZI,RAZINE,VJESTINE,ZNACKE,EKSPEDICIJE,RED,napredakEksp,poznate,bio,gotovaE,nadjen,izazovi,alati} from './podaci.js';
const st=new Stanje();zvuk.set(st.d.zvuk!==false);zvuk.setGlazba(st.d.glazba!==false);
export const app={st,/** ova inačica zna otvoriti nove krajeve */mozeKraj:true,/** i pokazati ormar s opremom */mozeOrmar:true,kvaliteta:st.d.kvaliteta||1.75,
  bodovi(){return Object.values(st.d.vjestine).reduce((a,b)=>a+b,0);},
  razina(){const b=this.bodovi();let i=0;RAZINE.forEach((r,j)=>{if(b>=r[2])i=j;});return i;},
  vjestina(k,n=1){const a=this.razina();st.d.vjestine[k]=(st.d.vjestine[k]||0)+n;st.spremi();const b=this.razina();if(b>a){const nov=osvjeziPakete(this);setTimeout(()=>{zvuk.nalaz();poruka(`Nova razina: ${RAZINE[b][0]} (${RAZINE[b][1]})${nov.length?`. Otključano: ${nov.map(p=>p.naslov).join(', ')}`:''}`,6200);},900);}},
  strogost(){return strogost(this.razina());},
  kratica(){const L=(st.d.lab||'Paleo ekspedicija').split(/\s+/).map(x=>/^\d+$/.test(x)?x:x[0]).join('').toUpperCase().slice(0,4);return L||'PE';},
  nalaz(id){if(st.d.nalazi.some(n=>n.id===id))return null;st.d.nalazi.push({id,kad:Date.now(),br:st.d.nalazi.length+1});st.spremi();const n=NALAZI[id];return n?{naziv:n.naziv,lat:n.lat,en:n.en}:{naziv:id,lat:''};},
  znacka(id,tiho){if(!st.d.znacke.includes(id)){st.d.znacke.push(id);st.spremi();if(!tiho)setTimeout(()=>{zvuk.nalaz();poruka(`Značka: ${ZNACKE[id]?.[0]||id}. ${ZNACKE[id]?.[1]}.`,5200);},2600);}},
  async foto(url,m){let t=Date.now();while(st.d.zapisi.some(z=>z.id==='f'+t))t++;const id='f'+t;await slike.stavi(id,url);st.d.zapisi.push({id,tip:'foto',kad:Date.now(),...m});if(m.vrsta){const V=viska(st.d,m.vrsta,id);for(const z of V){st.obrisan(z.id);slike.brisi(z.id);}if(V.length)st.d.zapisi=st.d.zapisi.filter(z=>!V.includes(z));}st.spremi();},
  oblakKreni(){oblak.pokreni().catch(e=>console.warn(e));},
  gumbFoto(w,fn){const b=h('button.gumb-foto',{type:'button','aria-label':'Fotografiraj'},ikona('foto'));b.onclick=()=>{if(!w.zauzet)fn();};w.q('.akcije').append(b);return b;},
  /** poslije spajanja s drugim uređajem ponovno nacrtaj stranicu, ali nikad usred igre, pisanja ili kviza */
  napredak(){return{lab:!!st.d.lab,n:SVE.reduce((a,e)=>a+napredakEksp(e,st.d.koraci[e.id]).n,0)};},
  /** na drugom uređaju igra se nastavlja u muzeju, čim je ijedna ekspedicija dovršena; prije toga na istom mjestu */
  nakonPrijenosa(d){if(!RED.some(i=>gotovaE(d,i)))return false;d.gdje='muzej';d.mj='';(d._t||(d._t={})).sve=Date.now();return true;},
  /* prije: napredak na ovom uređaju prije spajanja. Kad s drugog uređaja stigne više, ni otvoreni svijet ni prvi dolazak ne nastavljaju po starom */
  osvjezi(prije){igracGore();const novo=!!prije&&(!prije.lab&&!!st.d.lab||this.napredak().n>prije.n);if(novo){this.nakonPrijenosa(st.d);st.zapisi();if(svijet||document.querySelector('.dolazak')&&!/^#izgled/.test(location.hash)){stigao();return;}}
    else if(svijet&&st.d.gdje!==svijet.exp.id&&(eksp(svijet.exp.id)||svijet.exp.id==='muzej')){st.d.gdje=svijet.exp.id;st.zapisi();}const r=location.hash.slice(1).split('-')[0]||'pocetna';if(svijet||list||!window.spremno||document.querySelector('dialog[open],.dolazak')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;if(/^(pocetna|dnevnik|putovnica|cudno|lab)$/.test(r)&&!/crtaj|lab-/.test(location.hash)){const y=scrollY;ruta().then(()=>scrollTo(0,y));}},
  izadji(kamo){idi(kamo||'#pocetna');},
  /** s radnog stola natrag u muzej, za isti stol; list je stranica koju ondje treba otvoriti */
  uMuzej(mjesto,list){this.povratak={mjesto,list};idi('#teren-muzej');},
  /** ista stranica ispočetka (na primjer novi krug izazova) */
  opet(){if(list)uList(list.u,true);else ruta();}
};
/* na dodirnim uređajima ekspedicija se otvara preko cijelog zaslona, a izlazak iz nje to poništava */
const dodir=()=>matchMedia('(pointer:coarse)').matches;addEventListener('click',e=>{if(e.target.closest?.('a[href^="#teren"]')&&dodir())zaslon.udji();},{capture:true});
export const idi=u=>{if(list){if(!vanigre(u)){uList(u);return;}zatvoriList();}if(u.startsWith('#teren')&&dodir())zaslon.udji();if(location.hash===u)ruta();else location.hash=u;};
let stize=false;async function stigao(){if(stize)return;stize=true;while(document.querySelector('dialog[open]'))await new Promise(r=>setTimeout(r,600));const m=st.d.gdje==='muzej';await dijalog('Evo tvojeg dnevnika!',`Na drugom uređaju već imaš više otkrića. Nastavljaš ${m?'u svojem muzeju':'odande'}.`,['Nastavi']);stize=false;idi(m?'#teren-muzej':'#pocetna');}
let trenutni=null,svijet=null,red=0;const str=document.getElementById('str'),igra=document.getElementById('igra');
const POD={pocetna:'pocetna',lab:'lab',atlas:'atlas',karte:'karte',kviz:'kviz',dnevnik:'dnevnik',iskra:'iskra',rjecnik:'ostalo',zadaci:'ostalo',novo:'ostalo',polica:'ostalo',istrazivanja:'istrazivanja',roditelji:'ostalo',podijeli:'ostalo',izgled:'pocetna',putovnica:'putovnica',kalendar:'kalendar',cudno:'dnevnik',igraci:'igraci',ormar:'ormar',prijave:'prijave'};
const FUN={igraci:'igraciStr'};
/* izbornika nema: svaka stranica pripada dnevniku ili mjestu u muzeju, a strelica vodi natrag */
const NATRAG={putovnica:['dnevnik','Dnevnik'],karte:['dnevnik','Dnevnik'],zadaci:['dnevnik','Dnevnik'],istrazivanja:['dnevnik','Dnevnik'],atlas:['dnevnik-foto','Životinje'],dnevnik:['pocetna','Početna'],kviz:['pocetna','Početna'],iskra:['pocetna','Početna'],rjecnik:['polica','Polica'],kalendar:['polica','Polica'],polica:['pocetna','Početna'],lab:['pocetna','Početna'],novo:['polica','Polica'],roditelji:['pocetna','Početna'],podijeli:['pocetna','Početna'],prijave:['roditelji','Za roditelje'],ormar:['dnevnik-znanje','Znanje']};
const razlozi=a=>{const k=a.indexOf('-');return[k<0?a:a.slice(0,k),k<0?'':a.slice(k+1).replace(/-/g,'_')];};
/** smije li se poveznica vidjeti: ne vodi do mjesta, životinje ili fosila koje igrač još nije otkrio */
export function otkriveno(u){const[r,p]=razlozi(u.replace(/^#/,'')),d=st.d,A=alati(d);if(r==='teren')return p.startsWith('alat_')?A.includes({alat_opseg:'vaga'}[p]||p.slice(5)):p==='muzej'||poznate(d).includes(p);if(r==='atlas')return!p||nadjen(d,p);if(r==='karte')return p==='mjesta'?true:p.startsWith('mjesta')?!!eksp(p.slice(7))&&bio(d,p.slice(7)):!p||p.startsWith('globus')?bio(d,'hellcreek'):p==='istra'?bio(d,'istra'):true;if(r==='kviz')return p?izazovi(d).includes({dnevni:'bijeg',stariji:'stariji',veci:'veci',munja:'munja'}[p]||'bijeg'):izazovi(d).length>0;if(r==='lab')return!p?A.length>0:p==='tragovi'||p==='vaga'?A.includes(p):p==='kostur'?A.includes('slagalica'):nadjen(d,p);if(r==='ormar')return Object.keys(d.metode||{}).length>0||Object.keys(d.spojeno||{}).length>0;if(r==='rjecnik'||r==='kalendar'||r==='polica')return gotovaE(d,'istra');return r!=='pocetna';}
/** poveznica koja se smije pokazati izvan početnog zaslona i karte u muzeju */
export const smijeVeza=u=>otkriveno(u)&&!/^#teren-(?!alat)/.test(u);
/* na teren se ide s početnog zaslona ili s karte u muzeju, a ne iz dnevnika */
const ocisti=(e,r,p)=>{const vrata=r==='pocetna'||r==='karte'&&p==='put';for(const a of e.querySelectorAll('a[href^="#"]')){const u=a.getAttribute('href');if(vrata||smijeVeza(u))continue;a.matches('.gumb,.alat-r,.alat-k')?a.remove():a.replaceWith(h('span',...a.childNodes));}return e;};
/** jedna stranica: ista radi i kao zaslon i kao list otvoren usred igre */
async function stranica(a){let[r0,p]=razlozi(a),r=POD[r0]?r0:'pocetna';pisi('stranica',r0==='prijave'?r0:a);if(!st.d.lab){if(!/^(igraci|roditelji|podijeli|prijave)$/.test(r)){r='pocetna';p='';}}else if(r!=='pocetna'&&r!=='prijave'&&!otkriveno('#'+a)){r='dnevnik';p='';}const m=await import(`./str-${POD[r]}.js`);const v=await m[FUN[r]||r](p,app);ocisti(v.el,r,p);const s=v.el.matches?.('.sir')?v.el:v.el.querySelector?.('.sir'),q=NATRAG[r];if(q&&s&&!v.el.querySelector('.natrag,.igra-str')&&!s.matches('.igra-str'))s.prepend(h('a.natrag',{href:'#'+q[0]},ikona('izlaz'),q[1]));return v;}
/* ---------- list: dnevnik i ostalo što se otvori usred igre. Svijet stoji, a zatvaranje vraća točno na isto mjesto. ---------- */
let list=null;const vanigre=u=>/^#(teren|pocetna|igraci|izgled|podijeli|roditelji|prijave)/.test(u);
async function uList(u,natrag){const L=list;if(!L)return;const a=decodeURIComponent(u.replace(/^#/,'')),n=++L.n;let v;try{v=await stranica(a);}catch(e){console.error(e);poruka('Stranica se nije otvorila. Pokušaj ponovno.');return;}if(list!==L||n!==L.n){v?.dispose?.();return;}if(!natrag&&L.u&&L.u!==u)L.stog.push(L.u);L.u=u;L.v?.dispose?.();L.v=v;L.nat.hidden=!L.stog.length;L.el.classList.toggle('igra-u-listu',!!v.el.querySelector?.('.izaz')||!!v.el.matches?.('.igra-str'));L.n1.textContent=v.naslov||'Dnevnik';L.t.replaceChildren(v.el);L.t.scrollTop=0;v.poslije?.();}
/** otvori stranicu iznad svijeta; završi kad se list zatvori */
export function otvoriList(w,u,naslov='Dnevnik'){if(list||!w)return Promise.resolve();return new Promise(res=>{const nat=h('button.okrugli',{type:'button','aria-label':'Natrag',onclick:()=>{zvuk.klik();const q=list?.stog.pop();if(q)uList(q,true);}},ikona('izlaz')),t=h('div.svezak-t',{tabindex:'-1'}),n1=h('b',naslov),z=h('button.gumb.glavni.svezak-z',{type:'button',onclick:()=>{zvuk.klik();zatvoriList();}},ikona('igraj'),{muzej:'Natrag u muzej',lab:'Natrag za stol'}[w.exp?.id]||'Natrag na teren'),e=h('div.svezak',{role:'dialog','aria-modal':'true','aria-label':naslov},h('header.svezak-g',nat,n1,z),t);nat.hidden=true;
    e.addEventListener('click',ev=>{const a=ev.target.closest?.('a[href^="#"]');if(!a)return;ev.preventDefault();ev.stopPropagation();idi(a.getAttribute('href'));},true);w.stani(true);list={op:JSON.stringify(st.d.izgled?.op||0),el:e,t,nat,n1,stog:[],n:0,u:null,v:null,w,res};document.body.append(e);uList(u);z.focus({preventScroll:true});});}
export function zatvoriList(){const L=list;if(!L)return;list=null;L.v?.dispose?.();L.el.remove();if(window.w===L.w){L.w.stani(false);const o=JSON.stringify(st.d.izgled?.op||0);if(L.op!==o){L.w.igrac?.oboji(st.d.izgled);L.w.novaOprema?.();}}L.res();}
addEventListener('keydown',e=>{if(e.key==='Escape'&&list&&!document.querySelector('dialog[open]'))zatvoriList();});
/** tko igra: slika i ime u zaglavlju, i znak je li sve spremljeno */
export function igracGore(){const a=document.querySelector('.igrac-g'),p=igraci.akt;a.hidden=!p&&!igraci.bezImena;a.querySelector('img').src=`img/lice/${p?.ziv||'trex'}.webp`;a.querySelector('span').textContent=p?.ime||'Tko igra?';a.dataset.st=p&&oblak.radi?oblak.stanje||'ceka':'';a.setAttribute('aria-label',p?`Igra ${p.ime}. Promijeni igrača`:'Tko igra?');}
export function osvjeziIme(){document.querySelector('.vrh .ime').textContent=st.d.lab||'Paleo ekspedicija';}
async function teren(id){const moj=red;pisi('svijet',id);if(!id.startsWith('alat_')&&st.d.gdje!==id){st.d.gdje=id;st.spremi();}const m=id.startsWith('alat_')?{default:(await import('./eksp-lab.js')).default(id.slice(5))}:id.startsWith('k_')?{default:await(await import('./kraj.js')).ucitajKraj(id)}:await import(`./eksp-${id}.js`);const{Svijet}=await import('./svijet.js');if(moj!==red)return;document.documentElement.classList.add('u-igri');igra.hidden=false;document.querySelector('.vrh').hidden=str.hidden=document.querySelector('.dno').hidden=true;svijet=window.w=new Svijet(igra,{app,exp:m.default});kliz=zaslon.klizi(igra,svijet.prikaz);await m.default.pocni(svijet);if(moj===red)window.spremno=1;}
/** zapamti točno mjesto na kojem je igrač stao */
function zapamti(){const m=svijet?.mjesto?.();if(m&&m!==st.d.mj&&st.d.gdje===svijet.exp.id){st.d.mj=m;st.spremi();}}
addEventListener('visibilitychange',()=>{if(document.hidden)zapamti();});
let kliz=null;function zatvoriTeren(){if(!svijet)return;kliz?.();kliz=null;zapamti();try{svijet.dispose();}catch(e){console.error(e);}svijet=null;window.w=null;igra.replaceChildren();igra.classList.remove('igra');igra.hidden=true;zaslon.izadji();document.documentElement.classList.remove('u-igri');document.querySelector('.vrh').hidden=str.hidden=document.querySelector('.dno').hidden=false;}
export async function ruta(){const moj=++red;window.spremno=0;const a=decodeURIComponent(location.hash.slice(1));let[r,p]=razlozi(a);
  if(a==='str'){str.focus();return;}zatvoriList();zatvoriTeren();trenutni?.dispose?.();trenutni=null;
  if(r==='teren'&&(EKSPEDICIJE.some(e=>e.id===p)||p.startsWith('k_')&&poznate(st.d).includes(p)||p.startsWith('alat_')||p==='muzej')){try{await teren(p);}catch(e){/* igrač je izašao dok se svijet još učitavao */if(moj!==red)return;console.error(e);zatvoriTeren();await dijalog('3D svijet se nije otvorio','Možda uređaj nema dovoljno memorije ili je veza prekinuta. Zatvori druge kartice i pokušaj ponovno.');idi('#pocetna');}return;}
  if(!POD[r])r='pocetna';if(r==='pocetna'&&igraci.pitaj)r='igraci';const prvi=!st.d.lab&&r==='pocetna',bez=prvi||r==='izgled'||r==='igraci';document.body.classList.toggle('prvi',bez);document.querySelector('.vrh').hidden=bez;document.querySelector('.dno').hidden=bez||r!=='pocetna';
  let v;try{v=await stranica(r==='igraci'||r==='pocetna'?r+(p?'-'+p:''):a);}catch(e){console.error(e);str.replaceChildren(h('div.sir',h('p.uvod','Stranica se nije učitala. Provjeri vezu pa osvježi.')));return;}
  if(moj!==red){v?.dispose?.();return;}str.replaceChildren(v.el);trenutni=v;document.title=(v.naslov?v.naslov+' · ':'')+'Paleo ekspedicija';osvjeziIme();igracGore();scrollTo(0,0);v.poslije?.();window.spremno=1;}
addEventListener('hashchange',()=>{if(!naPutu())ruta();});for(const n of['pointerdown','pointerup','click'])addEventListener(n,()=>zvuk.start(),{passive:true});addEventListener('keydown',()=>zvuk.start(),{passive:true,once:true});
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.search==='?sw')&&!/claude/.test(location.hostname)){navigator.serviceWorker.register('sw.js').catch(()=>{});
  /* otvorena igra sama prijeđe na novu inačicu, ali nikad usred posla */novaInacica({spremi:zapamti,mirno:()=>{const w=svijet;return!list&&!document.querySelector('dialog[open],input:focus,textarea:focus')&&(w?!!window.spremno&&!w.zauzet&&!w.studio&&!w._ak&&!w._stoji&&!w._ziv&&!w._mir&&w.hod!==false&&w.mod==='hod':!document.querySelector('.izaz,.crtaonica,.igra-str'));}});}
window.app=app;await Promise.all([ucitajPakete(app),oblak.namjesti(app)]);/* prvi put spojeno sa spremištem: javi jednom, ali ne usred ekspedicije */
const javiSpoj=()=>{if(oblak.nov&&oblak.stanje==='ok'&&igraci.akt&&!svijet&&!document.querySelector('.tko-igra,.dolazak')){oblak.nov=false;poruka('Tvoj dnevnik sada radi na svim uređajima.');}};
oblak.naPromjenu(()=>{igracGore();javiSpoj();});ruta();oblak.pokreni().catch(e=>console.warn(e));
document.getElementById('prijavi-g').onclick=()=>import('./prijava.js').then(m=>m.prijavi(app,null)).catch(e=>console.error(e));import('./prijava.js').then(m=>m.naPocetku()).catch(()=>{});

// popunjeni dio klizača
const pun=i=>i.style.setProperty('--pun',(i.value-i.min)/(i.max-i.min)*100+'%');addEventListener('input',e=>{if(e.target.type==='range')pun(e.target);});new MutationObserver(()=>document.querySelectorAll('input[type=range]').forEach(pun)).observe(document.getElementById('str'),{childList:true,subtree:true});
