// Reljef Auca Mahueva danas: crvenkasta i siva glina isprana u grebene, kamenita ravnica s vjetrenjačom i ugašeni vulkan na obzoru.
import {THREE,rng,noise2,fbm2,smooth,lerp,clamp,obris} from '../jezgra.js';
import {ravno} from '../kraj.js';
import {vjetrenjaca,puesto} from '../pat-stil.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[.56,.52,.46],sunI:3.5,sunCol:'#fff0d4',hemiSky:'#c6dcf0',hemiGround:'#a87c66',hemiI:1.0,fog:'#e3dccd',fogD:.0019,fogSun:'#ffe9c4',shadowR:46,exposure:.95,sky:{top:'#1f62ae',mid:'#86b8e0',hor:'#eee6d4',clouds:.34,cloudCol:'#ffffff'}};
/* rub grebena: s<0 je prema sjeveru, gdje se glina diže */
export const greben=x=>-36+13*noise2(x*.014,5,3)+6*noise2(x*.045,1,4)-.0007*(x+20)**2;
/** suho korito kojim voda teče samo nakon oluje */
export const korito=x=>52+12*Math.sin(x*.023+2.1)+5*noise2(x*.03,8,2);
export const KAMP=[2,98,16,2.5,32];
export const MJ={a:[46,31],b:[-46,10],c:[-30,82],d:[6,0],e:[98,84],f:[-104,34]};MJ.d[1]=greben(6)+9;
/** odakle su ljuske: pola visine brežuljka iznad nalazišta a */
export const IZVOR=[58,2];
export const HUMCI=[[60,-9,30,11],[-118,2,27,12],[136,22,24,9],[-22,-2,15,5]],BRIJEG=[-70,122,24,12],BRIJEG2=[-142,82,24,10],VULKAN=[-150,-232,120,66];
const RAVNA=[KAMP,[...MJ.a,8,2.3,16],[...MJ.b,15,2.6,26],[...MJ.c,9,2.4,18],[...MJ.d,9,4.2,17],[...MJ.e,20,2.9,36],[...MJ.f,8,2.8,15]];
/** jaruge: voda u glini dube usporedne žljebove */
const jaruge=(u,v)=>{const a=Math.abs(noise2(u*.085,v*.018,4)),b=Math.abs(noise2(u*.21,v*.05,9));return clamp(a*2.1)*.72+clamp(b*2)*.28;};
export function h(x,z){const s=z-greben(x);let y=2.3+1.1*noise2(x*.011,z*.011,7)+.32*fbm2(x*.05,z*.05,3,2)+.012*clamp(z-90,0,100);
  /* veliki greben */if(s<4){const u=clamp(-(s-4)/66),j=jaruge(x+.35*s,s),q=27*u**.92*(.62+.38*j)+2.2*u*fbm2(x*.03,z*.03,3,8),st=3.4,k=Math.floor(q/st),f=q/st-k;y+=lerp(q,(k+smooth(.34,.86,f))*st,.55);}
  for(const[a,b,r,H]of HUMCI){const dx=x-a,dz=z-b,d=Math.hypot(dx,dz)/r;if(d<1){const j=jaruge(Math.atan2(dz,dx)*26+a,d*r),q=H*(1-d)**1.15*(.66+.34*j);y+=q;}}
  for(const[a,b,r,H]of[BRIJEG,BRIJEG2]){const d=Math.hypot(x-a,z-b)/r;if(d<1)y+=H*smooth(1,.12,d)*(1-.20*smooth(.2,.55,d)*(1-jaruge(Math.atan2(z-b,x-a)*19+b,d*r)));}
  /* ugašeni vulkan izvan ruba */{const[a,b,r,H]=VULKAN,d=Math.hypot(x-a,z-b);if(d<r)y+=H*(1-d/r)**1.35*(1-.28*smooth(16,0,d))*(1+.10*noise2(Math.atan2(z-b,x-a)*5,d*.02,3));}
  for(const q of RAVNA)y=ravno(y,x,z,q);
  {const u=Math.abs(z-korito(x)),sr=smooth(11,5.5,u+1.5*noise2(x*.08,z*.08,1))*smooth(6,16,Math.hypot(x-KAMP[0],z-KAMP[1])-8);y=lerp(y,.9+.25*noise2(x*.1,z*.1,5),sr);}
  return y+.06*noise2(x*.45,z*.45,6);}
