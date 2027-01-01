// Stil i zajednički oblici za Morrison; učita se tek kad igrač onamo krene.
import {THREE,rng} from './jezgra.js';
export const stilM=new Promise(r=>{if(document.querySelector('link[data-mor]'))return r();const l=document.createElement('link');l.rel='stylesheet';l.href='css/mor.css';l.dataset.mor='1';l.onload=l.onerror=()=>r();document.head.append(l);});
/** nebo nad pustinjom za stolne prizore */
export const VANI={sky:{top:'#2568b0',mid:'#84badf',hor:'#ebe8dd',clouds:.42,cloudCol:'#ffffff'},fog:'#dcd6ca',fogD:.009,sunCol:'#ffeccb',sunI:3.1,env:.5,hemiSky:'#c9dcec',hemiGround:'#a5805f',hemiI:.75};
export const ELENA=(...L)=>L.map(l=>({tko:'Elena Cruz',sl:'elena',...(typeof l==='string'?{t:l}:l)}));
/** spoji više oblika u jednu mrežu; L=[geometrija, matrica, boja?]. Materijali igre čitaju i četvrtu sastavnicu boje. */
export function spoji(L){let n=0,k=0;const G=L.map(([g,m,c])=>{const i=g.index;n+=g.attributes.position.count;k+=i?i.count:g.attributes.position.count;return[g,m,c];});const P=new Float32Array(n*3),N=new Float32Array(n*3),B=new Float32Array(n*4),I=new Uint32Array(k),v=new THREE.Vector3(),q=new THREE.Matrix3();let a=0,b=0;
  for(const[g,m,c]of G){const p=g.attributes.position,o=g.attributes.normal,s=g.attributes.color;q.getNormalMatrix(m);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,(a+i)*3);v.fromBufferAttribute(o,i).applyMatrix3(q).normalize().toArray(N,(a+i)*3);const t=c||[1,1,1];B[(a+i)*4]=(s?s.getX(i):1)*t[0];B[(a+i)*4+1]=(s?s.getY(i):1)*t[1];B[(a+i)*4+2]=(s?s.getZ(i):1)*t[2];B[(a+i)*4+3]=s&&s.itemSize>3?s.getW(i):.8;}if(g.index)for(let i=0;i<g.index.count;i++)I[b++]=g.index.getX(i)+a;else for(let i=0;i<p.count;i++)I[b++]=i+a;a+=p.count;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(B,4));g.setIndex(new THREE.BufferAttribute(I,1));return g;}
/** oboji cijeli oblik jednom bojom, uz malo nejednakosti */
export function oboji(g,boja,s=3){const c=new THREE.Color(boja),r=rng(s),p=g.attributes.position,n=p.count,a=new Float32Array(n*4);for(let i=0;i<n;i++){const k=.90+.2*Math.abs(Math.sin(p.getX(i)*9+s)*Math.cos(p.getY(i)*7+s*2))+r()*.03;a.set([c.r*k,c.g*k,c.b*k,.85],i*4);}g.setAttribute('color',new THREE.BufferAttribute(a,4));return g;}
/** stablo bez visećih lijana: njih uz rijeke Utaha nema */
export function bezLijana(g){const p=g.attributes.position,I=g.index.array,o=Int32Array.from({length:p.count},(_,i)=>i),f=i=>{while(o[i]!==i)i=o[i]=o[o[i]];return i;},K=new Map();for(let i=0;i<I.length;i+=3){o[f(I[i])]=f(I[i+1]);o[f(I[i+1])]=f(I[i+2]);}for(let i=0;i<p.count;i++){const k=f(i),q=K.get(k)||[0,1e9,-1e9],y=p.getY(i);q[0]++;q[1]=Math.min(q[1],y);q[2]=Math.max(q[2],y);K.set(k,q);}
  /* lijana je otok od šest točaka, a dulja od šest metara */const N=[];for(let i=0;i<I.length;i+=3){const q=K.get(f(I[i]));if(q[0]===6&&q[2]-q[1]>6)continue;N.push(I[i],I[i+1],I[i+2]);}const q=g.clone();q.setIndex(N);q.userData={own:true};return q;}
const tok=(f,n=18,s=12)=>{const g=new THREE.LatheGeometry(Array.from({length:n+1},(_,i)=>{const t=i/n;return new THREE.Vector2(Math.max(.0005,f(t)),t-.5);}),s);return g.rotateZ(Math.PI/2);};
const M=new THREE.Matrix4(),E=new THREE.Euler(),Q=new THREE.Quaternion();
export const mat=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));void M;
/** duga kost duga 1, debela w: tanja u sredini, s glavama na krajevima */
export const duga=(w=.16)=>{const g=tok(t=>{const k=Math.abs(2*t-1);return w*(.46+.54*k**2.4)*Math.min(1,Math.sqrt(Math.max(0,1-Math.max(0,(k-.90)/.10)**2)));},26,12);return g.scale(1,1,.78);};
/** repni kralježak širok oko 1: valjak stisnut u sredini, trn gore i mala kost ispod */
export const kraljezak=()=>{const v=tok(t=>{const k=Math.abs(2*t-1);return .46*(.74+.26*k*k)*(t<.03||t>.97?.82:1);},14,18),tr=duga(.30),re=duga(.20);return spoji([[v,mat(0,0,0)],[tr,mat(.10,.62,0,0,0,1.78,.86,.62,.42)],[re,mat(.12,-.56,0,0,0,1.25,.5,.5,.5)]]);};
export const rebro=()=>{const V=THREE.Vector3,c=new THREE.CatmullRomCurve3([[-.5,-.12,0],[-.28,.08,.04],[0,.16,.07],[.28,.10,.04],[.5,-.10,0]].map(q=>new V(...q)));return new THREE.TubeGeometry(c,24,.035,8);};
