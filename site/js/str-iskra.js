// Iskra, mentorica. Na javnoj stranici odgovara iz provjerenih, unaprijed napisanih tema.
// U privatnoj inačici na claude.ai (ako je dopušteno) slobodna pitanja preuzima Claude.
import {h,ikona,zvuk,poruka,izmijesaj} from './ui.js';
import {ZNANJE as SVE,NEMA,nadji as nadjiSve} from './iskra-znanje.js';
import {smije} from './podaci.js';
import {smijeVeza} from './app.js';
const UPUTA=lab=>`Ti si Iskra Kremen, računalna voditeljica paleontološke ekspedicije na obrazovnoj stranici. Razgovaraš s djetetom od 9 godina iz Hrvatske koje jako voli paleontologiju${lab?`; laboratorij mu se zove „${lab}”`:''}.
Pravila:
- Piši standardnim hrvatskim, toplo i kratko: najviše 110 riječi, kratke rečenice, bez emotikona, popisa i naslova.
- Budi stručno točna. Navedi brojke kad su pouzdane. Kad znanost nije sigurna, to jasno reci. Ako ne znaš, reci da ne znaš.
- Kad je prirodno, prvo ga navedi na razmišljanje jednim pitanjem ili ponudi mali pokus ili opažanje. Ne drži predavanja.
- Važnu stručnu riječ jednom navedi i na engleskom, u zagradi.
- Ne pitaj za ime, adresu, školu ni druge osobne podatke. Ako ih dijete napiše, ne ponavljaj ih i reci da se to na internetu ne dijeli.
- Ako pitanje nema veze s prirodom, znanošću ili stranicom, ljubazno ga vrati na fosile. Za probleme, strah ili zdravlje uputi ga odrasloj osobi od povjerenja.
- Ako tražiš da nešto radi alatom, vatrom, gipsom ili izvan kuće, reci da to radi s odraslom osobom.
- Priznaj da si računalni program ako pita.`;
let ai;const uzmiAI=()=>ai||(ai=(async()=>{try{return window.claude?.use?await window.claude.use('sample'):null;}catch{return null;}})());
/** u pregledu bez dopuštenja odgovor može kasniti cijelu minutu: ne čekamo dulje od 4 s */
const brzoAI=()=>window.claude?.use?Promise.race([uzmiAI(),new Promise(r=>setTimeout(()=>r(null),4000))]):null;
export function iskra(p,app){const st=app.st,raz=h('div.razgovor'),br=h('div.brze');let S=null,ceka=false;const pov=[],moze=z=>smije(st.d,z.t,z.o,z.m?.flat(2)),ZNANJE=SVE.filter(moze),nadji=q=>{const z=nadjiSve(q);return z&&moze(z)?z:z?{kasnije:1}:null;};const img=()=>h('img',{src:'img/iskra.webp',alt:'Iskra'});
  const dolje=e=>{if(raz.childElementCount>1)e.scrollIntoView({block:'nearest',behavior:'smooth'});};
  const kaze=(...o)=>{const d=h('div.rec',img(),h('div',o.map(x=>typeof x==='string'?h('p',x):x)));raz.append(d);dolje(d);return d;};const ja=t=>{const d=h('div.rec.ja',h('div',t));raz.append(d);dolje(d);};
  const prijedlozi=bez=>{const v=new Set(st.d.mentorPovijest||[]);const L=[...izmijesaj(ZNANJE.filter(z=>z.id!==bez&&!v.has(z.id))),...izmijesaj(ZNANJE.filter(z=>z.id!==bez&&v.has(z.id)))].slice(0,4);br.replaceChildren(...L.map(z=>h('button',{type:'button',onclick:()=>{zvuk.klik();ja(z.t);tema(z);}},z.t)));};
  const odg=z=>{kaze(...z.o,z.v&&smijeVeza(z.v[0])&&h('p',h('a',{href:z.v[0]},z.v[1])));if(!st.d.mentorPovijest.includes(z.id)){st.d.mentorPovijest.push(z.id);app.vjestina('zakljucivanje',1);}pov.push({role:'user',content:z.t},{role:'assistant',content:z.o.join(' ')});prijedlozi(z.id);};
  const tema=z=>{if(z.kasnije){kaze('E, to ćemo otkriti zajedno. Ne kvarim ti iznenađenje!');prijedlozi();return;}if(!z.m){odg(z);return;}const[t,o,r]=z.m;kaze('Prvo reci ti meni. '+t);br.replaceChildren(...o.map((x,i)=>h('button',{type:'button',onclick:()=>{zvuk.klik();ja(x);kaze(r[i]);setTimeout(()=>odg(z),500);br.replaceChildren();}},x)));};
  const inp=h('input',{id:'pitanje-iskri',type:'text',maxlength:'240',autocomplete:'off',placeholder:'Postavi pitanje','aria-label':'Pitanje za Iskru'});const f=h('form.pitaj',{onsubmit:async e=>{e.preventDefault();const q=inp.value.trim();if(!q||ceka)return;inp.value='';ja(q);const z=nadji(q);ceka=true;S=await brzoAI();ceka=false;if(S){ceka=true;const d=h('div.rec',img(),h('div',h('p','Razmišljam…')));raz.append(d);dolje(d);const P=d.lastChild.firstChild;try{const r=await S([{role:'user',content:UPUTA(st.d.lab)+(z?.o?`\n\nProvjerene činjenice koje možeš upotrijebiti: ${z.o.join(' ')}`:'')+'\n\nRazgovor počinje. Odgovori na zadnju poruku djeteta.'},{role:'assistant',content:'Razumijem.'},...pov.slice(-8),{role:'user',content:q}],{cache:false,onText:x=>{P.textContent=x.text;}});P.textContent=r.text;pov.push({role:'user',content:q},{role:'assistant',content:r.text});dolje(d);prijedlozi(z?.id);}catch(x){d.remove();if(x?.code==='rate_limited')kaze('Trebam kratku stanku. Pitaj me ponovno za nekoliko minuta.');else z?tema(z):nema(q);}finally{ceka=false;}return;}
    z?tema(z):nema(q);}},inp,h('button.gumb.glavni',{type:'submit'},'Pitaj'));
  const nema=q=>{kaze(...NEMA,'Spremi ga u dnevnik, pa ga postavi u muzeju ili odgovor potraži u knjizi.',h('p',h('button.slusaj',{type:'button',onclick:e=>{st.d.zapisi.push({id:'b'+Date.now(),tip:'biljeska',kad:Date.now(),t:'Pitanje koje istražujem: '+q});st.spremi();e.currentTarget.disabled=true;e.currentTarget.textContent='Spremljeno';zvuk.tocno();}},'Zapiši pitanje u dnevnik')));prijedlozi();};
  kaze('Bok! Ja sam Iskra Kremen. Pitaj me o svemu što smo dosad našli i o poslu paleontologa. Najčešće ću prvo pitati što ti misliš, jer tako razmišljaju znanstvenici.');prijedlozi();uzmiAI();
  return{naslov:'Iskra',el:h('div.sir',h('h1',{style:'max-width:820px;margin:0 auto 18px'},'Pitaj Iskru'),raz,h('div.razgovor',{style:'margin-top:20px'},br,f))};}
