// Što je sljedeće: u svakom trenutku jedan jasan korak, a kad je mjesto gotovo, kamo dalje i što još ovdje čeka.
import {EKSPEDICIJE,MJESTA,poznate,bio,gotovaE} from './podaci.js';
import {poziv} from './krajevi.js';
import {iduciSlucaj} from './cudno.js';
import {danas} from './dan.js';
const naziv=i=>MJESTA.find(m=>m.id===i)?.n||'';
/** kamo dalje izvan ovog mjesta; v: nova | radio | nastavi | dan */
export function dalje(app,ovdje=''){const d=app.st.d,P=poznate(d),sam=i=>i!==ovdje,n=P.find(i=>sam(i)&&!bio(d,i));if(n)return{v:'nova',id:n,t:`U muzeju te čeka nova ekspedicija: ${naziv(n)}.`};
  if(app.mozeKraj&&poziv(d,EKSPEDICIJE.filter(e=>gotovaE(d,e.id)).length))return{v:'radio',t:'U muzeju zvoni radio. Netko te treba!'};
  const s=P.find(i=>sam(i)&&!gotovaE(d,i));if(s)return{v:'nastavi',id:s,t:`Ekspedicija ${naziv(s)} još nije gotova. Karta je u muzeju.`};
  const D=app.mozeKraj&&danas(d);return D&&!D.gotov?{v:'dan',t:'U muzeju te čeka poziv dana.'}:null;}
/** mjesto je gotovo: najprije kamo dalje, a tko ostane, dobije što je ovdje još ostalo. L: [{t,uz,cilj}] */
export function gotovo(w,L,app=w.app){const e=w.exp.id,O=app._ostaje||(app._ostaje={}),D=dalje(app,e),m=(g='')=>['U muzej',()=>app.izadji('#teren-muzej'),g],hitno=D&&/nova|radio/.test(D.v);L=L.filter(Boolean);
  if(L.length&&(O[e]||!hitno))return w.zadatak(L[0].t,L[0].cilj||null,{uz:L[0].uz||'',slob:1,gumbi:[m()]});
  w.zadatak('Ovdje je sve gotovo!',null,{uz:D?.t||'Za danas je to sve. Sutra zove novi poziv dana.',kraj:1,gumbi:[m('glavni'),...(L.length?[['Ostajem još',()=>{O[e]=1;w.osvjezi?.();}]]:[])]});}
/** čudan slučaj koji ovdje još nije riješen: danas se dogodi sam, a u prošlost treba ući */
export const cudnoOvdje=(w,tV)=>{const d=w.app.st.d,e=w.exp.id,a=iduciSlucaj(d,e+'-d'),b=!a&&iduciSlucaj(d,e+'-p');return a?{t:a.sto[0],uz:a.sto[1]}:b?{t:'Uđi u vremeplov',uz:b.trag,cilj:tV}:null;};
/** prošlost: sve je snimljeno. Ako se ovdje još nešto sprema, to dolazi prije povratka. */
export function prosloGotovo(w,tV,t='Vrati se kroz vremeplov'){const d=w.app.st.d,e=w.exp.id,c=gotovaE(d,e)&&iduciSlucaj(d,e+'-p');if(c)return w.zadatak(c.sto[0],null,{uz:c.sto[1],slob:1});w.zadatak(t,tV);}
/** cilj koji se miče: najbliža životinja koju još treba snimiti */
export const ciljZiv=(w,mete,ok)=>({r:13,zivo:1,get pos(){const P=w.igrac?.pos;if(!P)return null;let b=null,n=1e9;for(const m of mete)if(ok(m.id)&&m.q.obj.visible!==false){const p=m.q.pos,e=Math.hypot(p.x-P.x,p.z-P.z);if(e<n){n=e;b=p;}}return b;}});
const broj=['','jedan skriveni nalaz','dva skrivena nalaza','tri skrivena nalaza'];
export const josSkriveno=(n,uz,cilj=null)=>n>0?{t:`Nađi još ${broj[n]||n+' skrivenih nalaza'}`,uz,cilj}:null;
