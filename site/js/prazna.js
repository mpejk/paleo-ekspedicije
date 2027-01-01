// Prazna potraga: jednom u svakom kraju igrač temeljito pretraži mjesto na kojem kostiju nema. I to je pravi rezultat: sloj kaže gdje treba tražiti.
import {THREE,dijelovi,stoneMat,skinMat,rng} from './jezgra.js';
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
import {otkrij} from './trenutak.js';
/* s = slojevi odozgo prema dolje: [naslov, podnaslov, boja, uzorak, kakav: 'tu' ovdje smo tražili, 'da' ovdje su kosti, inače zašto ne] */
export const MJESTO={
 k_gobi:{x:28,z:106,ikona:'kist',naziv:'Sivi šljunak',zad:'Pretraži sivi šljunak',boje:['#b9ab94','#a09380','#cbbfa8'],
  nista:'Samo oblutci! Dugo nakon dinosaura donijela ih je voda. Ovaj je sloj premlad.',pita:'Gdje ćeš tražiti dalje?',
  s:[['Pijesak','nanesen danas','#dcae74','pijesak','Taj je još mlađi! Vjetar ga i danas nosi.'],['Sivi šljunak','nema kostiju','#a89c88','oblutci','tu'],['Crveni pješčenjak','75 milijuna godina','#c0633b','dina','da']],
  ok:'Tako je, niže! Crveni pijesak star je kao dinosauri. Traži uz crvene litice.',dn:'Sivi šljunak u Gobiju: nijedne kosti, samo oblutci. Sloj je premlad. Kosti treba tražiti niže, u crvenom pješčenjaku.'},
 k_alberta:{x:16,z:52,ikona:'kist',naziv:'Odron tamnog mulja',zad:'Pretraži odron s vrha brda',boje:['#6f6c63','#5a5850','#86827a'],
  nista:'Puž i amonit, a oni su živjeli u moru! Ovaj je mulj pao s vrha brda. Mlađi je, iz doba kad je more sve poplavilo.',pita:'Gdje ćeš tražiti dinosaure?',
  s:[['Šljunak','iz ledenog doba','#b6ab95','oblutci','Led ga je donio davno poslije dinosaura.'],['Tamni mulj','dno mora','#5f5c55','skoljke','tu'],['Pijesak i mulj rijeke','76 milijuna godina','#b9a67f','rijeka','da']],
  ok:'Tako je, niže! Ondje su tekle rijeke, a uz njih su živjeli dinosauri.',dn:'Tamni mulj s vrha brda u Alberti: nema dinosaura, samo životinje iz mora. Kosti treba tražiti niže, u pijesku starih rijeka.'},
 hellcreek:{x:-7.2,z:2.2,ikona:'kist',naziv:'Odron s vrha',zad:'Pretraži odron s vrha brda',boje:['#8f8672','#6c6456','#a79d86'],
  nista:'Lišće i ugljen, a ni jedne kosti! Ovaj je kamen pao s vrha, iznad crne crte u brdu. Premlad je.',pita:'Gdje ćeš tražiti T. rexa?',
  s:[['Lišće i ugljen','nema dinosaura','#857b66','lisce','tu'],['Crna crta','66 milijuna godina','#2c2526','crta','Crta je tanka kao prst. U njoj nema kostiju.'],['Sivi mulj ispod crte','stariji od crte','#a89a7c','rijeka','da']],
  ok:'Tako je, ispod crte! Komadiće kosti potraži podno brda.',dn:'Odron s vrha brda u Hell Creeku: lišće i ugljen, ali nijedne kosti dinosaura. Sloj je premlad. Kosti treba tražiti ispod crne crte.'},
 cerrejon:{x:7,z:-5,ikona:'kist',naziv:'Crni sloj',zad:'Pretraži crni sloj',boje:['#3a3835','#26241f','#4d4a44'],
  nista:'Ugljen! Nastao je od biljaka močvarne šume. Lišća ima, a kostiju ni jedne.',pita:'Gdje ćeš tražiti kosti?',
  s:[['Pješčenjak','svijetla pruga','#b9a67c','pijesak','Krupan pijesak nosila je brza voda. Traži ondje gdje je bila mirna.'],['Ugljen','nekad šuma','#24221f','lisce','tu'],['Siva glina','nekad mulj rijeke','#8d8a80','rijeka','da']],
  ok:'Da! Mulj je brzo prekrio životinje i sačuvao im kosti.',dn:'Ugljen u Cerrejónu: lišće, ali nijedne kosti. Kosti treba tražiti u sivoj glini, jer je ona nekad bila mulj rijeke.'}};
