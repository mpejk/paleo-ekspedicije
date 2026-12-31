// Kako iz kuka i koraka nastaje brzina, u tri koraka: igrač prvo mijenja noge, zatim korak, a na kraju vidi cijeli račun.
import {THREE} from './jezgra.js';
import {Studio} from './studio.js';
import {stvori} from './bica.js';
import {brzinaIzKoraka} from './racunica.js';
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
const km=v=>(v*3.6).toFixed(1).replace('.',',');
/** kuk, korak i stopalo u metrima; završi kad igrač vidi cijeli račun */
export async function otkrijBrzinu(w,{kuk=1.24,korak=2.10,stopalo=.31,modelKuk=1.6}={}){const q=await stvori('teropod',{scale:kuk/modelKuk}),st=new Studio(w.prikaz,{pod:false}),G=new THREE.Group(),Q=new THREE.Group(),own=o=>{o.userData.own=true;return o;},M=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});q.pos.set(0,0,0);q.yaw=0;Q.add(q.obj);G.add(Q);
  const duz=5.0,tr=own(new THREE.Mesh(new THREE.BoxGeometry(duz,.10,1.5).translate(0,-.05,0),new THREE.MeshStandardMaterial({color:'#8d7a5b',roughness:.95})));tr.receiveShadow=true;G.add(tr);
  /* otisci s tri prsta klize ispod životinje; razmak im je točno pola koraka */
  const s=new THREE.Shape();s.moveTo(-.14,0);for(const[a,b]of[[-.02,.05],[.09,.13],[.10,.10],[.02,.035],[.17,.015],[.17,-.015],[.02,-.035],[.10,-.10],[.09,-.13],[-.02,-.05]])s.lineTo(a,b);const og=new THREE.ShapeGeometry(s).rotateX(-Math.PI/2),O=[0,1].map(k=>Array.from({length:9},()=>{const m=own(new THREE.Mesh(og,M(k?'#5b4a31':'#ff7a35')));m.position.set(0,.006,k?-.16:.16);G.add(m);return m;}));
  const crta=(a,b,d)=>own(new THREE.Mesh(new THREE.BoxGeometry(a,b,d),M('#ff7a35'))),kv=crta(.035,kuk,.035),k1=crta(.20,.03,.03),k2=crta(.20,.03,.03),zz=.62;kv.position.set(0,kuk/2,zz);k1.position.set(0,.015,zz);k2.position.set(0,kuk,zz);const sv=crta(1,.035,.035),s1=crta(.03,.16,.03),s2=crta(.03,.16,.03);for(const m of[sv,s1,s2])m.position.set(0,-.24,.75);G.add(kv,k1,k2,sv,s1,s2);
  st.postavi(G,{az:.0,el:.17,auto:false,fill:1.1});st.az0=0;st.azM=.45;w.prikaz.alt=st;w.zauzet=true;w.ui.classList.add('studio');w.prikaz.resize();
  const p=el('div','pregled brz-p'),br=el('p','brz-k'),h=el('h3'),t=el('p'),b=el('div','brz-b'),v=el('b'),n=el('span'),i=el('input');b.append(v,n);i.type='range';i.step=2;const ok=el('button','gumb glavni');ok.type='button';ok.hidden=true;p.append(br,h,t,b,i,ok);w.ui.append(p);w.studio=st;
  const na=c=>{const e=el('div','brz-n '+c);w.ui.append(e);return e;},nk=na('k'),ns=na('s');const V=new THREE.Vector3(),cmK=Math.round(kuk*100),cmS=Math.round(korak*100),X=korak/kuk,hod=o=>o<2?'hoda':o<2.9?'kaska':'trči';
  /* K je kuk, S je korak; Kc i Sc su ono što je igrač namjestio */
  let faza=1,Kc=.6,Sc=korak,K=.6,SL=korak,nadjen=false,live=true;
  const pisi=()=>{v.textContent=`${km(brzinaIzKoraka(Sc,Kc))} km/h`;n.textContent=hod(Sc/Kc);nk.textContent=`kuk ${Math.round(Kc*100)} cm`;ns.textContent=`korak ${Math.round(Sc*100)} cm`;};
  const pocni=()=>{nadjen=false;i.disabled=false;ok.hidden=true;br.textContent=`${faza} od 3`;if(faza===1){h.textContent='Zašto mjerimo kuk?';t.textContent=`Korak je ${cmS} cm. Ovako kratkim nogama mora trčati! Produlji ih: neka kuk bude ${cmK} cm.`;i.min=50;i.max=150;i.value=60;i.setAttribute('aria-label','Visina kuka u centimetrima');ok.textContent='A korak?';}
    else{h.textContent='Zašto mjerimo korak?';t.textContent=`Noge ostaju iste, a dulji korak znači brže. Produlji ga do ${cmS} cm, kao na ploči.`;i.min=100;i.max=430;i.value=120;Sc=1.2;i.setAttribute('aria-label','Duljina koraka u centimetrima');ok.textContent='Kako se to računa?';}i.style.setProperty('--pun',(i.value-i.min)/(i.max-i.min)*100+'%');pisi();st.uz(p);};
  i.oninput=()=>{const c=faza===1?cmK:cmS;let x=+i.value;/* klizač se zaustavi na traženoj mjeri i kad je prst prebrz */if(nadjen||x>=c-(faza===1?2:4)){x=c;i.value=c;i.disabled=true;if(!nadjen){nadjen=true;zvuk.tocno();t.textContent=faza===1?`Isti korak, a dulje noge: sad samo šeće. Zato moramo znati kuk!`:`To je korak s naše ploče. Teropod je išao ${km(brzinaIzKoraka(korak,kuk))} km na sat!`;ok.hidden=false;st.uz(p);}}if(faza===1)Kc=x===cmK?kuk:x/100;else Sc=x===cmS?korak:x/100;pisi();};pocni();
  w.anim.push(dt=>{if(!live)return true;const e=1-Math.exp(-6*dt);SL+=(Sc-SL)*e;K+=(Kc-K)*e;const f=K/kuk;/* model je građen za pravi kuk, manja životinja je umanjena cijela */Q.scale.setScalar(f);q.korakL=SL/f;q.v=brzinaIzKoraka(SL,K)/f;q.tick(dt);q.pos.set(0,0,0);const du=.63,po=.188*f;O.forEach((L,k)=>L.forEach((m,j)=>{const x=po-(q.ph-du/2-(k?.5:0))*SL+(j-4)*SL;m.position.x=x;m.scale.setScalar(f);m.position.z=(k?-.16:.16)*f;m.visible=Math.abs(x)<duz/2-.15;}));sv.scale.x=SL;s1.position.x=-SL/2;s2.position.x=SL/2;kv.scale.y=f;kv.position.y=K/2;k2.position.y=K;
    const c=st.cam,W=w.root.clientWidth,H=w.root.clientHeight;for(const[e,x,y,z]of[[nk,0,K*.52,zz],[ns,0,-.24,.75]]){V.set(x,y,z).applyMatrix4(G.matrixWorld).project(c);e.style.transform=`translate(${((V.x*.5+.5)*W).toFixed(1)}px,${((-V.y*.5+.5)*H).toFixed(1)}px) ${e===nk?'translate(12px,-50%)':'translate(-50%,9px)'}`;}});
  /* za provjeru: namjesti ono što se traži */
  w._brzina=()=>{i.value=faza===1?cmK:cmS;i.dispatchEvent(new Event('input',{bubbles:true}));};
  const klik=()=>new Promise(res=>ok.onclick=()=>{zvuk.klik();res();});await klik();faza=2;pocni();await klik();
  /* 3: cijeli račun, redak po redak */faza=3;w._brzina=null;br.textContent='3 od 3';h.textContent='Cijeli račun';t.remove();b.remove();i.remove();
  const R=el('ol','brz-r'),red=(a,x)=>{const e=el('li'),d=el('span','',a);e.append(d,el('b','',x));R.append(e);return e;};red('Otisak × 4 = kuk',`${Math.round(stopalo*100)} × 4 = ${cmK} cm`);red('Korak : kuk',`${cmS} : ${cmK} = ${X.toFixed(1).replace('.',',')}`);
  const m=red(`${X.toFixed(1).replace('.',',')} znači da hoda`,''),l=el('div','brz-l'),mj=o=>Math.min(97,Math.max(3,o/4*100));for(const[a,o0,o1]of[['hoda',0,2],['kaska',2,2.9],['trči',2.9,4]]){const e=el('i',hod(X)===a?'da':'',a);e.style.flex=String(o1-o0);l.append(e);}const st0=el('u');st0.style.left=mj(X)+'%';l.append(st0);m.lastChild.remove();m.append(l);red('Brzina',`${km(brzinaIzKoraka(korak,kuk))} km/h`).classList.add('glavno');
  ok.before(R,el('p','brz-z','Formulu je 1976. objavio zoolog Robert McNeill Alexander, promatrajući žive životinje.'));ok.textContent='Razumijem!';ok.hidden=false;st.uz(p);await klik();
  live=false;p.remove();nk.remove();ns.remove();w.prikaz.alt=null;w.studio=null;w.zauzet=false;w.ui.classList.remove('studio');G.traverse(o=>{if(o.userData.own){o.geometry.dispose();o.material.dispose();}});w.prikaz.resize();}
