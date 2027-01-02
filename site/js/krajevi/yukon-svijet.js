// Dolina u Klondikeu danas: rudari su otkopali smrznuto blato, pa iz zida vire led, pepeo i kosti. Iznad je tanka šuma crnih smreka i breza.
import {THREE,rng,noise2,fbm2,smooth,lerp,clamp,obris,Voda} from '../jezgra.js';
import {ravno} from '../kraj.js';
import {smreka,breza,vrbolika,suhoperka,brvnara,bager,ispiralica,crijevo,zidMat} from '../yuk-stil.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[-.74,.42,.34],sunI:3.25,sunCol:'#ffe3b8',hemiSky:'#c6dbf2',hemiGround:'#85786a',hemiI:1.0,fog:'#d3dce0',fogD:.0022,fogSun:'#ffe6c2',shadowR:46,exposure:.90,sky:{top:'#2c68b2',mid:'#93bfe2',hor:'#f2e9d8',clouds:.50,cloudCol:'#fffaf2'}};
export const KAMP=[2,99,16,2.5,32];
/* otkop: luk smrznutog zida otvoren prema jugozapadu */
const CX=-14,CZ=26,R0=74,H0=8.6,A0=-2.72,A1=.46,RAMPA=-.86;
const kutZ=(x,z)=>Math.atan2(z-CZ,x-CX),uvala=a=>5.5*noise2(Math.cos(a)*2.4+3,Math.sin(a)*2.4,13)+1.5*noise2(Math.cos(a)*9,Math.sin(a)*9,6);
/** udaljenost od podnožja zida: manje od nule je dno, više je ravnica iznad */
export const odZida=(x,z)=>Math.hypot(x-CX,z-CZ)-R0-uvala(kutZ(x,z));
const jeZid=a=>smooth(A0-.02,A0+.30,a)*smooth(A1+.02,A1-.28,a),uRampi=a=>smooth(.19,.10,Math.abs(a-RAMPA));
export const naZidu=(a,d=0)=>{const R=R0+uvala(a)+d;return[CX+Math.cos(a)*R,CZ+Math.sin(a)*R];};
const P=(a,d)=>naZidu(a,d).map(q=>Math.round(q*10)/10);
export const MJ={a:P(-.30,-6),b:[-26,8],c:P(-1.52,-5),d:P(-2.10,-5),e:[-112,22],f:[66,82]},KUT={a:-.30,c:-1.52,d:-2.10};
export const potok=x=>58+7*Math.sin(x*.035+1)+3*noise2(x*.03,2,4),VODA=.9;
export const BRIJEG_=[140,-92];
const MLAKE=[[-60,34,8.5],[20,32,7]],BRIJEG=[140,-92,40,13];
/** hrpe ispranog šljunka: ostale su u lukovima iza starih strojeva */
export const HRPE=(()=>{const L=[];for(let i=0;i<9;i++){const a=.5+i*.22;L.push([-86+Math.cos(a)*-40+i*1.5,92+Math.sin(a)*14-i*.5,6.6+1.4*((i*7)%3)/2,3+.7*((i*5)%3)/2]);}for(let i=0;i<7;i++){const a=-.9+i*.30;L.push([112+Math.cos(a)*22,62+Math.sin(a)*30,6.4+(i%3)*.8,2.9+.3*(i%2)]);}return L;})();
const RAVNA=[KAMP,[...MJ.b,8,2.1,16],[...MJ.e,9,2.2,20],[...MJ.f,11,2.5,22]];
const put=(x,z)=>Math.abs(x-3-5*Math.sin(z*.045)*smooth(95,80,z));
export function h(x,z){let y=2.05+.40*noise2(x*.016,z*.016,7)+.14*fbm2(x*.07,z*.07,3,2);const a=kutZ(x,z),q=odZida(x,z),k=jeZid(a),r=uRampi(a),H=H0*(1+.10*noise2(Math.cos(a)*3,Math.sin(a)*3,5));
  /* blato koje klizi iz zida */y+=.9*k*(1-r)*smooth(-7,.2,q)*(.6+.6*noise2(x*.13,z*.13,8));
  if(q>-2){const sir=lerp(lerp(46,2.0,k),40,r),d=lerp(lerp(.5,1.5,k),-3,r);y+=H*smooth(d,d+sir,q)+.9*smooth(3,40,q)*fbm2(x*.02,z*.02,3,9);}
  const D=Math.hypot(x,z-6);for(const[a1,b,R,V]of HRPE){const d=Math.hypot(x-a1,z-b)/R;if(d<1)y+=V*(1-d)**1.05*(1+.10*noise2(x*.3,z*.3,4));}
  {const[a1,b,R,V]=BRIJEG,d=Math.hypot(x-a1,z-b)/R;if(d<1)y+=V*smooth(1,.05,d);}
  for(const g of RAVNA)y=ravno(y,x,z,g);
  /* potok: put ga prijeđe po nasipu s cijevi */{const u=Math.abs(z-potok(x)),n=smooth(6.5,3.6,put(x,z));y=lerp(lerp(.34+.1*noise2(x*.3,z*.3,3),y,smooth(2.6,8.5,u+1.1*noise2(x*.14,z*.14,5))),Math.max(y,2),n*smooth(12,8,u));}
  for(const[a1,b,R]of MLAKE)y=lerp(.25,y,smooth(.72,1.32,Math.hypot(x-a1,z-b)/R+.10*noise2(x*.2,z*.2,1)));
  y+=34*smooth(186,282,D)*(1+.40*noise2(x*.010,z*.010,2));return y+.035*noise2(x*.5,z*.5,6);}
