// Reljef jugoistočnog Maroka danas: crvena litica Kem Kema s kapom od svijetlog vapnenca, stolasta brda, suho korito i dine.
import {THREE,noise2,fbm2,smooth,lerp,clamp,obris} from '../jezgra.js';
import {ravno} from '../kraj.js';
import {kuca} from '../kem-stil.js';
const C=x=>new THREE.Color(x);
export const NEBO={sunDir:[.52,.60,.42],sunI:3.6,sunCol:'#ffeccb',hemiSky:'#c4d8ea',hemiGround:'#b9795a',hemiI:1.0,fog:'#eedcc2',fogD:.0022,fogSun:'#ffe2b4',shadowR:46,exposure:.95,sky:{top:'#2a6fb5',mid:'#93bddb',hor:'#f3e4ca',clouds:.16,cloudCol:'#ffffff'}};
/* rub visoravni: s>0 je prema ravnici, s<0 prema visoravni. Na zapadu je blag prijevoj kojim se može autom. */
export const litica=x=>-60+15*noise2(x*.013,2,5)+7*noise2(x*.04,6,2)-.0006*(x-10)**2;
const PRIJEVOJ=-112,sirina=x=>lerp(36,104,smooth(44,10,Math.abs(x-PRIJEVOJ)));
/* suho korito (oued) vijuga od zapada prema jugoistoku */
export const korito=x=>58+15*Math.sin(x*.021+.9)+6*noise2(x*.03,4,8);
export const KAMP=[2,98,16,2.6,32];
export const MJ={a:[62,0],b:[22,0],c:[-78,0],d:[124,98],e:[-34,10],f:[74,0]};MJ.a[1]=korito(62)-11;MJ.b[1]=litica(22)+13;MJ.c[1]=korito(-78)+17;MJ.f[1]=litica(74)+11;
export const GARA=[[-40,-4,24,21],[132,8,25,24],[-142,54,19,16]],BRIJEG=[66,122,25,13];
const RAVNA=[KAMP,[MJ.a[0],MJ.a[1],8,1.9,17],[MJ.b[0],MJ.b[1],9.5,10.5,18],[MJ.c[0],MJ.c[1],10,2.3,20],[MJ.d[0],MJ.d[1],24,2.9,44],[-34,42,9,3.0,20],[MJ.f[0],MJ.f[1],8,13.5,15]];MJ.e=[-34,42];
/** udio visine ispod ruba: blag kamenjar, pa sve strmije */
const profil=t=>(1-clamp(t))**1.75;
export function h(x,z){const s=z-litica(x),W=sirina(x),zl=Math.abs(noise2(x*.085,z*.03,4)),de=2.5+1.1*noise2(x*.012,z*.012,7)+.35*fbm2(x*.05,z*.05,3,2)+.014*clamp(80-z,0,120);let y=de;
  /* litica: crvena padina, pa okomita kapa */{const H=32+2.2*noise2(x*.02,z*.02,3),t=(s+6)/W,f=profil(t),kapa=smooth(0,-lerp(3.2,34,smooth(46,12,Math.abs(x-PRIJEVOJ))),s+6),ter=f*H*.82+.55*Math.sin(f*26+noise2(x*.05,z*.05,6)*2)*smooth(0,.15,f)*smooth(1,.8,f);if(s<W)y=lerp(y,Math.max(y,de+ter-(1-zl)**3*5*f*(1-f)*2),smooth(W,W-8,s));y+=H*.18*kapa;}
  /* stolasta brda (gara) */for(const[cx,cz,r,H]of GARA){const a=Math.atan2(z-cz,x-cx),d=Math.hypot(x-cx,z-cz)*(1+.10*noise2(Math.cos(a)*2+cx,Math.sin(a)*2+cz,3)),t=(d-r*.34)/(r*.80);if(t<1.1){const f=profil(t),zz=Math.abs(noise2(Math.cos(a)*5+cx,Math.sin(a)*5,4));y+=f*H*.84-(1-zz)**3*3.2*f*(1-f)*2+H*.16*smooth(.04,-.06,t);}}
  /* oblo brdo s vidikovcem */{const[cx,cz,r,H]=BRIJEG,d=Math.hypot(x-cx,z-cz);y+=H*smooth(r,0,d)**1.1;}
  /* dine na jugu */{const k=smooth(128,178,z+.10*x+12*noise2(x*.02,3,4));if(k>0){const u=(z*.9+x*.45)*.052+1.6*noise2(x*.012,z*.012,9),q=u-Math.floor(u),g=q<.72?smooth(0,.72,q):smooth(1,.72,q);y+=k*(2+13*g*(.6+.5*noise2(x*.018+4,z*.018,2)));}}
  for(const r of RAVNA)y=ravno(y,x,z,r);
  /* korito */{const u=Math.abs(z-korito(x)),sr=smooth(13,7,u+1.6*noise2(x*.08,z*.08,1));y=lerp(y,.75+.25*noise2(x*.1,z*.1,5),sr*smooth(0,1,1.2));}
  return y+.07*noise2(x*.4,z*.4,6);}
