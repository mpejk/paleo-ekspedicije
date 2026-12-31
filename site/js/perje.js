// Krila neletača: pera na podlaktici i nadlaktici koja se skupe uz tijelo ili rašire kao lepeza (Citipati na gnijezdu, Velociraptor u skoku).
import {THREE,lerp,clamp,damp} from './jezgra.js';
const VR={citipati:{vrh:[.622,.500,.112],l:.50,s:.074,n:13,b:['#1f4552','#2f6b78','#d9c79c','#16262d']},velociraptor:{vrh:[.375,.300,.066],l:.205,s:.034,n:11,b:['#5a3322','#a9743f','#efe2c2','#2a1b12']}};
/** jedno pero u ravnini xy: korijen k, smjer a, duljina l; zakrivljeno prema natrag */
function pero(P,N,k,a,l,s,q,z){const m=7,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx;for(let j=0;j<=m;j++){const u=j/m,w=s*.5*(j===m?.12:Math.min(1,.45+u*1.7)*(u>.8?1-(u-.8)*2.6:1)),c=-.10*l*u*u,x=k[0]+dx*l*u+nx*c,y=k[1]+dy*l*u+ny*c,zz=k[2]+q*(z+.05*l*u*u);for(const e of[-1,0,1]){P.push(x+nx*w*e,y+ny*w*e,zz+(e?-q*.16*w:0));N.push(nx*e*.35,ny*e*.35,q);}}}
function skupina(D,A,B,q,n,kut0,kut1,dulj,sir,sloj,o){const F=[[],[]],NF=[[],[]],C=[],I=[],K=D.b.map(x=>new THREE.Color(x)),T=new THREE.Color();for(let i=0;i<n;i++){const u=n>1?i/(n-1):0,k=[lerp(A[0],B[0],u)-o[0],lerp(A[1],B[1],u)-o[1],lerp(A[2],B[2],u)*1-o[2]],l=dulj*(.78+.30*Math.sin(.5+u*1.9)),z=sloj+.0016*i,v=F[0].length/3;pero(F[0],NF[0],k,lerp(...kut0,u),l,sir,q,z);pero(F[1],NF[1],k,lerp(...kut1,u),l,sir*1.12,q,z);
    for(let j=0;j<=7;j++)for(const e of[-1,0,1]){const t=j/7;T.copy(K[0]).lerp(K[1],clamp(t*1.3));if(t>.42&&t<.62)T.lerp(K[3],.75);if(t>.84)T.copy(K[2]);if(!e)T.multiplyScalar(.72);C.push(T.r,T.g,T.b);}
    for(let j=0;j<7;j++)for(let e=0;e<2;e++){const a=v+j*3+e;q>0?I.push(a,a+3,a+1,a+1,a+3,a+4):I.push(a,a+1,a+3,a+1,a+4,a+3);}}
  const g=new THREE.BufferGeometry(),f=a=>new THREE.Float32BufferAttribute(a,3);g.setAttribute('position',f(F[0]));g.setAttribute('normal',f(NF[0]));g.setAttribute('color',f(C));g.setIndex(I);g.morphAttributes.position=[f(F[1])];g.morphAttributes.normal=[f(NF[1])];return g;}
let mat;const R=Math.PI/180;
export function opernati(z){const D=VR[z.ime];if(!D||!z.b.handR)return z;mat||(mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,side:THREE.DoubleSide}));const M=[];
  for(const[s,q]of[['R',1],['L',-1]]){const a=z.rest['arm'+s],h=z.rest['hand'+s],T=[D.vrh[0],D.vrh[1],D.vrh[2]*q],A=[a.x,a.y,a.z],H=[h.x,h.y,h.z],dod=(k,g,o)=>{const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;m.userData.own=true;m.frustumCulled=false;z.b[k].add(m);M.push(m);};
    dod('hand'+s,skupina(D,H,T,q,D.n,[196*R,214*R],[166*R,276*R],D.l,D.s,.010*D.l/.4,H));dod('hand'+s,skupina(D,H,T,q,D.n-2,[200*R,218*R],[172*R,274*R],D.l*.5,D.s*.9,.030*D.l/.4,H));
    dod('arm'+s,skupina(D,[lerp(a.x,h.x,.3),lerp(a.y,h.y,.3),lerp(a.z,h.z,.3)],H,q,5,[192*R,197*R],[148*R,168*R],D.l*.80,D.s,.014*D.l/.4,A));}
  let r=0;const t0=z.tick.bind(z);z.tick=dt=>{t0(dt);r=damp(r,clamp(z.sjed||0),12,dt);for(const m of M)m.morphTargetInfluences[0]=r;};return z;}