const sljun=C('#a99878'),blat=C('#74604a'),tam=C('#55463a'),cesta=C('#b5a48c'),mah=C('#71883f'),mah2=C('#98994e'),tres=C('#7d6540'),sum=C('#3f5a30');
/** 1 na otkopanom dnu, 0 u mahovini */
export const uDnu=(x,z)=>{const q=odZida(x,z),a=kutZ(x,z),k=jeZid(a);return clamp(Math.max(smooth(1.2,-.2,q)*k,smooth(84,60,Math.hypot(x-CX,z-CZ)+6*noise2(x*.05,z*.05,1)),uRampi(a)*smooth(34,26,q)*smooth(.13,.07,Math.abs(a-RAMPA))));};
const hrpa=(x,z)=>{let k=0;for(const[a,b,R]of HRPE)k=Math.max(k,smooth(1.12,.8,Math.hypot(x-a,z-b)/R));return k;};
export function boja(x,z,y,ny,c){const n=fbm2(x*.03,z*.03,3,4),l=Math.max(uDnu(x,z),hrpa(x,z)),D=Math.hypot(x,z-6),q=odZida(x,z),k=jeZid(kutZ(x,z));c.copy(mah).lerp(mah2,smooth(-.1,.4,n)).lerp(tres,smooth(.15,.5,noise2(x*.05,z*.05,8))*.6).lerp(sum,smooth(186,235,D)*.85);const t=C(0).copy(sljun).lerp(blat,smooth(-.15,.4,noise2(x*.06,z*.06,9)));t.lerp(tam,smooth(-13,-3,q+3*noise2(x*.1,z*.1,2))*k*.85);t.lerp(mah2,.5*smooth(.3,.62,noise2(x*.05,z*.05,12))*(1-hrpa(x,z)));t.lerp(sljun,hrpa(x,z)*.8);c.lerp(t,l);c.lerp(tam,k*smooth(.4,1.2,q)*smooth(4.4,3.2,q)*(1-uRampi(kutZ(x,z))));
  c.lerp(cesta,smooth(4.3,2.5,put(x,z))*smooth(104,96,z)*smooth(4,16,z)*.85);c.lerp(sljun,smooth(19,7,Math.hypot(x-KAMP[0],z-KAMP[1])+3*noise2(x*.2,z*.2,2))*.75);c.lerp(tam,smooth(1.35,.75,y)*.75);for(const[a,b]of[MJ.e,MJ.f,MJ.b])c.lerp(blat,smooth(15,7,Math.hypot(x-a,z-b)+2*noise2(x*.2,z*.2,2))*.8);c.multiplyScalar(.93+.13*noise2(x*.7,z*.7,2));return lerp(.08,.34,l*smooth(.1,.5,noise2(x*.08,z*.08,3)+k*smooth(-12,-4,q)*.5));}
