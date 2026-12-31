// Gobi prije 75 milijuna godina očima životinja: lov u sumrak, čuvanje mladunaca i krila nad jajima.
import {THREE,damp,smooth,lerp} from '../jezgra.js';
import {zvuk} from '../zvuk.js';
import {usput} from '../usput.js';
import {stvori,Lutanje} from '../bica.js';
import {Sitna} from '../sitnez.js';
import {izborZivotinje,uloga,mjerac,prah,zivi} from '../zivot.js';
import {okolis,oluja,GN,sHumkom} from './gobi.js';
const V=THREE.Vector3,dalje=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const DAN={sunDir:[.45,.52,-.5],sunI:3.4,sunCol:'#ffe6b8',hemiSky:'#c3d8e4',hemiGround:'#c08c5c',hemiI:1,fog:'#ecdcc0',fogD:.0065,fogSun:'#ffe0a4',exposure:.98,sky:{top:'#4387b8',mid:'#9cc7d8',hor:'#f0e2c4',clouds:.5,cloudCol:'#fff6e2'}};
const SUMRAK={sunDir:[-.78,.20,-.5],sunI:2.5,sunCol:'#ff9d5c',hemiSky:'#8f9cd0',hemiGround:'#8a5a58',hemiI:1.15,fog:'#c98f84',fogD:.0085,fogSun:'#ffb070',exposure:1.02,sky:{top:'#2c3a78',mid:'#8d6f9c',hor:'#f5a56c',clouds:.55,cloudCol:'#f7a98a'}};
/** slobodno mjesto u prstenu oko točke */
const nadji=(X,cx,cz,a,b)=>{const rb=X.D.rub;for(let i=0;i<60;i++){const k=X.r()*6.28,q=a+X.r()*(b-a),x=cx+Math.cos(k)*q,z=cz+Math.sin(k)*q;if(X.slob(x,z)&&rb.d(x,z)<-4)return[x,z];}return[cx,cz];};

