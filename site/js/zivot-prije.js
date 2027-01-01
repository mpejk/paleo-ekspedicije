// Život u prošlosti ide i bez igrača: životinje piju, pokazuju se jedna drugoj, noću spavaju, a tada izlaze noćni lovci.
import {koraMat} from './kora.js';
import {THREE,clamp,damp} from './jezgra.js';
import {zvuk} from './zvuk.js';
import {Sitna} from './sitnez.js';
import {promatraj} from './promatraj.js';
import {osvijetli} from './doba.js';
const V=THREE.Vector3,DJ=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const KRAJ={k_gobi:{stado:['pr'],pije:['pr'],pokaz:['pr'],lovac:{vrsta:'shuvu',n:2,s:1,r:5.5},T:{
  spava:{naziv:'Protoceratops spava',en:'sleeping',t:'Kako su dinosauri spavali? U Kini je nađen mali dinosaur zatrpan usred sna, sklupčan kao patka!'},
  pije:{naziv:'Protoceratops pije',en:'drinking',t:'Mokri rub jezerca pamti svaki korak. Kad ga pijesak zatrpa, otisak može postati kamen.'},
  pokaz:{naziv:'Tko ima veći štit?',en:'display',t:'Glava dolje, štit gore! Mladima je štit malen, a odraslima jako naraste. Vjerojatno su se njime pokazivali.'},
  lovac:{naziv:'Shuvuuia lovi u mraku',en:'night hunter',t:'Goleme oči i sluh kao u sove! Kosti njezina uha i oka odale su da je lovila noću.'}},dan:'Prije 75 milijuna godina'},
 k_alberta:{stado:['kr','pa','eu'],pije:['pa','kr'],pokaz:['kr'],lovac:{vrsta:'eodelphis',n:3,s:2.1,r:5},T:{
  spava:{naziv:'Krdo spava',en:'sleeping herd',t:'U krdu je spavati sigurnije. Tako i danas rade bizoni i slonovi.'},
  pije:{naziv:'Na pojilu',en:'drinking',t:'Krda su živjela uz rijeku. Zato su im kosti danas u riječnom mulju i pijesku.'},
  pokaz:{naziv:'Centrosauri se pokazuju',en:'display',t:'Glava dolje, štit gore! Rane na njihovim lubanjama su rijetke, pa su se vjerojatno više pokazivali nego borili.'},
  lovac:{naziv:'Eodelphis na večeri',en:'night forager',t:'Dok veliki dinosauri spavaju, sisavac traži kukce. Brkovi i njuh rade i u mraku.'}},dan:'Prije 76 milijuna godina'}};
