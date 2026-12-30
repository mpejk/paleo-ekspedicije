// Rad bez interneta i brzo otvaranje. Popis data/datoteke.json za svaku datoteku ima otisak sadržaja:
// što je isto kao u spremištu, otvara se odmah, a što se promijenilo, dohvaća se s mreže već prvi put.
const IME='paleo-1',POPIS='data/datoteke.json',KOR=new URL('./',self.location).href;
const TESKO=/^(models|img)\//;
const oznaka=n=>new Request(KOR+'__otisak/'+n);
const cekaj=(p,ms,v=null)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(v),ms))]);
const otisak=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-1',b))].slice(0,5).map(x=>x.toString(16).padStart(2,'0')).join('');
let P=null,kad=0;
const popis=()=>{if(!P||Date.now()-kad>60000){kad=Date.now();P=fetch(POPIS,{cache:'no-cache'}).then(async o=>o.ok?new Map((await o.json()).datoteke.filter(x=>x[2]).map(x=>[x[0],x[2]])):null).catch(()=>null).then(m=>{if(!m)kad=Date.now()-45000;return m;});}return P;};
/* na popis se čeka najviše tri sekunde, i to jednom, a ne pri svakoj datoteci */
const brzoPopis=()=>{const p=popis();return cekaj(p,Math.max(0,3000-(Date.now()-kad)));};
/* svježa datoteka u spremište, zajedno s otiskom onoga što je stvarno stiglo */
const uzmi=async(c,n)=>{const o=await fetch(KOR+(n==='index.html'?'':n),{cache:'no-cache'});if(o.ok&&o.status===200){const k=o.clone(),t=o.clone();await c.put(n==='index.html'?KOR:KOR+n,k);await c.put(oznaka(n),new Response(await otisak(await t.arrayBuffer())));}return o;};
const imam=async(c,n,o)=>{const h=await c.match(oznaka(n));return!!h&&await h.text()===o;};
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(IME),m=await popis();if(m)await Promise.allSettled([...m].filter(([n])=>!TESKO.test(n)).map(async([n,o])=>{if(!await imam(c,n,o))await uzmi(c,n);}));await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('paleo-')&&k!==IME)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(KOR)||r.headers.has('range'))return;
  const n=r.mode==='navigate'?'index.html':decodeURIComponent((u.origin+u.pathname).slice(KOR.length))||'index.html';if(n===POPIS)return;
  if(r.mode==='navigate')kad=0;
  e.respondWith((async()=>{const c=await caches.open(IME),kljuc=n==='index.html'?KOR:KOR+n,s=await c.match(kljuc),m=await brzoPopis(),o=m?.get(n);
    if(s&&o&&await imam(c,n,o))return s;
    /* popis nije stigao: veze nema ili je jedva živa, pa sve odmah iz spremišta */
    if(s&&!m)return s;
    const f=uzmi(c,n);if(!s)return f;
    /* spora veza: poslije nekoliko sekundi posluži spremljenu inačicu */
    e.waitUntil(f.catch(()=>{}));const x=await cekaj(f.catch(()=>null),8000);return x&&x.ok?x:s;})());});
