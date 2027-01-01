// Pozornica za pozive iz prošlosti: mali stolni prizor s vlastitim svjetlom, kamerom koja uvijek gleda ono važno, uputom i gumbom za preskakanje.
import {THREE,clamp,damp,Nebo,U} from './jezgra.js';
import {Studio} from './studio.js';
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
import {mirno,tisina} from './trenutak.js';
const stil=new Promise(r=>{if(document.querySelector('link[data-prosli]'))return r();const l=document.createElement('link');l.rel='stylesheet';l.href='css/prosli.css';l.dataset.prosli='1';l.onload=l.onerror=()=>r();document.head.append(l);});
export const V3=THREE.Vector3;
/**
 * pozornica(w,{bg,bg2,sir,dub,vis,c,el,az,sjena},fn): fn(X) gradi prizor; X.gotovo(r) ga zatvara. Vraća r ili null ako je igrač preskočio.
 * X: S scena, cam, key glavno svjetlo, petlja(fn), uputa(t), gleda({sir,dub,vis,c,el,az}), prst {on,x,y}, na {dn,mv,up}, ravnina(y), tocka(m), tiho(s), kraj({...})
 */
export async function pozornica(w,o,fn){await stil;const p=w.prikaz,st=new Studio(p,{pod:false,bg:o.bg||'#2a2320',bg2:o.bg2||'#171311'}),S=st.scene,cam=new THREE.PerspectiveCamera(o.fov||34,1,.05,o.daleko||90),ui=el('div','prosli'),cv=p.canvas;let ziv=true,res,kraja=0,X=null;const kraj=new Promise(r=>res=r);
  const q=st.key.shadow.camera,sj=o.sjena||2;q.left=q.bottom=-sj;q.right=q.top=sj;q.near=.2;q.far=sj*9;q.updateProjectionMatrix();st.key.position.set(-sj*1.2,sj*2.6,sj*1.1);
  /* vanjski prizor: nebo, sunce i izmaglica */let neb=null;if(o.nebo){const n=o.nebo;S.background=null;neb=new Nebo({sunSize:0,...n.sky});S.add(neb.mesh);S.fog=new THREE.FogExp2(n.fog,n.fogD);S.environmentIntensity=n.env??.55;st.key.color.set(n.sunCol||'#fff1d6');st.key.intensity=n.sunI??3;S.children.forEach(l=>{if(l.isDirectionalLight&&l!==st.key)l.intensity=.25;});S.add(new THREE.HemisphereLight(n.hemiSky||'#cfe3ee',n.hemiGround||'#9a8a70',n.hemiI??.9));}
  /* kamera: zadani pravokutnik uvijek stane u slobodni dio zaslona */
  const C={sir:2,dub:1.2,vis:.2,c:[0,0,0],el:1,az:0,...o},T={...C,c:[...C.c]};let brz=2.2,gT=0,dT=0,go=0,dol=0;const rub=n=>parseFloat(getComputedStyle(cv).getPropertyValue(n))||0;
  const kadar=dt=>{if(o.rucno){cam.aspect=(cv.clientWidth||2)/(cv.clientHeight||2);go=gT;dol=dT;X?.kamera?.(dt||0);cam.updateProjectionMatrix();return;}const f=dt==null||mirno()&&dt?1:1-Math.exp(-brz*dt);for(const k of['sir','dub','vis','el','az'])C[k]+=(T[k]-C[k])*f;for(let i=0;i<3;i++)C.c[i]+=(T.c[i]-C.c[i])*f;const f2=dt==null?1:1-Math.exp(-5*dt);go+=(gT-go)*f2;dol+=(dT-dol)*f2;const W=cv.clientWidth||2,H=cv.clientHeight||2,A=W/H,t=Math.tan(cam.fov*Math.PI/360),sl=Math.max(H*.3,H-go-dol),vv=C.dub*Math.abs(Math.sin(C.el))+C.vis*Math.cos(C.el),d=Math.max(C.sir/2/(t*A),vv/2/t*H/sl)+C.dub*.5*Math.cos(C.el);cam.aspect=A;cam.position.set(C.c[0]+Math.sin(C.az)*Math.cos(C.el)*d,C.c[1]+Math.sin(C.el)*d,C.c[2]+Math.cos(C.az)*Math.cos(C.el)*d);cam.lookAt(...C.c);cam.setViewOffset(W,H,0,(dol-go)/2,W,H);cam.updateProjectionMatrix();};
  const mjeri=()=>{gT=rub('--gore')+(innerHeight<500?10:58);const h=ui.querySelector('.pros-u:not([hidden])')||w.ui.querySelector('.govor');dT=rub('--dolje')+(h?h.offsetHeight+26:20);};
  /* sučelje */
  const hint=el('div','pros-u');hint.hidden=true;hint.setAttribute('role','status');const van=el('button','gumb pros-van','Preskoči');van.type='button';ui.append(hint,van);
  w.zauzet=true;w.unos.on=false;w.zamrzniUnos?.();w.ui.classList.add('studio','u-prosli');w.ui.append(ui);p.alt={scene:S,cam,fit(){mjeri();kadar();}};p.resize();mjeri();go=gT;dol=dT;kadar();
  const prst={on:false,x:0,y:0,id:null},na={},ray=new THREE.Raycaster(),n2=new THREE.Vector2(),rv=new THREE.Plane(new V3(0,1,0),0);
  const gdje=e=>{const r=cv.getBoundingClientRect();prst.x=e.clientX-r.left;prst.y=e.clientY-r.top;},dn=e=>{if(prst.on)return;prst.on=true;prst.id=e.pointerId;try{cv.setPointerCapture(e.pointerId);}catch{}gdje(e);na.dn?.(e);},mv=e=>{if(!prst.on||e.pointerId!==prst.id){if(e.pointerType==='mouse'&&!prst.on){gdje(e);na.lebdi?.(e);}return;}gdje(e);na.mv?.(e);},up=e=>{if(e.pointerId!==prst.id)return;prst.on=false;prst.id=null;na.up?.(e);};
  cv.addEventListener('pointerdown',dn);cv.addEventListener('pointermove',mv);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const zraka=()=>{n2.set(prst.x/(cv.clientWidth||1)*2-1,1-prst.y/(cv.clientHeight||1)*2);ray.setFromCamera(n2,cam);return ray;};
  X={w,p,S,cam,ui,key:st.key,prst,na,C,mirno,get ziv(){return ziv&&!w.gotovo;},
    petlja(f){w.anim.push(dt=>{if(!ziv)return true;return f(Math.min(dt,.05));});},
    gotovo(r){if(!ziv)return;ziv=false;res(r);},
    uputa(t){if(hint.textContent!==(t||'')){hint.textContent=t||'';hint.hidden=!t;hint.classList.remove('nova');void hint.offsetWidth;hint.classList.add('nova');mjeri();}},
    gleda(n,b=2.2){brz=b;Object.assign(T,n);if(n.c)T.c=[...n.c];},
    ravnina(y=0){rv.constant=-y;const v=new V3();return zraka().ray.intersectPlane(rv,v)?v:null;},zraka,
    /** gdje je točka prizora na zaslonu, u pikselima */zaslon(v){const q=v.clone().project(cam);return[(q.x+1)/2*cv.clientWidth,(1-q.y)/2*cv.clientHeight,q.z];},
    cekaj:s=>new Promise(r=>{let a=0;w.anim.push(dt=>{a+=dt;if(a>=s||!ziv){r();return true;}});}),
    async tiho(s=2.2,tik){hint.hidden=true;van.hidden=true;mjeri();await tisina(w,s,tik);van.hidden=false;},
    async reci(tko,sl,t,gumb='Dalje',ne,en){hint.hidden=true;van.hidden=true;const g=w.govor([{tko,sl,t,gumb,ne,en}]);await new Promise(r=>requestAnimationFrame(r));mjeri();const ok=await g;w.unos.on=false;van.hidden=false;mjeri();return ok;}};
  van.onclick=()=>{zvuk.klik();kraja=1;X.gotovo(null);};
  w.anim.push(dt=>{if(!ziv)return true;if(w.gotovo){X.gotovo(null);return true;}kadar(dt);});const red=()=>{mjeri();};addEventListener('resize',red);w._prosli=X;
  let r=null;try{const g=Promise.resolve(fn(X)).catch(e=>{console.error(e);X.gotovo(null);});r=await Promise.race([kraj,g.then(()=>kraj)]);}
  finally{ziv=false;w._prosli=null;removeEventListener('resize',red);cv.removeEventListener('pointerdown',dn);cv.removeEventListener('pointermove',mv);cv.removeEventListener('pointerup',up);cv.removeEventListener('pointercancel',up);w.ui.querySelectorAll('.govor,.tisina,.pros-k').forEach(q=>q.remove());w.ui.classList.remove('tiho','studio','u-prosli');ui.remove();p.alt=null;w.zauzet=false;w.zamrzni(false);w.unos.on=true;p.resize();S.traverse(m=>{if(m.userData.own){m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose?.();}});st.key.shadow.map?.dispose();}
  return kraja?null:r;}
