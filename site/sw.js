// Rad bez interneta. Kod i sadržaj: najprije mreža, pa spremljeno. Modeli, slike i pisma: odmah iz spremišta, a u pozadini se osvježe.
const IME='paleo-1',TESKO=/\/(models|img|fonts|vendor)\//;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(IME);try{const L=(await(await fetch('data/datoteke.json',{cache:'no-cache'})).json()).datoteke;await Promise.allSettled(L.filter(x=>!TESKO.test('/'+x[0])||/fonts|vendor/.test(x[0])).map(x=>c.add(new Request(x[0]==='index.html'?'./':x[0],{cache:'no-cache'}))));}catch{}await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('paleo-')&&k!==IME)await caches.delete(k);await self.clients.claim();})());});
const mreza=async(r,c)=>{const o=await fetch(r);if(o.ok&&o.status===200)c.put(r,o.clone());return o;};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  e.respondWith((async()=>{const c=await caches.open(IME);const kljuc=r.mode==='navigate'?'./':r;
    if(TESKO.test(u.pathname)){const s=await c.match(r);if(s){e.waitUntil(mreza(r,c).catch(()=>{}));return s;}return mreza(r,c);}
    /* spora veza: poslije 4 sekunde uzmi spremljenu inačicu */
    const s=await c.match(kljuc);const m=fetch(r).then(o=>{if(o.ok&&o.status===200)c.put(kljuc,o.clone());return o;});if(!s)return m;e.waitUntil(m.catch(()=>{}));return Promise.race([m.catch(()=>s),new Promise(x=>setTimeout(()=>x(s),4000))]).then(o=>o.ok?o:s);})());});