/* ------ što leži ispod pokrova ------ */
async function sadrzaj(id){const K=await dijelovi('stijene'),G=new THREE.Group(),r=rng(id.length*7+3),sm=stoneMat(),mt=c=>{const m=skinMat({scale:4,bump:.3,cell:0});m.color.set(c);return m;},d=(g,m,x,z,s,y=0,ry=r()*6,rx=0)=>{const o=new THREE.Mesh(g,m);o.scale.set(...(Array.isArray(s)?s:[s,s,s]));o.position.set(x,y,z);o.rotation.set(rx,ry,0);G.add(o);return o;};
  if(id==='k_gobi'){const C=['#8f9698','#b7aa98','#7c7f84','#a3907c','#c9c2b4'].map(mt);const ob=new THREE.SphereGeometry(1,20,14);/* materijal čita i četvrtu sastavnicu boje */ob.setAttribute('color',new THREE.BufferAttribute(new Float32Array(ob.attributes.position.count*4).fill(1),4));for(let i=0;i<46;i++){const a=i*2.4,e=.98*Math.sqrt((i+.5)/46),s=.05+r()*.075;d(ob,C[i%5],Math.cos(a)*e,Math.sin(a)*e*.8,[s*1.25,s*.6,s*(.8+r()*.2)],.02);}}
  else if(id==='k_alberta'){const a=mt('#c9b48e'),b=mt('#d8cdb4');d(K.amonit.geometry,a,-.28,.08,.52,.10,.4,-1.35);d(K.nerinea.geometry,b,.62,-.28,.34,.06,1.1,1.45);d(K.amonit.geometry,b,.48,.42,.25,.06,2,-1.4);for(let i=0;i<9;i++)d(K.kamen3.geometry,sm,Math.cos(i*2.4)*.95,Math.sin(i*2.4)*.72,.08+r()*.06,0);}
  else{const L=await dijelovi('sitno-cerrejon'),l=mt(id==='cerrejon'?'#8d7350':'#6d5336'),c=mt('#1c1a18');d(L.list_grickan.geometry,l,-.38,.05,.95,.05,.5);d(L.list_mahunarke.geometry,l,.52,-.30,.62,.04,2.2);for(let i=0;i<12;i++)d(K.kamen3.geometry,i%2?c:sm,Math.cos(i*2.4+.5)*.97,Math.sin(i*2.4+.5)*.74,.09+r()*.07,0);}
  return G;}
/* ------ litica u presjeku ------ */
function uzorak(g,W,H,v,r){const t='#0000002e',s='#ffffff38';if(v==='pijesak')for(let i=0;i<90;i++){g.fillStyle=i%2?t:s;g.fillRect(r()*W,r()*H,2.4,2.4);}
  else if(v==='oblutci')for(let i=0;i<46;i++){g.fillStyle=['#8f9698','#c9bda6','#7d8288','#b39f86'][i%4];g.beginPath();g.ellipse(r()*W,r()*H,7+r()*12,5+r()*7,r()*3,0,7);g.fill();}
  else if(v==='dina'){g.strokeStyle='#ffffff4a';g.lineWidth=3;for(let i=-6;i<22;i++){g.beginPath();g.moveTo(i*36,H+6);g.quadraticCurveTo(i*36+50,H*.7,i*36+130,-6);g.stroke();}}
  else if(v==='skoljke')for(let i=0;i<9;i++){const x=(i+.5)*W/9+r()*20-10,y=H*(.25+.5*r()),q=9+r()*9;g.strokeStyle='#d8c9a6';g.lineWidth=3;g.beginPath();for(let a=0;a<14;a+=.3)g.lineTo(x+Math.cos(a)*q*a/14,y+Math.sin(a)*q*a/14);g.stroke();}
  else if(v==='lisce'){g.fillStyle='#1d1a18';for(let i=0;i<4;i++)g.fillRect(r()*W*.7,H*(.15+.22*i),W*(.2+.3*r()),4);for(let i=0;i<8;i++){const x=(i+.5)*W/8,y=H*(.3+.45*r());g.save();g.translate(x,y);g.rotate(r()*3);g.fillStyle='#5a4a2c';g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(0,-11,17,0);g.quadraticCurveTo(0,11,-17,0);g.fill();g.restore();}}
  else if(v==='rijeka'){g.strokeStyle='#00000026';g.lineWidth=4;for(let j=0;j<5;j++){g.beginPath();for(let x=-10;x<W+20;x+=20)g.lineTo(x,H*(j+.5)/5+5*Math.sin(x*.03+j*2));g.stroke();}}}
