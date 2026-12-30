// Prizor s ikone preko cijelog zaslona: jama u slojevima i amonit pod pijeskom koji se briše prstom. Koriste ga prva stranica i zaključana vrata.
/* ime, širina i visina slike, sredina amonita i njegov polumjer u pikselima slike */
const SLIKE=[['46',780,1696,-.10,-1.46,1.10,6.5],['56',760,1352,-.10,-1.26,1.10,5.7],['70',960,1368,-.08,-1.12,1.28,5.6],['142',1480,1040,-1.22,0,1.18,4],['178',1600,900,-1.62,0,1.16,3.7],['216',1720,796,-1.90,0,1.04,3.3]].map(([n,w,h,ax,az,r,v])=>({n,w,h,x:w/2+ax*h/v,y:h/2+az*h/v,r:r*h/v}));
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;},slika=src=>{const i=el('img');i.src=src;i.alt='';i.decoding='async';i.draggable=false;return i;};
export function prizor(tekst,{cetka,nalaz,uputa='Obriši pijesak prstom'}={}){
  const E=el('div','prizor'),cv=el('canvas'),kom=el('canvas'),zr=el('canvas','zrnca'),kist=slika('img/naslovna/kist.webp'),pil=el('div','prizor-u'),T=el('div','prizor-t');kist.className='prizor-k';pil.textContent=uputa;pil.setAttribute('aria-hidden','true');cv.className='pijesak';cv.setAttribute('aria-hidden','true');T.append(tekst);E.append(cv,zr,kist,pil,T);
  let S=null,B=null,R={x:0,y:0,w:1,h:1},g=null,gotov=false,ziv=true,dirnut=false,tocke=[],zrna=[],raf=0,zad=0,kx=0,ky=0;const mirno=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* otisak kista: nejednaki tragovi dlaka */
  const zig=el('canvas');zig.width=zig.height=128;{const c=zig.getContext('2d');for(let i=0;i<150;i++){const a=i*2.4,q=Math.sqrt(i/150)*40,x=64+Math.cos(a)*q,y=64+Math.sin(a)*q,s=c.createRadialGradient(x,y,0,x,y,13-q*.11);s.addColorStop(0,`rgba(0,0,0,${.62-q*.007})`);s.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=s;c.fillRect(0,0,128,128);}}
  const postavi=()=>{const w=E.clientWidth,h=E.clientHeight;if(!w||!h)return;const o=w/h,n=SLIKE.reduce((a,b)=>Math.abs(Math.log(b.w/b.h/o))<Math.abs(Math.log(a.w/a.h/o))?b:a);
    /* slika smije biti rastegnuta najviše 10 %, ostalo se odreže */
    let sx=w/n.w,sy=h/n.h;const q=sx/sy;if(q>1.1)sy=sx/1.1;else if(q<.9)sx=sy*.9;R={w:n.w*sx,h:n.h*sy};R.x=(w-R.w)/2;R.y=(h-R.h)/2;cv.style.cssText=`left:${R.x}px;top:${R.y}px;width:${R.w}px;height:${R.h}px`;zr.width=w;zr.height=h;
    const ds=n.w>n.h?(R.x+(n.x+n.r)*sx):(R.y+(n.y+n.r)*sy);E.classList.toggle('lezi',n.w>n.h);E.style.setProperty('--d',Math.round(ds)+'px');pil.style.left=R.x+(n.x-n.r*.12)*sx+'px';pil.style.top=Math.min(R.y+(n.y+n.r*.80)*sy,h-60)+'px';kist.style.width=Math.max(150,n.r*sx*1.75)+'px';
    if(S!==n){S=n;B=null;tocke=[];for(let i=0;i<140;i++){const a=i*2.4,d=Math.sqrt(i/140)*n.r;tocke.push([n.x+Math.cos(a)*d,n.y+Math.sin(a)*d,0]);}
      /* a = zasuto, b = očišćeno; kist precrtava b preko a, pa je na platnu uvijek neprozirna slika */
      const a=slika(`img/naslovna/${n.n}-a.webp`),b=slika(`img/naslovna/${n.n}-b.webp`);Promise.all([a,b].map(i=>i.complete&&i.naturalWidth?0:new Promise((r,x)=>{i.onload=r;i.onerror=x;}))).then(()=>{if(S!==n||!ziv)return;cv.width=n.w;cv.height=n.h;g=cv.getContext('2d');g.drawImage(gotov?b:a,0,0,n.w,n.h);B=b;E.classList.add('ima');}).catch(()=>{});}
    kistNa(R.x+(n.x+n.r*.78)*sx,R.y+(n.y+n.r*.70)*sy);};
  const kistNa=(x,y,k=0)=>{kx=x;ky=y;kist.style.transform=`translate(${x}px,${y}px) translateY(-50%) rotate(${42+k}deg)`;};
  const uSl=(x,y)=>[(x-R.x)/R.w*S.w,(y-R.y)/R.h*S.h];
  const potez=(x0,y0,x1,y1)=>{if(gotov||!B)return;const[a,b]=uSl(x0,y0),[c,d]=uSl(x1,y1),r=Math.round(S.r*.34),k=kom.getContext('2d'),L=Math.hypot(c-a,d-b),n=Math.max(1,Math.ceil(L/(r*.28)));if(kom.width!==r*2)kom.width=kom.height=r*2;for(let i=1;i<=n;i++){const x=a+(c-a)*i/n,y=b+(d-b)*i/n;k.globalCompositeOperation='copy';k.drawImage(B,x-r,y-r,r*2,r*2,0,0,r*2,r*2);k.globalCompositeOperation='destination-in';k.save();k.translate(r,r);k.rotate(Math.random()*6.3);k.drawImage(zig,-r*1.42,-r*1.42,r*2.84,r*2.84);k.restore();g.drawImage(kom,x-r,y-r);for(const t of tocke)if(!t[2]&&(t[0]-x)**2+(t[1]-y)**2<r*r*.55)t[2]=1;}
    if(L>4&&!mirno)for(let i=0;i<4&&zrna.length<140;i++)zrna.push([x1+(Math.random()-.5)*34,y1+(Math.random()-.5)*34,(x1-x0)*.10+(Math.random()-.5)*2.4,-1.2-Math.random()*2.6,1,1+Math.random()*2.2]);crtaj();
    if(dirnut&&tocke.filter(t=>t[2]).length>tocke.length*.74)zavrsi();};
  const zavrsi=()=>{if(gotov)return;gotov=true;E.classList.add('cisto');let i=0;const f=()=>{if(!B||!ziv||i++>40)return;g.globalAlpha=i>38?1:.09;g.drawImage(B,0,0,S.w,S.h);g.globalAlpha=1;requestAnimationFrame(f);};f();nalaz?.();};
  const crtaj=()=>{if(raf)return;const c=zr.getContext('2d'),k=()=>{raf=0;c.clearRect(0,0,zr.width,zr.height);zrna=zrna.filter(z=>z[4]>0);for(const z of zrna){z[0]+=z[2];z[1]+=z[3];z[3]+=.26;z[4]-=.022;c.globalAlpha=Math.max(0,z[4]);c.fillStyle=z[5]>2?'#f3d9a4':'#d69b55';c.fillRect(z[0],z[1],z[5],z[5]);}if(zrna.length&&ziv)raf=requestAnimationFrame(k);};raf=requestAnimationFrame(k);};
  let p=null;const mj=e=>{const b=E.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
  E.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,a,form,label'))return;dirnut=true;E.classList.add('dirnuto');const[x,y]=mj(e);p=[x,y];kistNa(x,y);potez(x,y,x,y);cetka?.();});
  E.addEventListener('pointermove',e=>{if(!p&&e.pointerType!=='mouse')return;const[x,y]=mj(e);if(!p){kistNa(x,y);return;}if(performance.now()-zad>120){zad=performance.now();cetka?.();}potez(p[0],p[1],x,y);kistNa(x,y,Math.max(-14,Math.min(14,(x-p[0])*.8)));p=[x,y];});
  const pusti=()=>{p=null;};addEventListener('pointerup',pusti);addEventListener('pointercancel',pusti);
  /* kist najprije sam pokaže što se radi */
  const pokazi=()=>{if(dirnut||!ziv||!S||!E.isConnected)return;if(!B){setTimeout(pokazi,200);return;}const t0=performance.now(),D=mirno?1:2300;let px=null;const k=t=>{if(dirnut||!ziv)return;const u=Math.min(1,(t-t0)/D),sx=R.w/S.w,sy=R.h/S.h,x=R.x+(S.x+S.r*(.80-.55*u+.34*Math.sin(u*Math.PI*5)))*sx,y=R.y+(S.y+S.r*(.70-.52*u+.24*Math.cos(u*Math.PI*5)))*sy;if(px)potez(px[0],px[1],x,y);px=[x,y];kistNa(x,y,Math.sin(u*31)*7);if(u<1)requestAnimationFrame(k);else kist.classList.add('ceka');};requestAnimationFrame(k);};
  const ro=new ResizeObserver(postavi);ro.observe(E);setTimeout(pokazi,900);
  return{el:E,zavrsi,get gotov(){return gotov;},makni(){ziv=false;ro.disconnect();removeEventListener('pointerup',pusti);removeEventListener('pointercancel',pusti);cancelAnimationFrame(raf);E.remove();}};}