/* ---------- velociraptor: večera u sumrak ---------- */
const lov={vrsta:'velociraptor',naslov:'Večera u sumrak',nebo:SUMRAK,zad:'Ulovi tri zalogaja',okolis,async igra(X){const{w,S,r}=X,CILJ=3,[x0,z0]=nadji(X,-14,8,0,5),q=await uloga(w,X,'velociraptor',{x:x0,z:z0,yaw:.5,brzina:2.3,dT:3.7,h:.6}),P=w.igrac;
  const moze=(x,z)=>X.slob(x,z)&&X.D.rub.d(x,z)<-4,m=mjerac(w),L=[];let glad=1,ulov=0,pobj=0,skok=false,kr=false,T=0,poc=false,tih=0;
  const novi=(a,b)=>{const[x,z]=nadji(X,P.pos.x,P.pos.z,a,b),i=X._ns=(X._ns||0)+1,s=new Sitna(i%2?'sisavac':'guster',{teren:X.t,x,z,s:i%2?1.5:1.6,moze,sjeme:i}),o={s,ime:i%2?'Mali sisavac':'Gušter'};S.add(s.obj);o.tk=w.tocka({pos:s.pos,r:3.3,dy:.75,ikona:'sapa',vidi:15,radnja:'Skoči!',naziv:()=>s.st==='bijeg'?'Bježi!':s.sluti>.55?'Čuje te! Stani!':s.sluti>.2?'Osluškuje…':o.ime,uvjet:()=>!skok&&!kr&&!o.van,akcija:()=>napad(o)});L.push(o);return o;};
  novi(9,12);for(let i=0;i<5;i++)novi(14,34);
  /* miris: niz sitnih oblačića vodi od njuške prema plijenu */const mT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(190,255,190,.95)');g.addColorStop(.4,'rgba(130,240,170,.45)');g.addColorStop(1,'rgba(110,230,170,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})(),MI=Array.from({length:16},(_,i)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:mT,transparent:true,depthWrite:false,opacity:0}));o.scale.setScalar(.4);S.add(o);return{o,u:i/16};});
  const napad=async o=>{skok=true;zvuk.sum(0,.18,.12,900,.7);const d0=dalje(P.pos,o.s.pos),t=.26+d0*.05,vo=o.s.st==='bijeg'?o.s.v*.55:0,tx=o.s.pos.x+Math.cos(o.s.yaw)*vo*t,tz=o.s.pos.z-Math.sin(o.s.yaw)*vo*t;await q.skoci(tx,tz,t,.7);prah(X,P.pos.x,P.pos.z);zvuk.kucni?.();if(dalje(P.pos,o.s.pos)<1.05){o.van=true;P.pos.x=o.s.pos.x-Math.cos(P.yaw)*.45;P.pos.z=o.s.pos.z+Math.sin(P.yaw)*.45;o.s.v=0;q._drzi=1;/* pritisne plijen pandžom i maše krilima */await w.kroz(1.15,k=>{P.v=0;q.sjed=.34+.16*Math.sin(k*44);q.jawT=k>.6?1:.3;});q.sjed=0;q.jawT=0;q._drzi=0;S.remove(o.s.obj);w.makni(o.tk);L.splice(L.indexOf(o),1);ulov++;glad=Math.min(1,glad+.42);zvuk.tocno();
      if(ulov===1)usput(w,['Pandžom je držao plijen, a krilima mahao da ne izgubi ravnotežu.'],{k:'z1'});if(ulov===2)usput(w,['Oči su mu bile građene za slabo svjetlo. Vjerojatno je lovio u sumrak.'],{k:'z2'});
      if(ulov>=CILJ)return kraj();novi(16,30);}
    else{zvuk.netocno();if(o.s.st!=='bijeg'){o.s.st='bijeg';o.s.bj=2.7;o.s.kut=Math.atan2(o.s.pos.z-P.pos.z,o.s.pos.x-P.pos.x);pobj++;}}
    skok=false;};
  const kraj=()=>{if(kr)return;kr=true;const med=ulov>=CILJ?(pobj<=2?3:2):ulov?1:0;setTimeout(()=>{if(!w.gotovo)X.kraj(med,ulov>=CILJ?`Sit! Pobjeglo ih je ${pobj}.`:`Ulov: ${ulov} od ${CILJ}`,med===3?'Lovac kojega nitko ne čuje.':ulov>=CILJ?'Za zlato: neka pobjegnu najviše dva.':'Lagano gurni palicu za tihi hod. Kad osluškuje, stani!');},900);};
  X._L=L;X._st=()=>({ulov,pobj,glad,skok});
  return{q,dispose:()=>m.makni(),pocetak(){poc=true;usput(w,['Ti si velociraptor i gladan si! Miris vodi do plijena.','Lagano gurni palicu i prikradi se. Kad te čuje, stani!'],{k:'z0'});},
    tick(dt){T+=dt;if(q._drzi)P.v=0;q.vodi(dt);const v=P.v,buka=smooth(1.2,4.6,v);tih=damp(tih,buka,5,dt);let bl=null,bd=99;for(const o of L){if(!o.van){if(poc&&!skok&&!kr&&!w.zauzet&&o.s.slusaj(P.pos,tih,dt)){pobj++;zvuk.ton(1500,.05,.05);}o.s.tick(dt);const d=dalje(P.pos,o.s.pos);if(d<bd){bd=d;bl=o;}}}q.gledaj?.(bl&&bd<12?{x:bl.s.pos.x,y:bl.s.pos.y+.2,z:bl.s.pos.z}:null);
      if(poc&&!w.zauzet&&!kr&&!skok){glad-=dt/85;if(glad<=0){glad=0;kraj();}}
      MI.forEach((e,i)=>{e.u+=dt*.24;if(e.u>=1)e.u-=1;if(!bl||bd<4){e.o.material.opacity=damp(e.o.material.opacity,0,4,dt);return;}const n=Math.min(bd,11),u=.9+e.u*(n-1),a=Math.atan2(bl.s.pos.z-P.pos.z,bl.s.pos.x-P.pos.x),s=Math.sin(e.u*7+T*1.6+i)*.35,x=P.pos.x+Math.cos(a)*u-Math.sin(a)*s,z=P.pos.z+Math.sin(a)*u+Math.cos(a)*s;e.o.position.set(x,X.t.y(x,z)+.35+.14*Math.sin(T*2+i*2),z);e.o.material.opacity=.85*Math.sin(Math.PI*e.u);});
      const sl=bl&&bd<15?bl.s.sluti:0;m.pisi(`Ulov ${ulov}/${CILJ} · ${glad<.3?'Jako si gladan!':tih>.45?'Preglasno trčiš!':'Glad'}`,glad,glad<.3||tih>.45&&bd<14);zvuk.napetost(kr?0:.15+.6*sl);}};}};

