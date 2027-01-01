// Noćni lov: pod UV svjetiljkom sitne kosti zasvijetle plavkasto, lišaj narančasto, a škorpion zeleno. Usput se susretnu i noćne životinje.
import {THREE,U,damp,smooth,rng} from './jezgra.js';
import {zvuk} from './zvuk.js';
import {Sitna} from './sitnez.js';
import {promatraj} from './promatraj.js';
import {usput} from './usput.js';
import {osvijetli} from './doba.js';
import * as N from './nocne.js';
const V=THREE.Vector3,KB='#7fd0ff';
/* [id, naziv, latinski, engleski, tekst, oblik] */
const KOSTI={k_gobi:[
  ['kripto','Čeljust kriptobatara','Kryptobaatar','multituberculate jaw','Sisavac malen kao miš. Kutnjaci su mu puni kvržica, pa je njima mrvio hranu.',m=>N.KOST.kripto(m)],
  ['zalamb','Čeljust zalambdalesta','Zalambdalestes','mammal jaw','Duga, tanka njuška i oštri zubići: lovac na kukce.',m=>N.KOST.zalamb(m)],
  ['guster','Čeljust guštera','Lacertilia','lizard jaw','Svi su zubi jednaki, kao češalj. Sisavac ima različite!',m=>N.KOST.guster(m)],
  ['sauro','Zub sauronitoida','Saurornithoides','troodontid tooth','Krupni zupci samo na stražnjem rubu. Brat velociraptora nema tako velike.',m=>N.KOST.sauro(m)],
  ['gobio','Pločica gobiosuha','Gobiosuchus','osteoderm','Komadić oklopa malog krokodila koji je hodao po suhom.',m=>N.KOST.plocica(m)],
  ['beba','Zubić mladog protoceratopsa','Protoceratops','juvenile tooth','Nizak greben po sredini: takav zub reže biljke. Ispao je dok je rastao novi.',m=>N.KOST.zubic(m)]],
 k_alberta:[
  ['eodel','Čeljust eodelfisa','Eodelphis','mammal jaw','Očnjak, pa kutnjaci s oštrim vrhovima. Zubi su različiti: to je sisavac!',m=>N.KOST.eodelfis(m)],
  ['gar','Ljuska ribe gar','Lepisosteus','gar scale','Romb tvrd i sjajan kao zub. Ovakve se ljuske slažu jedna uz drugu, kao oklop.',m=>N.KOST.ljuska(m)],
  ['trood','Zub troodontida','Troodontidae','troodontid tooth','Zupci su veliki i zakrivljeni prema vrhu. Po njima ga prepoznaš i bez ostatka kostura.',m=>N.KOST.sauro(m)],
  ['champ','Kralježak šampsosaura','Champsosaurus','vertebra','Okrugao kao žeton za igru. Ribolovac nalik na krokodila.',m=>N.KOST.kral(m,{d:.055,l:.05,trn:0})],
  ['dazd','Kralježak daždevnjaka','Caudata','salamander vertebra','Manji je od zrna graška. Daždevnjaku treba voda: ovdje je dakle bilo mokro!',m=>N.KOST.kral(m,{d:.030,l:.085})],
  ['raza','Zub raže','Myledaphus','ray tooth','Šesterokut! Takvi se zubi slože bez ijedne rupe, kao pločice u kupaonici.',m=>N.KOST.sest(m)]]};
