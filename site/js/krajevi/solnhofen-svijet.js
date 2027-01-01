// Reljef kamenoloma kod Eichstätta danas: terase od tankih ploča, hrpe lomljenog kamena, suhi travnjak s borovicama i šuma na obzoru.
import {THREE,rng,noise2,fbm2,smooth,lerp,clamp,obris,propMat} from '../jezgra.js';
import {ravno} from '../kraj.js';
import {sumsko,krhotina,zid,slog,jurahaus,kolica,pruga,borovica,KAMEN} from '../sol-stil.js';
import {lom,HRPICE,LOKVA,radiliste} from '../sol-lom.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[-.52,.55,.50],sunI:3.35,sunCol:'#fff2d6',hemiSky:'#cbe0f2',hemiGround:'#b3a47c',hemiI:1.0,fog:'#e3e7dc',fogD:.0021,fogSun:'#fff0cc',shadowR:46,exposure:.86,sky:{top:'#2568b4',mid:'#8cbfe6',hor:'#edf0e6',clouds:.46,cloudCol:'#ffffff'}};
export const KAMP=[2,98,16,2.4,32];
/* kamenolom je polukrug otvoren prema jugu */
const CZ=30,DUB=17,VIS=2.75,R0=58;
const kut=(x,z)=>Math.atan2(z-CZ,x*.8),uvala=a=>7*noise2(Math.cos(a)*2.3+4,Math.sin(a)*2.3,3)+2.6*noise2(Math.cos(a)*8,Math.sin(a)*8+3,6);
/** koliko je terasa iznad dna (0 do 5); brzo = bez rampi */
export const red=(x,z)=>clamp((Math.hypot(x*.8,z-CZ)-R0-uvala(kut(x,z)))/DUB,0,5);
const sjev=z=>smooth(26,-26,z);
/** dvije kose ceste kojima se hoda s terase na terasu */
const RAMPE=[-2.28,-.78];
export const rampa=(x,z)=>{const a=kut(x,z);let k=0;for(const r of RAMPE)k=Math.max(k,smooth(.15,.085,Math.abs(a-r)));return k;};
export const MJ={a:[26,-12],b:[-34,-4],c:[2,-45.5],d:[92,74],e:[-92,66],f:[-98,10]};
/** dugi trag leži na drugoj terasi, na otkrivenoj plohi */
export const TRAG=[2,-49.8,13,3.2];
export const HRPE=[[66,34,15,6.5],[-66,40,13,5.2],[116,24,16,6.5],[-142,38,17,6.5],...HRPICE],BRIJEG=[150,66,36,9];
const RAVNA=[KAMP,[...MJ.a,9,2.1,17],[...MJ.b,8,2.1,15],[...MJ.d,18,2.7,32],[...MJ.e,10,2.9,20],[...MJ.f,11,4.1,22]];
export function h(x,z){let y=2.1+.55*noise2(x*.013,z*.013,7)+.16*fbm2(x*.06,z*.06,3,2);const q=red(x,z),n=sjev(z),k=Math.floor(q),f=q-k,st=q>=5?5:k+smooth(0,.105,f),r=rampa(x,z);y+=VIS*n*lerp(st,q,r)+(q>=5?0:0)+n*.5*smooth(4.9,5,q)*noise2(x*.02,z*.02,5);
  /* južna strana: travnata padina izvan kamenoloma */const D=Math.hypot(x+2,z-10);y+=(1-n)*3.2*smooth(95,165,Math.abs(x))+(1-n)*2*noise2(x*.02,z*.02,9)*smooth(80,120,Math.abs(x));
  for(const[a,b,R,H]of HRPE){const d=Math.hypot(x-a,z-b)/R;if(d<1)y+=H*(1-d)**1.1*(1+.12*noise2(x*.2,z*.2,4));}
  {const[a,b,R,H]=BRIJEG,d=Math.hypot(x-a,z-b)/R;if(d<1)y+=H*smooth(1,.1,d);}
  for(const q of RAVNA)y=ravno(y,x,z,q);
  {const[a,b,R,H]=LOKVA,d=Math.hypot(x-a,z-b)/R;if(d<2.2){y=ravno(y,x,z,[a,b,R*1.05,2.15,R*2.2]);y-=H*smooth(1,.25,d);}}
  /* ploha s tragom je ravna kao stol */{const u=Math.max(Math.abs(x-TRAG[0])-TRAG[2]/2-1,0),v=Math.max(Math.abs(z-TRAG[1])-TRAG[3]/2-1.2,0),d=Math.hypot(u,v);if(d<5)y=lerp(ploha(),y,smooth(0,5,d));}
  /* brda sa šumom na obzoru */y+=11*smooth(196,262,D)*(1+.35*noise2(x*.012,z*.012,2));return y+.035*noise2(x*.5,z*.5,6);}
