// Okvir stranice: izbornik, usmjeravanje, sučelje prema 3D svijetu.
import {viska} from './snimke.js';
import {Stanje,slike} from './stanje.js';
import {igraci} from './igraci.js';
import {oblak} from './oblak.js';
import {zaslon} from './zaslon.js';
import {h,svg,ikona,poruka,dijalog,zvuk,put} from './ui.js';
import {ucitajPakete,osvjeziPakete,strogost} from './rast.js';
import {NALAZI,RAZINE,VJESTINE,ZNACKE,EKSPEDICIJE} from './podaci.js';
const st=new Stanje();zvuk.set(st.d.zvuk!==false);zvuk.setGlazba(st.d.glazba!==false);
const IK={ekspedicije:'<path d="m3 18 6-10 4 6 2-3 6 7Z"/><circle cx="17" cy="6" r="2"/>',lab:'<path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8"/>',atlas:'<path d="M4 5c3-1.500 6-1 8 1 2-2 5-2.500 8-1v14c-3-1.500-6-1-8 1-2-2-5-2.500-8-1ZM12 6v14"/>',karte:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',kviz:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .8-1 1.700m0 3v.1"/>',dnevnik:'<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18M12 8h4M12 12h4"/>'};
const NAV=[['pocetna','Ekspedicije','ekspedicije'],['lab','Laboratorij','lab'],['atlas','Atlas','atlas'],['karte','Karte','karte'],['kviz','Izazovi','kviz'],['dnevnik','Dnevnik','dnevnik']];
export const app={st,kvaliteta:st.d.kvaliteta||1.75,
  bodovi(){return Object.values(st.d.vjestine).reduce((a,b)=>a+b,0);},
  razina(){const b=this.bodovi();let i=0;RAZINE.forEach((r,j)=>{if(b>=r[2])i=j;});return i;},
  vjestina(k,n=1){const a=this.razina();st.d.vjestine[k]=(st.d.vjestine[k]||0)+n;st.spremi();const b=this.razina();if(b>a){const nov=osvjeziPakete(this);setTimeout(()=>{zvuk.nalaz();poruka(`Nova razina: ${RAZINE[b][0]} (${RAZINE[b][1]})${nov.length?`. Otključano: ${nov.map(p=>p.naslov).join(', ')}`:''}`,6200);},900);}},
  strogost(){return strogost(this.razina());},
  kratica(){const L=(st.d.lab||'Paleo Ekspedicije').split(/\s+/).map(x=>/^\d+$/.test(x)?x:x[0]).join('').toUpperCase().slice(0,4);return L||'PE';},
  nalaz(id){if(st.d.nalazi.some(n=>n.id===id))return null;st.d.nalazi.push({id,kad:Date.now(),br:st.d.nalazi.length+1});st.spremi();const n=NALAZI[id];return n?{naziv:n.naziv,lat:n.lat,en:n.en}:{naziv:id,lat:''};},
  znacka(id,tiho){if(!st.d.znacke.includes(id)){st.d.znacke.push(id);st.spremi();if(!tiho)setTimeout(()=>{zvuk.nalaz();poruka(`Značka: ${ZNACKE[id]?.[0]||id}. ${ZNACKE[id]?.[1]}.`,5200);},2600);}},
  async foto(url,m){let t=Date.now();while(st.d.zapisi.some(z=>z.id==='f'+t))t++;const id='f'+t;await slike.stavi(id,url);st.d.zapisi.push({id,tip:'foto',kad:Date.now(),...m});if(m.vrsta){const V=viska(st.d,m.vrsta,id);for(const z of V){st.obrisan(z.id);slike.brisi(z.id);}if(V.length)st.d.zapisi=st.d.zapisi.filter(z=>!V.includes(z));}st.spremi();},
  oblakKreni(){oblak.pokreni().catch(e=>console.warn(e));},
  gumbFoto(w,fn){const b=h('button.gumb-foto',{type:'button','aria-label':'Fotografiraj'},ikona('foto'));b.onclick=()=>{if(!w.zauzet)fn();};w.q('.akcije').append(b);return b;},
  /** poslije spajanja s drugim uređajem ponovno nacrtaj stranicu, ali nikad usred igre, pisanja ili kviza */
  osvjezi(){igracGore();const r=location.hash.slice(1).split('-')[0]||'pocetna';if(svijet||!window.spremno||document.querySelector('dialog[open],.dolazak')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;if(/^(pocetna|dnevnik|putovnica|cudno|lab)$/.test(r)&&!/crtaj|lab-/.test(location.hash)){const y=scrollY;ruta().then(()=>scrollTo(0,y));}},
  izadji(kamo){idi(kamo||'#pocetna');}
};
/* na dodirnim uređajima ekspedicija se otvara preko cijelog zaslona, a izlazak iz nje to poništava */
const dodir=()=>matchMedia('(pointer:coarse)').matches;addEventListener('click',e=>{if(e.target.closest?.('a[href^="#teren"]')&&dodir())zaslon.udji();},{capture:true});
export const idi=u=>{if(u.startsWith('#teren')&&dodir())zaslon.udji();if(location.hash===u)ruta();else location.hash=u;};
let trenutni=null,svijet=null,red=0;const str=document.getElementById('str'),igra=document.getElementById('igra');
const nav=document.querySelector('.vrh nav');for(const[r,n,i]of NAV)nav.append(h('a',{href:put(r),'data-r':r},svg(IK[i],{viewBox:'0 0 24 24',class:'ik','aria-hidden':'true'}),n));
const POD={pocetna:'pocetna',lab:'lab',atlas:'atlas',karte:'karte',kviz:'kviz',dnevnik:'dnevnik',iskra:'iskra',rjecnik:'ostalo',zadaci:'ostalo',novo:'ostalo',istrazivanja:'istrazivanja',roditelji:'ostalo',podijeli:'ostalo',izgled:'pocetna',putovnica:'putovnica',kalendar:'kalendar',cudno:'cudno',igraci:'igraci'};
const FUN={igraci:'igraciStr'};
const RODITELJ={cudno:'dnevnik',putovnica:'dnevnik',kalendar:'pocetna',rjecnik:'atlas',zadaci:'dnevnik',novo:'pocetna',istrazivanja:'dnevnik',izgled:'pocetna',podijeli:'pocetna'};
/** tko igra: slika i ime u zaglavlju, i znak je li sve spremljeno */
export function igracGore(){const a=document.querySelector('.igrac-g'),p=igraci.akt;a.hidden=!p&&!igraci.bezImena;a.querySelector('img').src=`img/lice/${p?.ziv||'trex'}.webp`;a.querySelector('span').textContent=p?.ime||'Tko igra?';a.dataset.st=p&&oblak.radi?oblak.stanje||'ceka':'';a.setAttribute('aria-label',p?`Igra ${p.ime}. Promijeni igrača`:'Tko igra?');}
export function osvjeziIme(){document.querySelector('.vrh .ime').textContent=st.d.lab||'Paleo Ekspedicije';}
async function teren(id){const moj=red;const m=id.startsWith('alat_')?{default:(await import('./eksp-lab.js')).default(id.slice(5))}:await import(`./eksp-${id}.js`);const{Svijet}=await import('./svijet.js');if(moj!==red)return;document.documentElement.classList.add('u-igri');igra.hidden=false;document.querySelector('.vrh').hidden=str.hidden=document.querySelector('.dno').hidden=true;svijet=window.w=new Svijet(igra,{app,exp:m.default});kliz=zaslon.klizi(igra,svijet.prikaz);await m.default.pocni(svijet);if(moj===red)window.spremno=1;}
let kliz=null;function zatvoriTeren(){if(!svijet)return;kliz?.();kliz=null;try{svijet.dispose();}catch(e){console.error(e);}svijet=null;window.w=null;igra.replaceChildren();igra.classList.remove('igra');igra.hidden=true;zaslon.izadji();document.documentElement.classList.remove('u-igri');document.querySelector('.vrh').hidden=str.hidden=document.querySelector('.dno').hidden=false;}
export async function ruta(){const moj=++red;window.spremno=0;let a=decodeURIComponent(location.hash.slice(1)),k=a.indexOf('-'),r=k<0?a:a.slice(0,k),p=k<0?'':a.slice(k+1).replace(/-/g,'_');
  if(a==='str'){str.focus();return;}zatvoriTeren();trenutni?.dispose?.();trenutni=null;
  if(r==='teren'&&(EKSPEDICIJE.some(e=>e.id===p)||p.startsWith('alat_')||p==='muzej')){try{await teren(p);}catch(e){/* igrač je izašao dok se svijet još učitavao */if(moj!==red)return;console.error(e);zatvoriTeren();await dijalog('3D svijet se nije otvorio','Možda uređaj nema dovoljno memorije ili je veza prekinuta. Zatvori druge kartice i pokušaj ponovno.');idi('#pocetna');}return;}
  if(!POD[r])r='pocetna';if(r==='pocetna'&&igraci.pitaj)r='igraci';const prvi=!st.d.lab&&r==='pocetna';document.body.classList.toggle('prvi',prvi||r==='izgled'||r==='igraci');document.querySelector('.vrh').hidden=document.querySelector('.dno').hidden=prvi||r==='izgled'||r==='igraci';
  const akt=RODITELJ[r]||r;nav.querySelectorAll('a').forEach(x=>x.dataset.r===akt?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  let m;try{m=await import(`./str-${POD[r]}.js`);}catch(e){console.error(e);str.replaceChildren(h('div.sir',h('p.uvod','Stranica se nije učitala. Provjeri vezu pa osvježi.')));return;}if(moj!==red)return;
  const v=await m[FUN[r]||r](p,app);if(moj!==red){v?.dispose?.();return;}str.replaceChildren(v.el);trenutni=v;document.title=(v.naslov?v.naslov+' · ':'')+'Paleo Ekspedicije';osvjeziIme();igracGore();scrollTo(0,0);v.poslije?.();window.spremno=1;}
addEventListener('hashchange',ruta);for(const n of['pointerdown','pointerup','click'])addEventListener(n,()=>zvuk.start(),{passive:true});addEventListener('keydown',()=>zvuk.start(),{passive:true,once:true});
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.search==='?sw')&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.app=app;await Promise.all([ucitajPakete(app),oblak.namjesti(app)]);/* prvi put spojeno sa spremištem: javi jednom, ali ne usred ekspedicije */
const javiSpoj=()=>{if(oblak.nov&&oblak.stanje==='ok'&&igraci.akt&&!svijet&&!document.querySelector('.tko-igra,.dolazak')){oblak.nov=false;poruka('Tvoj dnevnik sada radi na svim uređajima.');}};
oblak.naPromjenu(()=>{igracGore();javiSpoj();});ruta();oblak.pokreni().catch(e=>console.warn(e));

// popunjeni dio klizača
const pun=i=>i.style.setProperty('--pun',(i.value-i.min)/(i.max-i.min)*100+'%');addEventListener('input',e=>{if(e.target.type==='range')pun(e.target);});new MutationObserver(()=>document.querySelectorAll('input[type=range]').forEach(pun)).observe(document.getElementById('str'),{childList:true,subtree:true});