const ZIV={k_gobi:[
  {id:'skoc',naziv:'Mongolski skočimiš',en:'Gobi jerboa',t:'Cijeli dan spava u hladnoj rupi. Noću skače i traži sjemenke.',r:4.2,n:2,v:'skocko',s:1.5,oci:['#ff9a6a',.014]},
  {id:'jez',naziv:'Dugouhi jež',en:'long-eared hedgehog',t:'Velike uši čuju kukca u mraku i hlade ježa danju. U jednoj noći prijeđe i devet kilometara.',r:3.6,n:2,f:()=>N.jez(),s:1.5,spor:1},
  {id:'skor',naziv:'Mongolski škorpion',en:'Mongolian scorpion',t:'Oklop mu pod UV svjetlom svijetli. Zašto baš svijetli, znanstvenici još istražuju!',r:3.0,uv:1},
  {id:'korz',naziv:'Korzak, stepska lisica',en:'corsac fox',t:'Oči joj svijetle jer iza mrežnice ima sloj nalik na ogledalo. On joj vrati svjetlo i ona bolje vidi.',r:9,n:1,f:()=>N.prebojaj(lis(),N.KORZAK),s:1.35,oci:['#b9ff9a',.026]}],
 k_alberta:[
  {id:'mis',naziv:'Jelenji miš',en:'deer mouse',t:'Velike oči hvataju i slabo svjetlo, a brkovi pipaju put.',r:3.6,n:2,f:()=>N.mis(),s:1.9,oci:['#ffb08a',.012]},
  {id:'sism',naziv:'Šišmiš',en:'bat',t:'Viče tako visoko da ga ne čuješ. Odjek mu kaže gdje je komarac. Ovo je njegov glas, snižen za tvoje uho!',r:9,let:1},
  {id:'skor',naziv:'Sjeverni škorpion',en:'northern scorpion',t:'Jedini škorpion Kanade. Oklop mu pod UV svjetlom svijetli. Zašto baš svijetli, još se istražuje!',r:3.0,uv:1},
  {id:'koj',naziv:'Kojot',en:'coyote',t:'Zavija da se obitelj nađe u mraku. Oči mu svijetle jer iza mrežnice ima sloj nalik na ogledalo.',r:12,n:1,f:()=>N.prebojaj(lis(),N.KOJOT),s:1.9,oci:['#d6ff8a',.028],glas:1}]};