const gli=C('#b0705a'),sme=C('#8e5a49'),siv=C('#a79c86'),rav=C('#c49a7a'),pij=C('#d4b08a'),baz=C('#4b4644'),sljun=C('#b79d86');
/** gustoća razbacanih ljuski: raste prema izvoru, a iznad njega ih nema */
export const ljusaka=(x,z)=>{const[a,b]=IZVOR,[c,d]=MJ.a,u=clamp(((x-c)*(a-c)+(z-d)*(b-d))/((a-c)**2+(b-d)**2),-.3,1.25),px=c+(a-c)*u,pz=d+(b-d)*u,o=Math.hypot(x-px,z-pz);return Math.exp(-((o/(3.2+5*(1-clamp(u))))**2))*(u>1.06?0:.10+.90*clamp(u,0,1)**1.7)*smooth(-.3,-.05,u);};
export function boja(x,z,y,ny,c){const n=fbm2(x*.03,z*.03,3,4),s=z-greben(x);c.copy(rav).lerp(pij,smooth(-.1,.4,n)*.7).lerp(sljun,smooth(.1,.5,noise2(x*.05,z*.05,9))*.5);let r=.16;
  c.lerp(gli,smooth(34,6,s)*.8);for(const[a,b,q]of HUMCI)c.lerp(gli,smooth(q*1.35,q*.8,Math.hypot(x-a,z-b))*.85);c.lerp(sme,smooth(.97,.85,ny)*.35);r=lerp(r,.34,smooth(.95,.8,ny));
  c.lerp(baz,smooth(118,96,Math.hypot(x-VULKAN[0],z-VULKAN[1]))*.9);
  c.lerp(pij,smooth(11,6,Math.abs(z-korito(x)))*.9);c.lerp(siv,smooth(22,8,Math.hypot(x-KAMP[0],z-KAMP[1]))*.35);
  c.multiplyScalar(.92+.12*noise2(x*.7,z*.7,2));return r;}
/** slojevi gline: crvenkastosmeđi, sivozeleni i četiri tanka svijetla pojasa u kojima leže jaja */
export const SLOJEVI=`{float gy=normalize((vec4(vNormal,0.)*viewMatrix).xyz).y+(texture2D(uNoise,vWPos.xz*.23).r-.5)*.12;float st=smoothstep(.985,.90,gy)*smoothstep(170.,135.,vWPos.z)*smoothstep(-128.,-112.,vWPos.z);float y=vWPos.y+(texture2D(uNoise,vWPos.xz*.008).a-.5)*1.5+(texture2D(uNoise,vWPos.xz*.06).r-.5)*.45;
 float yi=y/1.55+.35*sin(y*.7),i=floor(yi),f=fract(yi);float r1=fract(sin(i*12.99)*437.58),r2=fract(sin((i+1.)*12.99)*437.58);r1=mix(r1,r2,smoothstep(.72,.98,f));vec3 a=mix(vec3(.325,.125,.078),vec3(.44,.205,.128),r1);a=mix(a,vec3(.335,.285,.215),smoothstep(.66,.84,r1)*.8);a=mix(a,vec3(.235,.098,.07),smoothstep(.22,.06,r1)*.75);
 float e=0.;e=max(e,smoothstep(.34,.12,abs(y-6.2)));e=max(e,smoothstep(.30,.10,abs(y-9.6)));e=max(e,smoothstep(.32,.11,abs(y-14.2)));e=max(e,smoothstep(.36,.12,abs(y-19.4)));a=mix(a,vec3(.50,.405,.31),e*(.35+.65*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*3.)*.35).g));
 a*=.70+.54*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*.30)*.13).r;diffuseColor.rgb=mix(diffuseColor.rgb,a,st*.95);}`;
/** jablan: uzak stup lišća, kakav na patagonijskim rančevima čuva kuću od vjetra */
function jablan(){const P=[],N=[],K=[],r=rng(17),tr=(a,b,c,n,k)=>{P.push(...a,...b,...c);for(let i=0;i<3;i++){N.push(...n);K.push(k[0],k[1],k[2],1);}};
  for(let i=0;i<7;i++){const a=i/7*6.283,b=(i+1)/7*6.283,q=(u,y,R)=>[Math.cos(u)*R,y,Math.sin(u)*R],k=[.24,.20,.16];tr(q(a,0,.26),q(a,9,.07),q(b,0,.26),[Math.cos(a),0,Math.sin(a)],k);tr(q(b,0,.26),q(a,9,.07),q(b,9,.07),[Math.cos(a),0,Math.sin(a)],k);}
  for(let i=0;i<620;i++){const u=i/620,y=1.5+10.6*u,R=.95*Math.sin(Math.PI*Math.min(1,.12+u*.9))**.7*(.45+.62*Math.sqrt(r())),f=i*2.39996+r()*.5,x=Math.cos(f)*R,z=Math.sin(f)*R,s=.34+r()*.26,n=[Math.cos(f)*.8,.55,Math.sin(f)*.8],g=.62+.5*r()*(.45+.55*R),k=[.17*g+.05*r(),.30*g,.075*g],e=[(r()-.5)*s,s*(.7+r()*.5),(r()-.5)*s],d=[-Math.sin(f)*s*.55,(r()-.5)*s*.4,Math.cos(f)*s*.55];tr([x-d[0],y-d[1],z-d[2]],[x+d[0],y+d[1],z+d[2]],[x+e[0],y+e[1],z+e[2]],n,k);tr([x+e[0],y+e[1],z+e[2]],[x+d[0],y+d[1],z+d[2]],[x-d[0],y-d[1],z-d[2]],n,k);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,4));return g;}
