// Nepoznati trag: svaki put nova staza. Prepoznaj životinju, izmjeri, izračunaj, zaključi. Težina raste s vještinom.
import {THREE,rng} from './jezgra.js';
import {TragPloca} from './trag.js';
import {mjeri,STROGO} from './mjerenje.js';
import {racun} from './eksp-zajednicko.js';
import {brzinaIzKoraka} from './racunica.js';
import {stupanj} from './rast.js';
import {el} from './ikone.js';
import {dijalog,h,br} from './ui.js';
import {zvuk} from './zvuk.js';
const TKO={teropod:{n:'Teropod',t:'Uski, šiljasti prsti: mesožder na dvije noge.',s:'Pogledaj vrhove prstiju: jesu li šiljasti ili zaobljeni?'},ornitopod:{n:'Ornitopod',t:'Kratki, zaobljeni prsti: biljojed poput Edmontosaura.',s:'Pogledaj petu i vrhove prstiju. Je li otisak uzak ili širok?'},sauropod:{n:'Sauropod',t:'Velik krug, a ispred njega polumjesec prednje noge: hodao je na sve četiri.',s:'Koliko nogu ostavlja trag? Traži manji otisak ispred velikog.'}};
/* vidljiva duljina otiska u odnosu na zadanu, izmjerena na samom obliku */
const SAU=.728,VID={teropod:.976,ornitopod:.968};
export function staza(s,r=Math.random){const ko=(a,b)=>a+r()*(b-a),L0=s<2?['teropod','sauropod']:['teropod','ornitopod','sauropod'],tip=L0[r()*L0.length|0];
  let L=tip==='sauropod'?ko(.58,.86):tip==='teropod'?ko(.2,s<2?.4:.5):ko(.26,.5);L=Math.round(L*100)/100;const kuk=4*L;
  const n=tip==='sauropod'?0:s<2?0:r()<.45?0:r()<.6?1:2;let q=n===0?ko(1.15,1.75):n===1?ko(2.2,2.7):ko(3.1,3.7);let SL=q*kuk;if(SL>4.4){SL=ko(2.6,4.4);q=SL/kuk;}
  const prom=s>=4?[0,1,-1][r()*3|0]:0,ras=prom?.34:0,Q=q<2?0:q<2.9?1:2;const kor=[];let x=0;const uk=Math.min(11,Math.ceil(10.8/(SL/2)));for(let i=0;i<uk;i++){kor.push(x);x+=SL/2*(1+prom*ras*(i/(uk-2)-.5)*(uk>3?1:0));}
  const sr=x-SL/2,off=-sr/2,smj=(r()-.5)*.16,O=[];kor.forEach((d,i)=>{const lr=i%2?1:-1,sir=tip==='sauropod'?.42*L/SAU:.4*L+.04,px=off+d,pz=lr*sir+px*smj;const a=-Math.atan(smj)+lr*(tip==='sauropod'?-.12:-.05);if(px<-5.95||px>5.95)return;O.push({tip:tip==='teropod'?'troprsti':tip,L:L/(VID[tip]||1),k:L/SAU,x:px,z:pz,a,d:Math.min(.085,.022+L*.075),i,glavni:1});if(tip==='sauropod')O.push({tip:'ruka',k:L/SAU,x:px+.62*L/SAU,z:pz-lr*.02,a,d:.045,ruka:1});});
  const G=O.filter(o=>!o.ruka);let bez=null;if(s>=3&&G.length>=6){bez=G[2+(r()*(G.length-4)|0)];bez.slabo=1;if(tip==='sauropod'){const u=O[O.indexOf(bez)+1];if(u?.ruka)u.slabo=1;}}
  return{tip,L,kuk,O,G,bez,prom,Q,s};}
