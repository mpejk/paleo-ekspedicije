// Trag od ljuski: povećalom razlikuj kvrgavu ljusku od glatkog kamenčića i slijedi ih uzbrdo do sloja iz kojeg ispadaju.
import {skinMat,stoneMat,rng,noise2,dijelovi} from './jezgra.js';
import {pozornica,V3,THREE,clamp,damp,me} from './prosli-alat.js';
import {stilPat,VANI,IME,glina} from './pat-stil.js';
import {el,ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
const POVE=4.3,TREBA=6;
/* izvor: odavde ljuske ispadaju i kotrljaju se nizbrdo */
export const IZ=[.95,-11.2];
/** sredina traga na visini z: vijuga kroz jarugu */
const put=z=>IZ[0]*clamp((z-3)/(IZ[1]-3))+1.05*Math.sin((z-IZ[1])*.52)*clamp((z-IZ[1])/5);
const visina=(x,z)=>{const o=x-put(z);return -.20*z+.34*(1-Math.exp(-o*o*.55))+.07*noise2(x*.8,z*.8,3)+.02*noise2(x*3.6,z*3.6,5);};
export async function ljuske(w,SI,{opet=false}={}){await stilPat;const KM=await dijelovi('stijene'),usko=()=>innerWidth<innerHeight*.95;return pozornica(w,{van:'Izađi',nebo:VANI,sir:usko()?2.7:4.6,dub:usko()?3.6:2.3,vis:.2,c:[put(2),visina(put(2),2),2],el:1.05,sjena:4.5,fov:32},async X=>{const{S,na,prst}=X,r=rng(opet?Date.now()%9999:31);
  /* padina: crvenkasta glina, a sloj s jajima je svijetla pruga */
  {const g=new THREE.PlaneGeometry(13,24,110,200).rotateX(-Math.PI/2),p=g.attributes.position,c=new Float32Array(p.count*4),a=new THREE.Color('#c08468'),b=new THREE.Color('#a4604a'),s=new THREE.Color('#dcc7a8'),t=new THREE.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-5;p.setZ(i,z);p.setY(i,visina(x,z));t.copy(a).lerp(b,.5+.5*noise2(x*.7,z*.7,8));const k=Math.exp(-(((z-IZ[1]-.25*noise2(x*.6,1,2))/.42)**2));t.lerp(s,k*.75).multiplyScalar(.93+.14*noise2(x*5,z*5,2));c.set([t.r,t.g,t.b,.4],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();const m=me(g,glina(1.1,1.5));m.castShadow=false;S.add(m);}
  const mt=skinMat({scale:4,bump:.12,cell:0}),sm=stoneMat(),L=[],T=X.test={L,IZ,nadeno:0,c:null};
  const dodaj=(vr,x,z)=>{const g=new THREE.Mesh(vr==='lj'?SI.ljuska_titanosaur.geometry:KM[vr==='k'?'kamen3':'kamen2'].geometry,vr==='lj'?mt:sm.clone());if(vr!=='lj'){g.material.color.set(['#a98a78','#8f7468','#b79c86','#6d625c'][r()*4|0]);g.material.userData.own=true;}const s=(vr==='lj'?.102:.072)*(.8+r()*.5);g.scale.setScalar(s);g.rotation.set(vr==='lj'?-.25+r()*.5:r()*3,r()*6.28,0);g.castShadow=g.receiveShadow=true;g.position.set(x,visina(x,z)+.02,z);S.add(g);L.push({g,vr,x,z,s,p:g.position.clone(),uzeto:false});};
  /* ljuski je to više što smo bliže izvoru, a iznad njega ih nema */
  for(let i=0;i<46;i++){const u=1-(1-i/45)**1.5,z=3.2+(IZ[1]+.15-3.2)*u+(r()-.5)*.5;dodaj('lj',put(z)+(r()-.5)*(2.3-1.3*u),Math.max(IZ[1]-.1,z));}
  for(let i=0;i<150;i++)dodaj(r()<.7?'k':'v',(r()-.5)*7.5,4.4-r()*18.5);
  /* povećalo: obruč, staklo i drška */
  const P=new THREE.Group(),ob=me(new THREE.TorusGeometry(.56,.05,12,48).rotateX(Math.PI/2),'#3c3330',{roughness:.35,metalness:.5}),st=new THREE.Mesh(new THREE.CircleGeometry(.56,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#e9f6fb',transparent:true,opacity:.20,roughness:.05})),dr=me(new THREE.CylinderGeometry(.055,.075,.78,14).rotateX(Math.PI/2),'#8a4a2c');st.userData.own=true;dr.position.set(0,0,.98);P.add(ob,st,dr);S.add(P);
  const C=new V3(put(1.2),0,1.2),cilj=C.clone(),zast=new THREE.CylinderGeometry(.008,.008,.36,6),pl=new THREE.PlaneGeometry(.17,.11),zm=new THREE.MeshStandardMaterial({color:'#ff6a2b',side:2,roughness:.8});let kam=2,kx=clamp(put(2),-1,1),nadlijece=null,mir=0;
  const br=el('div','pat-b'),bb=el('b','','0');br.append(bb,'ljuski');X.ui.append(br);
  const gb=el('button','gumb glavni pat-iz');gb.type='button';gb.textContent='Ispadaju odavde!';gb.hidden=true;gb.style.cssText='position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--dolje) + 18px);pointer-events:auto;z-index:2';X.ui.append(gb);
  const zastavica=(x,z)=>{const G=new THREE.Group(),a=me(zast.clone(),'#f3ead6'),b=new THREE.Mesh(pl.clone(),zm);a.position.y=.18;b.position.set(.09,.30,0);b.userData.own=true;G.add(a,b);G.position.set(x,visina(x,z),z);S.add(G);};
  const uzmi=q=>{if(!q||q.uzeto)return false;if(q.vr!=='lj'){zvuk.netocno();X.uputa('Gladak je: to je kamenčić. Ljuska ima kvržice.');return false;}q.uzeto=true;q.g.visible=false;T.nadeno++;bb.textContent=T.nadeno;zastavica(q.x,q.z);zvuk.ton([523,587,659,698,784,880][T.nadeno%6],0,.16,.10,'triangle');X.uputa(T.nadeno===1?'Ljuska! Otkud je dopala? Traži dalje.':T.nadeno===3?'Kiša ih nosi nizbrdo. Kamo onda ideš?':T.nadeno>=TREBA?'Nađi mjesto iznad kojeg ljuski više nema.':'');if(T.nadeno>=TREBA)gb.hidden=false;return true;};T.uzmi=uzmi;
  const naTlu=()=>{let p=null,y=visina(C.x,C.z);for(let i=0;i<4;i++){p=X.ravnina(y);if(!p)return null;y=visina(p.x,p.z);}return p;};
  const pomakni=()=>{const p=naTlu();if(p)cilj.set(clamp(p.x,-3.2,3.2),0,clamp(p.z-.62,-13.6,3.6));};
  na.dn=pomakni;na.up=()=>{if(nadlijece)uzmi(nadlijece);};T.idi=(x,z)=>{cilj.set(x,0,z);C.copy(cilj);kam=clamp(z,-12.4,2.8);kx=clamp(x,-2.2,2.2);};T.C=C;
  let res;const kraj=new Promise(q=>{res=q;});
  const provjeri=()=>{const dz=C.z-IZ[1],dx=C.x-IZ[0];if(Math.abs(dz)<.95&&Math.abs(dx)<1.25){gb.hidden=true;res(1);return true;}zvuk.netocno();X.uputa(dz>0?'Pogledaj malo više. Ima li ih ondje još?':dz<-.9?'Ovdje nema nijedne. Otišli smo previsoko!':'Visina je dobra! Traži malo sa strane.');return false;};gb.onclick=()=>{provjeri();};T.provjeri=provjeri;
  const d=new V3();
  X.petlja(dt=>{C.lerp(cilj,1-Math.exp(-16*dt));const y0=visina(C.x,C.z)+.30;P.position.set(C.x,y0,C.z);P.rotation.x=.20;
    /* slika pod staklom: bliski predmeti rašire se od sredine i narastu */let b=null,bd=.17;for(const q of L){if(q.uzeto)continue;d.set(q.x-C.x,0,q.z-C.z);const l=Math.hypot(d.x,d.z),u=l*POVE<.50,pod=l<.56;if(l<bd){bd=l;b=q;}if(u){q.g.visible=true;q.g.position.set(C.x+d.x*POVE,y0-.10,C.z+d.z*POVE);q.g.scale.setScalar(q.s*POVE);}else{q.g.visible=!pod;q.g.position.copy(q.p);q.g.scale.setScalar(q.s);}}
    nadlijece=b;ob.material.emissive.set(b?'#ffb14a':'#000000');ob.material.emissiveIntensity=b?.35:0;
    /* pogled se pomiče tek kad povećalo dođe blizu ruba */if(prst.on)pomakni();{const u=usko(),ex=u?.62:1.5,ez=u?.95:.5,ox=C.x-kx,oz=C.z-kam;kx=clamp(kx+Math.sign(ox)*Math.max(0,Math.abs(ox)-ex)*3.4*dt,-2.2,2.2);kam=clamp(kam+Math.sign(oz)*Math.max(0,Math.abs(oz)-ez)*3.4*dt,-12.4,2.8);}X.gleda({c:[kx,visina(kx,kam),kam]},5);X.key.position.set(kx-4,9,kam+4);X.key.target.position.set(kx,visina(kx,kam),kam);X.key.target.updateMatrixWorld();
    mir+=dt;if(mir>26&&T.nadeno===0){mir=0;X.uputa('Povuci povećalo preko tla. Kad vidiš kvržice, pusti prst.');}});
  X.uputa('Vuci povećalo. Kad u sredini vidiš kvržice, pusti prst.');await kraj;if(!X.ziv)return;
  zvuk.nalaz();X.uputa('');X.gleda({c:[IZ[0],visina(...IZ),IZ[1]],sir:2,dub:1.6},1.8);await X.tiho(1.5);if(!X.ziv)return;await X.reci(IME,'marisol','To je taj sloj! Tu leže jaja, a kiša im ljuske nosi nizbrdo.','Kopajmo!');X.gotovo({ok:1,n:T.nadeno});});}