/* ---- boja ---- */
const crv=C('#b5623f'),tam=C('#7c5745'),pij=C('#d9a272'),vap=C('#dccdaf'),sljun=C('#c9aa84'),din=C('#dd8a4e'),ham=C('#8f6a53');
export function boja(x,z,y,ny,c){const n=fbm2(x*.03,z*.03,3,4),s=z-litica(x);c.copy(ham).lerp(pij,smooth(-.12,.35,n)*.8).lerp(tam,smooth(.1,.55,noise2(x*.06,z*.06,9))*.45);let r=.16;
  const pod=smooth(70,18,s);c.lerp(crv,pod*.75);for(const[a,b,q]of GARA)c.lerp(crv,smooth(q*1.9,q*.9,Math.hypot(x-a,z-b))*.8);const str=smooth(.94,.78,ny);r=lerp(r,.38,str);
  const gore=smooth(-3,-9,s);c.lerp(vap,gore*.85*smooth(20,27,y));
  c.lerp(din,smooth(126,160,z+.10*x+12*noise2(x*.02,3,4)));if(z>150)r=.05;
  c.lerp(sljun,smooth(15,8,Math.abs(z-korito(x)))*.9);const kd=smooth(20,8,Math.hypot(x-KAMP[0],z-KAMP[1]));c.lerp(pij,kd*.5);c.multiplyScalar(.93+.11*noise2(x*.7,z*.7,2));return r;}
/** crveni pješčenjak dolje, prugasta glina gore, a na vrhu kapa od svijetlog vapnenca */
export const SLOJEVI=`{float gy=normalize((vec4(vNormal,0.)*viewMatrix).xyz).y+(texture2D(uNoise,vWPos.xz*.21).r-.5)*.12;float st=smoothstep(.97,.84,gy)*smoothstep(150.,120.,vWPos.z);float y=vWPos.y+(texture2D(uNoise,vWPos.xz*.010).a-.5)*1.6+(texture2D(uNoise,vWPos.xz*.07).r-.5)*.5;
 float yp=y/2.6,ip=floor(yp),fp=fract(yp);float p1=fract(sin(ip*7.31)*237.1),p2=fract(sin((ip+1.)*7.31)*237.1);p1=mix(p1,p2,smoothstep(.8,.99,fp));vec3 pj=mix(vec3(.47,.165,.075),vec3(.60,.27,.125),p1);float kosi=sin((vWPos.x+vWPos.z)*1.1+y*5.+p1*9.);pj*=.93+.07*kosi;pj=mix(pj,vec3(.36,.11,.055),smoothstep(.72,.9,p1)*.7);pj*=.82+.18*smoothstep(.0,.12,fp);
 float yi=y/.95+.4*sin(y*.9),i=floor(yi),f=fract(yi);float r1=fract(sin(i*12.99)*437.58),r2=fract(sin((i+1.)*12.99)*437.58);r1=mix(r1,r2,smoothstep(.62,.98,f));vec3 gl=mix(vec3(.40,.13,.075),vec3(.50,.22,.13),r1);gl=mix(gl,vec3(.55,.47,.34),smoothstep(.72,.88,r1));gl=mix(gl,vec3(.38,.40,.29),smoothstep(.93,.99,r1));
 vec3 a=mix(pj,gl,smoothstep(15.,18.,y));float vk=smoothstep(27.2,28.0,y);float br=fract(y/1.35);vec3 va=mix(vec3(.60,.53,.40),vec3(.72,.66,.53),fract(sin(floor(y/1.35)*3.7)*91.))*(.72+.28*smoothstep(.0,.16,br));a=mix(a,va,vk);
 a*=.74+.48*texture2D(uNoise,vec2(vWPos.x+vWPos.z,vWPos.y*.55)*.16).r;diffuseColor.rgb=mix(diffuseColor.rgb,a,st);}`;
