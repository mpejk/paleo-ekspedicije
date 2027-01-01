// Stranica se ne povećava prstima: povećana igra gurnula bi gumbe izvan zaslona, a usred igre se ne može smanjiti.
// Ako se ipak poveća, vrati je, a dok se ne vrati, igra se smjesti točno u dio koji se vidi.
const D=document,V=window.visualViewport,M=D.querySelector('meta[name=viewport]'),O='width=device-width,initial-scale=1,viewport-fit=cover',Z=O+',maximum-scale=1,user-scalable=no';
for(const n of['gesturestart','gesturechange'])D.addEventListener(n,e=>e.preventDefault(),{passive:false});
D.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault();},{passive:false});
if(M)M.content=Z;
if(V){let n=0,tm=0;const igra=()=>D.getElementById('igra'),K=['left','top','right','bottom','width','height'];let moje=false;
  const pusti=()=>{if(!moje)return;moje=false;const g=igra();if(g)for(const k of K)g.style.removeProperty(k);};
  const gledaj=()=>{const s=V.scale;if(s<1.015){n=0;pusti();return;}
    /* promjena dopuštenog povećanja preglednik natjera da ponovno postavi 1 : 1 */
    if(M&&n<6&&!D.activeElement?.matches?.('input,textarea')){n++;M.content=O+',minimum-scale=1,maximum-scale=1.0'+(n%2?'1':'')+',user-scalable=no';setTimeout(()=>{M.content=Z;},60);}
    const g=igra();if(g&&!g.hidden&&!D.documentElement.classList.contains('klizi')){moje=true;const t=g.style;t.right=t.bottom='auto';t.left=V.offsetLeft+'px';t.top=V.offsetTop+'px';t.width=V.width+'px';t.height=V.height+'px';}};
  const za=()=>{clearTimeout(tm);tm=setTimeout(gledaj,90);};V.addEventListener('resize',za);V.addEventListener('scroll',za);setInterval(()=>{if(V.scale>1.015||moje)gledaj();},700);}
