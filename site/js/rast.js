// Rast: stupnjevi vještina, zadaci koji se sami računaju i sadržaj koji se otključava s razinom.
import {PITANJA} from './pitanja.js';
import {RJECNIK,ZADACI,RAZINE,smije} from './podaci.js';
import {ZNANJE} from './iskra-znanje.js';
import {ISTRAZIVANJA} from './istrazivanja.js';
import {DANI} from './kalendar.js';
import {MJESTA_UZIVO} from './mjesta.js';
/* stupanj jedne vještine, 1 do 5 */
const PRAG=[0,3,8,18,32];
export const stupanj=n=>{let s=1;PRAG.forEach((p,i)=>{if((n||0)>=p)s=i+1;});return s;};
export const STUPNJEVI=['početni','osnovni','srednji','napredni','stručni'];
export const doSljedeceg=n=>{const s=stupanj(n);return s>4?null:PRAG[s]-(n||0);};
/* koliko strogo mjerimo: što je razina viša, to je dopušteno odstupanje manje */
export const strogost=razina=>[1,.85,.72,.62,.55,.5,.45,.4][Math.min(7,razina)];
import {izmijesaj} from './ikone.js';
const br=(x,d=0)=>{const s=x.toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+$)/g,s[0].length>4?' ':'');return s.join(',');};
const cijeli=(a,b,k=1)=>(a+Math.floor(Math.random()*(b-a+1)))*k,jedan=a=>a[Math.random()*a.length|0];
/* pet ponuda: zadane pogreške, a ostale su isti zapis s drugim brojem, manjim ili većim */
const nudi=(t,...k)=>{const o=[t],naj=/%/.test(t)?100:1e12,uz=x=>{if(!o.includes(x)&&o.length<5)o.push(x);};k.slice(0,3).forEach(uz);const z=t.match(/\d[\d ]*(,\d+)?/);if(z){const s=z[0].trim(),n=parseFloat(s.replace(/ /g,'').replace(',','.')),d=(s.split(',')[1]||'').length,q=izmijesaj(n<9&&!d?[n+1,n-1,n+2,n+3,n+4,n*2]:[n*.5,n*.75,n*1.25,n*1.5,n*2,n*3]);for(const v of q){const w=+v.toFixed(d);if(w>0&&w<=naj&&w!==n)uz(t.replace(s,br(w,d)));}}return o;};
const m=(x,j)=>`${x} ${j}`;
/* događaji za računanje vremena, u milijunima godina */
const VR=[['prvih trilobita',521],['najvećeg izumiranja',252],['prvih dinosaura',233],['Stegosaurusa',150],['istarskih teropoda',100],['pada asteroida',66],['Titanoboe',58],['zagrebačkog kita',12]];
/* Svaki generator zna više stupnjeva. Vraća novo pitanje svaki put. */
const G={
 kuk:{k:'tragovi',do:4,f(s){const F=s<2?cijeli(2,6,10):s<3?cijeli(15,45):cijeli(12,70)+.5*(s>3),K=4*F;return s>2&&Math.random()<.5?{t:`Kuk teropoda bio je na visini od ${br(K)} cm. Koliko mu je otprilike dugo stopalo?`,o:nudi(m(br(F,F%1?1:0),'cm'),m(br(K/2),'cm'),m(br(K/3),'cm')),z:`Kuk je visok oko 4 duljine stopala. ${br(K)} : 4 = ${br(F,F%1?1:0)}.`}:{t:`Otisak teropoda dug je ${br(F,F%1?1:0)} cm. Koliko je visoko otprilike bio njegov kuk?`,o:nudi(m(br(K),'cm'),m(br(F*2),'cm'),m(br(F*6),'cm')),z:`Kuk je visok oko 4 duljine stopala. 4 × ${br(F,F%1?1:0)} = ${br(K)}.`};}},
 hod:{k:'tragovi',do:4,f(s){const h=s<3?cijeli(1,3):cijeli(6,24)/10,v=cijeli(0,2),q=v===0?cijeli(11,17)/10:v===1?cijeli(22,27)/10:cijeli(32,45)/10,S=h*q,n=['Hodala je','Kasala je','Trčala je'];return{t:`Kuk je bio visok ${br(h,h%1?1:0)} m, a dvostruki korak dug ${br(S,1)} m. Kako se životinja kretala?`,o:[n[v],...n.filter((_,i)=>i!==v),'Stajala je na mjestu','Puzala je na trbuhu'],z:`Podijeli korak s visinom kuka: ${br(S,1)} : ${br(h,h%1?1:0)} = ${br(q,1)}. Manje od 2 je hod, od 2 do 2,9 kas, a više od toga trk.`};}},
 vrijeme:{k:'slojevi',do:4,f(s){let a,b;do{a=jedan(VR);b=jedan(VR);}while(a[1]-b[1]<(s<2?30:5)||(s<2&&(a[1]%2||b[1]%2)&&Math.random()<.6));const d=a[1]-b[1];return{t:`Koliko je milijuna godina prošlo od ${a[0]} do ${b[0]}?`,o:nudi(m('Oko '+d,'milijuna'),m('Oko '+(d+(d>60?40:12)),'milijuna'),m('Oko '+(a[1]+b[1]),'milijuna'),m('Oko '+Math.max(2,d-10),'milijuna')),z:`${a[1]} − ${b[1]} = ${d}. Starost se u geologiji broji od danas unatrag.`};}},
 talozenje:{k:'slojevi',do:5,f(s){const mm=s<2?1:s<3?cijeli(2,5):.5/cijeli(1,2),cm=s<2?cijeli(1,9,10):s<4?cijeli(2,12,10):cijeli(1,9,100),g=Math.round(cm*10/mm);return{t:`Rijeka svake godine nataloži ${br(mm,mm%1?(mm===.25?2:1):0)} mm mulja. Koliko je godina trebalo za sloj debeo ${cm>=100?br(cm/100)+' m':cm+' cm'}?`,o:nudi(br(g)+' godina',br(g*10)+' godina',br(Math.max(1,Math.round(g/10)))+' godina',br(cm)+' godina'),z:`${br(cm*10)} mm : ${br(mm,mm%1?(mm===.25?2:1):0)} mm = ${br(g)}. U stvarnosti se mulj još i stisne, pa je geolozima potrebno više podataka.`};}},
 mjerilo:{k:'mjerenje',do:5,f(s){const M=s<2?10:s<3?jedan([5,20]):s<4?jedan([25,50]):jedan([4,15,40]),c=s<2?cijeli(3,14):cijeli(6,24),r=c*M;const T=x=>x>=100&&x%10===0?br(x/100,x%100?1:0)+' m':br(x)+' cm';return Math.random()<.5||s<2?{t:`Crtež kosti je u mjerilu 1 : ${M}. Na papiru je duga ${c} cm. Koliko je duga prava kost?`,o:nudi(T(r),T(r*10),T(c+M),T(r+M*2)),z:`Svaki centimetar na papiru je ${M} cm u stvarnosti: ${c} × ${M} = ${br(r)} cm.`}:{t:`Prava je kost duga ${T(r)}. Crtaš je u mjerilu 1 : ${M}. Koliko će biti duga na papiru?`,o:nudi(m(c,'cm'),m(c+5,'cm'),m(c*2,'cm')),z:`${br(r)} cm : ${M} = ${c} cm.`};}},
 koraci:{k:'mjerenje',do:3,f(s){const st=s<2?50:jedan([40,60,75]),n=cijeli(8,24),L=st*n/100;return{t:`Tvoj je korak dug ${st} cm. Kostur zauzima ${n} takvih koraka. Koliko je dug?`,o:nudi(br(L,L%1?(L*10%1?2:1):0)+' m',br(L*2,L*2%1?1:0)+' m',br(L*10)+' m',br(n)+' m'),z:`${n} × ${st} cm = ${br(n*st)} cm, a to je ${br(L,L%1?(L*10%1?2:1):0)} m.`};}},
 zub:{k:'anatomija',do:2,f(s){const c=cijeli(6,17);return{t:`Zub megalodona visok je ${c} cm. Koliko je otprilike bio dug njegov vlasnik, po brzom pravilu?`,o:nudi(`Oko ${c} m`,`Oko ${c*2} m`,`Oko ${Math.round(c/2)} m`),z:'Jedan centimetar zuba znači otprilike jedan metar tijela. To je samo procjena, jer zubi u istoj čeljusti nisu jednako veliki.'};}},
 mreza:{k:'iskopavanje',do:3,f(s){const st='ABCDEF',a=cijeli(0,2),b=cijeli(1,s<2?2:3),r=cijeli(1,2),v=s<2?0:cijeli(1,3),n=(b+1)*(v+1);return{t:`U mreži za iskopavanje kosti leže od kvadrata ${st[a]}${r} do ${st[a+b]}${r+v}. Koliko kvadrata moraš otvoriti?`,o:nudi(String(n),String(n-1>1?(b||1)*(v||1)+1:n+3),String(n+2),String(n+1)),z:`Broji i prvi i zadnji: ${b+1} ${b+1<5?'stupca':'stupaca'} × ${v+1} ${v?'reda':'red'} = ${n}.`};}},
 polovica:{k:'slojevi',od:3,do:5,f(s){const n=cijeli(1,s>4?4:3),T=704,d=2**n;return{t:`Atomi urana 235 raspadaju se tako da za ${T} milijuna godina ostane polovica. U kristalu je ostala 1/${d} atoma. Koliko je kristal star?`,o:nudi(`${br(T*n)} milijuna godina`,`${br(T*(n+1))} milijuna godina`,`${br(Math.round(T/d))} milijuna godina`),z:`${n===1?'Prošlo je jedno vrijeme poluraspada':`1/${d} znači da se raspolovilo ${n} puta: ${n} × ${T} = ${br(T*n)}`}. Tako se mjeri starost vulkanskog pepela oko fosila.`};}},
 brzina:{k:'tragovi',od:3,do:5,f(s){const v=s<4?cijeli(2,9):cijeli(3,19)/2,k=v*3.6;return{t:`Dinosaur je prelazio ${br(v,v%1?1:0)} m u sekundi. Koliko je to na sat?`,o:nudi(`${br(k,1)} km/h`,`${br(v*10,0)} km/h`,`${br(v*6,1)} km/h`),z:`U satu je 3600 sekundi, zato množimo s 3,6: ${br(v,v%1?1:0)} × 3,6 = ${br(k,1)}.`};}},
 uzorak:{k:'zakljucivanje',od:2,do:5,f(s){const n=s<4?jedan([10,20,50]):jedan([25,40,80]),p=jedan([20,30,40,60,80]),k=Math.round(n*p/100);return{t:`Od ${n} zuba iz jednog sloja ${k} pripada mesožderima. Koliki je to udio?`,o:nudi(br(k/n*100,k/n*100%1?1:0)+' %',br(k)+' %',br(100-k/n*100,k/n*100%1?1:0)+' %',br(n-k)+' %'),z:`${k} od ${n} je isto što i ${br(k/n*100,k/n*100%1?1:0)} od 100. Udio je pouzdaniji kad je uzorak velik.`};}}
};
export const GENERATORI=Object.entries(G).flatMap(([id,g])=>{const o=[];for(let s=g.od||1;s<=g.do;s++)o.push({i:`g-${id}-${s}`,k:g.k,r:s,gen:()=>({i:`g-${id}-${s}`,k:g.k,r:s,...g.f(s)})});return o;});
/* ---- paketi sadržaja ---- */
export const PAKETI=[];

