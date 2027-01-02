// Zadatak dana na terenu: ploča u kampu, početak posla i ono što čeka na kraju.
import {THREE,rng} from './jezgra.js';
import {el,ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
import {danas,rijeseno,tjedan,GODINA} from './dan.js';
import {NALAZI} from './podaci.js';
import {otkrij} from './trenutak.js';
import {nagradeDana} from './dan-nagrade.js';
const V=THREE.Vector3;
export const stilD=new Promise(r=>{const l=document.createElement('link');l.rel='stylesheet';l.href='css/dan.css';l.onload=l.onerror=()=>r();document.head.append(l);});
const IME={foto:'Stara fotografija',koraci:'Put iz bilježnice',oluja:'Kosti prije oluje'};
/** papir ili natpis nacrtan na platnu */
export function platno(W,H,fn){const c=document.createElement('canvas');c.width=W;c.height=H;fn(c.getContext('2d'),W,H);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=6;return t;}
export const F=(n,v=800)=>`${v} ${n}px "National Park","Trebuchet MS",sans-serif`;
export const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o});
export function dio(G,g,m,x,y,z,fn){const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;q.userData.own=true;fn?.(q);G.add(q);return q;}
/** smije li se ovdje stati: ravno, suho, u granicama i dalje od prepreka */
export const prohodno=(X,x,z,{rub=-14,nag=.34,d=1.4}={})=>X.D.rub.d(x,z)<rub&&X.t.slope(x,z)<nag&&!X.D.zabrana?.(x,z)&&!(X.w.voda&&X.t.y(x,z)<X.w.voda.y+.35)&&X.w.prep.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2]+d);
export async function zadatakDana(X){const{w,K,t,st}=X,d=st.d,M=danas(d);if(!M||M.gotov||M.k.id!==K.id)return null;await stilD;
  const[sx,sz]=X.D.kamp.sanduk,x=sx,z=sz-4.5,y=t.y(x,z),P0=X.D.kamp.start,G=new THREE.Group(),dr=mat('#7a5433'),sv=X.zivi?.d?.osvijetli||(o=>o);
  G.position.set(x,y,z);G.rotation.y=Math.atan2(P0[0]-x,P0[1]-z);for(const q of[-.72,.72])dio(G,new THREE.CylinderGeometry(.045,.055,1.9,8),dr,q,.9,0);dio(G,new THREE.BoxGeometry(1.62,1.0,.06),mat('#a97c4e'),0,1.28,0);dio(G,new THREE.BoxGeometry(1.8,.07,.22),dr,0,1.86,.03);
  const tx=platno(360,230,(g,W,H)=>{g.fillStyle='#fbf6e6';g.fillRect(0,0,W,H);g.fillStyle='#ff6a2b';g.fillRect(0,0,W,16);g.fillStyle='#12333c';g.textAlign='center';g.font=F(44);g.fillText('ZADATAK DANA',W/2,88);g.font=F(30,600);g.fillStyle='#3c5c63';g.fillText(IME[M.v],W/2,142);g.strokeStyle='#c9bfa4';g.lineWidth=4;for(let i=0;i<2;i++){g.beginPath();g.moveTo(60,178+i*22);g.lineTo(300,178+i*22);g.stroke();}});
  dio(G,new THREE.PlaneGeometry(1.32,.84),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),0,1.28,.036,q=>{q.rotation.z=-.025;q.castShadow=false;});X.S.add(sv(G));w.prepreka(x,z,.7);
  let radi=null,gotov=false;const zvan=()=>(d.pozivi?.['dn_'+K.id]||0)>=M.D||st.d.znacke.includes(K.id);
  const tk=w.tocka({pos:new V(x,y,z),r:3,dy:2.3,ikona:'radio',naziv:'Zadatak dana',radnja:IME[M.v],vidi:60,uvjet:()=>!radi&&!gotov&&!X.prisila&&!X.uPoslu&&!X.kut?.radi,akcija:()=>kreni()});
  async function kreni(){if(radi)return;const zi=X.zivi?.d;if(zi?.noc>.3)await zi.cekaj('jutro');const mod=await import(M.v==='foto'?'./dan-foto.js':M.v==='koraci'?'./dan-koraci.js':'./dan-oluja.js');
    const o=()=>({...M,god:GODINA[K.id]||1920,r:rng(M.D*131+17),ploca:tk.pos,gotovo,odustani(){radi=null;X.korak();}});/* gumb nikad ne ostane bez posla */const O=await mod.posao(X,o())||await(await import('./dan-oluja.js')).posao(X,o());if(!O)return;radi=O;X.korak();}
  /** posao je gotov: nalaz, rijetkost tjedna i mjesto na ploči */
  async function gotovo({zvijezda=3,kosti=true}={}){radi=null;gotov=true;await w.cekaj(.2);if(kosti)await iskop();(d.dnz||(d.dnz={}))[M.D]=zvijezda;st.spremi();w.app.vjestina('trazenje',3);await nagradeDana(X,M,{iskopaj,zvijezda});X.korak();}
  const iskopaj=async(id,o={})=>{w.q('.usput')?.click();const N=NALAZI[id],g=new THREE.Mesh(o.g||X.SI[id].geometry,o.mat||X.sitm);/* dugi predmeti u tlu leže, ne stoje */{const G=g.geometry;G.boundingBox||G.computeBoundingBox();const b=G.boundingBox.getSize(new V());if(b.y>b.x*1.15)g.rotation.z=1.5;}w.igrac.klekT=1;await otkrij(w,g,{boje:X.D.tloBoje||BOJE[K.id],naslov:N.naziv,lat:N.lat,en:N.en,tekst:o.tekst||X.M.skriveno[id]?.t||N.t,gumbi:[o.gumb||'Spremi'],uputa:'Prstom makni tlo',kost:o.mat||null});w.igrac.klekT=0;};
  async function iskop(){const L=K.skriveno.filter(k=>X.SI[k]),q=rng(M.D*7+3);await iskopaj(L[q()*L.length|0],{gumb:'U sanduk'});}
  X.dz={M,get radi(){return radi;},zad:()=>radi?radi.zad():!gotov&&zvan()?['Zadatak dana čeka u kampu',tk]:null,krug:()=>radi?.krug?.()||[],kreni};
  return{tick(dt){radi?.tick?.(dt);},dispose(){radi?.dispose?.();}};}