export const PONASANJA=4;
export async function zivot(X,D){const q=KRAJ[X.K.id],L=X.L?.zivotinje;if(!q||!L)return null;const{w,t,Z,st}=X,S=X.S,r=Math.random;Z.pon||(Z.pon={});const grupa=k=>[].concat(L[k]||[]),sve=q.stado.flatMap(grupa);let F=0;
  const sredi=z=>new V(z.pos.x,z.pos.y+z.hip*z.s*.85,z.pos.z);
  /* ---------- nov posao za životinju ---------- */
  for(const z of sve){z._z={st:'',f:0,ceka:r()*9,bud:0,t:0};z.nav=dt=>{const a=z._z,mir=a.f>=F-2;a.f=F;if(!mir){/* netko ju je upravo preplašio */if(a.st!=='spava')a.st='';a.bud=Math.max(a.bud,3);}if(!a.st)return false;
      const stani=()=>{z.v=damp(z.v,0,2.6,dt);z.turn=damp(z.turn,0,4,dt);},idi=(c,stop)=>{const d=Math.hypot(c.x-z.pos.x,c.z-z.pos.z);if(d<stop)return true;const k=z.skreni(c,dt);z.v=damp(z.v,(k>1?.4:1)*(.55+.55*z.s)*(z.hip>1?1.35:1),1.6,dt);z.grazeT=0;return false;};
      if(a.st==='spava'){stani();z.grazeT=0;z.jawT=0;z.leziT=a.bud>0?0:1;return true;}
      if(a.st==='pije'){if(a.faza===0){if(idi(a.c,.5+.5*z.s))a.faza=1;a.t-=dt;if(a.t<-26)a.st='';return true;}const e=z.skreni(a.g,dt);if(Math.abs(e)>.12&&a.faza===1){z.v=damp(z.v,.22*z.s,3,dt);return true;}a.faza=2;stani();z.grazeT=1;a.t2=(a.t2||0)+dt;if((a.zv=(a.zv||0)-dt)<0&&DJ(z.pos,w.igrac.pos)<22){a.zv=1.1+r();for(let i=0;i<3;i++)zvuk.ton(300+r()*240,i*.12,.09,.05,'sine',720);}if(a.t2>15){a.st='';a.t2=0;z.grazeT=0;}return true;}
      if(a.st==='pokaz'){const b=a.b;if(b._z.st!=='pokaz'){a.st='';z.klim=0;return false;}if(a.faza===0){if(idi(a.c,.3+.5*z.hip*z.s)){a.faza=1;}a.t-=dt;if(a.t<-24){a.st=b._z.st='';}return true;}const e=z.skreni(b.pos,dt,2.4,1.6);stani();z.v=0;if(b._z.faza<1)return true;a.t2=(a.t2||0)+dt;/* glava dolje, štit uspravno, pa opet gore */const f=Math.sin(a.t2*1.9+(a.prvi?0:1.9));z.klim=damp(z.klim||0,Math.abs(e)<.5?-.62*Math.max(0,f)+.20*Math.max(0,-f):0,7,dt);z.grazeT=0;if(a.prvi&&(a.zv=(a.zv||.5)-dt)<0&&DJ(z.pos,w.igrac.pos)<40){a.zv=2.4+r()*1.4;zvuk.dubok(z.hip>1?.5:.28,z.hip>1?105:210);}if(a.t2>17){a.st='';a.t2=0;z.klim=0;}return true;}
      return false;};}
  /* ---------- obala ---------- */
  const obala=z=>{const y0=w.voda?.mesh.position.y??-99;let naj=null;for(let a=0;a<6.28;a+=.2)for(let e=3;e<46;e+=1){const x=z.pos.x+Math.cos(a)*e,u=z.pos.z+Math.sin(a)*e;if(X.D.rub.d(x,u)>-5)break;if(t.y(x,u)<y0+.05){let k=e;while(k>1&&t.y(z.pos.x+Math.cos(a)*k,z.pos.z+Math.sin(a)*k)<y0+.66)k-=.2;if(!naj||k<naj.k)naj={k,c:new V(z.pos.x+Math.cos(a)*k,0,z.pos.z+Math.sin(a)*k),g:new V(z.pos.x+Math.cos(a)*(e+14),0,z.pos.z+Math.sin(a)*(e+14))};break;}}return naj;};
  const slob=k=>k.flatMap(grupa).filter(z=>!z._z.st&&z._z.f>=F-2&&z._z.bud<=0&&DJ(z.pos,w.igrac.pos)<85);
  const pij=z=>{const o=obala(z);if(!o)return false;Object.assign(z._z,{st:'pije',faza:0,c:o.c,g:o.g,t:o.k/.5,t2:0});return true;};
  const pokazi=()=>{const A=slob(q.pokaz).filter(z=>z.s>.85);let par=null,nd=26;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const d=DJ(A[i].pos,A[j].pos);if(d<nd){nd=d;par=[A[i],A[j]];}}if(!par)return false;const[a,b]=par,m=new V().addVectors(a.pos,b.pos).multiplyScalar(.5),k=Math.atan2(a.pos.z-m.z,a.pos.x-m.x);[a,b].forEach((z,i)=>{const s=(i?-1:1)*2.15*z.hip*z.s;Object.assign(z._z,{st:'pokaz',faza:0,b:i?a:b,prvi:!i,t:10,t2:0,c:new V(m.x+Math.cos(k)*s,0,m.z+Math.sin(k)*s)});});return true;};
  /* ---------- noćni lovci ---------- */
  const N=[],lo=q.lovac,izv=(await import(lo.vrsta==='shuvu'?'./zivotinjice.js':'./nocne.js'))[lo.vrsta],P0=X.D.start||[0,0];for(let i=0;i<lo.n;i++){const moze=(x,z)=>t.y(x,z)>(w.voda?.y??-9)+.5&&t.slope(x,z)<.5&&X.D.rub.d(x,z)<-6;let x=P0[0]+14,z=P0[1]-10;for(let j=0;j<80;j++){const a=r()*6.28,e=15+r()*26,u=P0[0]+Math.cos(a)*e,v=P0[1]+Math.sin(a)*e;if(moze(u,v)){x=u;z=v;break;}}const s=new Sitna(izv,{teren:t,x,z,s:lo.s,sjeme:i+21,moze});osvijetli(s.obj);S.add(s.obj);s.obj.visible=false;N.push(s);}
  /* ---------- jedna točka koja prati najbliže ponašanje ---------- */
  const tp=new V(0,-99,0);let kand=null;const radi=z=>{const a=z._z;return a.st==='spava'?z.lezi>.85?'spava':null:a.st==='pije'?a.faza===2&&z.graze>.5?'pije':null:a.st==='pokaz'?a.faza===1&&a.b._z.faza===1?'pokaz':null:null;};
  w.tocka({pos:tp,r:7,dy:.1,ikona:'oko',naziv:()=>kand?.k==='spava'?'Spava…':kand?.k==='lovac'?'Nešto šuška':'Vidi što rade!',radnja:'Promatraj',vidi:44,uvjet:()=>!!kand&&!X.prisila&&!w._foto,akcija:async()=>{const k=kand;if(!k)return;const z=k.z,d=q.T[k.k];D.stoj=true;if(k.s)k.s.stoji=1;try{await promatraj(X,d,()=>k.s?k.s.pos.clone().setY(k.s.pos.y+.22):k.k==='pokaz'?sredi(z).lerp(sredi(z._z.b),.5):sredi(z),k.s?{R:1.5,dy:.3}:k.k==='pokaz'?{R:z.hip*z.s*8,dy:.2,os:[z._z.b.pos.x-z.pos.x,z._z.b.pos.z-z.pos.z]}:{R:z.hip*z.s*(k.k==='spava'?5.6:5),dy:.24,os:[Math.cos(z.yaw),-Math.sin(z.yaw)]});}finally{D.stoj=false;if(k.s)k.s.stoji=0;}
    Z.pon[k.k]=1;st.spremi();w.app.vjestina('promatranje',3);const n=Object.keys(Z.pon).length;w.obavijest(n>=PONASANJA?'Sva ponašanja su zapisana!':`Ponašanje ${n}/${PONASANJA}`,n>=PONASANJA?'Tako radi pravi istraživač: gleda i strpljivo čeka.':n===1?'Gledaj što još rade danju, a što noću.':'',  'oko',{k:'pon'});kand=null;X.korak();}});
  let T=22,i=0;const O={N,sve,pokazi,pij,get kand(){return kand;},
    tick(dt){if(w.prikaz.alt)return;F++;const P=w.igrac,noc=D.noc,buka=clamp((P.v-1.2)/3.4);
      for(const z of sve){const a=z._z;if(a.f<F-2){z.leziT=0;z.klim=damp(z.klim||0,0,5,dt);}if(a.bud>0)a.bud-=dt;if(noc>.62){if(a.st!=='spava'&&a.f>=F-2&&(a.ceka-=dt)<0){a.st='spava';z.klim=0;}if(a.st==='spava'&&DJ(z.pos,P.pos)<5+4*z.hip*z.s&&P.v>3.2&&a.bud<=0){a.bud=7;z.gledaj?.({x:P.pos.x,y:P.pos.y+1,z:P.pos.z});}}else if(a.st==='spava'){if((a.ceka+=dt*1.2)>2+r()*5){a.st='';z.leziT=0;a.ceka=r()*9;}}}
      if(noc<.35&&!w.zauzet&&Z.uvodP&&(T-=dt)<0){T=26+r()*18;const red=i++%2;if(red?!pokazi():!slob(q.pije).some(z=>z.s>.5&&pij(z)))T=6;}
      const on=noc>.5;for(const s of N){s.obj.visible=on;if(!on)continue;if(s.stoji||w.zauzet){s.v=0;s.t+=dt;s.o.tick(s,dt);continue;}s.slusaj(P.pos,buka*.9,dt);s.tick(dt);if(DJ(s.pos,P.pos)>80){for(let j=0;j<10;j++){const a=r()*6.28,x=P.pos.x+Math.cos(a)*36,z=P.pos.z+Math.sin(a)*36;if(s.moze?.(x,z)??t.y(x,z)>1){s.pos.set(x,t.y(x,z),z);s.c=null;break;}}}}
      /* što se upravo može promatrati */let b=null,bd=99;for(const z of sve){const k=radi(z);if(!k||Z.pon[k])continue;const d=DJ(z.pos,P.pos)-1.6*z.hip*z.s;if(d<bd){bd=d;b={z,k};}}if(on&&!Z.pon.lovac)for(const s of N){const d=DJ(s.pos,P.pos);if(s.st!=='bijeg'&&d<bd&&d<18){bd=d;b={s,k:'lovac'};}}kand=b;if(b){if(b.s)tp.copy(b.s.pos).y+=.7;else tp.set(b.z.pos.x,b.z.pos.y+b.z.hip*b.z.s*1.7,b.z.pos.z);}else tp.y=-99;
      if(on&&!Z.danK&&!w.zauzet&&!w._ak&&!X.prisila){Z.danK=1;st.spremi();w.obavijest('Ovdje je dan kraći!',`${q.dan} Zemlja se vrtjela brže: dan je trajao oko 23 i pol sata.`,'mjesec',{k:'pon',traje:9});}},
    dispose(){for(const s of N)s.obj.removeFromParent();for(const z of sve){z.nav=null;z.leziT=0;z.klim=0;}}};
  /* ponašanje je i poseban trenutak za fotografiju */for(const m of X.L.mete||[]){const p0=m.pon;if(m.q._z)m.pon=()=>!!p0?.()||!!radi(m.q)&&radi(m.q)!=='spava';}
  /* ---------- balvan kod vremeplova: pričekaj noć ---------- */
  const mjesto=(()=>{for(let e=3.4;e<9;e+=.6)for(let a=0;a<6.28;a+=.4){const x=P0[0]+Math.cos(a)*e,z=P0[1]+Math.sin(a)*e;if(t.y(x,z)>(w.voda?.y??-9)+.7&&t.slope(x,z)<.3&&X.D.rub.d(x,z)<-5&&w.prep.every(p=>Math.hypot(p[0]-x,p[1]-z)>p[2]+1.2)&&(!X.D.vrata||Math.hypot(X.D.vrata[0]-x,X.D.vrata[1]-z)>4.2))return[x,z];}return null;})();
  if(mjesto){const[x,z]=mjesto,m=koraMat('#7a5d40','x',.23),god=new THREE.MeshStandardMaterial({color:'#c39a69',roughness:.9}),b=new THREE.Mesh(new THREE.CylinderGeometry(.21,.25,1.7,14).rotateZ(Math.PI/2),[m,god,god]);b.position.set(x,t.y(x,z)+.19,z);b.rotation.y=.7;b.castShadow=b.receiveShadow=true;b.userData.own=true;S.add(b);osvijetli(b);w.prepreka(x,z,.5);w.tocka({pos:new V(x,t.y(x,z),z),r:2.5,dy:1.3,ikona:'vrijeme',naziv:()=>D.noc>.5?'Balvan: čekaj jutro':'Balvan: čekaj noć',radnja:()=>D.noc>.5?'Čekaj jutro':'Čekaj noć',vidi:11,uvjet:()=>D.spremno()&&!X.prisila,akcija:()=>D.cekaj(D.noc>.5?'jutro':'noc')});}
  return O;}
