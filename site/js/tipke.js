// Računalo: kako se hoda mišem i tipkama. Uputa stoji dolje lijevo dok igrač ne prohoda, pa se makne.
const M=matchMedia('(pointer:coarse)'),H=document.documentElement,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
const znak=mis=>H.classList.toggle('mis',mis);znak(!M.matches);
/* laptop s dodirnim zaslonom: uputa ide uz ono čime igrač upravo igra */
addEventListener('pointerdown',e=>znak(e.pointerType==='mouse'),{capture:true,passive:true});addEventListener('keydown',e=>{if(/^(Arrow|Key[WASD]$)/.test(e.code)&&!/INPUT|TEXTAREA/.test(e.target.tagName))znak(true);},{capture:true,passive:true});
const MIS=g=>`<svg viewBox="0 0 32 44" aria-hidden="true"><rect x="3" y="3" width="26" height="38" rx="13" fill="#fff" stroke="#0f3d48" stroke-width="3"/><path d="${g?'M16 4.500h1a11.500 11.500 0 0 1 10.500 11.500v3H16Z':'M16 4.500h-1A11.500 11.500 0 0 0 4.500 16v3H16Z'}" fill="#ff6a2b"/><path d="M4 19h24M16 4v15" stroke="#0f3d48" stroke-width="2.600"/></svg>`;
/** uputa u svijetu; vraća tick(dt) koji je makne kad igrač prijeđe nekoliko metara */
export function tipke(w){const b=el('div','tipke');const red=(z,t)=>{const r=el('div','tp-r'),l=el('span','tp-z');typeof z==='string'?l.innerHTML=z:l.append(...z);r.append(l,el('span','tp-t',t));b.append(r);};
  red(MIS(0),'Drži i hodaj prema pokazivaču');const k=['W','A','S','D'].map((x,i)=>el('kbd','tp-'+i,x)),g=el('span','tp-g');g.append(...k);red([g],'ili ove tipke, ili strelice');red(MIS(1),'Drži i gledaj uokolo');
  w.ui.append(b);w._stalno?.add(b);let put=0,x=null,z=0,t=0;const mis=new MutationObserver(L=>{if(H.classList.contains('mis'))for(const q of L)for(const n of q.type==='characterData'?[q.target]:q.addedNodes)rijeci(n);});mis.observe(w.ui,{childList:true,subtree:true,characterData:true});
  return{dt(dt,P){if(b.hidden||!P)return;if(x!==null&&!w.zauzet){const d=Math.hypot(P.pos.x-x,P.pos.z-z);if(d<2)put+=d;}x=P.pos.x;z=P.pos.z;if(put>9&&(t+=dt)>1.2){b.classList.add('ode');if(t>2)b.hidden=true;}},pokazi(){put=t=0;b.classList.remove('ode');b.hidden=false;},makni(){mis.disconnect();b.remove();}};}
/* upute su pisane za prst; uz miša piše miš */
const Z=[[/\bPrstom\b/g,'Mišem'],[/\bprstom\b/g,'mišem'],[/\bDrži prst\b/g,'Drži tipku miša'],[/Spusti prste sa zaslona/g,'Pusti miša i tipke'],[/Hodaj polako/g,'Drži Shift i hodaj polako']];
function rijeci(n){if(n.nodeType===3){let s=n.data;if(!/rst(om|e)\b|Drži prst|Hodaj polako/.test(s))return;for(const[a,c]of Z)s=s.replace(a,c);if(s!==n.data)n.data=s;}else if(n.nodeType===1&&/rst(om|e)\b|Drži prst|Hodaj polako/.test(n.textContent)){const T=document.createTreeWalker(n,4);while(T.nextNode())rijeci(T.currentNode);}}
