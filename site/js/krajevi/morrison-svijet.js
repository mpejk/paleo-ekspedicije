// Reljef sjeveroistočnog Utaha danas: šarena prugasta brda Morrisona, nagnut greben sa zidom kostiju i klanac rijeke Green.
import {THREE,noise2,fbm2,smooth,lerp,clamp,obris,rng,Voda} from '../jezgra.js';
import {ravno} from '../kraj.js';
import {bezLijana} from '../mor-stil.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[.40,.62,.46],sunI:3.5,sunCol:'#fff0d4',hemiSky:'#b9d2ea',hemiGround:'#b08f74',hemiI:1.0,fog:'#e3dfd6',fogD:.0021,fogSun:'#ffe9c2',shadowR:46,exposure:.97,sky:{top:'#2568b0',mid:'#84badf',hor:'#ebe8dd',clouds:.42,cloudCol:'#ffffff'}};
export const BOJE={tlo:'#b08a72',strana:'#8c6a63',sloj:'#d8cdbb'};
/* rijeka Green teče uz zapadni rub i izlazi iz klanca na sjeveru */
export const rijeka=z=>-128+13*Math.sin(z*.0172+.5)+6*noise2(z*.03,3,2);
/* rub planine na sjeveru i greben koji ide od zapada prema istoku */
export const planina=x=>-112+16*noise2(x*.013,5,3)+8*noise2(x*.045,8,2);
export const greben=x=>-24+9*noise2(x*.014,2,7)+.10*(x-20);
const PROLAZ=[-36,86];
export const KAMP=[4,92,16,2.6,34];
export const MJ={a:[26,0],b:[112,44],c:[92,124],d:[-34,-74],e:[-64,40],f:[48,96]};MJ.a[1]=greben(26)+10.5;
const RAVNA=[KAMP,[MJ.a[0],MJ.a[1]+6,11,3.4,20],[MJ.b[0],MJ.b[1],21,3.0,38],[MJ.c[0],MJ.c[1],8,3.3,18],[MJ.d[0],MJ.d[1],13,6.4,28],[MJ.f[0],MJ.f[1],9,2.8,18]];
/** ploča pješčenjaka s tragom: duga, ravna i malo nagnuta */
export const PLOCA={cx:MJ.e[0],cz:MJ.e[1],a:-.42,L:30,B:9,y:2.7,n:.035};
const uPl=(x,z)=>{const c=Math.cos(PLOCA.a),s=Math.sin(PLOCA.a),dx=x-PLOCA.cx,dz=z-PLOCA.cz;return[dx*c+dz*s,-dx*s+dz*c];};
export const naPloci=(u,v)=>{const c=Math.cos(PLOCA.a),s=Math.sin(PLOCA.a);return[PLOCA.cx+u*c-v*s,PLOCA.cz+u*s+v*c];};
export function h(x,z){const u=x-rijeka(z),de=2.4+1.2*noise2(x*.011,z*.011,7)+.016*clamp(90-z,0,180)+.35*fbm2(x*.06,z*.06,3,2);let y=de;
  /* oble prugaste kupole na istoku i jugu */{const q=noise2(x*.024+3,z*.024,5)+.50*noise2(x*.062,z*.062,8)+.10,m=smooth(24,62,x+.25*z)*smooth(-10,12,z-greben(x)-8)+.55*smooth(-60,-95,x)*smooth(20,70,z),k=smooth(.00,.52,q)*clamp(m);if(k>0){const zl=Math.abs(noise2(x*.17,z*.17,4)),Hm=8.5+5*noise2(x*.028,z*.028,2);y+=Math.sin(clamp(k)*1.571)**1.25*Hm-(1-zl)*1.5*k*(1-k)*3;}}
  /* planina na sjeveru i klanac kroz nju */{const e=planina(x),s=z-e,p0=smooth(10,-34,s+4*noise2(x*.05,z*.05,3)),p=clamp(p0+.05*Math.sin(p0*16+noise2(x*.04,z*.04,6)*2)*smooth(0,.2,p0)*smooth(1,.8,p0));y=lerp(y,31+5*fbm2(x*.015,z*.015,3,5),p);}
  /* nagnut greben: južna strana je ploha sloja, strma kao krov, a sjeverna se lomi */{const g=greben(x),d=z-g,kr=smooth(-96,-78,x)*smooth(150,128,x),pr=PROLAZ.reduce((a,b)=>a*smooth(5,15,Math.abs(x-b)),1),f=kr*pr;if(f>0){const H=10.5+2.5*noise2(x*.05,1,4)+1.2*noise2(x*.2,3,4),k=d>0?clamp(1-d/8.5):clamp(1+d/6.5)**1.25;y=Math.max(y,lerp(y,y+H*k,f));}}
  for(const r of RAVNA)y=ravno(y,x,z,r);
  /* ploča s tragom */{const[a,b]=uPl(x,z),f=smooth(7,0,Math.max(0,Math.abs(a)-PLOCA.L/2))*smooth(6,0,Math.max(0,Math.abs(b)-PLOCA.B/2));if(f>0)y=lerp(y,PLOCA.y+a*PLOCA.n,f);}
  /* rijeka i obala */const o=2.0+.5*noise2(x*.05,z*.05,2),us=Math.abs(u),kl=smooth(planina(x)+22,planina(x)-6,z),sr=lerp(40,24,kl),un=lerp(17,14,kl);y=lerp(Math.min(y,lerp(o,y,smooth(un,sr-6,us))),y,smooth(un,sr,us));if(u<0)y=lerp(y,o+13*smooth(28,62,-u)*(1+.2*noise2(x*.06,z*.06,9)),smooth(20,40,-u)*(1-kl));return lerp(-2.7,y,smooth(8,15.5,us+1.5*noise2(x*.09,z*.09,1)));}