/* ---------- protoceratops: čuvaj mladunce ---------- */
const cuvaj={vrsta:'protoceratops',naslov:'Čuvaj mladunce!',zad:'Ostani uz mladunce',nebo:DAN,okolis,async igra(X){const{w,S,r,t}=X;const[cx,cz]=nadji(X,-20,-6,0,8),q=await uloga(w,X,'protoceratops',{x:cx,z:cz,yaw:.6,brzina:2.35,dT:4.8,h:.75}),P=w.igrac,m=mjerac(w),TR=70;let ost=TR,kr=false,poc=false,skok=false,odb=0,f1=false,f2=false;
  const ML=[];for(let i=0;i<4;i++){const a=i*1.57+.4,z=await stvori('protoceratops',{scale:.36,teren:t});z.pos.set(cx+Math.cos(a)*2.4,0,cz+Math.sin(a)*2.4);z.yaw=r()*6;S.add(z.obj);ML.push({z,l:new Lutanje(z,{cx,cz,r:5.5,v:.55,pauza:[1.5,5],rnd:r})});}
  const VL=[];for(let i=0;i<2;i++){const z=await stvori('velociraptor',{teren:t}),a=2+i*3;z.pos.set(cx+Math.cos(a)*19,0,cz+Math.sin(a)*19);S.add(z.obj);const o={z,st:'krug',t:i?16:3.5,kut:a,sm:i?-1:1,cilj:null};o.tk=w.tocka({pos:z.pos,r:5.2,dy:1.35,ikona:'oprez',vidi:70,naziv:()=>o.st==='napad'?'Napada!':'Velociraptor',radnja:'Nasrni!',uvjet:()=>!skok&&!kr&&o.st!=='bijeg',akcija:()=>nasrni(o)});VL.push(o);}
  const zivi_=()=>ML.filter(b=>!b.van),odbij=(o,j)=>{o.st='bijeg';o.t=j;o.kut=Math.atan2(o.z.pos.z-P.pos.z,o.z.pos.x-P.pos.x);o.z.jawT=1;odb++;zvuk.dubok(.7,170);prah(X,o.z.pos.x,o.z.pos.z);};
  const nasrni=async o=>{skok=true;zvuk.dubok(.8,95);const d=dalje(P.pos,o.z.pos),k=Math.min(d+.4,5)/Math.max(d,.1);const tx=lerp(P.pos.x,o.z.pos.x,k),tz=lerp(P.pos.z,o.z.pos.z,k);let pog=false;w.anim.push(()=>{if(!pog&&o.st!=='bijeg'&&dalje(P.pos,o.z.pos)<1.9){pog=true;odbij(o,4.2);}return!skok;});await q.skoci(tx,tz,.38,.10);if(!pog)zvuk.netocno();await w.cekaj(.25);skok=false;};
  const kraj=()=>{if(kr)return;kr=true;const n=zivi_().length,med=n===4?3:n===3?2:n?1:0;VL.forEach(o=>{o.st='bijeg';o.t=99;o.kut=Math.atan2(o.z.pos.z-P.pos.z,o.z.pos.x-P.pos.x);});setTimeout(()=>{if(!w.gotovo)X.kraj(med,`Uz tebe ostalo: ${n} od 4`,med===3?`Nitko im nije mogao prići. Napada odbijeno: ${odb}.`:'Stani između raptora i mladunaca. Kad je blizu, nasrni!');},900);};
  X._M=ML;X._V=VL;X._st=()=>({n:zivi_().length,odb,ost});
  return{q,dispose:()=>m.makni(),pocetak(){poc=true;usput(w,['Sad si protoceratops, a ovo su mladunci. Velociraptori vrebaju!','Stani između njih i mladunaca. Kad je raptor blizu, nasrni!'],{k:'p0'});},
    tick(dt){q.vodi(dt);if(poc&&!kr&&!w.zauzet)ost-=dt;if(ost<48&&!f1){f1=true;usput(w,['Kljun mu je bio oštar kao škare. Velociraptor je pred njim morao paziti!'],{k:'p1'});}if(ost<24&&!f2){f2=true;usput(w,['U jednom gnijezdu našli su 15 mladunaca. Možda su ih roditelji čuvali.'],{k:'p2'});}if(ost<=0)kraj();
      const nap=VL.find(o=>o.st==='napad');
      for(const b of ML){if(b.van)continue;const z=b.z;/* uplašen mladunac trči roditelju */if(nap){b.l.c=new V(P.pos.x-Math.cos(P.yaw)*1.4+(ML.indexOf(b)-1.5)*.5,0,P.pos.z+Math.sin(P.yaw)*1.4);b.l.p=0;b.l.vb=dalje(z.pos,P.pos)<1.9?.1:1.35;z.grazeT=0;}else{b.l.vb=.55;b.l.cx=damp(b.l.cx,P.pos.x,.12,dt);b.l.cz=damp(b.l.cz,P.pos.z,.12,dt);}b.l.tick(dt);z.tick(dt);}
      for(const o of VL){const z=o.z,L=zivi_();o.t-=dt;if(o.st==='bijeg'){z.skreni({x:z.pos.x+Math.cos(o.kut)*8,z:z.pos.z+Math.sin(o.kut)*8},dt,4,5);z.v=damp(z.v,dalje(z.pos,P.pos)>26?0:6.2,5,dt);if(o.t<0){o.st='krug';o.t=3+r()*4;z.jawT=0;o.kut=Math.atan2(z.pos.z-P.pos.z,z.pos.x-P.pos.x);}}
        else if(o.st==='krug'){o.kut+=o.sm*.16*dt;const R=15,c={x:P.pos.x+Math.cos(o.kut)*R,z:P.pos.z+Math.sin(o.kut)*R},d=Math.hypot(c.x-z.pos.x,c.z-z.pos.z);z.skreni(c,dt,3,2.4);z.v=damp(z.v,d<1.5?1.2:d>8?4.6:2.4,3,dt);if(poc&&!kr&&!w.zauzet&&o.t<0&&L.length&&(!nap||ost<38)){o.st='napad';z.jawT=.6;let n=99;for(const b of L){const e=dalje(b.z.pos,z.pos);if(e<n){n=e;o.cilj=b;}}zvuk.ton(1250,.12,.10);setTimeout(()=>zvuk.ton(1650,.16,.10),110);}}
        else{if(o.cilj?.van)o.cilj=L[0];if(!o.cilj){o.st='krug';o.t=4;}else{const b=o.cilj.z,d=dalje(b.pos,z.pos);z.skreni(b.pos,dt,4,4);z.v=damp(z.v,d>7?3.4:4.3,3,dt);if(!skok&&dalje(P.pos,z.pos)<1.45)odbij(o,3.2);else if(d<.8&&!w.zauzet){o.cilj.van=true;b.obj.visible=false;prah(X,b.pos.x,b.pos.z,'#d9b27c',12);zvuk.netocno();w.obavijest('Jedan mladunac je pobjegao!',`Uz tebe ih je još ${zivi_().length}.`,'oprez',{k:'ml',traje:2600});o.cilj=null;o.st='bijeg';o.t=4;o.kut=Math.atan2(z.pos.z-P.pos.z,z.pos.x-P.pos.x);if(!zivi_().length)kraj();}}}
        z.tick(dt);}
      const bl=VL.filter(o=>o.st==='napad').sort((a,b)=>dalje(a.z.pos,P.pos)-dalje(b.z.pos,P.pos))[0];q.gledaj?.(bl?{x:bl.z.pos.x,y:bl.z.pos.y+.5,z:bl.z.pos.z}:null);const st=bl?'n':'m';if(X._cs!==st){X._cs=st;w.zadatak(bl?'Obrani mladunce!':'Ostani uz mladunce',bl?bl.tk:null);}
      m.pisi(`Mladunci ${zivi_().length}/4 · ${bl?'Napada!':Math.ceil(Math.max(0,ost))+' s'}`,ost/TR,!!bl);zvuk.napetost(kr?0:bl?.85:.25);}};}};

