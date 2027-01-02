// Dan i noć u velikim krajevima: Sunce i Mjesec putuju nebom, pali se svjetiljka, a u kampu gori vatra.
import {THREE,U,lerp,clamp,smooth,damp,patch} from './jezgra.js';
import {el} from './ikone.js';
import {zvuk} from './zvuk.js';
import {moc} from './kartice.js';
import {Ugodaj,Nebesa,SUTON} from './ugodaj.js';
const V=THREE.Vector3,TAU=Math.PI*2,C=x=>new THREE.Color(x);
/* noć je modra i vedra: na zaslonu mobitela mora se vidjeti kamo se ide */
const NOC={sunI:.90,sunCol:'#8fb2f2',hemiI:.62,hemiSky:'#43669a',hemiGround:'#27303f',env:.20,fog:'#101f36',top:'#050b1b',mid:'#0c1d38',hor:'#1d3456',cloudCol:'#2a3b57',cloud:.16,star:1,disk:1,uSun:'#7f96c4',uFogSun:'#26406a',vSh:'#1c4250',vDp:'#071c28',vSky:'#1a2f50'},
  ZORA={...SUTON,sunCol:'#ffb27c',hemiSky:'#a49ab8',fog:'#d9a99a',top:'#3b5f97',mid:'#c3949c',hor:'#ffc08a',cloudCol:'#ffb9a4',uSun:'#ffc08c',uFogSun:'#ffb07a',disk:1};
