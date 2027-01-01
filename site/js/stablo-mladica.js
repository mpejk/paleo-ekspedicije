// Mladica u muzeju: raste sa svakom životinjom koju igrač dovede na njezinu granu, a kroz nju se ulazi u stablo života.
import {THREE,rng} from './jezgra.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {cekaju} from './stablo-podaci.js';
export const imaStablo=d=>!!d.stb?.uvod||cekaju(d).length>=3;
export function mladica(w,S,x,z,natrag,{predmet}){const d=w.app.st.d,n=Object.keys(d.stb?.l||{}).length,V=THREE.Vector3,M=(c,r,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:.7,...o}),dodaj=(g,m)=>{const q=new THREE.Mesh(g,m);q.userData.own=true;q.castShadow=q.receiveShadow=true;S.add(q);return q;},r=rng(21);
  /* glinena posuda i zemlja */
  dodaj(new THREE.LatheGeometry([[.0,0],[.46,0],[.50,.05],[.66,.52],[.74,.56],[.74,.66],[.64,.66],[.62,.56],[0,.56]].map(([a,b])=>new THREE.Vector2(a,b)),40).translate(x,0,z),M('#c2562f',.6));dodaj(new THREE.CylinderGeometry(.62,.62,.04,30).translate(x,.585,z),M('#4a3222',1));
  /* grane: svaka nova životinja produži jednu */
  const G=[],L=[],k=.62+Math.min(1,n/20)*.62,cijev=(a,b,ra,rb)=>{const v=b.clone().sub(a),l=v.length(),g=new THREE.CylinderGeometry(rb,ra,l,8,1).translate(0,l/2,0);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),v.normalize()));G.push(g.translate(a.x,a.y,a.z));};
  const gr=(a,sm,l,ra,dub)=>{const b=a.clone().addScaledVector(sm,l);cijev(a,b,ra,ra*.68);if(dub<=0){L.push(b);return;}const q=dub>2?3:2,o=r()*6.28;for(let i=0;i<q;i++){const u=o+i*6.28/q+(r()-.5)*.5,s=sm.clone().multiplyScalar(.95).add(new V(Math.cos(u)*.72,.18,Math.sin(u)*.72)).normalize();gr(b,s,l*(.66+r()*.16),ra*.66,dub-1);}};
  gr(new V(x,.58,z),new V(.05,1,.03).normalize(),.62*k,.062*k,n>11?4:3);dodaj(mergeGeometries(G),M('#7a5334',.85));
  const t=new THREE.Color(),li=new THREE.SphereGeometry(1,7,5).scale(.085,.018,.048),N=Math.min(L.length*14,620),I=new THREE.InstancedMesh(li,M('#ffffff',.6,{emissive:'#1f5a2a',emissiveIntensity:.35}),N),O=new THREE.Object3D();for(let i=0;i<N;i++){const p=L[i%L.length];O.position.set(p.x+(r()-.5)*.34*k,p.y+(r()-.3)*.26*k,p.z+(r()-.5)*.34*k);O.rotation.set(r()*1.2-.6,r()*6.28,r()*1.2-.6);O.scale.setScalar(k*(.7+r()*.7));O.updateMatrix();I.setMatrixAt(i,O.matrix);I.setColorAt(i,t.set('#5fb35a').lerp(new THREE.Color('#a8d85c'),r()));}I.castShadow=true;I.userData.own=true;S.add(I);
  /* svaka dovedena životinja je jedan zlatan plod */
  if(n){const P=new THREE.InstancedMesh(new THREE.SphereGeometry(.048,14,10),M('#ffc04a',.25,{emissive:'#ff9a1f',emissiveIntensity:.9}),n);for(let i=0;i<n;i++){const p=L[(i*5)%L.length];O.position.set(p.x+(r()-.5)*.2*k,p.y-.07*k-r()*.05,p.z+(r()-.5)*.2*k);O.rotation.set(0,0,0);O.scale.setScalar(.8+k*.3);O.updateMatrix();P.setMatrixAt(i,O.matrix);}P.userData.own=true;S.add(P);}
  w.prepreka(x,z,1.05);const Z=w.app.st.koraci('muzej'),c=()=>cekaju(d).length;
  if(!Z.stN&&Z.uvod&&!d.stb?.uvod){let k=0;const t=setInterval(()=>{if(w.gotovo||w.sc!=='dvorana'||++k>40)return clearInterval(t);if(w.q('.obavijest')||w.zauzet||!w.spreman())return;clearInterval(t);Z.stN=1;w.app.st.spremi();w.obavijest('U muzeju nešto raste','Stablo života čeka tvoje životinje.','zvijezda',{k:'stb',traje:9});},3100);}
  return w.tocka({pos:new V(x+.2,0,z+1.25),r:1.9,dy:2.1+k*.5,vidi:40,ikona:'zvijezda',naziv:()=>{const q=c();return q?`Stablo života: čeka ${q}`:'Stablo života';},radnja:'Uđi u stablo',akcija:async()=>{const{stabloZivota}=await import('./stablo.js');return stabloZivota(w,natrag,{predmet});}});}
