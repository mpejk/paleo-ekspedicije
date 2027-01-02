// Životinje ledenog doba: krzno, surla, galop. Hod nasljeđuju od četveronožaca iz bica.js.
import {THREE,bice3D,patch,skinMat,clamp,lerp,damp,smooth} from './jezgra.js';
import {Cetveronozac,Letac} from './bica.js';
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
/** nosorog: uši se okreću svaka za sebe, prema zvuku */
export class Nosorog extends Trkac{
  constructor(m,o){super(m,o);this.uho=0;this.uhoT=0;this.juri=0;this.juriT=0;}
  tick(dt){super.tick(dt);const b=this.b,t=this.t;this.uho=damp(this.uho,this.uhoT,7,dt);this.juri=damp(this.juri,this.juriT,4,dt);for(const[s,q]of[['uhoR',1],['uhoL',-1]])if(b[s]){const m=Math.max(0,Math.sin(t*.9+q*1.7+this.ph))**6;b[s].rotation.set(0,q*(.9*this.uho*(this.uhoS===undefined||this.uhoS===q?1:.25)-.7*m*(1-this.uho)),-.15*this.uho+.25*this.gal);}/* pred jurišom spusti glavu */b.neck1.rotation.z-=.16*this.juri;b.head.rotation.z-=.22*this.juri;}
}
/** medvjed: uspravi se na stražnje noge da bolje vidi i nanjuši */
export class Medvjed extends Trkac{
  constructor(m,o){super(m,o);this.stoji=0;this.stojiT=0;this.cese=0;this.ceseT=0;}
  tick(dt){super.tick(dt);this.stoji=damp(this.stoji,this.stojiT,2.4,dt);this.cese=damp(this.cese,this.ceseT,3,dt);const k=smooth(0,1,this.stoji);if(k<.004)return;const b=this.b,t=this.t,A=1.16*k,s=this.s,px=-.58,c=Math.cos(A),n=Math.sin(A),h=.05*Math.sin(t*5.2)*this.cese;
    /* okret oko stražnjih stopala; noge i glava to isprave */this.model.rotation.z=A;this.model.position.set(px*s*(1-c),-px*s*n+h*s,0);
    for(const q of['R','L']){b['thigh'+q].rotation.z-=A*.86;b['shin'+q].rotation.z+=.10*k;b['foot'+q].rotation.z-=A*.24;b['uarm'+q].rotation.z=lerp(b['uarm'+q].rotation.z,-.62-.06*Math.sin(t*1.3),k);b['farm'+q].rotation.z=lerp(b['farm'+q].rotation.z,.85,k);b['hand'+q].rotation.z=lerp(b['hand'+q].rotation.z,-.55,k);}
    b.neck1.rotation.z-=.42*k;b.head.rotation.z-=.62*k-.06*Math.sin(t*3.1)*k;b.head.rotation.y+=.28*Math.sin(t*.8)*k;}
}
/** orao: jedri na širokim krilima, rijetko zamahne; kandže ispruži prije nego što zagrabi */
export class Orao extends Letac{
  constructor(m,o){super(m,o);this.grab=0;this.grabT=0;this.sklop=0;this.sklopT=0;this.jak=null;}
  tick(dt){super.tick(dt);this.w-=dt*5.2;this.grab=damp(this.grab,this.grabT,5,dt);this.sklop=damp(this.sklop,this.sklopT,5,dt);const b=this.b,g=.5+.5*Math.sin(this.t*.45+this.ph*6),a=this.jak??lerp(.04,.52,smooth(.55,.85,g))*this.flap,w=this.w+=dt*lerp(7,15,clamp(a*1.6)),k=this.sklop;this.jedri=a<.13;
    for(const[s,q]of[['R',1],['L',-1]]){b['wing1'+s].rotation.set(-q*(Math.sin(w)*a+.07*(1-a)+.05),q*k*.55,0);b['wing2'+s].rotation.set(-q*(Math.sin(w-.8)*a*.75-.05),q*k*-1.15,0);if(b['leg'+s]){b['leg'+s].rotation.z=lerp(.05,1.95,this.grab);b['foot'+s].rotation.z=lerp(0,-.55,this.grab);}}
    if(b.tail1)b.tail1.rotation.set(this.turn*.25,0,-.25*this.grab+.04*Math.sin(w-.8)*a*3);}
}
/** sjedi na grani: miče samo glavom */
export class Sjedac extends Letac{tick(dt){this.baza(dt);this.obj.rotation.x=0;const t=this.t,b=this.b;b.head.rotation.set(0,.9*Math.sin(Math.round(t*.35+.4*Math.sin(t*.5))*2.1)*.8,.08*Math.sin(t*.5));this.gl=damp(this.gl||0,b.head.rotation.y,9,dt);b.head.rotation.y=this.gl;}}
const VRSTE={mamut:[Mamut,{nit:2.4,dubina:1.1}],mamutic:[Mamut,{nit:5,dubina:1}],bizon:[Trkac,{nit:3.2,dubina:1,kut:[-.45,-.89],noga:.7},{trk:[3.8,6]}],homoterij:[Trkac,{nit:6.5,dubina:.5,kut:[-.90,-.44],noga:.52},{trk:[4,6.5],macka:true,pasa:.5}],
 nosorog:[Nosorog,{nit:9,dubina:.18,kut:[-.35,-.94],noga:.8},{trk:[3.6,6],pasa:.42}],medvjed:[Medvjed,{nit:5,dubina:.9,kut:[-.55,-.83],noga:.6},{trk:[3.6,6],pasa:.5}],
 orao:[Orao,0],orao_sjedi:[Sjedac,0]};
const KES={};
export async function stvoriSisavca(ime,o={}){const[C,m,x]=VRSTE[ime];if(!m){const z=new C(await bice3D(ime,skinMat({scale:12,bump:.04,cell:0})),o);z.ime=ime;return z;}const M=KES[ime]??={a:krznoMat(m),b:krznoMat({...m,side:THREE.DoubleSide})},d=await bice3D(ime,M.a);d.obj.traverse(q=>{if(q.isMesh&&/krzno/.test(q.name))q.material=M.b;});const z=new C(d,{...x,...o});z.ime=ime;return z;}
void clamp;void lerp;
