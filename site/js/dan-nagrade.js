// Što čeka na kraju zadatka dana: jednom u tjednu rijedak nalaz, a svaki dan zvjezdice i korak bliže novoj opremi.
import {el,ikona} from './ikone.js';
import {zvuk} from './zvuk.js';
import {tjedan,rijeseno} from './dan.js';
import {NALAZI} from './podaci.js';
import {dijelovi} from './jezgra.js';
import {NAGRADE,mojeNagrade,slaviNagrade} from './nagrade.js';
import {list} from './dan-teren.js';
/** rijetki nalazi ovoga kraja koje igrač još nema */
export const rijetki=X=>(X.K.rijetko||[]).filter(i=>NALAZI[i]&&!X.st.d.nalazi.some(n=>n.id===i));
export async function nagradeDana(X,M,{iskopaj,zvijezda}){const{w,st}=X,d=st.d,n=rijeseno(d),pr=mojeNagrade(d).filter(q=>!(q.u[0]==='d'&&q.u[1]>=n)).map(q=>q.id),T=tjedan(M.D),R=d.rj?.[T]?[]:rijetki(X);
  const RD=R.length?await dijelovi('rijetko-'+X.K.id.slice(2)).catch(()=>null):null;if(RD){await w.cekaj(.3);const id=R[T%R.length];zvuk.zoom?.();await list(w,{naslov:'Ispod viri još nešto!',tekst:'Ovakav nalaz ne iskopa se svaki dan. Čisti polako.',gumb:'Očisti'});if(w.gotovo)return;await iskopaj(id,{gumb:'U dnevnik',g:RD[id].geometry});if(w.gotovo)return;(d.rj||(d.rj={}))[T]=id;st.spremi();w.nalaz(id);await w.cekaj(.6);}
  for(const o of w.ui.querySelectorAll('.obavijest'))o.remove();await plocica(w,{n,zvijezda});if(w.gotovo)return;await slaviNagrade(w.app,w.ui,pr);}
/** zvjezdice za današnji posao i put do iduće opreme */
function plocica(w,{n,zvijezda}){const L=NAGRADE.filter(q=>q.u[0]==='d').sort((a,b)=>a.u[1]-b.u[1]),s=L.find(q=>q.u[1]>n),p0=[...L].reverse().find(q=>q.u[1]<=n)?.u[1]||0,f=el('div','dz-zv');f.setAttribute('role','img');f.setAttribute('aria-label',`Zvjezdica: ${zvijezda} od 3`);for(let i=0;i<3;i++){const k=ikona('zvijezda');if(i<zvijezda)k.classList.add('da');f.append(k);}const g=el('figure','dz-n');g.append(f);
  if(s){const t=el('div','traka'),i=el('i');i.style.width=p0/s.u[1]*100+'%';t.append(i);g.append(t);setTimeout(()=>{i.style.width=n/s.u[1]*100+'%';},350);}zvuk.nalaz();
  return list(w,{slika:g,naslov:'Zadatak dana riješen!',tekst:s?`Nova oprema čeka na ${s.u[1]}. zadatku, a ti imaš ${n}. Sutra stiže novi posao.`:`Riješeno: ${n}. Sutra stiže novi posao.`,gumb:'Super!'});}
