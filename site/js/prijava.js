// „Prijavi grešku”: igrač odabere ili napiše što ne valja, a igra doda gdje je, što je radio, sliku i uređaj.
// Poruka se na uređaju šifrira javnim ključem, pa je u spremištu može pročitati samo onaj tko održava igru.
import {h,zvuk,poruka} from './ui.js';
import {igraci} from './igraci.js';
import {oblak} from './oblak.js';
import {zapisnik,pisi} from './zapisnik.js';
import {IZDANJE} from './izdanje.js';
export const VRSTE=['Ne mogu dalje','Ne razumijem što trebam','Nešto čudno izgleda','Nešto ne radi','Podatak nije točan','Imam ideju'];
const S=globalThis.crypto?.subtle,RED='paleo-prijave',u8=t=>new TextEncoder().encode(t);
export const b64=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);},iz64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
export const kljucevi=()=>fetch('data/prijave.json',{cache:'no-cache'}).then(r=>r.json());
/** tajna dviju strana (ECDH P-256) postaje ključ jedne poruke */
export const kljucPoruke=async(priv,pub,sto)=>{const t=await S.deriveBits({name:'ECDH',public:pub},priv,256),k=await S.importKey('raw',t,'HKDF',false,['deriveKey']);return S.deriveKey({name:'HKDF',hash:'SHA-256',salt:u8('paleo-prijava'),info:new Uint8Array()},k,{name:'AES-GCM',length:256},false,sto);};
const EC={name:'ECDH',namedCurve:'P-256'};
async function zakljucaj(t){const K=await kljucevi(),pub=await S.importKey('raw',iz64(K.javni),EC,false,[]),P=await S.generateKey(EC,true,['deriveBits']),iv=crypto.getRandomValues(new Uint8Array(12)),c=await S.encrypt({name:'AES-GCM',iv},await kljucPoruke(P.privateKey,pub,['encrypt']),u8(t));return JSON.stringify({e:b64(await S.exportKey('raw',P.publicKey)),i:b64(iv),c:b64(c)});}
/** mala slika onoga što igrač sada vidi */
function slika(w){try{const p=w?.prikaz;if(!p)return'';const a=p.alt;p.r.render(a?a.scene:p.scene,a?a.cam:p.cam);const s=p.canvas,k=Math.min(1,560/Math.max(s.width,s.height)),c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=Math.round(s.height*k);c.getContext('2d').drawImage(s,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72);}catch(e){console.warn(e);return'';}}
const z2=v=>Math.round(v*100)/100;
/** sve što pomaže naći grešku; bilješke, crteži i fotografije ostaju kod igrača */
function okolnosti(app,w){const d=app.st.d,p=igraci.akt,P=w?.igrac,kor=JSON.parse(JSON.stringify(d.koraci||{}));return{kad:Date.now(),ime:p?.ime||'',ziv:p?.ziv||'',stranica:location.hash,svijet:w?.exp?.id||'',naslov:w?.lvl?.naslov||w?.nas?.textContent||'',zadatak:w?.zad?.txt||'',mjesto:P?[P.pos.x,P.pos.y,P.pos.z,P.yaw].map(z2):null,nacin:w?.mod||'',ekran:(w?.ui?.innerText||document.getElementById('str')?.innerText||'').replace(/\s*\n\s*/g,' | ').slice(0,900),
  uredaj:{ua:navigator.userAgent,sir:innerWidth,vis:innerHeight,dpr:devicePixelRatio,ikona:!!(navigator.standalone||matchMedia('(display-mode: standalone)').matches),dodir:matchMedia('(pointer:coarse)').matches,mreza:navigator.onLine,ostrina:w?z2(w.prikaz.dpr):0,brzina:w?Math.round(w.prikaz.ft):0},izdanje:IZDANJE.epoha,zapisnik:zapisnik(),
  dnevnik:{koraci:kor,pozivi:d.pozivi,cudno:d.cudno,kartice:d.kartice,nalazi:d.nalazi.map(n=>n.id),znacke:d.znacke,vjestine:d.vjestine,izgled:d.izgled,pas:d.pas,gdje:d.gdje,mj:d.mj,spojeno:d.spojeno}};}