/* lipanjska noć na sjeveru: Sunce samo načas zađe, a nebo ostane svijetlo */
const BIJELA={...SUTON,sunI:1.5,sunCol:'#ffb58a',hemiI:1.0,hemiSky:'#8fa4cf',hemiGround:'#5d5563',env:.42,fog:'#b79fb4',top:'#34528f',mid:'#8b86b8',hor:'#ffb48c',cloudCol:'#f2a9a6',cloud:.5,star:.05,disk:1,uSun:'#ffb58a',uFogSun:'#ffad86',vSh:'#5f7f8e',vDp:'#24404e',vSky:'#8b8fb8'};
const SVG={bijela:'<path d="M6 3h7l1 5-2 3v9H7v-9L5 8l1-5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M17 4l3-1M17.500 7.500H21M17 11l3 1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',uv:'<path d="M6 3h7l1 5-2 3v9H7v-9L5 8l1-5Z" fill="currentColor"/><path d="M17 4l3-1M17.500 7.500H21M17 11l3 1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',mrak:'<path d="M6 3h7l1 5-2 3v9H7v-9L5 8l1-5Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M3 3l17 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
export const svg=p=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','ik');s.setAttribute('aria-hidden','true');s.innerHTML=p;return s;};
/** obični materijali dobiju isto svjetlo svjetiljke i istu maglu kao ostatak svijeta */
export function osvijetli(o){o.traverse(q=>{for(const m of Array.isArray(q.material)?q.material:q.material?[q.material]:[])if(m.isMeshStandardMaterial&&!Object.hasOwn(m,'customProgramCacheKey')&&!Object.hasOwn(m,'onBeforeCompile')){patch(m,{key:'obicno'});m.needsUpdate=true;}});return o;}
/** vrati null na stranici koja je otvorena prije ove nadogradnje: tada jednostavno ostaje dan */
export function doba(X,{proslo=false}={}){const{w,Z,K,D}=X,p=w.prikaz,n=p.nebo?.u;if(!U.uLampP||!n?.uMj)return null;
  const u=new Ugodaj(w),N=new Nebesa(u,1.05),S=u.cilj(SUTON),R=u.cilj(ZORA),bn=!!D.bijela,M=u.cilj(bn?BIJELA:NOC),kl=proslo?'satP':'sat',vj0=u.vjetar;delete u.br.exp;
  /* u magli ravnice noć ne smije biti gušća nego dan */for(const q of[S,R,M])q.b.fogD=u.A.b.fogD*(q===M?.8:1);
  const spremno=()=>proslo?!!Z.uvodP:!!Z.uvod&&K.koraci.some(([k])=>k!=='foto'&&Z[k]);
  const zad=Number.parseFloat(Z[kl]);let H=Number.isFinite(zad)?clamp(zad,-Math.PI,Math.PI):spremno()?(proslo?.2:.95):-.15,alt=false,tS=0,brzo=null,faza='',vF=0,flas=0;
  const s=new V(),L=new V(),f=new V(),zid=new V();
  /* ---------- svjetiljka ---------- */
  const B={bijela:C('#ffedc8').multiplyScalar(1.55),uv:C('#5a34ff').multiplyScalar(.62),auto:C('#fff1d6').multiplyScalar(2.3)};let nacin=w._lampa||'bijela',jac=0;
  const gl=el('button','gumb-foto gumb-lampa');gl.type='button';gl.hidden=true;const crtaj=()=>{gl.replaceChildren(svg(SVG[nacin]));gl.dataset.n=nacin;gl.setAttribute('aria-label',nacin==='bijela'?'Svjetiljka je upaljena':nacin==='uv'?'UV svjetiljka je upaljena':'Svjetiljka je ugašena');};crtaj();
  gl.onclick=()=>{const L=O.nacini();nacin=L[(L.indexOf(nacin)+1)%L.length];w._lampa=nacin;zvuk.kucni(.5);zvuk.ton(nacin==='uv'?1500:900,0,.06,.05,'square');crtaj();gl.classList.remove('puls');O.promjena?.(nacin);};w.q('.akcije').append(gl);
  const jaka=()=>moc(X.st.d,'ledenica');
  const O={u,N,V:{obl:0,kisa:0,vjetar:0,prah:0},boja:C('#8d9596'),zastor:null,duga:0,
    spremno,nacini:()=>proslo?['bijela','mrak']:['bijela','uv','mrak'],promjena:null,
    get H(){return H;},set H(v){H=v;},get noc(){return(1-smooth(-.16,.06,N.y(H)))*(bn?.18:1);},get sat(){return(H/Math.PI*12+36)%24;},get uv(){return nacin==='uv'&&jac>.5;},get nacin(){return nacin;},get jac(){return jac;},gumb:gl,
    postaviNacin(x){nacin=x;w._lampa=x;crtaj();},munja(v=1){flas=v;},osvijetli,
    /** ubrzano nebo: do sumraka ('noc') ili do jutra ('jutro') */
    async cekaj(sto){const P=w.igrac,cilj=sto==='noc'?N.kut(-.15):N.kut(.30)*-1;let d=cilj-H;while(d<.02)d+=TAU;w.zamrzni(true);X.sn&&(X.sn.T.style.visibility='hidden');gl.style.visibility='hidden';const v=O.vatra,o=v?new V(v.x,v.y+.5,v.z):P.pos.clone().setY(P.pos.y+1.2),sm=u.smjer;let a=Math.atan2(-sm.z,-sm.x)+(sto==='noc'?-1.1:1.0);/* gleda se prema zapadu kad Sunce tone, a prema istoku kad se rađa */
      const dal=w.prikaz.cam.aspect<1?8.4:6.6;/* kamera ne smije stajati u drvetu ni u stijeni */for(const q of[0,.35,-.35,.7,-.7,1.1,-1.1]){const x=o.x+Math.cos(a+q)*dal,z=o.z+Math.sin(a+q)*dal;if(X.y(x,z)<o.y+2.2&&w.prep.every(k=>Math.hypot(k[0]-x,k[1]-z)>k[2]+1.6)){a+=q;break;}}const pos=new V(o.x+Math.cos(a)*dal,0,o.z+Math.sin(a)*dal);pos.y=Math.max(X.y(pos.x,pos.z)+1.1,o.y+.3);const gle=new V(o.x-Math.cos(a)*9,o.y+3.9,o.z-Math.sin(a)*9);await w.kadar(pos,gle,null,1);const H0=H,T=clamp(d*1.7,3.2,7);brzo=true;await w.kroz(T,k=>{H=H0+d*(k<.5?2*k*k:1-2*(1-k)*(1-k));if(H>Math.PI)H-=TAU;});brzo=null;spremi(true);await w.cekaj(.5);X.sn&&(X.sn.T.style.visibility='');gl.style.visibility='';w.vratiKadar();w.kam.skok(P.pos);X.korak?.();},
    dispose(){gl.remove();vatra(0);U.uLampP.value.w=U.uVatra.value.w=U.uUV.value=U.uMokro.value=0;U.uWind.value=vj0;}};
  const spremi=sad=>{Z[kl]=H.toFixed(3);if(sad)X.st.spremi();};
  const vatra=v=>{U.uVatra.value.w=v;};
  /* ---------- vatra u kampu ---------- */
  if(D.kamp?.vatra){const[x,z]=D.kamp.vatra,G=new THREE.Group(),dm=new THREE.MeshStandardMaterial({color:'#4a3524',roughness:.95}),km=new THREE.MeshStandardMaterial({color:'#7d756a',roughness:.95}),y=X.y(x,z);G.position.set(x,y,z);G.userData.vatra=1;const ja=(g,m,a,b,c,fn)=>{const q=new THREE.Mesh(g,m);q.position.set(a,b,c);q.castShadow=q.receiveShadow=true;q.userData.own=true;fn?.(q);G.add(q);return q;};
    for(let i=0;i<9;i++){const a=i/9*TAU;ja(new THREE.DodecahedronGeometry(.15+.03*(i%3),0),km,Math.cos(a)*.56,.05,Math.sin(a)*.56,q=>q.rotation.set(i,i*2,0));}for(let i=0;i<5;i++)ja(new THREE.CylinderGeometry(.055,.07,.8,8),dm,Math.cos(i*1.26)*.12,.22,Math.sin(i*1.26)*.12,q=>{q.rotation.set(Math.sin(i*1.26)*.9,0,-Math.cos(i*1.26)*.9);});
    for(const[a,d]of[[2.3,1.75],[-.9,1.75]])ja(new THREE.CylinderGeometry(.19,.21,1.5,12).rotateZ(Math.PI/2),dm,Math.cos(a)*d,.17,Math.sin(a)*d,q=>q.rotation.y=-a+Math.PI/2);
    const fm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,uniforms:{...U,uJ:{value:0}},vertexShader:'varying vec2 vU;void main(){vU=uv;vec3 c=(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz;vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);gl_Position=projectionMatrix*vec4(c+vec3(1.,0.,0.)*position.x+up*position.y,1.);}',fragmentShader:'uniform float uTime,uJ;uniform sampler2D uNoise;varying vec2 vU;void main(){vec2 q=vec2(vU.x-.5,vU.y);float n=texture2D(uNoise,vec2(q.x*.55+.2,q.y*.42-uTime*.55)).r,m=texture2D(uNoise,vec2(q.x*1.3-.1,q.y*.9-uTime*.95)).g;float s=.42*(1.-q.y)*smoothstep(0.,.12,q.y+.06);float f=smoothstep(s,s*.25,abs(q.x+(n-.5)*.34*q.y))*smoothstep(.18+q.y*.72,.62+q.y*.40,n*.75+m*.5);vec3 c=mix(vec3(1.,.28,.05),vec3(1.,.86,.42),smoothstep(.35,1.,f*(1.3-q.y)));gl_FragColor=vec4(c*f*1.7*uJ,f*uJ);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}),pl=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.7).translate(0,.72,0),fm);pl.position.y=.12;pl.userData.own=true;pl.renderOrder=7;G.add(pl);
    X.S.add(G);w.prepreka(x,z,.75);O.vatra={x,y,z,m:fm,j:0};
    w.tocka({pos:new V(x,y,z),r:3,dy:1.5,ikona:'vrijeme',naziv:()=>O.noc>.5?'Vatra: čekaj jutro':'Vatra: čekaj noć',radnja:()=>O.noc>.5?'Čekaj jutro':'Čekaj noć',vidi:12,uvjet:()=>!bn&&spremno()&&!X.prisila&&!X.uPoslu,akcija:()=>O.cekaj(O.noc>.5?'jutro':'noc')});}
  /* ---------- svaka slika ---------- */
  const jeCol=new THREE.Color();
  function oboji(){const y=N.y(H),jutro=H<0;s.copy(N.s);const X1=jutro?R:S;if(y>.05)u.stavi(u.A,X1,smooth(Math.min(.46,u.smjer.y*.9),.05,y));else u.stavi(X1,M,smooth(.05,-.20,y));
    const d=U.uSunDir.value,mj=!bn&&y<-.045;if(!mj){d.copy(s);if(d.y<.035){d.y=.035;d.normalize();}}else{/* puni Mjesec izlazi kad Sunce zađe, i malo je viši da sjene ne prekriju sve */d.copy(s).negate();d.y=d.y*1.15+.20;d.normalize();}
    const pr=mj?smooth(-.045,-.15,y):Math.max(bn?.8:0,smooth(-.045,.05,y));p.sun.intensity*=pr;U.uSunCol.value.multiplyScalar(mj?pr:lerp(.55,1,pr));n.uMj.value=mj?smooth(-.05,-.12,y):0;n.uOs.value.set(N.os.x,N.os.y,N.os.z,H);
    /* oblaci, kiša i vjetar preko doba dana */const W=O.V,ob=clamp(Math.max(W.obl,O.zastor?.obl||0),0,1),dan=clamp(.12+.88*smooth(-.16,.12,y),0,1);
    if(ob>.002){jeCol.copy(O.boja).multiplyScalar(dan);n.uTop.value.lerp(f2.copy(jeCol).multiplyScalar(.62),ob*.85);n.uMid.value.lerp(f2.copy(jeCol).multiplyScalar(.82),ob*.85);n.uHor.value.lerp(jeCol,ob*.8);n.uCloud.value=lerp(n.uCloud.value,1.7,ob);n.uCloudCol.value.lerp(f2.copy(jeCol).multiplyScalar(.78),ob*.9);n.uStar.value*=1-ob;n.uMj.value*=1-ob*.9;p.sun.intensity*=1-.90*ob;p.hemi.intensity*=1+ob*lerp(.42,.16,dan);U.uSunCol.value.multiplyScalar(1-.93*ob);U.uFogSun.value.lerp(jeCol,ob*.9);p.scene.fog.color.lerp(jeCol,ob*.75);if(w.voda)w.voda.u.uSky.value.lerp(jeCol,ob*.7);}
    let fd=lerp(u.br.fogD[0](),Math.max(u.A.b.fogD*2.2,.0062),clamp(W.kisa,0,1));if(O.zastor){const q=O.zastor;fd=lerp(fd,q.d,q.k);f2.copy(q.c).multiplyScalar(lerp(.3,1,dan));p.scene.fog.color.lerp(f2,q.b??q.k);if(q.nebo){const k=q.k*q.nebo;n.uTop.value.lerp(f2,k*.72);n.uMid.value.lerp(f2,k*.9);n.uHor.value.lerp(f2,k);n.uCloud.value*=1-.7*k;U.uFogSun.value.lerp(f2,k);}}u.br.fogD[1](fd);if(w.voda)w.voda.u.uFogC.value.copy(p.scene.fog.color);
    if(flas>.01){p.hemi.intensity+=flas*3.2;jeCol.set('#dfe9ff');n.uTop.value.lerp(jeCol,flas*.5);n.uMid.value.lerp(jeCol,flas*.6);n.uHor.value.lerp(jeCol,flas*.5);p.scene.fog.color.lerp(jeCol,flas*.4);}
    n.uDuga.value=O.duga*clamp(1-ob*1.2,0,1)*smooth(.02,.16,y);U.uWind.value=vj0*(1+2.6*clamp(W.vjetar,0,1));return y;}
  const f2=new THREE.Color();
  function svjetlo(dt){const P=w.igrac,au=w.mod==='vozilo',noc=O.noc,tr=noc>.22&&nacin!=='mrak'&&!w._dronom?1:0;jac=damp(jac,tr*smooth(.2,.55,noc),tr?7:5,dt);gl.hidden=noc<.2||!!X.prisila?.bezLampe;const a=P.yaw,c=Math.cos(a),z=-Math.sin(a);
    if(au){const q=w.vozilo;L.set(1,-.06,0).applyQuaternion(q.quaternion);zid.set(1.95,.85,0).applyQuaternion(q.quaternion).add(q.position);U.uLampS.value.set(L.x,L.y-.02,L.z,.80);U.uLampP.value.set(zid.x,zid.y,zid.z,jac*1.15);}
    else{const ng=clamp((w.kam.pitch??0)-(w.kam.p0||0),-.9,.9);L.set(c,-.27-ng*.55,z).normalize();U.uLampS.value.set(L.x,L.y,L.z,nacin==='uv'?.80:.86);U.uLampP.value.set(P.pos.x+c*.16,P.pos.y+1.42,P.pos.z+z*.16,jac);}
    U.uLampB.value.copy(nacin==='uv'?B.uv:au?B.auto:B.bijela);if(jaka())U.uLampB.value.multiplyScalar(1.7);U.uUV.value=nacin==='uv'?jac:0;
    if(O.vatra){const q=O.vatra,T=U.uTime.value;q.j=damp(q.j,noc>.1||brzo?1:.0,1.2,dt);q.m.uniforms.uJ.value=q.j;f.set(q.x,q.y+.75,q.z);U.uVatra.value.set(f.x,f.y,f.z,q.j*noc*(1.15+.16*Math.sin(T*11)+.12*Math.sin(T*17.3)+.08*Math.sin(T*29)));}}
  function zvukovi(){const q=O.noc>.55?'noc':'dan',k=q+(O.V.kisa>.4?'k':'')+(O.V.vjetar>.5?'v':'');if(k===faza)return;faza=k;const z0=D.zvuk||{vjetar:1},z={...z0};if(q==='noc'){z.ptice=0;z.kukci=(z.kukci||0)*.5;z.cvrcci=(z0.kukci||0)>.3?.9:.5;}z.vjetar=(z.vjetar||0)+(O.V.vjetar>.5?.8:0);zvuk.ambijent(z);}
  let prvi=true;
  O.tick=dt=>{if(p.alt){/* mala igra i radionica imaju svoje danje svjetlo */if(!alt){alt=true;O._altH=H;U.uSunDir.value.copy(u.smjer);U.uSunCol.value.copy(u.A.c.uSun);U.uFogSun.value.copy(u.A.c.uFogSun);U.uWind.value=vj0;U.uLampP.value.w=U.uVatra.value.w=U.uUV.value=0;p.scene.environmentIntensity=u.A.b.env;}return;}alt=false;
    const y=N.y(H),ide=spremno()&&!w.zauzet&&!w._ak&&!X.prisila&&!O.stoj;if(ide){H+=dt*(y>.14?.0078:y>-.14?.0086:nacin==='uv'?.0062:.0098)*(O.tempo||1);if(H>Math.PI)H-=TAU;}if((tS+=dt)>6){tS=0;spremi();}
    flas=Math.max(0,flas-dt*3.4);oboji();svjetlo(dt);if((vF-=dt)<0){vF=1;if(!prvi)zvukovi();prvi=false;}};
  O.oboji=oboji;osvijetli(p.scene);p.scene.userData.env0=u.A.b.env;X.doba=O;w._doba=O;return O;}
