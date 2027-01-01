// Vrata zajedničke dvorane u muzeju.
import {THREE} from './jezgra.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {ekipa} from './obitelj.js';
import {KRAJEVI} from './krajevi.js';
const F1='"National Park",sans-serif';
export function vrataEkipe(w,S,x,z,o,natrag){const M=(c,r,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}),dodaj=(g,m)=>{const q=new THREE.Mesh(g,m);q.userData.own=true;q.castShadow=q.receiveShadow=true;S.add(q);return q;},kut=(a,b,c,X,y,Z)=>new THREE.BoxGeometry(a,b,c).translate(X,y,Z);
  dodaj(mergeGeometries([kut(3.5,.34,.34,x,3.75,z+.14),kut(.34,3.6,.34,x-1.6,1.8,z+.14),kut(.34,3.6,.34,x+1.6,1.8,z+.14)]),M('#d9a84e',.4,.5));
  dodaj(mergeGeometries([kut(1.38,3.5,.14,x-.71,1.78,z+.07),kut(1.38,3.5,.14,x+.71,1.78,z+.07)]),M('#a8452c',.55));
  dodaj(mergeGeometries([kut(.07,.7,.10,x-.13,1.5,z+.2),kut(.07,.7,.10,x+.13,1.5,z+.2)]),M('#d9a84e',.3,.7));
  const c=document.createElement('canvas');c.width=1024;c.height=180;const g=c.getContext('2d');g.fillStyle='#a8452c';g.fillRect(0,0,1024,180);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`800 92px ${F1}`;g.fillText('Zajednička dvorana',512,96,960);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const n=dodaj(new THREE.PlaneGeometry(3.3,.58),new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:'#fff',emissiveMap:t,emissiveIntensity:.2}));n.position.set(x,4.3,z+.1);
  const d=w.app.st.d,im=ekipa.sifra(d);
  /* novosti iz ekipe: tko je našao moju kutiju i čija me čeka */
  const javi=()=>{if(w.gotovo||w.sc!=='dvorana')return;const N=ekipa.novosti(d);if(N.length){const q=N[0];(d.ekC||(d.ekC={}))[q.k]=1;w.app.st.spremi();w.obavijest(`${q.ime} ima tvoju kutiju!`,`Našla se ovdje: ${KRAJEVI.find(k=>k.id===q.kraj)?.naziv||''}.`,'torba',{k:'ek',traje:9});return;}
    for(const k of KRAJEVI){if(!d.koraci?.[k.id]?.uvod)continue;const q=ekipa.zaNaci(k.id)[0],z=q&&'v_'+q.id.replace(/\W/g,'_')+'_'+(q.kad||0).toString(36);if(!q||d.ekC?.[z])continue;(d.ekC||(d.ekC={}))[z]=1;w.app.st.spremi();w.obavijest(`Kutija: ${q.ime}`,`Skrivena je u kraju ${k.naziv}. Slika čeka u kampu.`,'torba',{k:'ek',traje:9});return;}};
  /* prvi put: odakle odjednom ta vrata */const Z=w.app.st.koraci('muzej');if(!im&&!Z.ekN&&Z.uvod){Z.ekN=1;w.app.st.spremi();setTimeout(()=>{if(!w.gotovo&&w.sc==='dvorana'&&!w.q('.obavijest'))w.obavijest('Nova vrata u muzeju','Iza njih zajedno grade braća, sestre i prijatelji.','muzej',{k:'ek',traje:9});},5200);}
  if(im)ekipa.uskladi(w.app.st).then(()=>setTimeout(javi,2600)).catch(()=>{});
  return w.tocka({pos:new THREE.Vector3(x,0,z+1.3),r:1.9,dy:2.5,vidi:40,ikona:'razgovor',naziv:'Zajednička dvorana',radnja:im?'Uđi':'Što je unutra?',akcija:async()=>{const{dvoranaEkipe}=await import('./obitelj-dvorana.js');return dvoranaEkipe(w,natrag,o);}});}