/* kost koja se ukaže u pravom sloju */
const KOST='M8 20c-7-4-3-13 4-10 2-8 13-5 11 3l34 9c4-7 14-3 11 4 8 2 4 13-4 10-4 7-13 4-12-4l-33-9c-4 6-12 4-11-3z';
function litica(w,c){return new Promise(res=>{const p=el('div','pitanje praz');p.setAttribute('role','dialog');p.append(el('p','pitanje-t',c.pita));const L=el('div','praz-l'),f=el('div','pitanje-z'),r=rng(9);f.setAttribute('role','status');let ok=false;c.s.forEach(([n,t,b,u,k],i)=>{const s=el('button','praz-s'),cv=el('canvas');s.type='button';s.style.background=b;cv.width=640;cv.height=u==='crta'?60:150;uzorak(cv.getContext('2d'),640,cv.height,u,r);if(u==='crta')s.classList.add('crta');const d=el('span');d.append(el('b','',n),el('small','',t));s.append(cv,d);if(k==='tu')s.append(el('em','','tu smo tražili'));s.onclick=()=>{if(ok)return;if(k!=='da'){zvuk.klik();f.textContent=k==='tu'?'Ovdje smo upravo tražili. Nema ničega.':k;s.classList.remove('ne');void s.offsetWidth;s.classList.add('ne');return;}ok=true;zvuk.tocno();s.classList.add('da');const v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox','0 0 76 40');v.innerHTML=`<path d="${KOST}"/>`;s.append(v);f.textContent=c.ok;const g=el('button','gumb glavni','Idem!');g.type='button';g.onclick=()=>{zvuk.klik();p.remove();res();};f.append(g);g.focus({preventScroll:true});};L.append(s);});p.append(L,f);w.ui.append(p);});}
/** cijela potraga na mjestu. Traje manje od minute i ništa ne oduzima. */
export async function prazna(w,id){const c=MJESTO[id],d=w.app.st.d;w.igrac.klekT=1;await w.cekaj(.35);await otkrij(w,await sadrzaj(id),{prazno:true,boje:c.boje,uputa:'Prstom raskopaj tlo',naslov:'Ovdje nema kostiju',en:'no bones here',tekst:c.nista,gumbi:['Gdje onda?'],el:1.08});w.igrac.klekT=0;if(w.gotovo)return false;w.zamrzni(true);await litica(w,c);w.zamrzni(false);if(w.gotovo)return false;
  const n='praz_'+id;if(!d.zapisi.some(z=>z.id===n))d.zapisi.push({id:n,tip:'biljeska',kad:Date.now(),t:c.dn+' I prazna potraga je rezultat!'});w.app.vjestina('slojevi',2);w.app.st.spremi();w.obavijest('Zapisano u dnevnik','I prazna potraga je rezultat.','knjiga',{k:'praz'});return true;}
/** u svijetu se vidi drugačije tlo; vrati točku za zadatak. na = što poslije uspjele potrage */
export async function mjestoPrazne(w,S,id,{smije=()=>true,na,put=()=>90}){const c=MJESTO[id],Z=w.app.st.koraci(id),t=w.teren,K=await dijelovi('stijene'),r=rng(31),sm=stoneMat(),y=t.y(c.x,c.z),G=new THREE.Group();
  const C={k_gobi:['#8f9698','#a59c8f','#7c7f84'],k_alberta:['#4d4b46','#5f5c55','#3f3d39'],hellcreek:['#6f6656','#2a2624','#8a8069'],cerrejon:['#1f1d1b','#2b2926','#151413']}[id].map(x=>{const m=stoneMat();m.color.set(x);return m;});
  const d=(k,m,x,z,s,dy,ry)=>{const o=new THREE.Mesh(K[k].geometry,m);o.scale.set(...(Array.isArray(s)?s:[s,s,s]));o.position.set(c.x+x,t.y(c.x+x,c.z+z)+dy,c.z+z);o.rotation.y=ry??r()*6;o.castShadow=o.receiveShadow=true;G.add(o);};
  if(id==='k_gobi')for(let i=0;i<70;i++){const a=i*2.4,e=.6+2.9*Math.sqrt(i/70),s=.10+r()*.16;d(i%4?'kamen3':'kamen2',C[i%3],Math.cos(a)*e,Math.sin(a)*e,[s,s*.6,s],.01);}
  else{for(const[x,z,s]of[[-1.7,-1.2,.95],[1.6,-1.6,1.15],[.1,-2.3,.8]]){const q=s*(id==='hellcreek'||id==='cerrejon'?.62:1);d('kamen1',C[0],x*(q/s*.3+.7),z*(q/s*.3+.7),[q*1.2,q*.8,q],-.06);}for(let i=0;i<26;i++){const a=i*2.4,e=.5+2*Math.sqrt(i/26),s=.10+r()*.17;d('kamen3',C[1+i%2],Math.cos(a)*e,Math.sin(a)*e,[s*1.2,s*.7,s],0);}}
  S.add(G);const tk=w.tocka({pos:new THREE.Vector3(c.x,y,c.z),r:2.6,dy:1.5,ikona:'kopaj',naziv:c.naziv,radnja:'Pretraži',vidi:put(),uvjet:()=>!Z.praz&&smije(),akcija:async()=>{if(!await prazna(w,id))return;Z.praz=1;w.app.st.spremi();w.makni(tk);na?.();}});return{tk,zad:c.zad,treba:()=>!Z.praz};}