export const RUB=obris(-4,8,196,.05,9);
const cisto=(x,z,d=0)=>Object.values(MJ).every(([a,b])=>Math.hypot(x-a,z-b)>11+d)&&Math.hypot(x-KAMP[0],z-KAMP[1])>17+d&&Math.hypot(x-MJ.d[0],z-MJ.d[1])>28+d;
export const KUCE=[[112,86,1.2,1],[132,84,.0,2],[142,98,-.9,3],[108,106,2.4,4],[130,114,3.0,5]];
export async function sadi(X){const{B,KM,pm,sm,w,r,t}=X,p=w.prikaz,suh=C('#d2b072'),zel=C('#8f9a58'),siv=C('#a9a47c'),ton=(a,b,k=2)=>C('#fff').copy(a).lerp(b,r()*.8).multiplyScalar(k),u=(x,z)=>Math.abs(z-korito(x));
  /* selo */for(const[x,z,a,s]of KUCE){const H=kuca(s,5+s%3*.9,4.4+s%2*.8,3.1+s%2*.7);H.position.set(x,t.y(x,z)-.12,z);H.rotation.y=a;X.S.add(H);w.prepreka(x,z,3.5);X.kucice.push([x,z,4.6]);}
  /* datulje uz korito i selo */const P=X.sij(r,54,190,(x,z,h,s)=>s<.45&&(u(x,z)>8&&u(x,z)<17&&(Math.abs(x+78)<34||x>70)||Math.hypot(x-MJ.d[0],z-MJ.d[1])>20&&Math.hypot(x-MJ.d[0],z-MJ.d[1])<32)&&Math.hypot(x-MJ.c[0],z-MJ.c[1])>8&&KUCE.every(([a,b])=>Math.hypot(x-a,z-b)>5.5)&&{s:.72+r()*.45,c:ton(C('#a7b56a'),zel,1.7)});p.polje(B.palma.geometry,pm,P,{far:320});P.forEach(q=>w.prepreka(q.x,q.z,.42));
  /* tamariska i trnje u koritu */p.polje(B.makija.geometry,pm,X.sij(r,130,195,(x,z,h,s)=>s<.6&&cisto(x,z,-2)&&z<150&&(u(x,z)<22||r()<.10)&&{s:.5+r()*.7,c:ton(zel,siv,1.6)}),{far:180});
  p.polje(B.kadulja.geometry,pm,X.sij(r,420,200,(x,z,h,s)=>s<.45&&cisto(x,z,-3)&&z<158&&(u(x,z)<30||r()<.4)&&{s:.35+r()*.5,c:ton(siv,suh)}),{far:80});
  p.polje(B.trava.geometry,pm,X.sij(r,900,200,(x,z,h,s)=>s<.4&&cisto(x,z,-5)&&z<165&&(u(x,z)<26||fbm2(x*.03,z*.03,3,8)>.12)&&{s:.4+r()*.6,c:ton(suh,siv)}),{far:52,cast:false});
  /* srušeni blokovi: crveni na padini, svijetli ispod kape */const ck=()=>C('#c4683f').lerp(C('#94472c'),r()),cv=()=>C('#e6d8ba').lerp(C('#c8b28c'),r()),pod=(x,z)=>{const s=z-litica(x);return s>2&&s<52||GARA.some(([a,b,q])=>Math.hypot(x-a,z-b)<q*1.5);};
  for(const[k,n,a,b,far,m]of[['kamen0',120,.5,2.6,300,1],['kamen1',90,.3,1.8,240,1],['kamen2',150,.25,1.2,140,0]]){const L=X.sij(r,n,200,(x,z,h,s)=>s<1.1&&cisto(x,z)&&z<150&&Math.abs(x-PRIJEVOJ)>17&&(pod(x,z)||r()<.10)&&{s:a+r()**2*(b-a),dy:.12,c:r()<.34?cv():ck()});p.polje(KM[k].geometry,sm,L,{far});if(m)L.forEach(q=>q.s>.7&&w.prepreka(q.x,q.z,.85*q.s));}
  p.polje(KM.kamen3.geometry,sm,X.sij(r,1400,200,(x,z,h,s)=>s<.8&&z<150&&{s:.07+r()**2*.26,dy:.01,c:r()<.3?C('#5d4a40'):ck()}),{far:46,cast:false});
  p.polje(KM.kamen0.geometry,sm,X.sij(r,46,256,(x,z)=>RUB.d(x,z)>4&&z<120&&{s:2+r()*3.5,dy:.6,c:ck()}),{far:380});}