/** mreža visina koju prst mijenja: tijesto, kamen, pijesak. boja(k,x,z,h,c) upisuje boju vrha. */
export function polje(L,B,n,m,mat,boja){const g=new THREE.PlaneGeometry(L,B,n-1,m-1).rotateX(-Math.PI/2),P=g.attributes.position,N=n*m,H=new Float32Array(N),col=new THREE.BufferAttribute(new Float32Array(N*4),4),c=new THREE.Color(),dx=L/(n-1),dz=B/(m-1);g.setAttribute('color',col);const o=new THREE.Mesh(g,mat);o.castShadow=o.receiveShadow=true;o.userData.own=true;
  return{o,g,P,H,N,n,m,dx,dz,x:k=>P.getX(k),z:k=>P.getZ(k),/** indeksi unutar pravokutnika */unutar(x0,x1,z0,z1,f){const i0=clamp(Math.floor((x0+L/2)/dx),0,n-1),i1=clamp(Math.ceil((x1+L/2)/dx),0,n-1),j0=clamp(Math.floor((z0+B/2)/dz),0,m-1),j1=clamp(Math.ceil((z1+B/2)/dz),0,m-1);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)f(j*n+i);return[i0,i1,j0,j1];},
    crtaj(i0=0,i1=n-1,j0=0,j1=m-1){const a=g.attributes.normal;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*n+i;P.setY(k,H[k]);boja(k,P.getX(k),P.getZ(k),H[k],c);col.setXYZW(k,c.r,c.g,c.b,.9);}for(let j=Math.max(1,j0-1);j<=Math.min(m-2,j1+1);j++)for(let i=Math.max(1,i0-1);i<=Math.min(n-2,i1+1);i++){const k=j*n+i,x=(H[k-1]-H[k+1])/(2*dx),y=(H[k-n]-H[k+n])/(2*dz),l=Math.hypot(x,1,y);a.setXYZ(k,x/l,1/l,y/l);}P.needsUpdate=col.needsUpdate=a.needsUpdate=true;},
    na(x,z){const i=clamp(Math.round((x+L/2)/dx),0,n-1),j=clamp(Math.round((z+B/2)/dz),0,m-1);return H[j*n+i];}};}
