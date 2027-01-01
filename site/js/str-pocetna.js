// Početni zaslon: slika mjesta na kojem je igra stala i jedan gumb. Uz njega i prvi dolazak.
import {h,ikona,put,zvuk,poruka} from './ui.js';
import {LAB_IMENA,RED,napredakEksp,poznate,gotovaE,bio,slikaE,imaNesto} from './podaci.js';
import {idi,osvjeziIme} from './app.js';
import {eksp,jeKraj} from './svi.js';
import {poziv} from './krajevi.js';
import {BOJE,FRIZURE} from './boje.js';
import {igraci} from './igraci.js';
import {obrazacIgraca,provjeri,nastavi} from './str-igraci.js';
import {naslovna} from './str-naslovna.js';
import {ruzno,RUZNO} from './pristojno.js';
/** mjesto na kojem je igra stala: teren ili muzej */
export function gdjeSam(d){if(d.gdje==='muzej'||poznate(d).includes(d.gdje))return d.gdje;const u=RED.find(i=>{const p=napredakEksp(eksp(i),d.koraci[i]);return p.n&&!p.gotovo;});return u||(imaNesto(d)?'muzej':RED[0]);}
/** ono što igrača čeka: prva neotkrivena ili nedovršena ekspedicija */
export const iducaE=d=>{const i=poznate(d).find(i=>!gotovaE(d,i));return i?eksp(i):null;};
const zove=d=>poziv(d,RED.filter(i=>gotovaE(d,i)).length);
/** početni zaslon ima samo jedan gumb i on vodi točno tamo gdje je igra stala */
export function pocetna(_,app){const st=app.st,d=st.d;if(!d.lab)return dolazak(app,true);const g=gdjeSam(d),m=g==='muzej',e=eksp(g),prvi=!m&&!d.koraci[g]?.uvod,id=iducaE(d);let gore,ime,op;
  if(m){gore='Igra te čeka u muzeju';ime=/^muzej/i.test(d.lab)?d.lab:`Muzej ${d.lab}`;op=zove(d)?'U muzeju zvoni radio. Netko te treba!':id?(bio(d,id.id)?`Na terenu te čeka: ${id.ime}.`:'Na karti kraj vrata čeka nova ekspedicija.'):'Sve su ekspedicije istražene. Posjetitelji te čekaju.';}
  else{const n=napredakEksp(e,d.koraci[g]);gore=prvi?jeKraj(g)?'Poziv s terena':'Prva ekspedicija':'Igra te čeka ovdje';ime=e.ime;op=prvi?e.kratko:n.gotovo?`${e.mjesto}. Sve je istraženo.`:`Sljedeće: ${e.koraci[n.g.indexOf(false)][1].replace(/^./,x=>x.toLowerCase())}.`;}
  return{el:h('section.junak.sam',h('img',{src:m?'img/muzej.webp':slikaE(d,g),alt:'',fetchpriority:'high'}),h('div.junak-t',h('p.gdje',gore),h('h1',ime),h('p',op),h('a.gumb.glavni',{href:put('teren',g)},ikona('igraj'),prvi?'Igraj':'Nastavi igru'),igraci.bezImena&&h('p',{style:'margin:14px 0 0'},h('a',{href:'#igraci-moj'},'Upiši svoje ime'))))};}
