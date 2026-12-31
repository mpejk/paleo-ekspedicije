// Zajednički alat za metode: crtež u SVG-u, povlačenje prstom i ponovljivi slučajni brojevi.
export const PI=Math.PI,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),RAD=PI/180;
export const slucaj=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const svg=(vb,s)=>{const d=document.createElement('div');d.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb[0]} ${vb[1]}" class="met-s"><svg width="${vb[0]}" height="${vb[1]}" viewBox="0 0 ${vb[0]} ${vb[1]}">${s}</svg></svg>`;return d.firstChild;};
export const tocka=(s,e)=>{const m=s.getScreenCTM();return m?[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]:[0,0];};
export const povuci=(s,fn,gore)=>{let id=null;s.style.touchAction='none';s.onpointerdown=e=>{id=e.pointerId;try{s.setPointerCapture(id);}catch{}fn(tocka(s,e),true);};s.onpointermove=e=>{if(e.pointerId===id)fn(tocka(s,e),false);};s.onpointerup=s.onpointercancel=e=>{if(e.pointerId===id){id=null;gore?.();}};};
