// Ugođaj: Sunce, nebo, magla i voda mijenjaju se zajedno. Koriste ga Dosje Čudno i izmjena dana i noći.
import {THREE,U,lerp,smooth} from './jezgra.js';
const V3=THREE.Vector3;
/* ================= ugođaj: Sunce, nebo, magla i voda kao jedna cjelina ================= */
export class Ugodaj{
  constructor(w){const p=w.prikaz,s=p.scene,n=p.nebo.u,v=w.voda?.u;this.p=p;this.smjer=U.uSunDir.value.clone();this.vjetar=U.uWind.value;
    const o=(a,k)=>[()=>a[k],x=>{a[k]=x;}];this.br={sunI:o(p.sun,'intensity'),hemiI:o(p.hemi,'intensity'),env:o(s,'environmentIntensity'),fogD:[()=>s.fog.density,x=>{s.fog.density=x;if(v)v.uFogD.value=x;}],exp:o(p.r,'toneMappingExposure'),cloud:o(n.uCloud,'value'),star:o(n.uStar,'value'),disk:o(n.uSunSize,'value')};
    this.bo={sunCol:p.sun.color,hemiSky:p.hemi.color,hemiGround:p.hemi.groundColor,fog:s.fog.color,top:n.uTop.value,mid:n.uMid.value,hor:n.uHor.value,cloudCol:n.uCloudCol.value,uSun:U.uSunCol.value,uFogSun:U.uFogSun.value,...(v?{vSh:v.uSh.value,vDp:v.uDp.value,vSky:v.uSky.value,vFog:v.uFogC.value}:{})};
    this.A=this.snimi();this.sad=this.A;}
  snimi(){const X={b:{},c:{}};for(const k in this.br)X.b[k]=this.br[k][0]();for(const k in this.bo)X.c[k]=this.bo[k].clone();return X;}
  cilj(o){const X={b:{...this.A.b},c:{}};for(const k in this.br)if(o[k]!=null)X.b[k]=o[k];for(const k in this.bo){const q=o[k]??(k==='vFog'?o.fog:null);X.c[k]=q!=null?new THREE.Color(q):this.A.c[k].clone();}return X;}
  stavi(X,Y,k){for(const q in this.br)this.br[q][1](lerp(X.b[q],Y.b[q],k));for(const q in this.bo)this.bo[q].copy(X.c[q]).lerp(Y.c[q],k);}
  /** prijelaz: vraća funkciju koju treba zvati svaku sliku */
  prema(o,t){const X=this.snimi(),Y=o?this.cilj(o):this.A;let a=0;return dt=>{a=Math.min(1,a+dt/t);this.stavi(X,Y,a*a*(3-2*a));return a>=1;};}
  vrati(){this.stavi(this.A,this.A,0);U.uSunDir.value.copy(this.smjer);U.uWind.value=this.vjetar;}
}
export const NOC={sunI:.62,sunCol:'#a9c2ee',hemiI:.36,hemiSky:'#3a5a88',hemiGround:'#1a2230',env:.16,fog:'#0d1a2c',top:'#040a18',mid:'#0a1930',hor:'#182a46',cloudCol:'#22324c',cloud:.18,star:1,exp:1.08,disk:1.35,uSun:'#b9ccf2',uFogSun:'#1d3252',vSh:'#1c4a52',vDp:'#06202a',vSky:'#15283f'},
  SUTON={sunI:2.3,sunCol:'#ff9a52',hemiI:.62,hemiSky:'#8f86a8',hemiGround:'#6a5648',env:.5,fog:'#c58d74',top:'#2c3f74',mid:'#b0777a',hor:'#f2a25c',cloudCol:'#f0a080',uSun:'#ffab66',uFogSun:'#ff9a4a',vSh:'#7f8a84',vDp:'#20404c',vSky:'#c08a72'},
  OLUJA={sunI:.45,sunCol:'#b9c4d4',hemiI:.72,hemiSky:'#6d7c90',hemiGround:'#5e5548',env:.36,fog:'#66707c',fogD:.0085,top:'#28313e',mid:'#444f5d',hor:'#7a848b',cloud:1.75,cloudCol:'#4c5662',uSun:'#5b6572',uFogSun:'#7a848b',exp:.95},
  MORSKA_NOC={sunI:.12,sunCol:'#7fa8d8',hemiI:.20,hemiSky:'#20466a',hemiGround:'#0c1c26',env:.10,fog:'#03131e',fogD:.050,top:'#0a2a3c',mid:'#051a28',hor:'#03131e',uSun:'#24425c',uFogSun:'#08202f',exp:1.1},
  UDAR={sunI:2.2,sunCol:'#ff7a3c',hemiI:.85,hemiSky:'#c8684a',hemiGround:'#5a3324',env:.35,fog:'#a4543a',fogD:.0135,top:'#4e1b1a',mid:'#a2432c',hor:'#f08a4a',cloud:.95,cloudCol:'#b9543a',uSun:'#ff8a4a',uFogSun:'#ff8a42',vSh:'#8a4a34',vDp:'#3a1f1c',vSky:'#b0523a'},
  MRAK={sunI:.05,hemiI:.34,hemiSky:'#454349',hemiGround:'#1c1a1c',env:.12,fog:'#17161a',fogD:.028,top:'#08080a',mid:'#121114',hor:'#1f1c1f',cloud:1.7,cloudCol:'#1a181a',uSun:'#141214',uFogSun:'#1f1c1f',vSh:'#1a1a1c',vDp:'#0a0a0c',vSky:'#1c1a1d',exp:1.05},
  ZORA={sunI:3.0,sunCol:'#ffd59a',hemiI:.95,hemiSky:'#bcd2dd',hemiGround:'#7f8458',fog:'#dccfb0',fogD:.0085,top:'#5a93b8',mid:'#c3d2cc',hor:'#ffdca0',cloud:.45,cloudCol:'#fff0d8',uFogSun:'#ffd08a'};
/** pravi hod Sunca: vrti se oko nebeskog pola, noću svijetli puni Mjesec nasuprot njemu */
export class Nebesa{
  constructor(u,sirina=.52){this.u=u;const n=u.smjer,h=new V3(n.x,0,n.z).normalize();this.os=new V3(-h.x*Math.cos(sirina),Math.sin(sirina),-h.z*Math.cos(sirina)).normalize();this.S=u.cilj(SUTON);this.N=u.cilj(NOC);this.s=new V3();}
  y(H){return this.s.copy(this.u.smjer).applyAxisAngle(this.os,-H).y;}
  /** kut u kojem se Sunce poslijepodne spusti na zadanu visinu */
  kut(y){let H=0;while(H<Math.PI&&this.y(H)>y)H+=.01;return H;}
  postavi(H){const u=this.u,y=this.y(H),d=U.uSunDir.value;if(y>-.03)u.stavi(u.A,this.S,smooth(Math.min(.44,u.smjer.y*.92),.05,y));else u.stavi(this.S,this.N,smooth(-.03,-.24,y));
    if(y>0)d.copy(this.s);else{d.copy(this.s).negate();if(d.y<.16){d.y=.16;d.normalize();}}u.p.sun.intensity*=smooth(0,.07,Math.abs(y+.01));return y;}
}
