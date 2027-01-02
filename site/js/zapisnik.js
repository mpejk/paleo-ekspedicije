// Zadnjih nekoliko događaja na ovom uređaju: što je igrač radio i je li nešto puklo. Nikamo ne ide, osim kad igrač sam prijavi grešku.
const KL='paleo-zapisnik',NAJ=40;let L=[],t=0;try{L=JSON.parse(localStorage.getItem(KL)||'[]');if(!Array.isArray(L))L=[];}catch{}
const spremi=()=>{t=0;try{localStorage.setItem(KL,JSON.stringify(L));}catch{}};
export function pisi(vrsta,x){const s=String(x??'').slice(0,180),z=L[L.length-1];if(z&&z[1]===vrsta&&z[2]===s)return;L.push([Date.now(),vrsta,s]);if(L.length>NAJ)L.splice(0,L.length-NAJ);if(!t)t=setTimeout(spremi,900);}
export const zapisnik=()=>L.slice();
const gdje=(f,l)=>f?` (${String(f).split('/').pop()}:${l||'?'})`:'';
addEventListener('error',e=>{if(e.message)pisi('greska',e.message+gdje(e.filename,e.lineno));});
addEventListener('unhandledrejection',e=>pisi('greska',(e.reason?.message||e.reason)+gdje((/\/([\w-]+\.js:\d+)/.exec(e.reason?.stack||'')||[])[1])));
addEventListener('webglcontextlost',()=>pisi('greska','slika je izgubljena (webglcontextlost)'),true);
addEventListener('pagehide',()=>{if(t){clearTimeout(t);spremi();}});
const ce=console.error.bind(console);console.error=(...a)=>{pisi('greska',a.map(x=>x?.message?x.message+gdje((/\/([\w-]+\.js:\d+)/.exec(x.stack||'')||[])[1]):typeof x==='string'?x:'').join(' '));ce(...a);};