export async function pokreni(w){const st=w.app.st,Z=st.koraci('lab'),s=stupanj(st.d.vjestine.tragovi),T=staza(s),p=w.prikaz,uspr=p.cam.aspect<1;Z.tragova=(Z.tragova||0);
  const pl=new TragPloca({W:13,D:6.5,tragovi:T.O});pl.ocistiSve();pl.mesh.position.y=.2;p.scene.add(pl.mesh);const tlo=new THREE.Mesh(new THREE.PlaneGeometry(90,90).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#7d6a45',roughness:1}));tlo.receiveShadow=true;p.scene.add(tlo);
  const V=(x,z)=>new THREE.Vector3(x,.2,z),gore=new THREE.Vector3(0,0,-1),ravnina=new THREE.Plane(new THREE.Vector3(0,1,0),-.2);
  /* kamera gleda ravno dolje; dx,dz su veličina onoga što mora stati u kadar, a ploča s tekstom zauzima donji dio */
  const gledaj=(x,z,dx,dz,t)=>{const f=Math.tan(p.cam.fov*Math.PI/360),a=p.cam.aspect,W=p.canvas.clientWidth,H=p.canvas.clientHeight,strana=H<=480,u=strana?.6:.92,v=strana?.8:.56;const y=Math.max(dz/2/(f*v),dx/2/(f*a*u)),sx=strana?y*f*a*(1-u)*.96:0,sz=strana?0:y*f*(1-v)*.72;return w.kadar(V(x+sx,z+sz).add(new THREE.Vector3(0,y,.001)),V(x+sx,z+sz),gore,t);};
  w.zauzet=true;const cijela=()=>gledaj(0,0,uspr?9.5:12.4,uspr?5:4.4);await cijela();
  if(!Z.tragova)await w.govor([{t:'Netko nam je poslao ovu ploču s terena. Čiji su otisci? To je tvoj posao!'},{t:'Svaki put stigne druga ploča, sve teža.',gumb:'Počinjem'}]);
  // 1. tko?
  const o=T.G[Math.min(T.G.length-1,T.G.length>>1)]===T.bez?T.G[(T.G.length>>1)-1]:T.G[T.G.length>>1];await gledaj(o.x,o.z,T.L*(T.tip==='sauropod'?2.6:2),T.L*1.7);
  const prvi=await new Promise(res=>{let puta=0;const k=el('div','trag-p');k.append(el('h3','','Tko je ostavio ovaj trag?'));const red=el('div','trag-o'),m=el('p','trag-m','');m.setAttribute('role','status');for(const id of Object.keys(TKO)){const b=el('button','gumb',TKO[id].n);b.onclick=()=>{puta++;if(id===T.tip){zvuk.tocno();red.remove();m.textContent=TKO[id].t;const d=el('button','gumb glavni','Mjerim');d.onclick=()=>{k.remove();res(puta===1);};k.append(d);d.focus();}else{zvuk.netocno();b.disabled=true;m.textContent=TKO[T.tip].s;}};red.append(b);}k.append(red,m);w.ui.append(k);w._trag={tip:T.tip,T,kraj(){k.remove();res(true);}};});
  // 2. mjerenje
  const c=Math.cos(o.a),sn=Math.sin(o.a);w._mj=[V(o.x-.5*T.L*c,o.z+.5*T.L*sn),V(o.x+.5*T.L*c,o.z-.5*T.L*sn)];
  await gledaj(o.x,o.z,T.L*2.2,T.L*1.7);const dL=await mjeri(w.ui,p.cam,ravnina,{a:V(o.x-T.L*.5,o.z+T.L*.72),b:V(o.x+T.L*.1,o.z+T.L*.72),cilj:T.L*100,tol:.11,naslov:'Duljina otiska',uputa:T.tip==='sauropod'?'Od stražnjeg ruba do vrha prstiju velikog otiska.':'Od pete do vrha srednjeg prsta.',savjet:'Mjeri od stražnjeg do prednjeg ruba udubljenja.'});let tocno=STROGO.zadnje<.03?1:0;zvuk.tocno();
  const par=i=>[T.G[i],T.G[i+2]],mjeriKorak=async(i,naslov)=>{const[a,b]=par(i),S=Math.hypot(b.x-a.x,b.z-a.z);w._mj=[V(a.x,a.z),V(b.x,b.z)];await gledaj((a.x+b.x)/2,(a.z+b.z)/2,S+T.L*2.2,Math.max(1.3,T.L*3.4));await mjeri(w.ui,p.cam,ravnina,{a:V(a.x+S*.15,a.z+T.L*1.3+.2),b:V(a.x+S*.5,a.z+T.L*1.3+.2),cilj:S*100,tol:.055,naslov,uputa:T.bez&&i<=T.G.indexOf(T.bez)&&i+2>=T.G.indexOf(T.bez)?'Isto mjesto na dva otiska iste noge. Pazi, jedan je otisak gotovo nestao.':'Isto mjesto na dva otiska iste noge. Jedan otisak preskoči.',savjet:'Preskoči li tvoja vrpca točno jedan otisak?'});if(STROGO.zadnje<.03)tocno++;zvuk.tocno();return S;};
  const nema=i=>par(i).includes(T.bez);let i0=T.prom?0:Math.max(0,(T.G.length>>1)-1);while(i0+2<T.G.length&&nema(i0))i0++;if(i0+2>=T.G.length)i0=0;let S=await mjeriKorak(i0,T.prom?'Prvi dvostruki korak':'Dvostruki korak'),S2=null;if(T.prom||s>=4){let i1=T.G.length-3;while(i1>i0&&nema(i1))i1--;if(i1>i0)S2=await mjeriKorak(i1,'Zadnji dvostruki korak');}
  await cijela();
  // 3. račun i zaključak
  const Lc=Math.round(T.L*100),K=Lc*4,Sc=Math.round(S*100);await racun(w,{t:`Otisak: ${Lc} cm. Koliko je visok kuk?`,racun:`4 × ${Lc} cm`,tocno:K,tol:1,jedinica:'cm',zasto:`${K} cm. ${K<105?'To je otprilike do tvojih prsa.':K<140?'To je otprilike do vrha tvoje glave.':K<210?'Kuk mu je bio visok kao odrasla osoba.':'Ispod njega možeš stajati, a da se ne sagneš.'}`,savjet:`Izračunaj 4 × ${Math.round(Lc/10)*10} pa popravi za ostatak.`});
  const om=S/T.kuk,Q=om<2?0:om<2.9?1:2,N=['Hodala je','Kasala je','Trčala je'],v=brzinaIzKoraka(S,T.kuk)*3.6;const d2=await w.pitanje({t:`Kuk ${K} cm, korak ${Sc} cm. Do 2 kuka je hod, do 2,9 kas, više je trk. Kako se kretala?`,o:[N[Q],...N.filter((_,i)=>i!==Q)],tocno:0,zasto:`${Sc} : ${K} je oko ${br(om,1)}. Brzina po Alexanderovoj formuli: ${br(v,1)} km/h.`});
  let d3=true;if(S2){const R=S2>S*1.08?0:S2<S*.92?1:2,M=['Ubrzavala je','Usporavala je','Kretala se jednako brzo'];d3=await w.pitanje({t:`Prvi je korak dug ${Sc} cm, a zadnji ${Math.round(S2*100)} cm. Što je životinja radila?`,o:[M[R],...M.filter((_,i)=>i!==R)],tocno:0,zasto:R===2?'Koraci su gotovo jednaki, pa se nije žurila ni zaustavljala.':'Dulji korak znači veću brzinu. Iz kamena smo pročitali promjenu koja je trajala nekoliko sekundi.'});}
  Z.tragova++;const bod=1+(prvi?1:0)+(d2&&d3?1:0);w.app.vjestina('tragovi',bod);w.app.vjestina('mjerenje',1+(tocno>1?1:0));st.d.zapisi.push({id:'b'+Date.now(),tip:'biljeska',kad:Date.now(),t:`Nepoznati trag br. ${Z.tragova}: ${TKO[T.tip].n.toLowerCase()}. Otisak ${Lc} cm, kuk ${K} cm, dvostruki korak ${Sc} cm. Brzina ${br(v,1)} km/h.`});st.spremi();if(Z.tragova===5)w.app.znacka('trag');zvuk.nalaz();w._mj=null;
  const n=await dijalog(`Trag broj ${Z.tragova} je pročitan`,[h('p',`${TKO[T.tip].n}, ${br(v,1)} km/h. Izvještaj je u tvojem dnevniku.`),h('p',tocno>1?'Tvoje su mjere unutar 3 %. To je preciznost pravog istraživača!':'Savjet: hvataljku uvijek stavi na isti dio otiska, na primjer na vrh srednjeg prsta.'),h('p',h('b','Probaj u stvarnosti: '),'potraži trag psa ili ptice u blatu ili snijegu i izmjeri ga na isti način.')],['Natrag u laboratorij','Sljedeći trag']);if(n===1){w.prikaz.scene.remove(pl.mesh,tlo);pl.mesh.geometry.dispose();return pokreni(w);}w.app.izadji('#lab');}