let PL=null;const ploha=()=>PL??(PL=2.1+VIS*2+.1);
const dno=C('#cdbb8a'),pra=C('#b3a274'),tra=C('#87964a'),suh=C('#ab9f5c'),polj=C('#7a9843'),zem=C('#8d7a50'),sum=C('#4b6a30');
const hrpa=(x,z)=>{let k=0;for(const[a,b,R]of HRPE)k=Math.max(k,smooth(1.08,.72,Math.hypot(x-a,z-b)/R));return k;};
/** 1 u kamenolomu, 0 na travi */
export const uLomu=(x,z)=>{const q=red(x,z),b=smooth(78,58,Math.hypot(x*.8,z-CZ)+5*noise2(x*.05,z*.05,1))*smooth(84,62,z);return clamp(Math.max(b,sjev(z)*smooth(5,4.8,q)*smooth(.25,.5,sjev(z)),hrpa(x,z)));};
export function boja(x,z,y,ny,c){const n=fbm2(x*.03,z*.03,3,4),l=uLomu(x,z),D=Math.hypot(x+2,z-10);c.copy(tra).lerp(suh,smooth(-.15,.35,n));if(red(x,z)>=5)c.lerp(polj,smooth(-.2,.3,noise2(x*.02,z*.02,8))*.7);c.lerp(sum,smooth(200,235,D)*.8);const t=C(0).copy(dno).lerp(pra,smooth(-.1,.45,noise2(x*.07,z*.07,9)));t.lerp(tra,.55*smooth(.25,.6,noise2(x*.055,z*.055,12)));c.lerp(t,l);
  c.lerp(dno,smooth(19,6,Math.hypot(x-KAMP[0],z-KAMP[1])+3*noise2(x*.2,z*.2,2))*.8);/* put od kampa u kamenolom */c.lerp(pra,smooth(4.2,2.4,Math.abs(x-6*Math.sin(z*.05)))*smooth(20,34,z)*smooth(100,90,z)*.85);c.lerp(zem,smooth(.9,.7,ny)*(1-l)*.4);c.multiplyScalar(.94+.10*noise2(x*.7,z*.7,2));return lerp(.10,.20,l);}
