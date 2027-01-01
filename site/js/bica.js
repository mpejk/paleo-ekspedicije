// Kretanje životinja: koraci se računaju pravom Alexanderovom vezom duljine koraka i brzine.
import {THREE,bice3D,skinMat,clamp,lerp,damp,smooth,angDiff,U} from './jezgra.js';
const G=9.81,TAU=Math.PI*2;
export const korakZaBrzinu=(v,h)=>h*2.3*Math.pow(Math.max(v,.05)**2/(G*h),.3);           // SL = 2.3 h (v²/gh)^0.3
export {brzinaIzKoraka} from './racunica.js';
const v3=()=>new THREE.Vector3(),T1=v3(),T2=v3(),X=new THREE.Vector3(1,0,0),QA=new THREE.Quaternion();

export class Osnova{
  constructor(m,{scale=1,teren=null}={}){this.obj=new THREE.Group();this.model=m.obj;this.obj.add(m.obj);this.b=m.bones;this.s=scale;m.obj.scale.setScalar(scale);this.teren=teren;this.pos=this.obj.position;this.yaw=0;this.v=0;this.turn=0;this.jaw=0;this.jawT=0;this.lookY=0;this.lookP=0;this.lookYT=0;this.lookPT=0;this.ph=Math.random();this.t=Math.random()*9;
    this.rest={};m.obj.updateMatrixWorld(true);const inv=m.obj.matrixWorld.clone().invert();for(const k in this.b){const p=v3().setFromMatrixPosition(this.b[k].matrixWorld).applyMatrix4(inv);this.rest[k]=p;this.b[k].userData.p0=this.b[k].position.clone();}}
  fwd(o=v3()){return o.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));}
  /** točka modela u svijetu */
  tocka(x,y,z,o=v3()){const c=Math.cos(this.yaw),s=Math.sin(this.yaw);return o.set(this.pos.x+(x*c+z*s)*this.s,this.pos.y+y*this.s,this.pos.z+(-x*s+z*c)*this.s);}
  gledaj(p,maxY=1.1){if(!p){this.lookYT=this.lookPT=0;return;}const h=this.b.head.getWorldPosition(T1);const a=Math.atan2(-(p.z-h.z),p.x-h.x),d=angDiff(this.yaw,a);this.lookYT=Math.abs(d)>2.4?0:clamp(d,-maxY,maxY);this.lookPT=clamp(Math.atan2(p.y-h.y,Math.hypot(p.x-h.x,p.z-h.z)),-.7,.5);}
  baza(dt){this.t+=dt;this.jaw=damp(this.jaw,this.jawT,7,dt);this.lookY=damp(this.lookY,this.lookYT,2.6,dt);this.lookP=damp(this.lookP,this.lookPT,2.6,dt);const f=this.fwd(T2);this.pos.x+=f.x*this.v*dt;this.pos.z+=f.z*this.v*dt;this.yaw+=this.turn*dt;this.obj.rotation.y=this.yaw;}
  skreni(cilj,dt,k=1.6,max=.5){const a=Math.atan2(-(cilj.z-this.pos.z),cilj.x-this.pos.x),d=angDiff(this.yaw,a);this.turn=damp(this.turn,clamp(d*k,-max,max),3,dt);return Math.abs(d);}
}
export function noga(rest,ids,origin){const p=ids.map(i=>rest[i]);const o=origin;return{H:p[0].clone().sub(o),K:p[1].clone().sub(o),A:p[2].clone().sub(o),T:p[3]?p[3].clone().sub(o):null};}
export function ik(L,Ax,Ay,dir){const dx=Ax-L.H.x,dy=Ay-L.H.y,l1=L.l1,l2=L.l2,d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+.02,(l1+l2)*.995),a=Math.atan2(dy,dx),c=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const a1=a+dir*c,kx=L.H.x+Math.cos(a1)*l1,ky=L.H.y+Math.sin(a1)*l1,ex=L.H.x+Math.cos(a)*d,ey=L.H.y+Math.sin(a)*d;return[a1-L.r1,Math.atan2(ey-ky,ex-kx)-L.r2];}
export const prep=L=>{L.l1=L.K.distanceTo(L.H);L.l2=L.A.distanceTo(L.K);L.r1=Math.atan2(L.K.y-L.H.y,L.K.x-L.H.x);L.r2=Math.atan2(L.A.y-L.K.y,L.A.x-L.K.x);return L;};