const red=()=>{try{const x=JSON.parse(localStorage.getItem(RED)||'[]');return Array.isArray(x)?x:[];}catch{return[];}},stavi=L=>{try{localStorage.setItem(RED,JSON.stringify(L));return true;}catch{return false;}};
let salje=null;
/** pošalji sve što čeka; true kad više ništa ne čeka */
export function posaljiRed(){return salje||(salje=(async()=>{try{for(let L=red();L.length;L=red()){const r=await oblak.posalji('PUT','/prijave',{d:L[0]});if(!r||r.s===429||r.s>=500||r.s===404)return false;/* primljeno, ili je poruka takva da je spremište nikad neće primiti */const q=red();q.shift();stavi(q);}return true;}catch{return false;}finally{salje=null;}})());}
addEventListener('online',()=>{if(red().length)posaljiRed();});
export function naPocetku(){if(red().length)setTimeout(posaljiRed,4000);}
let zadnja=0;
/** obrazac za prijavu; završi kad se zatvori */
export function prijavi(app,w){if(!S){poruka('Ovaj preglednik ne može poslati prijavu.');return Promise.resolve();}const sl=slika(w),ok=okolnosti(app,w);let vrsta=-1;
  return new Promise(res=>{const t=h('textarea',{id:'prijava-t',rows:'3',maxlength:'800',placeholder:'Na primjer: auto je zapeo na stijeni.'}),f=h('p.fali',{role:'alert',hidden:true}),V=h('div.prij-v',VRSTE.map((x,i)=>h('button',{type:'button','aria-pressed':'false',onclick:e=>{zvuk.klik();vrsta=vrsta===i?-1:i;[...V.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===vrsta)));f.hidden=true;void e;}},x)));
    const g=h('button.gumb.glavni',{type:'button',onclick:async()=>{const tx=t.value.trim();if(vrsta<0&&!tx){f.textContent='Odaberi ili napiši što se dogodilo.';f.hidden=false;return;}if(Date.now()-zadnja<4000)return;zadnja=Date.now();g.disabled=true;g.textContent='Šaljem…';pisi('prijava',VRSTE[vrsta]||'');let uspjelo=false,cuvam=false;try{const L=red();L.push(await zakljucaj(JSON.stringify({v:1,vrsta:VRSTE[vrsta]||'',tekst:tx,slika:sl,...ok})));while(L.length>4)L.shift();cuvam=stavi(L);if(!cuvam){/* nema mjesta za sliku */L[L.length-1]=await zakljucaj(JSON.stringify({v:1,vrsta:VRSTE[vrsta]||'',tekst:tx,slika:'',...ok}));cuvam=stavi(L);}uspjelo=await posaljiRed();}catch(e){console.warn(e);}
      if(!uspjelo&&!cuvam){g.disabled=false;g.textContent='Pošalji';f.textContent='Nije poslano. Pokušaj ponovno.';f.hidden=false;return;}zvuk.tocno();d.close();poruka(uspjelo?'Hvala! Prijava je poslana.':'Hvala! Prijava je spremljena i otići će čim bude veze.',5200);}},'Pošalji');
    const d=h('dialog.prij',h('h2','Prijavi grešku'),h('label',{for:'prijava-t'},'Što se dogodilo?'),V,t,f,h('div.prij-s',sl&&h('img',{src:sl,alt:'Slika igre koja se šalje'}),h('small',`Šalje se i ${sl?'ova slika, ':''}tvoje ime u igri, napredak i vrsta uređaja, da se greška lakše nađe.`)),h('div.red',h('button.gumb',{type:'button',onclick:()=>{zvuk.klik();d.close();}},'Odustani'),g));
    d.addEventListener('close',()=>{d.remove();res();});document.body.append(d);d.showModal();});}