/** strma lica terasa: svijetle tvrde i sive mekane ploče u tankim vodoravnim crtama */
export const SLOJEVI=`{float gy=normalize((vec4(vNormal,0.)*viewMatrix).xyz).y+(texture2D(uNoise,vWPos.xz*.23).r-.5)*.08;float st=smoothstep(.84,.60,gy)*smoothstep(150.,120.,length(vWPos.xz-vec2(0.,30.)));float y=vWPos.y+(texture2D(uNoise,vWPos.xz*.02).a-.5)*.25;float i=floor(y*6.2),f=fract(y*6.2),r=fract(sin(i*12.99)*437.58);vec3 a=mix(vec3(.72,.59,.36),vec3(.86,.75,.53),r);a=mix(a,vec3(.36,.30,.20),step(r,.24)*.7);a*=mix(.55,1.,smoothstep(0.,.16,f));a*=.74+.5*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*.5)*.2).r;diffuseColor.rgb=mix(diffuseColor.rgb,a,st*.95);}`;
export const RUB=obris(0,12,186,.05,13);
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>9+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d&&!(Math.abs(x-TRAG[0])<TRAG[2]/2+2+d&&Math.abs(z-TRAG[1])<TRAG[3]/2+3+d)&&Math.hypot(x-MJ.d[0],z-MJ.d[1])>19+d&&Math.hypot(x-MJ.f[0],z-MJ.f[1])>12+d&&!radiliste(x,z,d);
const PRUGA=[[14,-22],[26,-6],[34,8],[44,18],[53,27]];
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,pr=propMat(),put=(x,z)=>Math.abs(x-6*Math.sin(z*.05))<4&&z>18&&z<98;
  /* kuća s kamenim krovom i dvorište */{const[ex,ez]=MJ.d,ku=jurahaus(),x=ex+8.5,z=ez+5;ku.position.set(x,t.y(x,z)-.05,z);ku.rotation.y=-2.05;X.S.add(ku);const c=Math.cos(-2.05),s=Math.sin(-2.05);for(const a of[-2.4,0,2.4])w.prepreka(x+a*c,z-a*s,3.5);X.kucice.push([x,z,7]);}
  /* lica terasa obložena pločama */{const Z=[[],[],[]];for(let k=0;k<5;k++)for(let a=-2.98;a<-.16;){const d=R0+uvala(a)+DUB*k+.55,x=d*Math.cos(a)/.8,z=CZ+d*Math.sin(a),n=sjev(z),e=.01,d2=R0+uvala(a+e)+DUB*k+.55,x2=d2*Math.cos(a+e)/.8,z2=CZ+d2*Math.sin(a+e),l=Math.hypot(x2-x,z2-z)/e;a+=2.75/l;if(n<.42||rampa(x,z)>.02)continue;const y=Math.min(t.y(x-(x2-x)*0-Math.cos(a)*1.9,z-Math.sin(a)*1.9),t.y(x,z));Z[r()*3|0].push({x,z,y:y-.05,ry:-Math.atan2(z2-z,x2-x)+(r()-.5)*.08,s:1,sy:n*(.96+r()*.07),sz:1});}Z.forEach((L,i)=>p.polje(zid(i+1),pr,L,{far:300}));X.zidova=Z.reduce((a,b)=>a+b.length,0);}
  /* složene ploče, kolica i pruga do hrpe */{const L=[];for(const[x,z,a]of[[18,-20,.2],[20,-22.5,.3],[34,-16,-.4],[-24,-10,.6],[-26.5,-8,.5],[78,64,.2],[80,66.5,.1],[76,67,.3],[-60,-6,.2],[40,-44,0],[-30,-44,.3],[14,74,.1],[16.2,75,.2]]){L.push({x,z,y:t.y(x,z)-.02,ry:a,s:1});w.prepreka(x,z,.85);}p.polje(slog(1),pr,L,{far:220});
    const P=[];for(let i=0;i<PRUGA.length-1;i++)for(let u=0;u<1;u+=.25){const[a,b]=PRUGA[i],[c,d]=PRUGA[i+1],x=lerp(a,c,u),z=lerp(b,d,u);P.push([x,t.y(x,z)+.02,z]);}{const[x,z]=PRUGA.at(-1);P.push([x,t.y(x,z)+.02,z]);}X.S.add(pruga(P));const ko=kolica(),[x,z]=[30,1];ko.position.set(x,t.y(x,z)+.17,z);ko.rotation.y=-Math.atan2(14,8);X.S.add(ko);w.prepreka(x,z,1.0);}
  /* lomljene ploče: po hrpama i dnu */const kc=()=>C(KAMEN[r()*5|0]).multiplyScalar(.80+r()*.35).toArray(),bijela=g=>{g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*4).fill(1),4));return g;};
  for(const[sj,n,a,b,far]of[[1,420,.5,1.3,170],[2,420,.4,1.1,150],[3,2600,.10,.45,48],[4,2600,.08,.35,42]]){const L=X.sij(r,n,150,(x,z,hh,s)=>{const q=hrpa(x,z),l=uLomu(x,z);return s<1.1&&!put(x,z)&&(q>.1||l>.5&&r()<(sj>2?.55:.10))&&cisto(x,z,sj>2?-5:-1)&&{s:a+r()**2*(b-a),dy:.0,rx:(r()-.5)*(q>.2?.7:.16),rz:(r()-.5)*(q>.2?.7:.16),c:kc()};});p.polje(bijela(krhotina(sj,sj>2?.07:.10)),sm,L,{far,cast:sj<3});}
  /* suhi travnjak: borovice, grmlje i trava */const trav=(x,z,d=0)=>uLomu(x,z)<.25&&cisto(x,z,d)&&!put(x,z);
  const bo=X.sij(r,150,184,(x,z,hh,s)=>s<.6&&trav(x,z,2)&&fbm2(x*.02,z*.02,2,6)>-.15&&{s:.55+r()*.75,c:C('#fff').multiplyScalar(.9+r()*.5)});p.polje(borovica(),pm,bo,{far:300});bo.forEach(q=>w.prepreka(q.x,q.z,.55*q.s));
  p.polje(B.makija.geometry,pm,X.sij(r,120,186,(x,z,hh,s)=>s<.6&&trav(x,z)&&{s:.5+r()*.8,c:C('#8fa35a').multiplyScalar(1.5)}),{far:170});
  p.polje(B.trava.geometry,pm,X.sij(r,4200,188,(x,z,hh,s)=>s<.6&&(trav(x,z,-5)||uLomu(x,z)<.95&&r()<.06)&&{s:.4+r()*.6,c:C('#c4bd6e').lerp(C('#9cae5a'),r()).multiplyScalar(1.8)}),{far:58,cast:false});
  p.polje(B.zelenatrava.geometry,pm,X.sij(r,1500,188,(x,z,hh,s)=>s<.5&&trav(x,z,-3)&&{s:.35+r()*.5,c:C('#8fae56').multiplyScalar(1.5)}),{far:50,cast:false});
  p.polje(B.kadulja.geometry,pm,X.sij(r,260,186,(x,z,hh,s)=>s<.5&&trav(x,z,-3)&&{s:.35+r()*.4,c:C('#a58bbf').lerp(C('#8ca06a'),r()).multiplyScalar(1.8)}),{far:80,cast:false});
  /* šuma: rub svijeta */const su=X.sij(r,1150,272,(x,z,hh,s)=>{const d=RUB.d(x,z);return d>6&&d<62&&s<.9&&(d<16||noise2(x*.03,z*.03,4)>-.35)&&{s:.75+r()*.5,dy:.2,c:C('#fff').multiplyScalar(.85+r()*.5)};}),bu=q=>noise2(q.x*.02,q.z*.02,7)+.5*noise2(q.x*.2,q.z*.2,2)<.12;p.polje(sumsko('b',3),pm,su.filter(bu),{far:430});p.polje(sumsko('s',5,260),pm,su.filter(q=>!bu(q)),{far:430});/* pojedina stabla na travnjaku */const po=X.sij(r,16,176,(x,z,hh,s)=>s<.4&&trav(x,z,8)&&{s:.6+r()*.3,dy:.2,c:[1.1,1.1,1.1]});p.polje(sumsko('b',9,420),pm,po,{far:400});po.forEach(q=>w.prepreka(q.x,q.z,.5));
  /* krupni komadi pod licima terasa i travke među pločama */p.polje(KM.kamen2.geometry,sm,X.sij(r,90,120,(x,z,hh,s)=>{const q=red(x,z),f=q-Math.floor(q);return q>.1&&q<5&&f>.16&&f<.34&&sjev(z)>.5&&!rampa(x,z)&&cisto(x,z,1)&&{s:.25+r()*.5,dy:.05,c:kc()};}),{far:160});
  lom(X);}