/** mreža iz jednostavnog oblika, sa sjenom; sama se očisti na kraju */
export const me=(g,c,o={})=>{const m=new THREE.Mesh(g,c?.isMaterial?c:new THREE.MeshStandardMaterial({color:c,roughness:.75,...o}));m.castShadow=m.receiveShadow=true;m.userData.own=true;return m;};
/** slika na platnu kao tekstura */
export function slika(a,b,f){const c=document.createElement('canvas');c.width=a;c.height=b;f(c.getContext('2d'),a,b);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
/** daske stola: toplo drvo s godovima */
export const daske=(a=1024,b=640,n=4,boje=['#7a5233','#85593a','#6f492d'])=>slika(a,b,(g)=>{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,h=b/n;for(let i=0;i<n;i++){g.fillStyle=boje[i%boje.length];g.fillRect(0,i*h,a,h);for(let k=0;k<46;k++){const y=i*h+r()*h;g.strokeStyle=r()<.5?'#00000022':'#ffe2b012';g.lineWidth=1+r()*2;g.beginPath();g.moveTo(0,y);for(let x=0;x<=a;x+=64)g.lineTo(x,y+Math.sin(x*.01+k)*3);g.stroke();}g.fillStyle='#1b0f0866';g.fillRect(0,i*h,a,3);}});
export {clamp,damp,THREE,mirno};
