// Terensko vozilo: karoserija iz modela, a kotači (guma, čelični naplatak, glavčina), farovi, maska i stražnja svjetla slažu se ovdje.
import {THREE,dijelovi} from './jezgra.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
/* boja po vrhu; četvrti broj je hrapavost, kao u modelima */
const oboji=(g,c,h=.8)=>{g=g.index?g.toNonIndexed():g;const k=new THREE.Color(c),n=g.attributes.position.count,a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b,h],i*4);g.setAttribute('color',new THREE.BufferAttribute(a,4));g.deleteAttribute('uv');return g;};
const okret=(P,n=30)=>new THREE.LatheGeometry(P.map(q=>new THREE.Vector2(...q)),n).rotateX(Math.PI/2);/* os kotača je z, vanjska strana +z */
function kotac(){const L=[oboji(okret([[.235,-.13],[.30,-.145],[.365,-.135],[.39,-.105],[.392,0],[.39,.105],[.365,.135],[.30,.145],[.235,.13],[.225,.10]]),'#1b1d1e',.92),oboji(okret([[.232,.118],[.222,.122],[.205,.085],[.15,.062],[.085,.088],[0,.09]]),'#c9ccc8',.38),oboji(okret([[0,-.10],[.235,-.10]]),'#3a3f41',.8)];
  for(let i=0;i<22;i++){const a=i/22*6.283;for(const s of[1,-1]){const g=new THREE.BoxGeometry(.030,.052,.125);g.rotateX(s*.30);g.translate(.392,0,s*.066);g.rotateZ(a+(s>0?0:.143));L.push(oboji(g,'#151718',.95));}}
  for(let i=0;i<6;i++){const a=i/6*6.283,g=new THREE.CylinderGeometry(.027,.027,.012,10).rotateX(Math.PI/2);g.translate(Math.cos(a)*.155,Math.sin(a)*.155,.066);L.push(oboji(g,'#2a2f31',.9));}
  L.push(oboji(new THREE.CylinderGeometry(.045,.055,.05,14).rotateX(Math.PI/2).translate(0,0,.105),'#e2632a',.45));const g=mergeGeometries(L);g.computeBoundingSphere();return g;}
function dodaci(){const L=[],kut=(w,h,d,x,y,z,c,r)=>L.push(oboji(new THREE.BoxGeometry(w,h,d).translate(x,y,z),c,r));
  for(const s of[-1,1]){L.push(oboji(new THREE.CylinderGeometry(.115,.115,.05,20).rotateZ(Math.PI/2).translate(1.76,.80,s*.50),'#33393b',.6),oboji(new THREE.SphereGeometry(.095,18,8,0,6.283,0,Math.PI/2).scale(1,.45,1).rotateZ(-Math.PI/2).translate(1.78,.80,s*.50),'#fff3cf',.12));kut(.03,.13,.09,-1.865,.80,s*.66,'#d8261a',.25);kut(.03,.05,.09,-1.865,.705,s*.66,'#f0902a',.25)}
  for(let i=-3;i<=3;i++)kut(.035,.14,.04,1.79,.80,i*.095,'#2b3032',.7);for(const x of[1.08,-1.08])L.push(oboji(new THREE.CylinderGeometry(.045,.045,1.5,10).rotateX(Math.PI/2).translate(x,.40,0),'#24292b',.8));return L;}
let P=null;
/** {karoserija, kotac} sa zajedničkim geometrijama (dijele se, ne brisati) */
export async function terenac(){return P||(P=(async()=>{const D=await dijelovi('terenac'),k=D.karoserija.geometry.toNonIndexed(),q=new THREE.BufferGeometry();for(const[n,s]of[['position',3],['normal',3],['color',4]]){const a=k.attributes[n],o=new Float32Array(a.count*s);for(let i=0;i<a.count;i++)for(let j=0;j<s;j++)o[i*s+j]=a.getComponent(i,j);q.setAttribute(n,new THREE.BufferAttribute(o,s));}
  return{karoserija:{geometry:mergeGeometries([q,...dodaci()])},kotac:{geometry:kotac()}};})());}
