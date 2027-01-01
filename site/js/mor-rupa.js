// Tko je probušio kost? Isprobaj tri oružja, nagni pravo dok ne sjedne u rupu i prstom opipaj rub.
import {skinMat,stoneMat,noise2} from './jezgra.js';
import {pozornica,V3,THREE,clamp,damp,me} from './prosli-alat.js';
import {stilM,VANI} from './mor-stil.js';
import {zvuk} from './zvuk.js';
/* rupa u kosti: gdje je i kako je nagnuta (mjereno na modelu) */
const RU=new V3(.012,-.07,.285),KUT=.62;
/** plosnat zub s oštrim rubovima i kriva pandža: vrh je u ishodištu, tijelo ide uvis */
function zub(){const g=new THREE.ConeGeometry(1,1,22,14,false).rotateX(Math.PI).translate(0,.5,0),p=g.attributes.position,c=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){const y=p.getY(i),k=.145*Math.pow(Math.max(0,y),.62);p.setXYZ(i,p.getX(i)/Math.max(.001,y)*k+.16*(y-.1)**2,y*.62,p.getZ(i)/Math.max(.001,y)*k*.42);const d=.75+.25*y;c.set([.50*d,.34*d,.20*d,.9],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();return g;}
function pandza(){const C=new THREE.CatmullRomCurve3([[0,0,0],[.10,.17,0],[.13,.36,0],[.05,.55,0],[-.10,.68,0]].map(q=>new V3(...q))),g=new THREE.TubeGeometry(C,30,1,14),p=g.attributes.position,c=new Float32Array(p.count*4),q=new V3();for(let i=0;i<p.count;i++){const u=Math.floor(i/15)/30;C.getPointAt(u,q);const r=.008+.115*Math.pow(u,.8);p.setXYZ(i,q.x+(p.getX(i)-q.x)*r,q.y+(p.getY(i)-q.y)*r,(p.getZ(i)-q.z)*r*.62);c.set([.22,.18,.15,.9],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();return g;}
export async function rupa(w,SI){await stilM;const usp=()=>innerWidth<innerHeight*.95;return pozornica(w,{van:'Izađi',nebo:VANI,sir:1.7,dub:usp()?.4:1.25,vis:1.5,c:usp()?[.05,.42,.2]:[.05,.30,.42],el:.42,az:.0,sjena:2.2,fov:30},async X=>{const{S,key,na,prst}=X;
  /* podloga: ploča pješčenjaka */{const g=new THREE.PlaneGeometry(9,7,90,70).rotateX(-Math.PI/2),p=g.attributes.position,c=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),n=noise2(x*1.4,z*1.4,3);p.setY(i,.03*n);const k=.9+.1*n;c.set([.50*k,.34*k,.215*k,.3],i*4);}g.setAttribute('color',new THREE.BufferAttribute(c,4));g.computeVertexNormals();const m=new THREE.Mesh(g,stoneMat());m.receiveShadow=true;m.userData.own=true;S.add(m);}
  /* kralježak okrenut tako da je nastavak s rupom prema igraču */const km=()=>skinMat({scale:3,bump:.16,cell:.06}),G=new THREE.Group();S.add(G);const K=new THREE.Mesh(SI.kraljezak_probijen.geometry,km());K.castShadow=K.receiveShadow=true;K.scale.setScalar(1.25);G.add(K);G.position.set(0,.52,-.1);G.rotation.set(.16,0,0);
  for(const[x,z,a]of[[-.16,-.5,0],[.16,-.5,0],[0,-.15,1.57]]){const q=me(new THREE.BoxGeometry(.10,.09,.34),'#7a5a3a');q.position.set(x,.045,z);q.rotation.y=a;S.add(q);}
  const R=()=>{const v=RU.clone().multiplyScalar(1.25);G.updateMatrixWorld(true);return G.localToWorld(v);};
  /* tri oružja na krpi */const kr=me(new THREE.BoxGeometry(1.7,.02,.52),'#2f6f78',{roughness:.95});kr.position.set(0,.035,1.06);S.add(kr);
  const ob=(geo,ime,m,x,o={})=>{const g=new THREE.Group(),q=new THREE.Mesh(geo,m);q.castShadow=q.receiveShadow=true;g.add(q);S.add(g);return Object.assign({g,q,ime,x},o);};
  const sg=SI.siljak_stegosaurus.geometry.clone().rotateZ(-Math.PI/2).translate(0,.5,0);{/* vrh dolje, baza gore */const p=sg.attributes.position;let y0=9;for(let i=0;i<p.count;i++)y0=Math.min(y0,p.getY(i));sg.translate(0,-y0,0);}sg.userData.own=true;
  const O=[ob(zub(),'zub',km(),-.55),ob(sg,'siljak',km(),0),ob(pandza(),'pandza',km(),.55)];O[0].q.userData.own=O[2].q.userData.own=true;O[1].q.scale.setScalar(1.02);O[0].duz=.62;O[1].duz=1.02;O[2].duz=.68;
  const lezi=o=>{o.cp=new V3(o.x-.0,.15,1.28-o.duz*.38);o.cr=new THREE.Euler(1.35,0,o.ime==='pandza'?.1:0);};O.forEach(o=>{lezi(o);o.g.position.copy(o.cp);o.g.rotation.copy(o.cr);o.lag=9;});
  X.petlja(dt=>{for(const o of O){const f=1-Math.exp(-o.lag*dt);o.g.position.lerp(o.cp,f);const a=o.g.rotation,b=o.cr;a.x+=(b.x-a.x)*f;a.y+=(b.y-a.y)*f;a.z+=(b.z-a.z)*f;}});
  X.uputa('Što pristaje u rupu? Povuci jedno oružje do nje.');const T=X.test={O,R,faza:1,zaslon:v=>X.zaslon(v)};
  /* ---- 1. isprobaj ---- */
  let drzi=null;const naPlohi=()=>{const r=X.zraka().ray,p=new THREE.Plane(new V3(0,0,1),-R().z),v=new V3();return r.intersectPlane(p,v)?v:null;};
  await new Promise(res=>{let radi=false;const probaj=async o=>{radi=true;const r=R();o.lag=7;const ulaz=(d,z=0,x=0)=>{o.cp.set(r.x+x,r.y-d,r.z);o.cr.set(.16,0,z);};
     if(o.ime==='zub'){ulaz(.20);await X.cekaj(.55);zvuk.kucni?.(.5);X.uputa('Zub je plosnat. Rupa je okrugla, pa se klima.');for(let i=0;i<6;i++){o.cr.z=i%2?.2:-.2;await X.cekaj(.16);}await X.cekaj(.9);}
     else if(o.ime==='pandza'){ulaz(.06,.25);await X.cekaj(.55);zvuk.kucni?.(.5);X.uputa('Pandža je kriva. Zapne već na početku.');for(let i=0;i<4;i++){ulaz(i%2?.09:.03,.25+(i%2?.1:0));await X.cekaj(.17);}await X.cekaj(.9);}
     else{ulaz(.10,KUT);o.lag=9;await X.cekaj(.5);zvuk.snap?.();res(o);return;}
     if(!X.ziv)return;lezi(o);o.bio=1;zvuk.klik();radi=false;X.uputa(O.filter(q=>!q.bio).length>1?'Nije to. Probaj drugo!':'Nije ni to. Ostalo je još jedno.');};
    na.dn=()=>{if(radi)return;let b=null,bd=90;for(const o of O){const c=new V3(0,o.duz*.45,0);o.g.updateMatrixWorld(true);o.g.localToWorld(c);const[x,y]=X.zaslon(c),d=Math.hypot(x-prst.x,y-prst.y);if(d<bd){bd=d;b=o;}}if(b){drzi=b;b.lag=16;zvuk.klik();na.mv();}};
    na.mv=()=>{if(!drzi)return;const v=naPlohi();if(!v)return;drzi.cp.set(v.x,Math.max(.25,v.y+.10),R().z+.02);drzi.cr.set(.1,0,drzi.ime==='siljak'?.25:0);};
    na.up=()=>{const o=drzi;drzi=null;if(!o||radi)return;const r=R();if(Math.hypot(o.cp.x-r.x,o.cp.y-r.y)<.42)probaj(o);else{lezi(o);o.lag=8;}};});
  if(!X.ziv)return;na.dn=na.mv=na.up=null;
  /* ---- 2. nagni šiljak ---- */
  const o=O[1];T.faza=2;X.gleda({c:[.06,.62,.2],sir:usp()?1.35:1.7,vis:1.35,dub:.4,el:.3},2);X.uputa('Ovaj je okrugao! Povlači ga lijevo i desno dok ne sklizne u rupu.');
  await new Promise(res=>{let a=KUT,x0=0,a0=0,drz=0,zad=0,dub=.10,t=0;const r0=R();T.kut=v=>{a=v;};na.dn=()=>{x0=prst.x;a0=a;};na.mv=()=>{a=clamp(a0-(prst.x-x0)/170,-.9,.9);};na.up=()=>{};
    X.petlja(dt=>{t+=dt;const c=Math.max(0,1-Math.abs(a-.06)/.55),d=.08+.50*c**2.2;if(Math.abs(d-zad)>.035){zvuk.sum(0,.07,.10,500+900*c,1.2);zad=d;}dub=damp(dub,d,9,dt);o.lag=14;o.cp.set(r0.x+Math.sin(a)*dub,r0.y-Math.cos(a)*dub,r0.z);o.cr.set(.16,0,a);drz=c>.9?drz+dt:0;if(drz>.35){res();return true;}});});
  if(!X.ziv)return;na.dn=na.mv=na.up=null;o.cr.z=.06;{const r=R();o.cp.set(r.x+.03,r.y-.62,r.z);}zvuk.tocno();zvuk.tutanj?.(.25);X.uputa('');await X.tiho(1.9);if(!X.ziv)return;
  await X.reci('Elena Cruz','elena','Pristaje kao ključ u bravu! Opipaj sad rub rupe. Je li životinja preživjela?','Opipat ću');if(!X.ziv)return;
  /* ---- 3. opipaj rub ---- */
  T.faza=3;lezi(o);o.lag=4;X.gleda({c:[R().x,R().y+.03,R().z],sir:usp()?.52:.9,vis:.42,dub:.2,el:.95},1.7);X.uputa('Kruži prstom oko rupe');
  const rb=new THREE.Mesh(new THREE.TorusGeometry(.092,.011,8,60),new THREE.MeshBasicMaterial({color:'#ffd89a',transparent:true,opacity:.85}));rb.userData.own=true;rb.rotation.x=Math.PI/2+.16;rb.position.copy(R()).y+=.018;S.add(rb);rb.geometry.setDrawRange(0,0);const nI=rb.geometry.index.count;
  const vrh=me(new THREE.SphereGeometry(.016,16,12),'#ff6a2b');vrh.visible=false;S.add(vrh);
  await new Promise(res=>{let uk=0,pr=null,kv=0;na.mv=na.dn=()=>{const r=R(),[sx,sy]=X.zaslon(r),dx=prst.x-sx,dy=prst.y-sy,d=Math.hypot(dx,dy);if(d<14){pr=null;return;}const a=Math.atan2(dy*1.25,dx);if(pr!=null){let da=a-pr;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<1.2){uk+=Math.abs(da);kv+=Math.abs(da);if(kv>.22){kv=0;zvuk.sum(0,.05,.16,260+Math.random()*420,2.2);zvuk.cetka?.();}}}pr=a;vrh.visible=true;vrh.position.set(r.x+Math.cos(a)*.092,r.y+.025+(Math.sin(a*9)*.006),r.z+Math.sin(a)*.092);const k=clamp(uk/(Math.PI*3));rb.geometry.setDrawRange(0,Math.floor(nI*k/3)*3);T.k=k;if(k>=1){na.mv=na.dn=na.up=null;res();}};na.up=()=>{pr=null;};});
  if(!X.ziv)return;zvuk.tocno();X.uputa('');vrh.visible=false;await X.tiho(1.4);if(!X.ziv)return;await X.reci('Elena Cruz','elena','Rub je kvrgav: oko rupe je narasla nova kost. Grabežljivac je dobio šiljak u rep, ali je preživio!','Kakav udarac!');X.gotovo({ok:1});});}
