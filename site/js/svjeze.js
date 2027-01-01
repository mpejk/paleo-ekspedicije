// Nova inačica stiže sama. Otvorena igra inače danima radi sa starim kodom, pa popravak ne bi stigao do igrača.
// Na novu prijeđe samo kad to ništa ne prekida: kad se igrač vrati u igru ili kad mijenja stranicu. Mjesto i napredak ostaju.
const KL='paleo-svjeze',kod=/^(index\.html|(js|css|vendor)\/.*|data\/(?!datoteke).*)$/;
let moj=null,nova=false,kad=0,skriven=0,radi=false,O={};
const otisak=()=>fetch('data/datoteke.json',{cache:'no-cache'}).then(async o=>o.ok?(await o.json()).datoteke.filter(x=>x[2]&&kod.test(x[0])).map(x=>x[0]+x[2]).join():null).catch(()=>null);
async function provjeri(){if(nova||Date.now()-kad<45000)return;kad=Date.now();const t=await otisak();if(!t)return;if(moj===null)moj=t;else if(t!==moj)nova=true;}
const smije=()=>{try{return Date.now()-(+sessionStorage.getItem(KL)||0)>180000;}catch{return false;}};
const prijedi=()=>{try{sessionStorage.setItem(KL,Date.now());}catch{return false;}O.spremi();location.reload();return true;};
/** pri promjeni stranice: true znači da se stranica upravo otvara u novoj inačici */
export const naPutu=()=>radi&&nova&&smije()&&prijedi();
export function pokreni(o){O=o;radi=true;provjeri();
  document.addEventListener('visibilitychange',async()=>{if(document.hidden){skriven=Date.now();return;}const dugo=Date.now()-skriven>20000;await provjeri();if(nova&&dugo&&!document.hidden&&smije()&&O.mirno())prijedi();});
  setInterval(()=>{if(!document.hidden)provjeri();},300000);}