/* ---------- citipati: krila nad jajima ---------- */
const krila={vrsta:'citipati',naslov:'Krila nad jajima',zad:'Potjeraj kradljivce od gnijezda',nebo:DAN,okolis,async igra(X){const{w,S,r,t}=X,q=await uloga(w,X,'citipati',{x:GN[0]+3.2,z:GN[1]+2,yaw:2.6,brzina:2.7,dT:4.9,h:1,teren:sHumkom(t)}),P=w.igrac,m=mjerac(w),TR=78,UDARI=[13,35,57],DU=6.5,OL=oluja(X),G=new V(GN[0],t.y(...GN),GN[1]);let T=0,jaja=26,kr=false,poc=false,sjedi=0,sj=0,ot=0,k=0,lt=4,f1=false,f2=false,js='';const LO=[];
  w.tocka({pos:G,r:2.6,dy:1.7,ikona:'stit',naziv:'Tvoje gnijezdo',radnja:'Raširi krila!',vidi:60,uvjet:()=>!sjedi&&!kr,akcija:()=>{sjedi=.01;zvuk.sum(0,.3,.14,500,.8);}});
  const gubi=n=>{jaja=Math.max(0,jaja-n);if(X.jaja)X.jaja.count=jaja;zvuk.netocno();};
  const lopov=()=>{let x=0,z=0;for(let i=0;i<20;i++){const a=r()*6.28;x=GN[0]+Math.cos(a)*13;z=GN[1]+Math.sin(a)*13;if(t.y(x,z)>.3)break;}const i=X._nl=(X._nl||0)+1,s=new Sitna(i%2?'guster':'sisavac',{teren:t,x,z,s:i%2?2.1:1.7,moze:()=>true,sjeme:i+40}),o={s,t:0};s.st='krade';S.add(s.obj);o.tk=w.tocka({pos:s.pos,r:0,dy:.8,ikona:'oprez',vidi:40,naziv:()=>o.jaje?'Uzeo je jaje!':s.st==='bijeg'?'Bježi!':'Kradljivac jaja'});LO.push(o);zvuk.ton(980,.07,.07);};
  const kraj=()=>{if(kr)return;kr=true;OL.jac(0);const n=26-jaja,med=!jaja?0:n<=1?3:n<=5?2:1;setTimeout(()=>{if(!w.gotovo)X.kraj(med,`Sačuvano jaja: ${jaja} od 26`,med===3?'Najbolji roditelj u cijelom Gobiju!':'U oluji sjedni i raširi krila. Čim prođe, potjeraj kradljivce.');},900);};
  X._LO=LO;X._st=()=>({jaja,T,sjedi,k});
  return{q,dispose:()=>{m.makni();OL.kraj();},pocetak(){poc=true;usput(w,['Ti si citipati, a ovo su tvoja jaja. Potjeraj svakoga tko im priđe!','Kad stigne oluja, sjedni na gnijezdo i raširi krila.'],{k:'c0'});},
    tick(dt){if(poc&&!kr&&!w.zauzet)T+=dt;const u=UDARI.find(a=>T>a-3.2&&T<a+DU),pr=u!==undefined&&T<u,vj=u!==undefined&&T>=u;k=damp(k,vj?1:pr?.35:0,vj?2.2:1.4,dt);OL.jac(k);OL.tick(dt);
      if(sjedi){sjedi+=dt;P.v=0;P.pos.x=damp(P.pos.x,GN[0]-Math.cos(P.yaw)*.24,6,dt);P.pos.z=damp(P.pos.z,GN[1]+Math.sin(P.yaw)*.24,6,dt);if(sjedi>.7&&w.unos.move.l>.45&&!w.zauzet)sjedi=0;}
      sj=damp(sj,sjedi?1:0,sjedi?5:7,dt);q.sjed=sj;q.vodi(dt);
      /* nepokrivena jaja u oluji zatrpava pijesak */if(vj&&k>.6&&sj<.6&&!kr){ot+=dt;if(ot>.9){ot=0;gubi(1);prah(X,GN[0],GN[1],'#e2b27a',6);}}
      lt-=dt;if(poc&&!kr&&!w.zauzet&&lt<0&&!vj&&!pr&&LO.length<(T>30?3:2)){lt=T>30?3.2:4.6;lopov();}
      for(const o of[...LO]){const s=o.s,d=dalje(P.pos,s.pos),e=dalje(G,s.pos);if(s.st==='krade'){if(vj)s.v=damp(s.v,0,8,dt);else if(e>.95)s.prema(GN[0],GN[1],2.1,dt);else{s.v=damp(s.v,0,10,dt);o.t+=dt;if(o.t>.8&&!kr){o.jaje=1;gubi(1);tjeraj(o,G);}}if(d<(sj>.4?.8:2.3)&&!vj)tjeraj(o,P.pos,1);}
        s.tick(dt);if(s.st==='pase'||e>24){S.remove(s.obj);w.makni(o.tk);LO.splice(LO.indexOf(o),1);}}
      function tjeraj(o,od,ti){o.s.st='bijeg';o.s.bj=3.2;o.s.kut=Math.atan2(o.s.pos.z-od.z,o.s.pos.x-od.x);if(ti){q.jawT=1;w.cekaj(.5).then(()=>{q.jawT=0;});zvuk.dubok(.5,230);}}
      if(T>21&&!f1){f1=true;usput(w,['Baš u toj pozi našli su citipatija: na gnijezdu, s krilima preko jaja.'],{k:'c1'});}if(T>43&&!f2){f2=true;usput(w,['Ne zna se je li na jajima sjedila mama ili tata.'],{k:'c2'});}if(T>=TR||!jaja)kraj();
      const js2=pr?'pr':vj?'vj':'';if(js!==js2){js=js2;w.zadatak(pr?'Oluja stiže! Na gnijezdo!':vj?'Drži krila raširena!':'Potjeraj kradljivce od gnijezda',null);if(pr)zvuk.tutanj?.(.6);}
      const bliz=LO.some(o=>o.s.st==='krade'&&dalje(G,o.s.pos)<6);m.pisi(`Jaja ${jaja} · ${pr||vj?'Oluja!':Math.ceil(Math.max(0,TR-T))+' s'}`,1-T/TR,pr||vj&&sj<.6||bliz);zvuk.napetost(kr?0:vj?.7:bliz?.6:.2);}};}};

export const ZIVOTI={velociraptor:lov,protoceratops:cuvaj,citipati:krila};
export async function odaberi(X){const{w,K,M,Z}=X;w.zamrzni(true);const id=await izborZivotinje(w,Z,[['velociraptor','Večera u sumrak'],['protoceratops','Čuvaj mladunce!'],['citipati','Krila nad jajima']]);w.zamrzni(false);if(id&&!w.gotovo)await zivi(w,K,M,ZIVOTI[id]);}