export class Dvonozac extends Osnova{
  constructor(m,o){super(m,o);const r=this.rest,P=r.pelvis;this.hip=P.y;this.L={};for(const s of 'RL'){const L=prep(noga(r,['thigh'+s,'shin'+s,'meta'+s,'foot'+s],P));L.gy=-P.y;L.off=s==='R'?0:.5;L.z=r['foot'+s].z;this.L[s]=L;}this.neck=['neck1','neck2'].filter(k=>this.b[k]);this.tail=Object.keys(this.b).filter(k=>/^tail/.test(k)).sort();this.koraci=null;}
  tick(dt){this.baza(dt);const b=this.b,h=this.hip*this.s*.92,v=Math.abs(this.v),mv=smooth(.02,.25,v/Math.sqrt(G*h));const SL=(this.korakL||korakZaBrzinu(Math.max(v,.12*Math.sqrt(G*h)),h))/this.s,run=smooth(.55,1.1,v/Math.sqrt(G*h)),du=lerp(.63,.42,run);
    this.ph=(this.ph+(mv>0?this.v/(SL*this.s):0)*dt+1)%1;const g=this.teren?this.teren.y(this.pos.x,this.pos.z):0;this.pos.y=damp(this.pos.y,g,9,dt);
    const p=this.ph,bob=Math.cos(p*2*TAU+.6)*.012*this.hip*mv,crouch=.035*this.hip*mv+.03*this.hip*run+(this.sjed||0)*.62*this.hip;b.pelvis.position.copy(b.pelvis.userData.p0);b.pelvis.position.y+=bob-crouch;const sway=Math.sin(p*TAU)*mv;b.pelvis.position.z+=sway*.03*this.hip;b.pelvis.rotation.set(sway*.035,sway*.07,-.02*run+Math.sin(this.t*1.1)*.006);
    for(const s of 'RL'){const L=this.L[s],q=(p+L.off)%1;let tx,ty,fi,toe=0;const amp=SL*du*mv;
      if(q<du){const u=q/du;tx=amp*(.5-u);ty=0;fi=lerp(-.10,.50,u*u)*mv;if(L.air){L.air=false;if(this.naKorak&&mv>.5){this.tocka(L.T.x+this.rest.pelvis.x+amp*.5,0,L.z,T1);this.naKorak(T1,s,this.yaw);}}}
      else{const u=(q-du)/(1-du),e=u*u*(3-2*u);L.air=true;tx=amp*(-.5+e);ty=Math.sin(Math.PI*Math.min(1,u*1.08))*(.13+.12*run)*this.hip*mv;fi=lerp(.50,-.10,e)*mv+Math.sin(Math.PI*u)*.55*mv;toe=-Math.sin(Math.PI*u)*.75*mv;}
      let gy=0;if(this.teren){this.tocka(L.T.x+this.rest.pelvis.x+tx,0,L.z,T1);gy=clamp((this.teren.y(T1.x,T1.z)-this.pos.y)/this.s,-.25*this.hip,.25*this.hip);}
      const Tx=L.T.x+tx,Ty=L.T.y+ty+gy-bob+crouch,c=Math.cos(-fi),si=Math.sin(-fi),ax=L.A.x-L.T.x,ay=L.A.y-L.T.y,Ax=Tx+ax*c-ay*si,Ay=Ty+ax*si+ay*c;const[d1,d2]=ik(L,Ax,Ay,1);b['thigh'+s].rotation.z=d1;b['shin'+s].rotation.z=d2-d1;b['meta'+s].rotation.z=-fi-d2;b['foot'+s].rotation.z=fi+toe;}
    const br=Math.sin(this.t*1.3)*.012;b.spine1.rotation.set(0,-sway*.05+this.turn*.10,br);b.spine2.rotation.set(0,-sway*.05+this.turn*.12,-br*.6);
    const n=this.neck.length;for(const k of this.neck)b[k].rotation.set(0,this.lookY/(n+1)+this.turn*.12-sway*.02,this.lookP*.45/n+Math.sin(p*2*TAU+1.5)*.018*mv);b.head.rotation.set(0,this.lookY/(n+1),this.lookP*.5-Math.sin(p*2*TAU+1.2)*.03*mv);b.jaw.rotation.z=-this.jaw*.62;
    this.tail.forEach((k,i)=>{b[k].rotation.set(0,-this.turn*.22-Math.sin(p*TAU-.7-i*.55)*(.025+.012*i)*mv+Math.sin(this.t*.7-i*.6)*.022,Math.sin(p*2*TAU-i*.5)*.012*mv+Math.sin(this.t*.5-i*.4)*.008);});
    for(const s of 'RL'){if(b['arm'+s]){b['arm'+s].rotation.z=Math.sin(p*TAU+(s==='R'?Math.PI:0))*.12*mv;/* na gnijezdu raširi krila oko jaja */if(this.sjed!=null)b['arm'+s].rotation.x=(this.rest['arm'+s].z>0?-1:1)*1.15*this.sjed;}}}
}
export class Cetveronozac extends Osnova{
  constructor(m,o){super(m,o);const r=this.rest,P=r.pelvis;this.hip=r.thighR.y;this.L=[];for(const[s,ids,par,off,dir]of[['R',['thighR','shinR','footR'],'pelvis',0,1],['R',['uarmR','farmR','handR'],'spine2',.22,-1],['L',['thighL','shinL','footL'],'pelvis',.5,1],['L',['uarmL','farmL','handL'],'spine2',.72,-1]]){const L=prep(noga(r,ids,r[par]));L.ids=ids;L.off=off;L.dir=dir;L.par=r[par];L.wz=r[ids[2]].z;this.L.push(L);}
    this.neck=Object.keys(this.b).filter(k=>/^neck/.test(k)).sort();this.tail=Object.keys(this.b).filter(k=>/^tail/.test(k)).sort();this.graze=0;this.grazeT=0;this.front=(r.uarmR.x-P.x);}
  tick(dt){this.baza(dt);const b=this.b,h=this.hip*this.s,v=Math.abs(this.v),mv=smooth(.015,.16,v/Math.sqrt(G*h)),SL=korakZaBrzinu(Math.max(v,.1*Math.sqrt(G*h)),h)*.9/this.s,du=lerp(.72,.52,smooth(.4,.9,v/Math.sqrt(G*h)));this.ph=(this.ph+this.v/(SL*this.s)*dt+1)%1;this.graze=damp(this.graze,this.grazeT,1.6,dt);/* ležanje: tijelo se spusti, a noge se savinu */this.lezi=damp(this.lezi||0,this.leziT||0,1.1,dt);const le=this.lezi*.56*this.hip,kl=this.klim||0;
    let gf=0,gb=0;if(this.teren){gb=this.teren.y(this.tocka(0,0,0,T1).x,T1.z);gf=this.teren.y(this.tocka(this.front,0,0,T1).x,T1.z);this.pos.y=damp(this.pos.y,gb,6,dt);}const pit=clamp(Math.atan2((gf-gb)/this.s,this.front),-.35,.35);this.pit=damp(this.pit||0,pit,4,dt);
    const p=this.ph,bob=Math.cos(p*2*TAU)*.008*this.hip*mv,sw=Math.sin(p*TAU)*mv;b.pelvis.position.copy(b.pelvis.userData.p0);b.pelvis.position.y+=bob-.012*this.hip*mv-le+Math.sin(this.t*1.1)*.006*this.hip*this.lezi;b.pelvis.rotation.set(sw*.03,sw*.035,this.pit);b.spine1.rotation.set(-sw*.02,-sw*.035+this.turn*.12,Math.sin(this.t*1.0)*.008);b.spine2.rotation.set(-sw*.015,-sw*.03+this.turn*.12,0);
    for(const L of this.L){const q=(p+L.off)%1;let tx,ty=0,ft=0;const amp=SL*du*mv;if(q<du){const u=q/du;tx=amp*(.5-u);ft=-smooth(.72,1,u)*.45*mv;}else{const u=(q-du)/(1-du),e=u*u*(3-2*u);tx=amp*(-.5+e);ty=Math.sin(Math.PI*u)*.10*this.hip*mv;ft=lerp(-.45,.12,e)*mv-Math.sin(Math.PI*u)*.35*mv;}
      const fr=L.dir<0,wx=L.par.x+L.A.x;let gy=0;if(this.teren){this.tocka(wx+tx,0,L.wz,T1);gy=(this.teren.y(T1.x,T1.z)-this.pos.y)/this.s;}
      const bx=fr?this.front:0;/* visina zgloba nakon nagiba tijela */const lift=Math.sin(this.pit)*bx;let Ax=L.A.x+tx,Ay=L.A.y+ty+clamp(gy,-.4*this.hip,.4*this.hip)-lift-bob+le;const c=Math.cos(-this.pit),s=Math.sin(-this.pit);const rx=Ax*c-Ay*s,ry=Ax*s+Ay*c;const[d1,d2]=ik(L,rx,ry,L.dir);b[L.ids[0]].rotation.z=d1;b[L.ids[1]].rotation.z=d2-d1;b[L.ids[2]].rotation.z=ft-d2-this.pit;}
    const n=this.neck.length;this.neck.forEach((k,i)=>{const w=1/(n+1);b[k].rotation.set(0,this.lookY*w+this.turn*.10+Math.sin(this.t*.45-i*.4)*.012,this.lookP*w*.8-Math.max(this.graze,this.lezi*.62)*(this.grazeA??.55)*w*1.6+kl*w*.8+Math.sin(this.t*.6-i*.3)*.010+Math.sin(p*2*TAU-i*.4)*.010*mv);});b.head.rotation.set(0,this.lookY/(n+1),this.lookP*.3+Math.max(this.graze,this.lezi*.5)*(this.grazeH??.25)+kl*.6);b.jaw.rotation.z=-this.jaw*.5-this.graze*Math.max(0,Math.sin(this.t*6))*.10;
    this.tail.forEach((k,i)=>b[k].rotation.set(0,-this.turn*.16-Math.sin(p*TAU-.6-i*.5)*(.02+.01*i)*mv+Math.sin(this.t*.55-i*.55)*.03,Math.sin(this.t*.4-i*.4)*.01-(i<2?this.pit*.35:0)));}
}
export class Zmija extends Osnova{
  constructor(m,o){super(m,o);/* položaj glave vodi se zasebno: kosti su već u koordinatama svijeta */this.pos=v3();this.seg=Object.keys(this.b).filter(k=>/^s\d/.test(k)).sort((a,b)=>+a.slice(1)-+b.slice(1));this.d=this.seg.map(k=>-this.rest[k].x);this.len=this.d.at(-1)+.3;this.trail=[];this.lift=0;this.liftT=0;this.waterY=null;this.w=0;}
  reset(x,z,yaw){this.pos.set(x,0,z);this.yaw=yaw;this.trail=[];const n=260,st=this.len*this.s*1.25/n;for(let i=0;i<n;i++){const a=yaw+Math.sin(i*st*.9)*.7;const p=this.trail.at(-1)||v3().set(x,0,z);this.trail.push(v3().set(p.x-Math.cos(a)*st,0,p.z+Math.sin(a)*st));}}
  ground(x,z){let y=this.teren?this.teren.y(x,z):0;if(this.waterY!=null)y=Math.max(y,this.waterY-.16*this.s);return y;}
  tick(dt){this.t+=dt;this.jaw=damp(this.jaw,this.jawT,7,dt);this.lift=damp(this.lift,this.liftT,1.8,dt);this.lookY=damp(this.lookY,this.lookYT,2,dt);this.yaw+=this.turn*dt;this.w+=dt*this.v*1.05;const a=this.yaw+Math.cos(this.w)*.62*smooth(0,.4,this.v);this.pos.x+=Math.cos(a)*this.v*dt;this.pos.z-=Math.sin(a)*this.v*dt;
    if(!this.trail.length)this.reset(this.pos.x,this.pos.z,this.yaw);const f=this.trail[0];if(Math.hypot(f.x-this.pos.x,f.z-this.pos.z)>.09*this.s){this.trail.unshift(v3().set(this.pos.x,0,this.pos.z));let L=0;for(let i=1;i<this.trail.length;i++){L+=this.trail[i].distanceTo(this.trail[i-1]);if(L>this.len*this.s*1.12){this.trail.length=i+1;break;}}}
    const s=this.s,b=this.b;this.obj.position.set(0,0,0);this.obj.rotation.y=0;this.model.position.set(0,0,0);const P=[],pts=[this.pos,...this.trail];let acc=0,j=0;const dl=this.d.map(d=>d*s);
    for(const d of dl){while(j<pts.length-2){const l=Math.hypot(pts[j+1].x-pts[j].x,pts[j+1].z-pts[j].z);if(acc+l>=d)break;acc+=l;j++;}const A=pts[j],B=pts[j+1],l=Math.hypot(B.x-A.x,B.z-A.z)||1e-5,u=clamp((d-acc)/l,0,1.5),x=lerp(A.x,B.x,u),z=lerp(A.z,B.z,u);const up=Math.exp(-(((d/s)/1.15)**2)*1.4)*this.lift;P.push(v3().set(x,this.ground(x,z)+(.27*this.rad(d/s)+up)*s,z));}
    const hp=v3().set(this.pos.x,this.ground(this.pos.x,this.pos.z)+(.13+this.lift)*s,this.pos.z);
    this.seg.forEach((k,i)=>{const A=i?P[i-1]:hp,B=P[Math.min(i+1,P.length-1)];T1.subVectors(A,B).normalize();b[k].position.copy(P[i]).divideScalar(s);b[k].quaternion.setFromUnitVectors(X,T1);});
    T1.subVectors(hp,P[2]).normalize();const yaw=Math.atan2(-T1.z,T1.x)+this.lookY,pt=Math.asin(clamp(T1.y,-1,1))*.35;b.head.position.copy(hp).divideScalar(s).add(T2.set(-.25*Math.cos(yaw),0,.25*Math.sin(yaw)));b.head.rotation.set(0,yaw,pt+(this.lookPT||0),'YZX');b.jaw.rotation.z=-this.jaw*1.1;this.headPos=hp;this.pos.y=hp.y;}
  rad(x){const t=x/12.8;return t<.12?lerp(.45,.62,t/.12):t<.45?lerp(.62,1.12,(t-.12)/.33):t<.62?1.1:lerp(1.1,.1,(t-.62)/.38);}
  skreni(c,dt,k=1.2,max=.45){return super.skreni(c,dt,k,max);}
}
export class Plivac extends Osnova{   // morski pas (bočno) i kit (gore-dolje)
  constructor(m,o={}){super(m,o);this.kit=!!o.kit;this.S=Object.keys(this.b).filter(k=>/^s\d/.test(k)).sort();this.pitch=0;this.roll=0;this.vy=0;this.w=0;this.beat=o.beat||1;this.obj.rotation.order='YZX';}
  tick(dt){const f=this.fwd(T2),c=Math.cos(this.pitch);this.t+=dt;this.jaw=damp(this.jaw,this.jawT,6,dt);this.yaw+=this.turn*dt;this.pos.x+=f.x*this.v*c*dt;this.pos.z+=f.z*this.v*c*dt;this.pos.y+=Math.sin(this.pitch)*this.v*dt;this.w+=dt*(1.1+this.v*.42)*this.beat;this.roll=damp(this.roll,clamp(-this.turn*.9,-.6,.6),2,dt);this.obj.rotation.set(this.roll,this.yaw,this.pitch);
    const b=this.b,n=this.S.length,ax=this.kit?'z':'y',tb=this.turn*.16;this.S.forEach((k,i)=>{const a=Math.sin(this.w-i*.62)*(.012+.022*i*i/n)*(this.kit?1:1.1)*(.6+.4*smooth(0,3,this.v));b[k].rotation.set(0,0,0);b[k].rotation[ax]=a;b[k].rotation.y+=-tb*(i/n+.3);});if(b.tail)b.tail.rotation[ax]=Math.sin(this.w-n*.62-.5)*.30;b.head.rotation.set(0,(this.kit?0:Math.sin(this.w+.7)*.035)+this.turn*.25,this.kit?Math.sin(this.w+.7)*.02:0);if(b.jaw)b.jaw.rotation.z=-this.jaw*.75;for(const[s,q]of[['R',1],['L',-1]])if(b['fin'+s])b['fin'+s].rotation.x=q*(.06*Math.sin(this.t*.8)+this.roll*.3);}
  cilj(p,dt,{k=1.2,max=.45,kp=1}={}){const d=this.skreni(p,dt,k,max),h=Math.hypot(p.x-this.pos.x,p.z-this.pos.z);this.pitch=damp(this.pitch,clamp(Math.atan2(p.y-this.pos.y,Math.max(4,h))*kp,-.5,.5),1.6,dt);return d;}
}
export class Letac extends Osnova{
  constructor(m,o){super(m,o);this.flap=1;this.w=Math.random()*6;this.obj.rotation.order='YZX';}
  tick(dt){this.baza(dt);this.w+=dt*5.2;const b=this.b,g=.5+.5*Math.sin(this.t*.45+this.ph*6),a=lerp(.05,.5,smooth(.45,.75,g))*this.flap;this.jedri=a<.13;this.obj.rotation.x=clamp(-this.turn*1.1,-.7,.7);for(const[s,q]of[['R',1],['L',-1]]){b['wing1'+s].rotation.x=-q*(Math.sin(this.w)*a+.10);b['wing2'+s].rotation.x=-q*(Math.sin(this.w-.9)*a*.8-.06);}b.neck.rotation.z=.05*Math.sin(this.t*.6);b.head.rotation.y=.25*Math.sin(this.t*.35);}
}
export class Puzavac extends Osnova{  // kornjača, krokodil
  constructor(m,o){super(m,o);this.S=Object.keys(this.b).filter(k=>/^(spine|tail)/.test(k)).sort();this.w=0;this.swim=0;}
  tick(dt){this.baza(dt);const b=this.b,mv=smooth(0,.2,this.v);if(this.teren){const g=this.teren.y(this.pos.x,this.pos.z);this.pos.y=damp(this.pos.y,this.waterY!=null?Math.max(g,this.waterY-.24*this.s):g,6,dt);}this.w+=dt*(this.v/this.s)*3.2;for(const[k,o]of[['armR',0],['legL',0],['armL',Math.PI],['legR',Math.PI]])if(b[k]){const s=/R$/.test(k)?1:-1;b[k].rotation.set(-s*Math.max(0,Math.cos(this.w+o))*.35*mv,Math.sin(this.w+o)*.5*mv*1*s*-1,0);}
    this.S.forEach((k,i)=>b[k].rotation.y=Math.sin(this.w*.9-i*.55)*(.05+.03*i)*mv-this.turn*.12);if(b.neck)b.neck.rotation.set(0,this.lookY*.5,.08*Math.sin(this.t*.7));b.head.rotation.set(0,this.lookY*.5+.12*Math.sin(this.t*.4),0);if(b.jaw)b.jaw.rotation.z=-this.jaw*.7;}
}
const VRSTE={trex:[Dvonozac,{scale:2.6,bump:.9,cell:.9}],teropod:[Dvonozac,{scale:6,bump:.8,cell:.9}],sauropod:[Cetveronozac,{scale:1.8,bump:1,cell:.6}],triceratops:[Cetveronozac,{scale:2.2,bump:1,cell:.75}],edmontosaurus:[Cetveronozac,{scale:3,bump:.9,cell:.85}],titanoboa:[Zmija,{scale:4.2,bump:.55,cell:1}],megalodon:[Plivac,{scale:.9,bump:.3,cell:0}],kit:[Plivac,{scale:1.6,bump:.2,cell:0},{kit:true}],kornjaca:[Puzavac,{scale:6,bump:.7,cell:.6}],krokodil:[Puzavac,{scale:9,bump:.8,cell:1}],pterosaur:[Letac,{scale:8,bump:.4,cell:0}],
 velociraptor:[Dvonozac,{scale:9,bump:.45,cell:0}],citipati:[Dvonozac,{scale:8,bump:.45,cell:0}],allosaurus:[Dvonozac,{scale:3.2,bump:.9,cell:.9}],gorgosaurus:[Dvonozac,{scale:3.2,bump:.9,cell:.9}],
 protoceratops:[Cetveronozac,{scale:7,bump:.9,cell:.8}],centrosaurus:[Cetveronozac,{scale:3,bump:1,cell:.75}],parasaurolophus:[Cetveronozac,{scale:3.2,bump:.9,cell:.85}],euoplocephalus:[Cetveronozac,{scale:3,bump:1,cell:.6}],stegosaurus:[Cetveronozac,{scale:2.8,bump:1,cell:.75}],diplodocus:[Cetveronozac,{scale:1.8,bump:1,cell:.6}],spinosaurus:[Dvonozac,{scale:2.4,bump:.9,cell:.9}],carcharodontosaurus:[Dvonozac,{scale:2.6,bump:.9,cell:.9}],onchopristis:[Plivac,{scale:4,bump:.3,cell:0}]};