const BOJE={k_gobi:['#cf7a4c','#b85c36','#e0a070'],k_alberta:['#b7a787','#8f8069','#d3c6a8'],k_morrison:['#b98a78','#94627a','#d5b49c'],k_kemkem:['#c8714a','#a8512f','#e0a277'],k_patagonija:['#b9785f','#96584a','#d3a48a'],k_solnhofen:['#dfcfa2','#c4b385','#efe3c2'],k_yukon:['#5d4c3d','#46392d','#7d6a55'],k_krapina:['#b59c6c','#94784c','#d0bb8c']};
/** kratko pismo s jednim gumbom: slika i dvije rečenice */
export function list(w,{slika,naslov,tekst,gumb='Idem',ne=''}){w.zamrzni(true);return new Promise(res=>{const p=el('div','dz-l');p.setAttribute('role','dialog');p.setAttribute('aria-label',naslov);if(slika)p.append(slika);p.append(el('h3','',naslov),el('p','',tekst));const r=el('div','red');const zb=v=>{zvuk.klik();p.remove();w.zamrzni(false);res(v);};if(ne){const a=el('button','gumb',ne);a.type='button';a.onclick=()=>zb(false);r.append(a);}const b=el('button','gumb glavni',gumb);b.type='button';b.onclick=()=>zb(true);r.append(b);p.append(r);w.ui.append(p);b.focus({preventScroll:true});});}
export {el,ikona};