/* ---- boja ---- */
const ljub=C('#8d6f72'),siva=C('#a59f92'),crv=C('#9c6350'),pj=C('#c2a078'),sljun=C('#a3937c'),mulj=C('#6a7668'),zelt=C('#98955f');
export function boja(x,z,y,ny,c){const n=fbm2(x*.04,z*.04,3,4),u=x-rijeka(z),g=z-greben(x);c.copy(crv).lerp(siva,smooth(-.3,.5,n)*.6).lerp(ljub,smooth(.1,.6,noise2(x*.03,z*.03,9))*.5);let r=.12;
  const pv=smooth(12,2,g);c.lerp(pj,pv*.9);const q=smooth(.93,.76,ny);r=lerp(r,.4,q);
  const o=smooth(34,15,Math.abs(u));if(o>0){c.lerp(zelt,o*.5);r*=1-o*.6;}c.lerp(sljun,smooth(18,14,Math.abs(u))*.7).lerp(mulj,smooth(15,10,Math.abs(u)));
  const kd=smooth(18,8,Math.hypot(x-KAMP[0],z-KAMP[1]));c.lerp(pj,kd*.5);{const[a,b]=uPl(x,z),f=smooth(3,0,Math.max(0,Math.abs(a)-PLOCA.L/2))*smooth(2.5,0,Math.max(0,Math.abs(b)-PLOCA.B/2));if(f>0)c.lerp(C('#b9976f'),f);}
  c.multiplyScalar(.93+.11*noise2(x*.7,z*.7,2));return r;}