export const RUB=obris(0,6,184,.05,19);
/* ledeni klinovi duž zida: [kut, širina u metrima, koliko duboko siju] */
const KLIN=[[-2.45,2.0,.5],[-2.26,1.3,.4],[-1.92,2.6,.66],[-1.72,1.1,.36],[-1.30,2.2,.58],[-1.14,1.2,.4],[-.56,1.6,.5],[-.12,2.8,.70],[.05,1.3,.42],[.18,1.8,.5]].map(([a,w,d])=>[a*R0,w,d]);
/** mreža zida po luku, s previsom od mahovine na vrhu; uv = (metri, visina) */
function zid(t){const N=620,M=26,a0=A0+.14,a1=A1-.10,P0=new Float32Array((N+1)*(M+1)*3),UV=new Float32Array((N+1)*(M+1)*2),I=[];for(let i=0;i<=N;i++){const a=lerp(a0,a1,i/N),s=a*R0,k=jeZid(a)*(1-uRampi(a)),[bx,bz]=naZidu(a,-1),[tx,tz]=naZidu(a,4.2),yb=t.y(bx,bz)-.5,yt=t.y(tx,tz)+.12,vis=k>.25?1:smooth(.02,.25,k);for(let j=0;j<=M;j++){const u=Math.min(1,j/(M-1)),V=(yt-yb)*vis,o=j===M;let d=-.55+1.25*fbm2(s*.11,u*2.2,3,4)+.34*noise2(s*.6,u*7,6)+.12*noise2(s*2.1,u*18,8)+.75*smooth(.30,0,u)*smooth(0,.10,u)-1.0*smooth(.10,0,u)-.85*smooth(.86,.96,u)*(.5+.6*noise2(s*.5,2,3));if(o)d=4.4;d+=(1-vis)*3;const[x,z]=naZidu(a,d),q=i*(M+1)+j;P0.set([x,o?t.y(x,z)+.04:yb+V*u-(u>.9?.25*noise2(s*.7,5,9)**2:0),z],q*3);UV.set([s,o?1.5:u*.99],q*2);}}
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const q=i*(M+1)+j;I.push(q,q+M+1,q+1,q+1,q+M+1,q+M+2);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P0,3));g.setAttribute('uv',new THREE.BufferAttribute(UV,2));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(P0.length/3*4).fill(1),4));g.setIndex(I);g.computeVertexNormals();g.userData.own=true;return g;}
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>8+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d&&Math.hypot(x-MJ.f[0],z-MJ.f[1])>13+d&&Math.hypot(x-MJ.e[0],z-MJ.e[1])>13+d;
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,S=X.S;w.voda=new Voda({teren:t,y:VODA,shallow:'#8d8468',deep:'#4d5547',murk:.75,sky:'#b9cfe0',amp:.30,foam:.14});S.add(w.voda.mesh);w.voda.u.uFogC.value.set(NEBO.fog);w.voda.u.uFogD.value=NEBO.fogD;
  const zm=new THREE.Mesh(zid(t),zidMat(KLIN,{pepeo:.56,H:9}));zm.castShadow=zm.receiveShadow=true;zm.userData.own=true;S.add(zm);X.zid=zm;/* u zid se ne može ući */for(let a=A0+.2;a<A1-.16;a+=2.3/R0)if(uRampi(a)<.3){const[x,z]=naZidu(a,1.35);w.prepreka(x,z,1.9);}
  const staviti=(m,x,z,ry,rr)=>{m.position.set(x,t.y(x,z)-.03,z);m.rotation.y=ry;S.add(m);for(const[a,b,q]of rr){const c=Math.cos(ry),s=Math.sin(ry);w.prepreka(x+a*c+b*s,z-a*s+b*c,q);}X.kucice.push([x,z,Math.max(...rr.map(q=>Math.abs(q[0])+q[2]))+1]);return m;};
  staviti(brvnara(),-15,104,.55,[[-2,0,2.3],[2,0,2.3],[0,0,2.3]]);staviti(ispiralica(),14,14,.35,[[-1.8,0,1.5],[.2,0,1.5],[2.2,0,1.3],[4.4,0,1.1],[6.2,0,.8],[-1.2,2.8,1.1]]);{const b=P(-.56,-15);staviti(bager(),b[0],b[1],.75,[[-1.2,0,1.6],[.6,0,1.5],[3.8,-.2,1.1]]);}
  {const V=[[20,30.5],[24,26],[32,18],[43,10],[MJ.a[0]-5,MJ.a[1]+5]];const o=[];for(const[x,z]of V)o.push([x,Math.max(t.y(x,z),VODA)+.10,z]);S.add(crijevo(o));}
  /* ispod nasipa prolazi cijev */{const x=3+5*Math.sin(potok(3)*.045),z=potok(x),g=new THREE.CylinderGeometry(.75,.75,15,20,1,true).rotateZ(Math.PI/2),m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#7f8b8e',roughness:.5,metalness:.4,side:2}));g.userData.own=m.userData.own=true;m.position.set(x,1.05,z);m.rotation.y=-Math.atan2(potok(x+2)-potok(x-2),4);S.add(m);}
  /* oblutci: dno, hrpe i potok */const kc=()=>C(['#a99c8f','#8d8279','#c3b6a6','#7c7570','#b59d86'][r()*5|0]).multiplyScalar(2+r()*.8).toArray(),uP=(x,z)=>put(x,z)<4&&z>6&&z<100;
  for(const[k,n,a,b,far,cast]of[['kamen0',260,.25,.8,150,true],['kamen1',260,.2,.7,140,true],['kamen3',3600,.05,.20,46,false],['obican_kamen',1500,.10,.26,42,false]]){const g=KM[k]?.geometry;if(!g)continue;p.polje(g,sm,X.sij(r,n,160,(x,z,hh,s)=>{const q=hrpa(x,z),l=uDnu(x,z),po=Math.abs(z-potok(x))<9;return s<1.1&&!uP(x,z)&&(q>.1||po&&r()<.5||l>.5&&r()<(far<60?.5:.08))&&cisto(x,z,far<60?-5:-1)&&{s:a+r()**2*(b-a),dy:.03,c:kc()};}),{far,cast});}
  /* šuma iznad otkopa */const sumi=(x,z,d=0)=>uDnu(x,z)<.2&&hrpa(x,z)<.05&&odZida(x,z)*jeZid(kutZ(x,z))>=0&&Math.abs(z-potok(x))>7&&cisto(x,z,d)&&!uP(x,z),rub=(x,z)=>{const q=odZida(x,z);return jeZid(kutZ(x,z))>.3&&q<6.5;};
  const cs=[smreka(2),smreka(4),smreka(8)],bz=[breza(3,230),breza(4,230)],gust=(x,z)=>fbm2(x*.022,z*.022,3,6);
  const S0=X.sij(r,820,188,(x,z,hh,s)=>s<.7&&sumi(x,z,1)&&!rub(x,z)&&(gust(x,z)>-.02||r()<.18)&&{s:.55+r()*.75,sx:1.05,dy:.1,rx:(r()-.5)*.16,rz:(r()-.5)*.16,c:C('#fff').multiplyScalar(1+r()*.5).toArray()}),B0=X.sij(r,210,188,(x,z,hh,s)=>s<.7&&sumi(x,z,1)&&!rub(x,z)&&(gust(x+90,z)>.12||r()<.05)&&{s:.55+r()*.5,dy:.1,c:C('#fff').multiplyScalar(.95+r()*.4).toArray()});
  const sirina=L=>L.map(q=>({...q,sy:q.s*(.85+.4*((q.x*13%1+1)%1)),sx:q.s,sz:q.s}));cs.forEach((g,i)=>p.polje(g,pm,sirina(S0.filter((_,j)=>j%3===i)),{far:260}));bz.forEach((g,i)=>p.polje(g,pm,B0.filter((_,j)=>j%2===i),{far:260}));[...S0,...B0].forEach(q=>w.prepreka(q.x,q.z,.28));
  /* pijana stabla: tlo se pod njima topi, pa se nagnu preko ruba */{const L=[];for(let a=A0+.3;a<A1-.3;a+=.05+r()*.06){if(uRampi(a)>.05||Object.values(KUT).some(k=>Math.abs(a-k)<.07))continue;const[x,z]=naZidu(a,1.6+r()*1.6);L.push({x,z,y:t.y(x,z)+(t.y(...naZidu(a,5))-t.y(x,z))*.93,ry:-a,rz:.35+r()*.35,s:.5+r()*.35,c:[1.1,1.1,1.1]});}p.polje(cs[1],pm,L,{far:240});}
  /* brda na obzoru */const su=X.sij(r,2000,278,(x,z,hh,s)=>{const d=RUB.d(x,z);return d>5&&d<78&&s<1&&(d<18||noise2(x*.02,z*.02,4)>-.30)&&{s:.75+r()*.6,dy:.2,c:C('#fff').multiplyScalar(.85+r()*.5).toArray()};}),bu=q=>noise2(q.x*.016,q.z*.016,7)+.4*noise2(q.x*.2,q.z*.2,2)>.16;p.polje(smreka(3,64),pm,su.filter(q=>!bu(q)),{far:430,cast:false});p.polje(breza(5,80),pm,su.filter(bu).map(q=>({...q,s:q.s*1.05})),{far:430,cast:false});
  /* grmlje, trava, suhoperka i ružičasta vrbolika */
  p.polje(B.makija.geometry,pm,X.sij(r,300,186,(x,z,hh,s)=>s<.6&&sumi(x,z)&&{s:.4+r()*.7,c:C('#8ea553').lerp(C('#a88f4a'),r()).multiplyScalar(1.5).toArray()}),{far:150});
  p.polje(B.zelenatrava.geometry,pm,X.sij(r,8500,186,(x,z,hh,s)=>s<.7&&(sumi(x,z,-5)||uDnu(x,z)<.9&&r()<.10)&&hh>1.1&&{s:.35+r()*.6,c:C('#8ca651').lerp(C('#b9b067'),r()).multiplyScalar(1.6).toArray()}),{far:58,cast:false});
  p.polje(suhoperka(),pm,X.sij(r,1500,186,(x,z,hh,s)=>s<.4&&hh>1.05&&(sumi(x,z,-4)&&noise2(x*.05,z*.05,21)>.05||Math.abs(z-potok(x))<13&&Math.abs(z-potok(x))>6&&r()<.5&&!uP(x,z)&&cisto(x,z,-4))&&{s:.8+r()*.6,c:[1,1,1]}),{far:60,cast:false});
  p.polje(vrbolika(),pm,X.sij(r,2100,172,(x,z,hh,s)=>s<.9&&hh>1.1&&!uP(x,z)&&cisto(x,z,-3)&&odZida(x,z)<-9&&noise2(x*.045,z*.045,31)>.12&&(hrpa(x,z)>.05||uDnu(x,z)<.97||r()<.35)&&{s:.8+r()*.7,c:[1,1,1]}),{far:95,cast:false});
  /* mokre grudice ispod zida */p.polje(KM.kamen2.geometry,sm,X.sij(r,420,110,(x,z,hh,s)=>{const q=odZida(x,z);return q<-1.5&&q>-7&&jeZid(kutZ(x,z))>.6&&s<1&&r()<(q>-5?1:.3)&&{s:.12+r()**2*.55,dy:.06,c:C('#4b3c30').multiplyScalar(.9+r()*.5).toArray()};}),{far:100});}
