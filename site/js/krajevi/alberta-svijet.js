// Reljef Alberte danas: rijeka Red Deer, prugasta brda, kanjon i kameni stupovi.
import {THREE,noise2,fbm2,smooth,lerp,clamp,obris,rng,Voda} from '../jezgra.js';
import {ravno} from '../kraj.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[.48,.58,.42],sunI:3.4,sunCol:'#fff2dc',hemiSky:'#bcd4e8',hemiGround:'#a59a80',hemiI:1.05,fog:'#dfe3dc',fogD:.0023,fogSun:'#ffeccb',shadowR:46,exposure:.98,sky:{top:'#2c70b4',mid:'#8bbfe0',hor:'#e6ebe4',clouds:.55,cloudCol:'#ffffff'}};
export const BOJE={tlo:'#a99a80',strana:'#8d7d66',sloj:'#d9cfb6'};
/* ---- mjesta ---- */
export const rijeka=x=>126+15*Math.sin(x*.0155+.6)+6*noise2(x*.03,3,2);
export const edge=x=>-98+24*noise2(x*.012,5,3)+11*noise2(x*.04,8,2);
export const KAMP=[4,88,16,2.3,34],BRDO=[-34,-10],KANJON=[-92,13,74],sredK=z=>KANJON[0]+7*noise2(z*.03,KANJON[0],2);
export const MJ={a:[88,22],b:BRDO,c:[-92,0],d:[134,0],e:[30,-58],f:[-152,26]};MJ.c[1]=edge(-92)-34;MJ.c[0]=sredK(MJ.c[1]);MJ.d[1]=rijeka(134)-21;
const RAVNA=[KAMP,[MJ.a[0],MJ.a[1],17,3.2,32],[MJ.d[0],MJ.d[1]-2,8,3.4,18],[MJ.e[0],MJ.e[1],15,4.4,30],[MJ.f[0]+16,MJ.f[1]+4,8,3.0,18]];
/* put kojim se uz brdo popne do lubanje */
const RAMPA=-.55;
export function h(x,z){const e=edge(x),s=z-e,sh=s+3.4*noise2(x*.07,z*.07,3)+1.6*noise2(x*.22,z*.22,8),u=rijeka(x)-z,pl=20+2.6*fbm2(x*.016,z*.016,3,5),de=2.1+1.2*noise2(x*.011,z*.011,7)+.022*clamp(80-z,0,160)+.4*fbm2(x*.06,z*.06,3,2);
  /* prugasta brda */const q=noise2(x*.021+3,z*.021,5)+.55*noise2(x*.055,z*.055,8);let k=smooth(.02,.40,q)*smooth(26,58,u);k=clamp(k+.05*Math.sin(k*20+noise2(x*.05,z*.05,6)*2)*smooth(0,.15,k)*smooth(1,.85,k),0,1);
  const zl=Math.abs(noise2(x*.15,z*.15,4)+.5*noise2(x*.36,z*.36,6)),Hm=8+4.5*noise2(x*.03,z*.03,2);let y=de+k*Hm-(1-zl)*2.1*k*(1-k)*3.2;
  /* visoravan na sjeveru */{let p=smooth(13,-6,sh);p=clamp(p+.045*Math.sin(p*18+noise2(x*.05,z*.05,6)*2)*smooth(0,.15,p)*smooth(1,.85,p),0,1);y=lerp(y,pl,p)-(1-zl)*2.4*p*(1-p)*3.4;}
  /* kanjon */{const d=Math.abs(x-sredK(z)),f=smooth(KANJON[1],KANJON[1]*.42,d);if(f>0&&s<16){const rp=lerp(de,pl,smooth(14,-KANJON[2],s));y=lerp(y,Math.min(y,rp),f);}}
  /* brdo s lubanjom: strmo svuda osim uz put */{const dx=x-BRDO[0],dz=z-BRDO[1],d=Math.hypot(dx,dz)+1.4*noise2(x*.12,z*.12,4),a=Math.max(0,Math.cos(Math.atan2(-dz,dx)-RAMPA))**6,R=lerp(15,36,a);if(d<R+4)y=Math.max(y,lerp(y,13.4+.2*noise2(x*.3,z*.3,3),smooth(R,5.5,d)));}
  /* pepeljasto brdo na zapadu */{const d=Math.hypot((x-MJ.f[0])*1.05,(z-MJ.f[1])*.8)+2.4*noise2(x*.09,z*.09,5);y+=15*smooth(30,3,d)**1.15*(1-.10*zl);}
  for(const r of RAVNA)y=ravno(y,x,z,r);
  /* rijeka i obala */const o=2.0+.5*noise2(x*.05,z*.05,2);y=lerp(Math.min(y,lerp(o,y,smooth(17,34,Math.abs(u)))),y,smooth(17,40,Math.abs(u)));if(u<0)y=lerp(y,o+15*smooth(30,64,-u)*(1+.2*zl),smooth(20,40,-u));y=lerp(-2.7,y,smooth(8.5,16.5,Math.abs(u)+1.6*noise2(x*.09,z*.09,1)));return y;}