/** dodaje sadržaj paketa u postojeće popise; ista oznaka se ne dodaje dvaput */
export function ukljuci(p){if(p.ukljucen)return;p.ukljucen=true;const nov=(L,x,k='i')=>L.some(y=>y[k]===x[k]);
  for(const q of p.pitanja||[])if(!nov(PITANJA,q))PITANJA.push(q);
  for(const r of p.rijeci||[])if(!RJECNIK.some(x=>x[0]===r[0]))RJECNIK.push(r);
  for(const z of p.zadaci||[])if(!nov(ZADACI,z,'id'))ZADACI.push(z);
  for(const z of p.istrazivanja||[])if(!nov(ISTRAZIVANJA,z,'id'))ISTRAZIVANJA.push(z);
  for(const d of p.datumi||[])if(!DANI.some(x=>x[0]===d[0]&&x[1]===d[1]))DANI.push(d);
  for(const m of p.mjesta||[])if(!nov(MJESTA_UZIVO,m,'id'))MJESTA_UZIVO.push(m);
  for(const t of p.teme||[])if(!nov(ZNANJE,t,'id'))ZNANJE.push(t);}
export async function ucitajPakete(app){try{const r=await fetch('data/paketi.json',{cache:'no-cache'});const L=(await r.json()).paketi;const P=await Promise.all(L.map(n=>fetch(`data/paketi/${n}.json`,{cache:'no-cache'}).then(r=>r.json()).catch(e=>{console.warn('paket',n,e);return null;})));PAKETI.length=0;PAKETI.push(...P.filter(Boolean));}catch(e){console.warn('paketi',e);}osvjeziPakete(app);}
/** otključa sve što odgovara razini; vraća novootključene */
export function osvjeziPakete(app){const r=app.razina(),o=[];for(const p of PAKETI)if((p.razina||0)<=r&&!p.ukljucen&&smije(app.st.d,JSON.stringify(p))){ukljuci(p);o.push(p);}return o;}
export const otkljucani=()=>PAKETI.filter(p=>p.ukljucen);
export const iduci=app=>PAKETI.filter(p=>!p.ukljucen).sort((a,b)=>(a.razina||0)-(b.razina||0))[0]||null;
export const imeRazine=r=>RAZINE[r]?.[0]||RAZINE.at(-1)[0];