/** kupole imaju vodoravne pruge: crvenu, ljubičastu, sivozelenu i bijelu; greben i planina su žućkasti pješčenjak */
export const SLOJEVI=`{float gy=normalize((vec4(vNormal,0.)*viewMatrix).xyz).y+(texture2D(uNoise,vWPos.xz*.21).r-.5)*.12;float st=smoothstep(.975,.86,gy);float y=vWPos.y+(texture2D(uNoise,vWPos.xz*.011).a-.5)*1.3+(texture2D(uNoise,vWPos.xz*.08).r-.5)*.35;
 float yi=y/1.15+.55*sin(y*.83+1.)+.3*sin(y*2.1),i=floor(yi)+3.,f=fract(yi);float r1=fract(sin(i*12.99)*437.58),r2=fract(sin((i+1.)*12.99)*437.58);r1=mix(r1,r2,smoothstep(.62,.98,f));
 vec3 a=mix(vec3(.34,.135,.085),vec3(.235,.125,.135),smoothstep(.22,.42,r1));a=mix(a,vec3(.33,.345,.255),smoothstep(.46,.62,r1));a=mix(a,vec3(.53,.43,.35),smoothstep(.76,.92,r1));
 float gr=smoothstep(3.,13.,vWPos.z-(-24.+.10*(vWPos.x-20.))-8.+(texture2D(uNoise,vWPos.xz*.02).r-.5)*10.);float yp=y/2.1,ip=floor(yp),fp=fract(yp);float p1=fract(sin(ip*7.31)*237.1),p2=fract(sin((ip+1.)*7.31)*237.1);p1=mix(p1,p2,smoothstep(.8,.99,fp));vec3 pj=mix(vec3(.40,.235,.125),vec3(.55,.37,.215),p1);pj=mix(pj,vec3(.33,.145,.085),smoothstep(.70,.9,p1)*.85);pj*=.80+.20*smoothstep(.0,.10,fp);
 a=mix(pj,a,gr);a*=.74+.48*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*.55)*.16).r;diffuseColor.rgb=mix(diffuseColor.rgb,a,st);}`;