let lis=null;
export const brojNoci=Z=>Object.keys(Z?.nocn||{}).length+Object.keys(Z?.nocz||{}).length;
export const UKUPNO_NOC=10;
export async function noc(X,D){const{w,K,Z,t,st}=X,KO=KOSTI[K.id],ZV=ZIV[K.id];if(!KO)return null;Z.nocn||(Z.nocn={});Z.nocz||(Z.nocz={});
  lis=()=>new Sitna('lisica',{teren:{y:()=>0},x:0,z:0}).o;
  const S=X.S,P0=X.D.kamp.start,r=rng(91+K.id.length),G=new THREE.Group();S.add(G);
  const dobro=(x,z,d=2)=>X.D.rub.d(x,z)<-10&&t.slope(x,z)<.42&&!X.D.zabrana?.(x,z)&&!(w.voda&&t.y(x,z)<w.voda.y+.35)&&w.prep.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2]+1.1)&&X.mj.every(m=>Math.hypot(m.pos.x-x,m.pos.z-z)>5)&&L.every(q=>Math.hypot(q.x-x,q.z-z)>d);
  const nadji=(R0,R1,d)=>{for(let n=0;n<500;n++){const a=r()*6.283,e=R0+Math.sqrt(r())*(R1-R0),x=P0[0]+Math.cos(a)*e,z=P0[1]+Math.sin(a)*e;if(dobro(x,z,d))return[x,z];}return null;};
  /* ---------- stvari na tlu ---------- */
  const T=()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);},tex=T(),L=[];
  const halo=(b,s)=>{const q=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:b,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));q.scale.setScalar(s);q.renderOrder=7;G.add(q);return q;};
  const km=N.uvMat('#c9bca0',KB,{r:.55,kost:1}),kamM=X.sm,lim=N.uvMat(K.id==='k_alberta'?'#c8702a':'#b98a3a','#ff8a2a',{k:.8});
  const stavi=(o,x,z,{tip,boja,s=1,dy=.05,q=null})=>{o.scale.setScalar(s);o.position.set(x,t.y(x,z)+dy,z);o.rotation.y=r()*6.28;o.visible=false;G.add(o);const h={o,x,z,tip,q,boja,sp:boja?halo(boja,tip==='kost'?1.0:.8):null,k:0};h.sp?.position.set(x,o.position.y+.06,z);L.push(h);return h;};
  for(const q of KO){const p=nadji(17,78,11);if(!p)continue;if(Z.nocn[q[0]])continue;stavi(q[5](km),p[0],p[1],{tip:'kost',boja:KB,s:1.35,dy:.07,q});}
  /* bijeli kamenčići: danju i pod običnom lampom isti kao kost */for(let i=0;i<26;i++){const p=nadji(12,80,4);if(p)stavi(new THREE.Mesh(X.KM['kamen'+(i%3)].geometry,kamM),p[0],p[1],{tip:'kamen',s:.07+r()*.06,dy:.03});}
  for(let i=0;i<9;i++){const p=nadji(14,80,8);if(!p)continue;const g=new THREE.Group(),k=new THREE.Mesh(X.KM.kamen1.geometry,kamM);k.scale.setScalar(.34);k.castShadow=true;g.add(k);for(let j=0;j<7;j++){const a=r()*6.28,f=new THREE.Mesh(new THREE.CircleGeometry(.035+r()*.05,11).rotateX(-Math.PI/2),lim),e=r()*.17;f.position.set(Math.cos(a)*e,.24-e*.5,Math.sin(a)*e);f.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);f.userData.own=true;g.add(f);}stavi(g,p[0],p[1],{tip:'lisaj',boja:'#ff9a3c',dy:.02});}
  /* ---------- životinje ---------- */
  const A=[],skD=ZV.find(q=>q.id==='skor');for(let i=0;i<5;i++){const p=nadji(15,80,10);if(!p)continue;const s=new Sitna(()=>N.skorpo(K.id==='k_gobi'?{}:{boja:'#a9834a',tamna:'#6a4a22'}),{teren:t,x:p[0],z:p[1],s:1.55,sjeme:i+5,moze:(x,z)=>t.slope(x,z)<.5});G.add(s.obj);s.obj.visible=false;A.push({d:skD,s,sp:halo('#22ff8a',.9),ub:0,skor:1});}
  const mal=await import('./zivotinjice.js');for(const d of ZV){if(d.uv||d.let)continue;for(let i=0;i<d.n;i++){const p=nadji(26,70,8)||[P0[0]+30,P0[1]-20];const s=new Sitna(d.v?mal[d.v]:d.f,{teren:t,x:p[0],z:p[1],s:d.s,sjeme:i+d.id.length*3,moze:(x,z)=>t.slope(x,z)<.6&&X.D.rub.d(x,z)<-6&&!(w.voda&&t.y(x,z)<w.voda.y+.2)});osvijetli(s.obj);G.add(s.obj);s.obj.visible=false;const a={d,s,o:null};if(d.oci){a.o=[1,-1].map(q=>{const h=halo(d.oci[0],d.oci[1]*9);s.o.g.add(h);h.position.set(d.id==='korz'||d.id==='koj'?.06:.03,.018,q*d.oci[1]*1.25);h.scale.setScalar(d.oci[1]*3.2);return h;});}A.push(a);}}
  let bat=null;const dL=ZV.find(q=>q.let);if(dL){bat={d:dL,L:[]};for(let i=0;i<5;i++){const o=N.sismis(),z={f:i*1.3,v:4,t:0};o.obj.scale.setScalar(1.5);osvijetli(o.obj);o.obj.visible=false;G.add(o.obj);bat.L.push({o,z,a:i*1.26,R:3+i*.9,h:2.6+i*.5,w:1.1+.16*i,p:new V()});}bat.c=new V(P0[0],0,P0[1]);}
  const pribl=new V();let Tt=null;
  const zapis=async(d,obj,sredi)=>{const c=new V();await promatraj(X,d,()=>{sredi(c);return c;},{R:d.let?1.55:d.id==='koj'||d.id==='korz'?1.9:.95,dy:d.let?-.16:.34});Z.nocz[d.id]=1;st.spremi();w.app.vjestina('promatranje',2);await javi(`Noćne životinje ${Object.keys(Z.nocz).length}/${ZV.length}`);};
  async function javi(n){const b=brojNoci(Z);if(b>=UKUPNO_NOC&&!Z.nocS){Z.nocS=1;st.spremi();const nag=await import('./nagrade.js'),pr=nag.mojeNagrade(st.d).filter(q=>!(q.u[0]==='n'&&q.u[1]===K.id)).map(q=>q.id);await w.cekaj(.5);await nag.slaviNagrade(w.app,w.ui,pr);}else w.obavijest(n,b>=UKUPNO_NOC?'Sve noćne tajne ovog kraja su tvoje!':`Noćnih otkrića: ${b} od ${UKUPNO_NOC}.`,'mjesec',{k:'noc'});X.korak();}
  /* točke: uvijek jedna po stvari, a vidi se tek kad stvar zasvijetli */
  for(const h of L){if(h.tip==='kamen')continue;h.tk=w.tocka({pos:new V(h.x,h.o.position.y,h.z),r:2.4,dy:.75,ikona:'oko',naziv:h.tip==='kost'?'Plavi sjaj':'Narančasti sjaj',radnja:h.tip==='kost'?'Podigni':'Pogledaj',vidi:13,uvjet:()=>h.k>.16&&!X.prisila,akcija:async()=>{if(h.tip==='lisaj'){w.igrac.klekT=1;await w.cekaj(.5);w.igrac.klekT=0;w.obavijest('To nije kost, to je lišaj','Njegova boja svijetli narančasto. Kost je plavkasta.','oko',{k:'noc'});zvuk.netocno();h.lazno=12;return;}
    const q=h.q;w.igrac.klekT=1;zvuk.cetka();await w.cekaj(.45);const m=N.uvMat('#e6d8b6',KB,{r:.5,kost:1}),o=q[5](m);o.rotation.set(.25,0,.1);await w.pregled(o,{naslov:q[1],lat:q[2],en:q[3],tekst:q[4],gumbi:['U kutiju'],fill:1.35});w.igrac.klekT=0;h.nema=1;h.o.visible=h.sp.visible=false;h.k=0;w.makni(h.tk);Z.nocn[q[0]]=1;st.spremi();w.app.vjestina('trazenje',3);await javi(`Noćni lov ${Object.keys(Z.nocn).length}/${KO.length}`);}});}
  for(const a of A){const d=a.d;a.tk=w.tocka({pos:a.s.pos,r:d.r,dy:.9,ikona:'oko',naziv:a.skor?'Zeleni sjaj!':'Nešto se miče',radnja:'Promatraj',vidi:a.skor?11:d.r*2.1+4,uvjet:()=>a.k>.15&&!Z.nocz[d.id]&&!X.prisila&&a.s.st!=='bijeg',akcija:()=>{a.s.v=0;a.s.stoji=1;return zapis(d,a.s.obj,c=>c.copy(a.s.pos).setY(a.s.pos.y+(d.id==='koj'?.55:d.id==='korz'?.38:.12))).finally(()=>{a.s.stoji=0;});}});}
  if(bat)bat.tk=w.tocka({pos:bat.c,r:bat.d.r,dy:3.6,ikona:'nota',naziv:'Nešto leti oko svjetla',radnja:'Osluškuj',vidi:16,uvjet:()=>O.on&&!Z.nocz.sism&&!X.prisila&&w.mod==='hod',akcija:async()=>{const cvrk=setInterval(()=>{for(let i=0;i<5;i++)zvuk.ton(2600-60*i,i*.075,.045,.05,'sine',1350);},620);bat.drzi=bat.L[0].p.clone();try{await zapis(bat.d,null,c=>c.copy(bat.L[0].p));}finally{clearInterval(cvrk);bat.drzi=null;}}});
  /** koliko svjetiljka obasjava točku */const sj=(x,y,z)=>{const p=U.uLampP.value,s=U.uLampS.value;if(p.w<.05)return 0;pribl.set(x-p.x,y-p.y,z-p.z);const d=pribl.length();return smooth(s.w-.03,s.w+.05,pribl.dot(Tt.set(s.x,s.y,s.z))/d)*p.w*smooth(34,9,d);};Tt=new V();
  let uv0=false,glT=20,prvi=!Z.nocU;const O={L,A,bat,on:false,
    tick(dt){const nn=D.noc,on=nn>.45,P=w.igrac;if(w.prikaz.alt)return;if(on!==O.on){O.on=on;for(const a of A){a.s.obj.visible=on;a.s.st='pase';a.s.sluti=0;}if(bat)for(const b of bat.L)b.o.obj.visible=on&&w.mod==='hod';if(!on)for(const h of L){h.k=0;if(h.sp)h.sp.material.opacity=0;}}
      for(const h of L){if(h.nema)continue;h.e=Math.hypot(h.x-P.pos.x,h.z-P.pos.z);h.o.visible=h.e<42;}
      if(!on)return;const uv=U.uUV.value;
      if(prvi&&!w.zauzet&&!X.prisila&&!w._ak){prvi=false;Z.nocU=1;st.spremi();D.gumb.classList.add('puls');usput(w,[{t:'Mrak je! Upali ljubičasto UV svjetlo. Kosti pod njim zasvijetle!'}],{k:'noc'});setTimeout(()=>D.gumb.classList.remove('puls'),14000);}
      if(D.uv&&!uv0){uv0=true;if(!Z.nocV){Z.nocV=1;st.spremi();w.obavijest('UV svjetlo radi!','Plavkasto je kost. Obični kamen ostaje taman. Zeleno ne diraj!','oko',{k:'noc',traje:8});}}
      for(const h of L){if(!h.boja||h.nema)continue;if(h.lazno>0)h.lazno-=dt;const k=h.e<30&&uv>.1&&!(h.lazno>0)?sj(h.x,h.o.position.y,h.z):0;h.k=damp(h.k,k,8,dt);h.sp.material.opacity=h.k*(.55+.12*Math.sin(U.uTime.value*3+h.x));}
      const buka=smooth(1.0,4.6,P.v||0)*(w.mod==='vozilo'?1.6:1);
      for(const a of A){const s=a.s,d=a.d,e=Math.hypot(s.pos.x-P.pos.x,s.pos.z-P.pos.z);a.e=e;
        /* zalutale se vrate u blizinu, ali nikad pred očima */if(e>95&&!a.skor){for(let n=0;n<12;n++){const q=Math.random()*6.28,x=P.pos.x+Math.cos(q)*42,z=P.pos.z+Math.sin(q)*42;if(dobro(x,z,0)){s.pos.set(x,t.y(x,z),z);s.dom=[x,z];s.c=null;break;}}}
        if(!s.stoji&&!w.zauzet){if(a.skor){s.ljut=damp(s.ljut||0,e<1.7?1:0,4,dt);if(s.ljut>.5)s.v=damp(s.v,0,8,dt);a.ub-=dt;if(e<.62&&a.ub<0&&w.mod==='hod'){a.ub=6;X.sn.pada(1,{razlog:'Škorpion te ubo u cipelu!',tekst:'Zeleni sjaj zaobiđi. Gledaj gdje staješ.'});}}else if(s.slusaj(P.pos,d.spor?buka*.4:buka*.85,dt)&&e<12)zvuk.sum(0,.15,.06,2400,.8);}
        if(a.skor){const k0=s.ljut>.5||s.stoji;if(!k0)s.v=Math.min(s.v,.35);if(k0){s.t+=dt;s.o.tick(s,dt);}else s.tick(dt);}else if(s.stoji||w.zauzet){s.v=0;s.t+=dt;s.o.tick(s,dt);}else s.tick(dt);
        const k=e<36?sj(s.pos.x,s.pos.y+.15,s.pos.z):0;a.k=damp(a.k||0,a.skor?(uv>.1?k:0):k*(D.nacin==='bijela'||w.mod==='vozilo'?1:.5),8,dt);if(a.sp){a.sp.position.copy(s.pos).y+=.06;a.sp.material.opacity=a.k*.34;}if(a.o){/* oči sjaje samo kad gleda prema tebi */const ug=Math.cos(s.yaw+s.o.g.rotation.y-Math.atan2(-(P.pos.z-s.pos.z),P.pos.x-s.pos.x));const bz=smooth(1.6,4.5,s.pos.distanceTo(w.prikaz.cam.position));for(const h of a.o)h.material.opacity=a.k*smooth(-.1,.5,ug)*(.18+.77*bz);}}
      if(bat&&w.mod==='hod'){const v=D.vatra,nv=v&&Math.hypot(v.x-P.pos.x,v.z-P.pos.z)<26,cx=nv?v.x:P.pos.x,cz=nv?v.z:P.pos.z;bat.c.x=damp(bat.c.x,cx,1.2,dt);bat.c.z=damp(bat.c.z,cz,1.2,dt);bat.c.y=t.y(bat.c.x,bat.c.z);for(const b of bat.L){b.z.t+=dt;b.a+=dt*b.w*(1+.4*Math.sin(b.z.t*1.7));if(bat.drzi&&b===bat.L[0]){b.p.set(bat.drzi.x,bat.drzi.y+.07*Math.sin(b.z.t*4),bat.drzi.z);b.o.obj.position.copy(b.p);b.o.obj.rotation.set(.1,b.smj??=b.o.obj.rotation.y,.12,'YXZ');b.o.tick(b.z,dt*.6);continue;}const R=b.R*(1+.35*Math.sin(b.z.t*.9+b.R)),x=bat.c.x+Math.cos(b.a)*R,z=bat.c.z+Math.sin(b.a)*R,y=bat.c.y+b.h+.6*Math.sin(b.z.t*2.3+b.R);b.o.obj.rotation.set(.5*Math.sin(b.z.t*2),-Math.atan2(z-b.p.z,x-b.p.x),0,'YXZ');b.p.set(x,y,z);b.o.obj.position.copy(b.p);b.o.obj.visible=true;b.o.tick(b.z,dt);}}else if(bat)for(const b of bat.L)b.o.obj.visible=false;
      if(ZV.some(q=>q.glas)&&(glT-=dt)<0&&!w.zauzet){glT=38+Math.random()*40;for(const[t0,f,g,d]of[[0,420,760,.5],[.45,760,690,1.3],[1.9,560,820,.4],[2.25,820,600,1.5]])zvuk.ton(f,t0,d,.035,'triangle',g);}},
    dispose(){G.removeFromParent();tex.dispose();}};O.on=!(D.noc>.45);return O;}
