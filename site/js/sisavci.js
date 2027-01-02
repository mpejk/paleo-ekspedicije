// Životinje ledenog doba: krzno, surla, galop. Hod nasljeđuju od četveronožaca iz bica.js.
import {THREE,bice3D,patch,clamp,lerp,damp,smooth} from './jezgra.js';
import {Cetveronozac} from './bica.js';
/** krzno: duge niti niz tijelo i mekan svijetli rub; oči i kljove (glatke) ostaju bez dlake */
export const krznoMat=({nit=2.6,dubina=1,kut=[-.25,-.97],noga=0,side=THREE.FrontSide}={})=>patch(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.6,side}),{key:'krzno',rough:'roughnessFactor=clamp(vColor.a,.05,1.);',
  /* niti teku u smjeru dlake: s boka koso natrag i dolje, na leđima prema repu */fragPars:`float nitK(vec3 p,vec3 w){vec2 d=normalize(mix(vec2(-.12,-1.),vec2(${kut[0].toFixed(3)},${kut[1].toFixed(3)}),smoothstep(${(noga*.8-.01).toFixed(3)},${(noga*1.2+.01).toFixed(3)},vRest.y))),e=vec2(-d.y,d.x);vec4 a=texture2D(uNoise,vec2(p.z,p.y*.15))*w.x+texture2D(uNoise,vec2(p.x*.15,p.z))*w.y+texture2D(uNoise,vec2(dot(p.xy,e),dot(p.xy,d)*.15))*w.z;return a.r*.6+a.g*.5;}`,
  normal:`{float mk=smoothstep(.5,.8,vColor.a);vec3 q=vRest*${nit.toFixed(2)};vec3 w=abs(normalize(cross(dFdx(vRest),dFdy(vRest))));w=pow(w,vec3(3.));w/=w.x+w.y+w.z;float h=nitK(q,w);normal=bumpD(normal,-vViewPosition,h,nitK(q+dFdx(q),w),nitK(q+dFdy(q),w),${(dubina*.05).toFixed(3)}*mk);diffuseColor.rgb*=mix(1.,.56+.84*h,mk);}`,
  emissive:`{float mk=smoothstep(.5,.8,vColor.a);float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6);totalEmissiveRadiance+=diffuseColor.rgb*(uSunCol*.10+.10)*fr*mk;}`});
