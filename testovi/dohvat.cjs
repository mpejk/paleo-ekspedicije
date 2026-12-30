// node dohvat.cjs [istra,hellcreek,…]: pretraži sve kamo lik može doći (ista pravila kretanja kao u igri) i provjeri može li se do svake točke.
const {chromium}=require('playwright');const E=(process.argv[2]||'istra,hellcreek,cerrejon,more').split(',');let l=0;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const e of E)for(const V of['danas','proslost']){const c=await b.newContext({viewport:{width:393,height:700}});await c.route(/workers\.dev/,r=>r.abort());const p=await c.newPage();p.on('pageerror',x=>{l++;console.log('ERR',x.message.slice(0,300));});
await p.addInitScript(E=>{window.__brzo=1;localStorage.setItem('paleo-ekspedicije-1',JSON.stringify({v:1,lab:'Baza 66',zvuk:false,kvaliteta:.3,pas:{ime:'Rex'},koraci:{[E]:{uvod:1,uvodP:1}}}));},e);
await p.goto('http://localhost:8123/index.html#teren-'+e);await p.waitForFunction('window.spremno===1&&window.w',null,{timeout:60000});if(V==='proslost'){await p.evaluate(()=>w.exp.proslost(w));await p.waitForTimeout(1500);}
const r=await p.evaluate(()=>{w.prikaz.stop();const S=w.igrac.pos.clone(),G=.5,key=(i,j)=>i+','+j,vid=new Set([key(0,0)]),red=[[0,0,S.x,S.z]],T=w.tocke.map(t=>({n:(t.nz?t.nz():t.naziv)||t.radnja,x:t.pos.x,z:t.pos.z,r:t.prolaz||t.r,m:1e9})),camac=w.mod==='camac',Y=w.voda?.y;let max=0;
 for(let h=0;h<red.length&&h<60000;h++){const[i,j,x,z]=red[h];max=Math.max(max,Math.hypot(x-S.x,z-S.z));for(const t of T)t.m=Math.min(t.m,Math.hypot(t.x-x,t.z-z));
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(i+a,j+b);if(vid.has(k))continue;const cx=S.x+(i+a)*G,cz=S.z+(j+b)*G,P={pos:S.clone().set(x,w.teren.y(x,z),z),v:2,yaw:0};let ok=true;for(let s=0;s<14;s++){const dx=cx-P.pos.x,dz=cz-P.pos.z,d=Math.hypot(dx,dz);if(d<.12)break;const nx=P.pos.x+dx/d*Math.min(.1,d),nz=P.pos.z+dz/d*Math.min(.1,d);if(camac){for(const q of[0,.6,-.6]){const u=Math.atan2(dz,dx)+q;if(w.teren.y(nx+Math.cos(u)*1.5,nz+Math.sin(u)*1.5)>Y-.22)ok=false;}if(!ok)break;}w.pomak(P,nx,nz);P.pos.y=w.teren.y(P.pos.x,P.pos.z);}
   if(ok&&Math.hypot(cx-P.pos.x,cz-P.pos.z)<.3){vid.add(k);red.push([i+a,j+b,P.pos.x,P.pos.z]);}}}
 return{pov:Math.round(red.length*G*G),max:Math.round(max),T:T.map(t=>({n:t.n,r:t.r,m:+t.m.toFixed(2)}))};});
const lose=r.T.filter(t=>t.m>t.r-.15);l+=lose.length;console.log(`${e} ${V}: ${r.pov} m², najdalje ${r.max} m, točaka ${r.T.length}`,lose.length?'NEDOSTUPNO '+JSON.stringify(lose):'sve dostupno');await c.close();}
await b.close();console.log(l?'LOŠE: '+l:'SVE U REDU');process.exit(l?1:0);})();