/* ---- boja: vodoravne pruge gline, pijeska, ugljena i željeznog kamena ---- */
const siva=C('#8f8672'),bez=C('#b5a27c'),mrka=C('#786a57'),rdja=C('#8f5634'),tr=C('#7f8456'),sljun=C('#968e78'),mulj=C('#5f7470'),prr=C('#94904f');
export function boja(x,z,y,ny,c){const n=fbm2(x*.05,z*.05,3,4),u=rijeka(x)-z,s=z-edge(x);c.copy(siva).lerp(tr,smooth(-.1,.5,n)*.55);let r=.12;
  const q=smooth(.93,.76,ny);r=lerp(r,.42,q);
  if(s<-9&&ny>.86||u<-52&&ny>.8){c.copy(prr).lerp(bez,smooth(0,.6,n)*.5);r=.1;}
  const o=smooth(34,15,Math.abs(u));if(o>0){c.lerp(tr,o*.55);r*=1-o*.6;}const m=smooth(15,10,Math.abs(u));c.lerp(sljun,smooth(18,14,Math.abs(u))*.7).lerp(mulj,m);
  const kd=smooth(18,8,Math.hypot(x-KAMP[0],z-KAMP[1]));c.lerp(bez,kd*.5);c.multiplyScalar(.93+.11*noise2(x*.7,z*.7,2));return r;}
/** vodoravne pruge po visini: siva glina, žućkast pijesak, tanak ugljen i hrđav željezni kamen; na zapadnom brdu još i tri sloja bijelog pepela */
export const SLOJEVI=`{float gy=normalize((vec4(vNormal,0.)*viewMatrix).xyz).y+(texture2D(uNoise,vWPos.xz*.21).r-.5)*.12;float st=smoothstep(.93,.80,gy);float y=vWPos.y+(texture2D(uNoise,vWPos.xz*.011).a-.5)*1.2+(texture2D(uNoise,vWPos.xz*.08).r-.5)*.30;float yi=y/1.05,i=floor(yi),f=fract(yi);float r1=fract(sin(i*12.99)*437.58),r2=fract(sin((i+1.)*12.99)*437.58);r1=mix(r1,r2,smoothstep(.72,.98,f));vec3 a=mix(vec3(.42,.36,.26),vec3(.235,.215,.18),smoothstep(.35,.62,r1));a=mix(a,vec3(.53,.46,.33),smoothstep(.72,.92,r1));float g=mod(y,5.2);a=mix(a,vec3(.075,.062,.052),smoothstep(.22,.10,abs(g-1.3))*.85);a=mix(a,vec3(.27,.10,.045),smoothstep(.17,.07,abs(g-3.7))*.9);a*=.72+.5*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*.55)*.16).r;
 float zb=smoothstep(33.,27.,length(vWPos.xz-vec2(${MJ.f[0].toFixed(1)},${MJ.f[1].toFixed(1)})));float yy=vWPos.y+(texture2D(uNoise,vWPos.xz*.05).r-.5)*.4;float pe=max(max(smoothstep(.42,.26,abs(yy-6.0)),smoothstep(.42,.26,abs(yy-9.6))),smoothstep(.42,.26,abs(yy-13.4)))*zb;a=mix(a,vec3(.74,.72,.64),pe);diffuseColor.rgb=mix(diffuseColor.rgb,a,max(st,pe*.9));}`;