/** surla: položaji po člancima (korijen do vrha), pozitivno je naprijed i gore */
const SURLA={visi:[0,0,0,0,.05,.15],tlo:[.16,.06,-.04,-.10,-.30,-.60],usta:[-.10,-.42,-.95,-1.10,-.80,-.45],dize:[1.05,.62,.34,.16,-.20,-.35],miris:[.85,.28,-.28,-.62,-.55,-.30],brani:[.45,.35,.25,.15,.10,.05]};
export class Mamut extends Cetveronozac{
  constructor(m,o){super(m,o);this.S=Object.keys(this.b).filter(k=>/^surla/.test(k)).sort();this.sur={tlo:0,usta:0,dize:0,miris:0,brani:0};this.surT={};this.surX=0;this.surXT=0;this.grazeA=.16;this.grazeH=-.10;this.jede=0;this._j=Math.random()*6;}
  /** poza surle: naziv iz SURLA ili ništa (visi) */
  surla(k,u=1){this.surT=k?{[k]:u}:{};}
  tick(dt){/* paša: surla uzme travu s tla i stavi je u usta */this.jede=damp(this.jede,this.jedeT?1:0,2,dt);if(this.jedeT){this._j+=dt;const u=this._j%5.2;this.surT=u<2.3?{tlo:1}:u<4.1?{usta:1}:{tlo:.3};this.grazeT=u<2.3?1:.25;this.jawT=u>3.2&&u<4.9?.16+.16*Math.sin(this.t*7):0;this._jeo=1;}else if(this._jeo){this._jeo=0;this.surT={};this.grazeT=0;this.jawT=0;}
    super.tick(dt);const b=this.b,t=this.t,mv=smooth(.1,1.2,Math.abs(this.v));let zb=0;for(const k in this.sur){this.sur[k]=damp(this.sur[k],this.surT[k]||0,3.2,dt);zb+=this.sur[k];}this.surX=damp(this.surX,this.surXT,3,dt);
    this.S.forEach((k,i)=>{let z=SURLA.visi[i]*(1-Math.min(1,zb));for(const q in this.sur)if(this.sur[q]>.001)z+=SURLA[q][i]*this.sur[q];const nj=(1-.6*Math.min(1,zb));b[k].rotation.set((this.surX*.22+Math.sin(t*.8-i*.55)*.045*nj+Math.sin(this.ph*Math.PI*2-i*.5)*.05*mv*nj)*1,0,z+(Math.sin(t*.62-i*.5)*.035+Math.sin(this.ph*Math.PI*4-i*.6)*.03*mv)*nj);});
    for(const[s,q]of[['uhoR',1],['uhoL',-1]])if(b[s])b[s].rotation.set(0,-q*(.10+.16*Math.max(0,Math.sin(t*1.3+q*.4))+.25*this.sur.dize),0);}
}
/** kopitar ili mačka: galopira kad ubrza */
export class Trkac extends Cetveronozac{
  constructor(m,o){super(m,o);const c=o.macka;this.trk=o.trk||[4.2,6.5];this.ljulj=c?.13:.10;this.L.forEach((L,i)=>{L.gal=c?[0,.50,.10,.64][i]:[0,.42,.12,.56][i];});this.cuci=0;this.cuciT=0;this.macka=c;this.grazeA=o.pasa??.55;this.valja=0;this.valjaT=0;}
  tick(dt){this.cuci=damp(this.cuci,this.cuciT,4,dt);this.valja=damp(this.valja,this.valjaT,1.6,dt);if(this.cuci>.01||this.valja>.01)this.leziT=Math.max(this._lz||0,this.cuci*.55,this.valja);else if(this._zl)this.leziT=this._lz||0;this._zl=this.cuci>.01||this.valja>.01;super.tick(dt);const b=this.b,t=this.t;
    if(this.macka){/* leđa se u trku savijaju i ispravljaju */const k=Math.sin(this.ph*Math.PI*2+1.2)*this.gal;b.spine2.rotation.z+=-k*.13;b.neck1.rotation.z+=k*.10;if(b.tail1)b.tail1.rotation.z+=.25+.35*this.gal;}
    else if(b.tail1){const m=Math.max(0,Math.sin(t*.7+this.ph))**4;b.tail1.rotation.x+=Math.sin(t*6)*.5*m;b.tail1.rotation.z-=.9*this.gal;}
    /* valjanje u prašini: s boka na leđa i natrag */this.model.rotation.x=this.valja*(1.25+.55*Math.sin(t*2.3));this.model.position.y=this.valja*.30*this.s*(1+.25*Math.sin(t*2.3));}
}
const VRSTE={mamut:[Mamut,{nit:2.4,dubina:1.1}],mamutic:[Mamut,{nit:5,dubina:1}],bizon:[Trkac,{nit:3.2,dubina:1,kut:[-.45,-.89],noga:.7},{trk:[3.8,6]}],homoterij:[Trkac,{nit:6.5,dubina:.5,kut:[-.90,-.44],noga:.52},{trk:[4,6.5],macka:true,pasa:.5}]};
const KES={};
export async function stvoriSisavca(ime,o={}){const[C,m,x]=VRSTE[ime],M=KES[ime]??={a:krznoMat(m),b:krznoMat({...m,side:THREE.DoubleSide})},d=await bice3D(ime,M.a);d.obj.traverse(q=>{if(q.isMesh&&/krzno/.test(q.name))q.material=M.b;});const z=new C(d,{...x,...o});z.ime=ime;return z;}
void clamp;void lerp;