export const izgled=(_,app)=>dolazak(app,false);
function dolazak(app,prvi){const st=app.st,iz={...st.d.izgled};let P=null,korak=0;const tko=h('div.tko'),lik=h('div.lik'),el=h('div.dolazak',lik,tko);
  const osv=()=>{P?.v?.oboji(iz);if(P?.v)P.v.mah=Math.max(P.v.mah,.9);};
  const boje=(k,naziv)=>{const d=h('div');const sve=k==='sesir'?[...BOJE[k],null]:BOJE[k];sve.forEach((c,i)=>{const odabran=()=>k==='sesir'?(c===null?iz.bezSesira:!iz.bezSesira&&iz.sesir===i):iz[k]===i;const b=h('button.boja'+(c?'':'.bez'),{type:'button',style:c?`--c:${c}`:'','aria-label':c?`${naziv} ${i+1}`:'Bez šešira','aria-pressed':String(odabran()),onclick:()=>{zvuk.start();zvuk.klik();if(k==='sesir'){iz.bezSesira=c===null;if(c)iz.sesir=i;}else iz[k]=i;[...d.children].forEach((q,j)=>q.setAttribute('aria-pressed',String(j===i)));osv();}});d.append(b);});return h('fieldset.boje',h('legend',naziv),d);};
  /* dječak ili djevojčica, pa tri frizure sa slikom */
  const likovi=()=>{const d=h('div.frizure'),t=h('div.likovi',Object.entries({m:'Dječak',z:'Djevojčica'}).map(([k,n])=>h('button.lik-g',{type:'button','data-k':k,onclick:()=>{zvuk.start();zvuk.klik();if(iz.lik!==k){iz.lik=k;iz.friz=0;}sve();osv();}},n)));const sve=()=>{const l=iz.lik==='z'?'z':'m';[...t.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===l)));d.replaceChildren(...FRIZURE[l].map((n,i)=>h('button.friz-g',{type:'button','aria-pressed':String((iz.friz|0)===i),onclick:e=>{zvuk.klik();iz.friz=i;[...d.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));osv();}},h('img',{src:`img/friz-${l}${i+1}.webp`,alt:'',width:96,height:96}),n)));};sve();return h('fieldset.boje.lik-b',h('legend','Tvoj lik'),t,d);};
  const s0=()=>{scrollTo(0,0);tko.replaceChildren(h('h1',prvi?'Tko ide na ekspediciju?':'Promijeni izgled'),h('p',prvi?'Odaberi svoj lik. Možeš ga promijeniti kad god želiš.':'Novi izgled vidiš čim nastaviš igru.'),likovi(),boje('koza','Koža'),boje('kosa','Boja kose'),boje('majica','Majica'),boje('sesir','Šešir'),h('div.red',h('button.gumb.glavni',{type:'button',onclick:()=>{zvuk.klik();st.d.izgled=iz;st.spremi();if(prvi){korak=1;s1();}else location.hash=put('teren',gdjeSam(st.d));}},prvi?'Dalje':'Spremi')));};
  const s1=()=>{scrollTo(0,0);const inp=h('input',{id:'lab-ime',maxlength:'28',autocomplete:'off',placeholder:'ili upiši svoje ime',value:st.d.lab||''});const gb=LAB_IMENA.map(n=>h('button.ime-g',{type:'button','aria-pressed':'false',onclick:e=>{zvuk.klik();inp.value=n;gb.forEach(x=>x.setAttribute('aria-pressed',String(x===e.currentTarget)));}},n));inp.oninput=()=>gb.forEach(x=>x.setAttribute('aria-pressed',String(x.textContent===inp.value)));
    tko.replaceChildren(h('h1','Kako se zove tvoj muzej?'),h('p','Ovamo ćeš donositi sve što nađeš. Ime će stajati na zidu.'),h('div.imena',gb),h('label.polje','Ime muzeja',inp),h('div.red',h('button.gumb',{type:'button',onclick:()=>{zvuk.klik();s0();}},'Natrag'),h('button.gumb.glavni',{type:'button',onclick:()=>{const v=inp.value.trim();if(!v){poruka('Odaberi ili upiši ime muzeja.');inp.focus();return;}if(ruzno(v)){poruka(RUZNO);inp.focus();inp.select();return;}zvuk.tocno();st.d.lab=v;st.spremi();osvjeziIme();idi('#teren-istra');}},'Kreni')));if(P?.v)P.v.mah=1.6;};
  /* prvi put na ovom uređaju: ime i životinja, a tko već igra drugdje nastavlja odmah */
  const sI=()=>tko.replaceChildren(obrazacIgraca({naslov:'Kako se zoveš u igri?',tekst:'Već igraš na drugom uređaju? Upiši isto ime i istu životinju.',gumb:'Dalje',spremi:async(ime,ziv)=>{const r=await provjeri(ime,ziv,false);if(!r)return;if(nastavi(app,ime,ziv,r,{preuzmi:true}))return;s0();app.oblakKreni?.();}}));
  /* tko igru otvara prvi put, najprije vidi naslovnu stranicu */
  let krenuo=null;const novi=prvi&&!igraci.akt&&!igraci.svi.length,ceka=novi?new Promise(r=>krenuo=r):null,N=novi?naslovna(()=>{N0=null;krenuo();tko.querySelector('h1')?.setAttribute('tabindex','-1');tko.querySelector('h1')?.focus({preventScroll:true});}):null;let N0=N;if(N)el.append(N.el);
  prvi&&!igraci.akt&&igraci.moze?sI():s0();return{el,naslov:prvi?'':'Izgled',poslije:async()=>{await ceka;const{Preglednik}=await import('./preglednik.js');P=new Preglednik({cim:'',bg:'#2f97a0',bg2:'#1d6f7a',klasa:'lik-v'});P.el.style.cssText='position:absolute;inset:0';if(!el.isConnected)return;lik.append(P.el);await P.pokreni(p=>p.istrazivac(iz));},dispose:()=>{N0?.makni();P?.dispose();}};}