export const RUB=obris(-4,10,192,.05,13);
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>10+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d&&Math.hypot(x-MJ.b[0],z-MJ.b[1])>18+d&&Math.hypot(x-MJ.e[0],z-MJ.e[1])>22+d&&ljusaka(x,z)<.02;
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,suh=C('#d8bd78'),zel=C('#8e9a5c'),siva=C('#a8a683'),ton=(a,b,k=2)=>C('#fff').copy(a).lerp(b,r()*.8).multiplyScalar(k),u=(x,z)=>Math.abs(z-korito(x));
  /* ranč: kućica, vjetrenjača koja crpi vodu i redovi jablana */{const[ex,ez]=MJ.e,ku=puesto();ku.position.set(ex+9,t.y(ex+9,ez+9)-.1,ez+9);ku.rotation.y=-2.3;X.S.add(ku);for(const[a,b]of[[-1.6,0],[1.6,0]])w.prepreka(ex+9+a*Math.cos(-2.3),ez+9-a*Math.sin(-2.3),2.9);X.kucice.push([ex+9,ez+9,5.2]);const vj=X.vj=vjetrenjaca();vj.position.set(ex-9,t.y(ex-9,ez+6),ez+6);X.S.add(vj);w.prepreka(ex-9,ez+6,1.5);
    const J=[];for(let i=0;i<9;i++){const x=ex+18-.4*i,z=ez-12+i*3.4;J.push({x,z,y:t.y(x,z)-.1,ry:i*2,s:.9+r()*.3,c:[1,1,1]});w.prepreka(x,z,.5);}p.polje(jablan(),pm,J,{far:420});}
  /* niski grmovi i bodljikava trava: ovdje je suho i vjetrovito */
  p.polje(B.makija.geometry,pm,X.sij(r,210,192,(x,z,h,s)=>s<.45&&cisto(x,z,-2)&&z>greben(x)-6&&(u(x,z)<24||r()<.30)&&{s:.45+r()*.6,c:ton(zel,siva,1.5)}),{far:180});
  p.polje(B.kadulja.geometry,pm,X.sij(r,620,194,(x,z,h,s)=>s<.45&&cisto(x,z,-3)&&(z>greben(x)-10||r()<.1)&&{s:.35+r()*.5,c:ton(siva,zel,1.9)}),{far:90});
  p.polje(B.trava.geometry,pm,X.sij(r,1500,196,(x,z,h,s)=>s<.5&&cisto(x,z,-5)&&z>greben(x)-26&&fbm2(x*.03,z*.03,3,8)>-.12&&{s:.4+r()*.6,c:ton(suh,siva)}),{far:56,cast:false});
  /* oblutci po ravnici i crni komadi lave koje je donijela voda */const cg=()=>C('#b27a63').lerp(C('#8d5c4b'),r()),cl=()=>C('#5d5653').lerp(C('#403b3a'),r());
  for(const[k,n,a,b,far,m]of[['kamen0',60,.4,1.7,260,1],['kamen1',80,.3,1.5,220,1],['kamen2',130,.22,1.0,130,0]]){const L=X.sij(r,n,194,(x,z,h,s)=>s<.9&&cisto(x,z)&&{s:a+r()**2*(b-a),dy:.12,c:r()<.55?cl():cg()});p.polje(KM[k].geometry,sm,L,{far});if(m)L.forEach(q=>q.s>.7&&w.prepreka(q.x,q.z,.85*q.s));}
  p.polje(KM.kamen3.geometry,sm,X.sij(r,1700,196,(x,z,h,s)=>s<.8&&{s:.06+r()**2*.22,dy:.01,c:r()<.4?cl():r()<.5?C('#c9b7a2'):cg()}),{far:46,cast:false});
  p.polje(KM.kamen0.geometry,sm,X.sij(r,44,250,(x,z)=>RUB.d(x,z)>4&&z>-60&&{s:2+r()*3.2,dy:.6,c:cl()}),{far:380});}