export const RUB=obris(0,-16,208,.05,4);
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>13+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d;
/** kameni stup s kapom: mekan pješčenjak štiti tvrda ploča na vrhu */
export function stup(sj,H=3.6){const r=rng(sj*31+7),pr=[[1.35,0],[1.15,.25],[.86,.8],[.78,1.4],[.9,1.75],[.66,2.2],[.6,2.7],[.72,3],[.5,3.3]].map(([a,b])=>new THREE.Vector2(a*(.9+r()*.22),b/3.3*H*.82)),g=new THREE.LatheGeometry(pr,18),p=g.attributes.position,n=p.count,c=new Float32Array(n*4),t=C('#fff');
  for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.13*noise2(Math.atan2(z,x)*1.6+9,y*1.1,sj)+.05*Math.sin(y*9);p.setX(i,x*k);p.setZ(i,z*k);const v=Math.sin(y*3.1+sj);t.copy(bez).lerp(siva,.35+.6*smooth(-.3,.9,v)).lerp(mrka,smooth(.86,1,Math.sin(y*6+sj*2))*.5).multiplyScalar(1.45);c.set([t.r,t.g,t.b,.8],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();
  const k=new THREE.SphereGeometry(1,16,9),q=k.attributes.position,m=q.count,d=new Float32Array(m*4),a=1.12+r()*.45;for(let i=0;i<m;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),f=1+.2*noise2(x*1.8+sj,z*1.8,3);q.setXYZ(i,x*a*f,H*.82+.30+y*.60*(y<0?.7:1),z*a*.86*f);t.copy(siva).lerp(rdja,.38+.3*noise2(x*4,z*4,sj)).multiplyScalar(1.15);d.set([t.r,t.g,t.b,.9],i*4);}k.setAttribute('color',new THREE.BufferAttribute(d,4));k.computeVertexNormals();return[g,k];}