export const vrste=Object.keys(VRSTE);
export async function stvori(ime,o={}){const[C,m,x]=VRSTE[ime];const z=new C(await bice3D(ime,skinMat({...m,...(ime==='protoceratops'&&o.scale<.45?{scale:3,bump:.3,cell:.2}:{}),prozor:ime!=='pas'})),{...x,...o});z.ime=ime;/* krila s pravim perima */if(ime==='citipati'||ime==='velociraptor')(await import('./perje.js')).opernati(z);return z;}
/** jednostavno lutanje unutar kruga */
export class Lutanje{
  constructor(z,{cx=0,cz=0,r=20,v=1,pauza=[3,9],moze=null,rnd=Math.random}={}){Object.assign(this,{z,cx,cz,r,vb:v,pauza,moze,rnd});this.c=null;this.p=0;this.v=0;}
  novi(){for(let i=0;i<14;i++){const a=this.rnd()*TAU,q=Math.sqrt(this.rnd())*this.r,x=this.cx+Math.cos(a)*q,z=this.cz+Math.sin(a)*q;if(!this.moze||this.moze(x,z)){this.c=new THREE.Vector3(x,0,z);return;}}this.c=new THREE.Vector3(this.cx,0,this.cz);}
  tick(dt){const z=this.z;/* nešto važnije od lutanja: san, voda, pokazivanje */if(z.nav?.(dt,this))return;if(this.p>0){this.p-=dt;z.v=damp(z.v,0,2,dt);z.turn=damp(z.turn,0,3,dt);if('grazeT'in z)z.grazeT=1;if(this.p<=0){this.novi();if('grazeT'in z)z.grazeT=0;}return;}if(!this.c)this.novi();const d=z.skreni(this.c,dt),l=Math.hypot(this.c.x-z.pos.x,this.c.z-z.pos.z);z.v=damp(z.v,this.vb*(d>1.2?.45:1),1.4,dt);if(l<2.5*z.s){this.p=lerp(...this.pauza,this.rnd());}}
}