export const RUB=obris(8,2,200,.05,7);
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>13+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d&&(()=>{const[a,b]=uPl(x,z);return Math.abs(a)>PLOCA.L/2+2||Math.abs(b)>PLOCA.B/2+2;})();
/** kamena gljiva: mekan stup i tvrda kapa */
export function gljiva(sj,H=3){const r=rng(sj*37+5),pr=[[1.25,0],[1.0,.3],[.74,.9],[.60,1.6],[.52,2.1],[.58,2.5],[.74,2.75]].map(([a,b])=>new THREE.Vector2(a*(.9+r()*.2),b/2.75*H*.84)),g=new THREE.LatheGeometry(pr,18),p=g.attributes.position,n=p.count,c=new Float32Array(n*4),t=C('#fff');
  for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.14*noise2(Math.atan2(z,x)*1.6+9,y*1.1,sj);p.setX(i,x*k);p.setZ(i,z*k);t.copy(crv).lerp(ljub,smooth(-.2,.7,Math.sin(y*3.4+sj))).lerp(siva,smooth(.5,.95,Math.sin(y*5+sj*2))*.8).multiplyScalar(1.35);c.set([t.r,t.g,t.b,.85],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();
  const k=new THREE.SphereGeometry(1,16,9),q=k.attributes.position,m=q.count,d=new Float32Array(m*4),a=1.05+r()*.5;for(let i=0;i<m;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),f=1+.22*noise2(x*1.8+sj,z*1.8,3);q.setXYZ(i,x*a*f,H*.84+.26+y*.52*(y<0?.7:1),z*a*.88*f);t.copy(pj).lerp(crv,.25+.3*noise2(x*4,z*4,sj)).multiplyScalar(1.25);d.set([t.r,t.g,t.b,.9],i*4);}k.setAttribute('color',new THREE.BufferAttribute(d,4));k.computeVertexNormals();return[g,k];}
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,suh=C('#d2bd7c'),kad=C('#a3ad94'),zel=C('#8ea35a'),bor=C('#5f7350'),ton=(a,b,k=2)=>C('#fff').copy(a).lerp(b,r()*.8).multiplyScalar(k),u=(x,z)=>x-rijeka(z);
  w.voda=new Voda({teren:t,y:0,shallow:'#8f9a78',deep:'#3f6a5c',murk:.45,sky:'#a9cbe0',amp:.4,foam:.16});X.S.add(w.voda.mesh);w.voda.u.uFogC.value.set(NEBO.fog);w.voda.u.uFogD.value=NEBO.fogD;
  p.polje(B.trava.geometry,pm,X.sij(r,1700,205,(x,z,h,s)=>s<.34&&h>1.2&&cisto(x,z,-6)&&fbm2(x*.03,z*.03,3,8)>.02&&{s:.5+r()*.7,c:ton(suh,kad)}),{far:56,cast:false});
  p.polje(B.zelenatrava.geometry,pm,X.sij(r,900,205,(x,z,h,s)=>h>.35&&Math.abs(u(x,z))>11&&Math.abs(u(x,z))<27&&s<.6&&{s:.8+r()*.9,c:ton(zel,suh,1.7)}),{far:50,cast:false});
  /* pelin */p.polje(B.kadulja.geometry,pm,X.sij(r,980,205,(x,z,h,s)=>s<.42&&h>1.4&&cisto(x,z)&&{s:.6+r()*.8,c:ton(kad,C('#b3b9a2'))}),{far:84});
  /* borovica: nisko, gusto i tamno; raste i iz pukotina grebena */const J=X.sij(r,150,200,(x,z,h,s)=>h>2&&s<1.0&&cisto(x,z)&&u(x,z)>20&&(Math.abs(z-greben(x))<20||z<planina(x)+26||r()<.22)&&{s:.26+r()*.30,c:ton(bor,C('#7b8a5e'),1.7)});p.polje(B.cetinjas.geometry,pm,J,{far:240});J.forEach(q=>q.s>.4&&w.prepreka(q.x,q.z,.45));
  p.polje(B.makija.geometry,pm,X.sij(r,120,200,(x,z,h,s)=>h>2&&s<.7&&cisto(x,z)&&u(x,z)>18&&{s:.55+r()*.6,c:ton(bor,kad,1.5)}),{far:180});
  /* topole uz rijeku */const T=X.sij(r,48,200,(x,z,h,s)=>h>1&&s<.35&&Math.abs(u(x,z))>18&&Math.abs(u(x,z))<38&&z>planina(x)+14&&cisto(x,z)&&{s:.55+r()*.35,c:ton(zel,C('#b3b85e'),1.6)});p.polje(bezLijana(B.stablo.geometry),pm,T,{far:300});T.forEach(q=>w.prepreka(q.x,q.z,.5));
  /* kamene gljive */const ST=[3.0,4.2,2.5,3.5].map((H,i)=>gljiva(i+1,H)),mj=ST.map(()=>[]);X.sij(r,30,190,(x,z,h,s)=>s<.45&&h>2.6&&x>30&&z>greben(x)+16&&cisto(x,z,3)&&{s:.6+r()*.6}).forEach((q,i)=>{mj[i%4].push(q);w.prepreka(q.x,q.z,1.1*q.s);});ST.forEach(([g,k],i)=>{g.userData.own=k.userData.own=true;p.polje(g,sm,mj[i],{far:260});p.polje(k,sm,mj[i].map(q=>({...q})),{far:260});});
  /* blokovi pješčenjaka ispod grebena i planine */const kk=()=>C('#c9a77e').lerp(C('#a5795a'),r()),pod=(x,z)=>{const d=z-greben(x);return d>7&&d<24||z<planina(x)+30;};for(const[k,n,a,b,far,m]of[['kamen0',95,.4,2.4,300,1],['kamen1',70,.3,1.6,240,1],['kamen2',130,.25,1.0,140,0]]){const L=X.sij(r,n,205,(x,z,h,s)=>s<1.1&&h>1.5&&cisto(x,z)&&(pod(x,z)||r()<.25)&&{s:a+r()**2*(b-a),dy:.12,c:kk()});p.polje(KM[k].geometry,sm,L,{far});if(m)L.forEach(q=>q.s>.7&&w.prepreka(q.x,q.z,.85*q.s));}
  p.polje(KM.kamen3.geometry,sm,X.sij(r,900,205,(x,z,h,s)=>s<.8&&h>1&&{s:.08+r()**2*.3,dy:.01,c:kk()}),{far:46,cast:false});
  p.polje(KM.kamen0.geometry,sm,X.sij(r,60,258,(x,z)=>RUB.d(x,z)>4&&u(x,z)>20&&{s:2+r()*3.5,dy:.6,c:kk()}),{far:380});}