/* ---- bilje i kamenje ---- */
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,suh=C('#cbbd77'),kad=C('#9aa68a'),zel=C('#8ea35a'),ton=(a,b,k=2.1)=>C('#fff').copy(a).lerp(b,r()*.8).multiplyScalar(k),u=(x,z)=>rijeka(x)-z;
  w.voda=new Voda({teren:t,y:0,shallow:'#a39d7d',deep:'#5c6a58',murk:.55,sky:'#b9d2e2',amp:.35,foam:.12});X.S.add(w.voda.mesh);w.voda.u.uFogC.value.set(NEBO.fog);w.voda.u.uFogD.value=NEBO.fogD;
  p.polje(B.trava.geometry,pm,X.sij(r,2500,215,(x,z,h,s)=>s<.42&&h>1.2&&cisto(x,z,-7)&&fbm2(x*.03,z*.03,3,8)>-.1&&{s:.6+r()*.8,c:ton(suh,kad)}),{far:58,cast:false});
  p.polje(B.zelenatrava.geometry,pm,X.sij(r,1100,215,(x,z,h,s)=>h>.35&&u(x,z)>11&&u(x,z)<30&&s<.6&&{s:.8+r()*.9,c:ton(zel,suh,1.7)}),{far:50,cast:false});
  p.polje(B.kadulja.geometry,pm,X.sij(r,820,215,(x,z,h,s)=>s<.5&&h>1.4&&cisto(x,z)&&{s:.6+r()*.7,c:ton(kad,C('#a9b096'))}),{far:80});
  p.polje(B.makija.geometry,pm,X.sij(r,120,212,(x,z,h,s)=>s<.5&&h>1&&u(x,z)>12&&u(x,z)<52&&cisto(x,z)&&{s:.7+r()*.8,c:ton(zel,kad,1.7)}),{far:190});
  /* topole uz rijeku */const T=X.sij(r,46,205,(x,z,h,s)=>h>1&&s<.35&&(u(x,z)>19&&u(x,z)<40||u(x,z)<-17&&u(x,z)>-34)&&Math.hypot(x-KAMP[0],z-KAMP[1])>15&&Math.hypot(x-MJ.d[0],z-MJ.d[1])>17&&{s:.55+r()*.35,c:ton(zel,C('#b3b85e'),1.6)});p.polje(B.stablo.geometry,pm,T,{far:300});T.forEach(q=>w.prepreka(q.x,q.z,.5));
  p.polje(B.cetinjas.geometry,pm,X.sij(r,40,205,(x,z,h,s)=>h>8&&s<.9&&cisto(x,z)&&{s:.4+r()*.4,c:ton(C('#7c8a5c'),kad,1.5)}),{far:200});
  /* kameni stupovi */const ST=[];for(let i=0;i<5;i++)ST.push(stup(i+1,[3.2,4.4,2.6,5.2,3.8][i]));const mj=ST.map(()=>[]);X.stupovi=[];const dodaj=(x,z,i,s)=>{mj[i].push({x,z,y:t.y(x,z)-.15,ry:r()*6.28,s});w.prepreka(x,z,1.25*s);X.stupovi.push([x,z,s,[3.2,4.4,2.6,5.2,3.8][i]]);};
  for(let i=0;i<26;i++){const a=i*2.4+r()*.5,e=8.5+i*.95+r()*2,x=MJ.e[0]+Math.cos(a)*e*1.15,z=MJ.e[1]+Math.sin(a)*e*.9;if(t.slope(x,z)<.7&&X.stupovi.every(q=>Math.hypot(q[0]-x,q[1]-z)>4.6))dodaj(x,z,i%5,.8+r()*.45);}
  X.sij(r,34,195,(x,z,h,s)=>s<.4&&h>3&&cisto(x,z,4)&&u(x,z)>50&&z>edge(x)+8&&X.stupovi.every(q=>Math.hypot(q[0]-x,q[1]-z)>12)&&{s:.6+r()*.6}).forEach((q,i)=>dodaj(q.x,q.z,i%5,q.s));ST.forEach(([g,k],i)=>{g.userData.own=k.userData.own=true;p.polje(g,sm,mj[i],{far:260});p.polje(k,sm,mj[i].map(q=>({...q})),{far:260});});
  /* stijene i željezni kamen */const kk=()=>C('#b3a68e').lerp(C('#7d705e'),r());for(const[k,n,a,b,far,m]of[['kamen0',70,.4,1.9,300,1],['kamen1',60,.3,1.4,240,1],['kamen2',120,.25,1.0,140,0]]){const L=X.sij(r,n,212,(x,z,h,s)=>s<1.1&&h>1.5&&cisto(x,z)&&{s:a+r()**2*(b-a),dy:.12,c:kk()});p.polje(KM[k].geometry,sm,L,{far});if(m)L.forEach(q=>q.s>.7&&w.prepreka(q.x,q.z,.85*q.s));}
  p.polje(KM.kamen3.geometry,sm,X.sij(r,900,212,(x,z,h,s)=>s<.8&&h>1&&{s:.08+r()**2*.3,dy:.01,c:kk()}),{far:46,cast:false});
  X.zeljezo=X.sij(r,16,150,(x,z,h,s)=>s<.45&&h>2&&u(x,z)>40&&cisto(x,z,16)&&{s:1});p.polje(KM.kamen3.geometry,sm,X.zeljezo.flatMap(q=>Array.from({length:22},()=>{const a=r()*6.28,e=Math.sqrt(r())*2.1,x=q.x+Math.cos(a)*e,z=q.z+Math.sin(a)*e;return{x,z,y:t.y(x,z),ry:r()*6,s:.22+r()*.5,c:C('#a5562c').lerp(C('#c4703a'),r()).multiplyScalar(1.3).toArray()};})),{far:150,cast:false});
  p.polje(KM.kamen0.geometry,sm,X.sij(r,60,262,(x,z)=>RUB.d(x,z)>4&&u(x,z)>20&&{s:2+r()*3.5,dy:.6,c:kk()}),{far:380});}
