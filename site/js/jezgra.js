// Jezgra 3D prikaza: materijali, nebo, more, teren, bilje, kamera i upravljanje.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/addons/utils/SkeletonUtils.js';
export {THREE};

export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const angDiff=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d;};
export function rng(seed=1){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const hash=(x,y,s)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;};
export function noise2(x,y,s=0,p=0){const w=v=>p?((v%p)+p)%p:v;const i=Math.floor(x),j=Math.floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);
  return lerp(lerp(hash(w(i),w(j),s),hash(w(i+1),w(j),s),f),lerp(hash(w(i),w(j+1),s),hash(w(i+1),w(j+1),s),f),g)*2-1;}
export const fbm2=(x,y,o=4,s=0,p=0)=>{let a=1,r=0,n=0,q=1;for(let i=0;i<o;i++){r+=a*noise2(x*q,y*q,s+i,p*q);n+=a;a*=.5;q*=2;}return r/n;};

/* ---------- zajednički uniformi ---------- */
export const U={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new THREE.Vector3(.5,.6,.3).normalize()},uSunCol:{value:new THREE.Color('#fff1d6')},uFogSun:{value:new THREE.Color('#ffe2b0')},uFogH:{value:0},uWind:{value:1},uCaust:{value:0},uWaterY:{value:0},uLik:{value:new THREE.Vector4(0,0,0,0)},
  /* noć: svjetiljka (mjesto i jačina, smjer i širina, boja), vatra u kampu, UV svjetlo i mokro tlo */uLampP:{value:new THREE.Vector4(0,0,0,0)},uLampS:{value:new THREE.Vector4(1,0,0,.8)},uLampB:{value:new THREE.Color('#fff0d2')},uVatra:{value:new THREE.Vector4(0,0,0,0)},uUV:{value:0},uMokro:{value:0}};
function noiseTexture(){
  const n=256,d=new Uint8Array(n*n*4),r=rng(7),pts=[];const G=20;for(let i=0;i<G*G;i++)pts.push([(i%G+r())/G,(Math.floor(i/G)+r())/G]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,k=(y*n+x)*4;let f1=9,f2=9;const ci=Math.floor(u*G),cj=Math.floor(v*G);
    for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const q=pts[((cj+b+G)%G)*G+(ci+a+G)%G];let dx=Math.abs(q[0]-u),dy=Math.abs(q[1]-v);dx=Math.min(dx,1-dx);dy=Math.min(dy,1-dy);const e=Math.hypot(dx,dy)*G;if(e<f1){f2=f1;f1=e;}else if(e<f2)f2=e;}
    d[k]=clamp(fbm2(u*6,v*6,5,1,6)*.62+.5)*255;d[k+1]=clamp(fbm2(u*24,v*24,3,9,24)*.6+.5)*255;d[k+2]=clamp((f2-f1)*1.5)*255;d[k+3]=clamp(fbm2(u*3,v*3,4,21,3)*.75+.5)*255;}
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
U.uNoise.value=noiseTexture();

/* ---------- magla obojena suncem + kaustika ---------- */
const FOG=`#ifdef USE_FOG
 {vec3 vD=normalize(vWPos-cameraPosition);float fd=vFogDepth;float hh=exp(-max(vWPos.y-uFogH,0.)*.045);
 float ff=1.-exp(-pow(fogDensity*fd,1.35)*mix(.55,1.,hh));float sn=pow(max(dot(vD,uSunDir),0.),7.);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,uFogSun,sn*.75),clamp(ff,0.,1.));}
#endif`;
const PARS=`uniform float uTime;uniform sampler2D uNoise;uniform vec3 uSunDir;uniform vec3 uSunCol;uniform vec3 uFogSun;uniform float uFogH;uniform float uCaust;uniform float uWaterY;uniform vec4 uLampP;uniform vec4 uLampS;uniform vec3 uLampB;uniform vec4 uVatra;uniform float uUV;uniform float uMokro;varying vec3 vWPos;varying vec3 vRest;varying float vSway;
vec3 bumpD(vec3 n,vec3 p,float h,float hx,float hy,float k){vec3 sx=dFdx(p),sy=dFdy(p);vec3 r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);float fd=length(sx)+length(sy);k*=clamp(.02/max(fd,1e-5),0.,1.);vec3 g=sign(det)*((hx-h)*r1+(hy-h)*r2);return normalize(abs(det)*n-g*k);}
float lampa(vec3 p){vec3 l=p-uLampP.xyz;float d=length(l);return smoothstep(uLampS.w,mix(uLampS.w,1.,.5),dot(l/d,uLampS.xyz))*uLampP.w/(1.+.010*d*d);}
vec4 tri3(vec3 q,vec3 w){return texture2D(uNoise,q.zy)*w.x+texture2D(uNoise,q.xz)*w.y+texture2D(uNoise,q.xy)*w.z;}`;
/** prirodni rub svijeta: nepravilan krug oko (sx,sz). d(x,z)<0 je unutra, d>0 iza ruba. */
export const obris=(sx,sz,R,k=.08,seme=3)=>{const r=a=>R*(1+k*(noise2(Math.cos(a)*1.9+9,Math.sin(a)*1.9+9,seme)+.45*noise2(Math.cos(a)*5+9,Math.sin(a)*5+9,seme+5)));return{sx,sz,R,k,r,d:(x,z)=>Math.hypot(x-sx,z-sz)-r(Math.atan2(z-sz,x-sx))};};
export function patch(m,{vert='',vertPars='',frag='',fragPars='',color='',rough='',normal='',emissive='',noFlip=false,key=''}={}){
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nuniform float uTime;uniform float uWind;varying vec3 vWPos;varying vec3 vRest;varying float vSway;${vertPars}`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>\nvRest=position;vSway=0.;${vert}`)
      .replace('#include <fog_vertex>',`#include <fog_vertex>\n{vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvWPos=(modelMatrix*wq).xyz;}`);
    let f=s.fragmentShader.replace('#include <common>',`#include <common>\n${PARS}${fragPars}`).replace('#include <fog_fragment>',FOG)
      .replace('#include <color_fragment>',`#include <color_fragment>\n${color}`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n${rough}`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n${normal}`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\nif(uCaust>0.){vec2 cq=vWPos.xz*.11+vWPos.y*.03;float ca=texture2D(uNoise,cq+uTime*.012).b*texture2D(uNoise,cq*1.27-uTime*.010).b;totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*pow(1.-ca,9.)*uCaust*smoothstep(-.2,.7,(vec4(normal,0.)*viewMatrix).y);}
if(uLampP.w+uVatra.w>0.){vec3 nw=normalize((vec4(normal,0.)*viewMatrix).xyz);if(uLampP.w>0.){vec3 lv=normalize(uLampP.xyz-vWPos);totalEmissiveRadiance+=diffuseColor.rgb*uLampB*lampa(vWPos)*(.22+.78*max(dot(nw,lv),0.));}if(uVatra.w>0.){vec3 lv=uVatra.xyz-vWPos;float d2=dot(lv,lv);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.50,.19)*uVatra.w*(.2+.8*max(dot(nw,lv)/sqrt(d2),0.))/(1.+.085*d2);}}\n${emissive}`);
    if(noFlip)f=f.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
    s.fragmentShader=f;};
  m.customProgramCacheKey=()=>key+[vert,frag,color,rough,normal,emissive,noFlip].join('|');return m;
}
const std=o=>new THREE.MeshStandardMaterial({vertexColors:true,...o});
/** koža životinja i kosti: hrapavost iz alfe boje, ljuske iz šuma u mirnom položaju */
/** što stane između kamere i igrača, na tom mjestu postane prozirno (sitna mreža) */
const PROZOR=(a,b)=>`if(uLik.w>.5){vec3 lk=uLik.xyz-cameraPosition;float ll=length(lk);lk/=ll;float lt=dot(vWPos-cameraPosition,lk);if(lt<ll-.5){float lr=length(vWPos-cameraPosition-lk*max(lt,0.));if(smoothstep(${a.toFixed(2)},${b.toFixed(2)},lr)<.08+.9*fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584)))))discard;}}`;
export function skinMat({scale=1,bump=.6,cell=1,spec=1,env=.7,prozor=false}={}){
  const u=scale.toFixed(3),b=bump.toFixed(3),c=cell.toFixed(2);
  return patch(std({envMapIntensity:env}),{key:'koza',color:prozor?PROZOR(.5,1.25):'',fragPars:`uniform vec4 uLik;float hK(vec4 a){return mix(a.g,smoothstep(0.,.55,a.b),${c});}`,rough:'roughnessFactor=clamp(vColor.a,.05,1.);',
    normal:`{vec3 q=vRest*${u};vec3 w=abs(normalize(cross(dFdx(vRest),dFdy(vRest))));w=pow(w,vec3(4.));w/=w.x+w.y+w.z;vec3 dx=dFdx(q),dy=dFdy(q);float hh=hK(tri3(q,w));normal=bumpD(normal,-vViewPosition,hh,hK(tri3(q+dx,w)),hK(tri3(q+dy,w)),${b}*.05*smoothstep(.12,.4,vColor.a));diffuseColor.rgb*=mix(1.,.72+.42*hh,${(Math.min(1,bump)).toFixed(2)}*smoothstep(.12,.4,vColor.a));}`});
}
/* stup ili stijena između kamere i igrača dobije prozor, da igrač ne nestane iza nje */
export const stoneMat=()=>patch(std({envMapIntensity:.5}),{key:'kamen',color:PROZOR(.55,1.25).replace('uLik.w>.5','uLik.w>.9'),fragPars:'uniform vec4 uLik;',rough:'roughnessFactor=.92;',normal:`{vec3 q=vWPos*.35;vec3 w=pow(abs(normalize(cross(dFdx(vWPos),dFdy(vWPos)))),vec3(4.));w/=w.x+w.y+w.z;vec4 a=tri3(q,w),ax=tri3(q+dFdx(q),w),ay=tri3(q+dFdy(q),w);normal=bumpD(normal,-vViewPosition,a.r+a.g*.6,ax.r+ax.g*.6,ay.r+ay.g*.6,.09);diffuseColor.rgb*=.72+.55*a.r;}`});
/* prozor: samo dok kamera prati igrača, u kadru razgovora stol ostaje cijel */
export const propMat=(prozor=false)=>patch(std({envMapIntensity:.7,side:THREE.DoubleSide}),{key:'prop',...(prozor?{color:PROZOR(.45,1.1).replace('uLik.w>.5','uLik.w>.9'),fragPars:'uniform vec4 uLik;'}:{}),rough:'roughnessFactor=clamp(vColor.a,.05,1.);'});
export function plantMat({amp=.12,trans=.55,water=false}={}){
  return patch(std({side:THREE.DoubleSide,roughness:.85,envMapIntensity:.45}),{key:'bilje',noFlip:true,
    vert:`{vSway=color.a;vSklon=0.;\n#ifdef USE_INSTANCING\nvec3 ip=vec3(instanceMatrix[3]);\n/* cijeli grm koji stoji ispred lika se makne, umjesto da se u njemu vidi rupa */\nif(uLik.w>.5){vec3 lk=uLik.xyz-cameraPosition;float ll=length(lk);lk/=max(ll,.001);vec3 cg=(modelMatrix*vec4(ip,1.)).xyz-cameraPosition;cg.y+=.45*length(vec3(instanceMatrix[0]));float lt=dot(cg,lk);if(ll>.6&&lt<ll+.1&&lt>-1.6)vSklon=1.-smoothstep(.95,1.75,length(cg-lk*clamp(lt,0.,ll)));}\n#else\nvec3 ip=vec3(0.);\n#endif\nfloat ph=uTime*${water?'.9':'1.7'}+ip.x*.35+ip.z*.27;float gu=.55+.45*sin(uTime*.37+ip.x*.05);transformed.x+=(sin(ph)+.35*sin(ph*2.7+position.y*3.))*color.a*${amp.toFixed(3)}*gu*uWind;transformed.z+=(cos(ph*.83)+.3*sin(ph*3.1+position.x*4.))*color.a*${(amp*.8).toFixed(3)}*gu*uWind;}`,
    /* grane i debla između kamere i lika postanu prozirni, da se lik uvijek vidi */
    vertPars:'uniform vec4 uLik;varying float vSklon;',fragPars:'uniform vec4 uLik;varying float vSklon;',color:`if(vSklon>.02&&vSklon*1.05>fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584)))))discard;${PROZOR(.45,1.5)}`+`diffuseColor.rgb*=.86+.3*texture2D(uNoise,vWPos.xz*.013).a;`,
    emissive:`{vec3 vD=normalize(vWPos-cameraPosition);float tr=pow(max(dot(vD,uSunDir),0.),3.)*${trans.toFixed(2)}*smoothstep(.05,.5,vSway);totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*tr;}`});
}

/* ---------- učitavanje ---------- */
const loader=new GLTFLoader(),cache=new Map();
export const napredak={gotovo:0,ukupno:0,cb:null};
export function ucitaj(name){
  if(!cache.has(name)){napredak.ukupno++;cache.set(name,loader.loadAsync(`models/${name}.glb`).then(g=>{napredak.gotovo++;napredak.cb?.(napredak);return g;}));}
  return cache.get(name);
}
export async function dijelovi(name){const g=await ucitaj(name),o={};g.scene.traverse(m=>{if(m.isMesh)o[m.name]=m;});return o;}
export async function bice3D(name,mat){const g=await ucitaj(name),o=cloneSkinned(g.scene);o.traverse(m=>{if(m.isMesh){m.material=mat;m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;}});const b={};o.traverse(n=>{if(n.isBone)b[n.name]=n;});return {obj:o,bones:b};}

/* ---------- nebo ---------- */
export class Nebo{
  constructor(p){this.u={uTop:{value:new THREE.Color(p.top)},uMid:{value:new THREE.Color(p.mid)},uHor:{value:new THREE.Color(p.hor)},uCloud:{value:p.clouds??.5},uCloudCol:{value:new THREE.Color(p.cloudCol||'#ffffff')},uSunSize:{value:p.sunSize??1},uStar:{value:0},/* puni Mjesec, okret zvijezda oko nebeskog pola i duga nasuprot Suncu */uMj:{value:0},uOs:{value:new THREE.Vector4(0,1,0,0)},uDuga:{value:0}};
    const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{...U,...this.u},vertexShader:'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader:`uniform vec3 uTop,uMid,uHor,uSunDir,uSunCol,uFogSun,uCloudCol;uniform float uCloud,uTime,uSunSize,uStar,uMj,uDuga;uniform vec4 uOs;uniform sampler2D uNoise;varying vec3 vD;
      void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.22,y));c=mix(c,uTop,smoothstep(.12,.85,y));float s=max(dot(d,uSunDir),0.);c=mix(c,uFogSun,pow(s,7.)*.75*(1.-smoothstep(0.,.5,y)*.6));c+=uSunCol*pow(s,60.)*.25;
      if(uStar>0.&&d.y>0.){float oc=cos(uOs.w),os=sin(uOs.w);vec3 e=d*oc+cross(uOs.xyz,d)*os+uOs.xyz*dot(uOs.xyz,d)*(1.-oc);{float b=dot(e,normalize(vec3(.62,.30,-.72)));float n=texture2D(uNoise,e.xz*.55+e.y*.3).a*.7+texture2D(uNoise,e.xy*1.7).r*.45;c+=vec3(.42,.50,.66)*exp(-b*b*26.)*smoothstep(.42,.86,n)*.20*uStar*smoothstep(.02,.3,d.y);}for(int k=0;k<2;k++){vec3 q=e*(k==0?64.:118.),i=floor(q),f=fract(q)-.5;float h=fract(sin(dot(i,vec3(12.9898,78.233,37.719)))*43758.5453);float r=k==0?.30:.36;c+=mix(vec3(.72,.84,1.),vec3(1.,.90,.74),fract(h*917.))*step(.955,h)*smoothstep(r,0.,length(f))*(.55+.45*sin(uTime*2.2+h*700.))*uStar*smoothstep(0.,.22,d.y)*(k==0?1.5:.7);}}
      if(uCloud>0.&&d.y>.015){vec2 q=d.xz/(d.y+.12)*.09+vec2(uTime*.0009,0.);float n=texture2D(uNoise,q).a*.62+texture2D(uNoise,q*2.7+.3).r*.28+texture2D(uNoise,q*7.).g*.10;float k=smoothstep(.62-uCloud*.22,.80-uCloud*.12,n);float n2=texture2D(uNoise,q+uSunDir.xz*.02).a;vec3 cc=mix(uCloudCol,mix(uMid,uTop,.35)*.92,clamp((n2-.42)*1.8,0.,.75));cc+=uFogSun*pow(s,5.)*.35;c=mix(c,cc,k*smoothstep(.015,.16,d.y)*.92);}
      c+=uSunCol*smoothstep(.99955/uSunSize,.99985,s)*3.*step(.001,uSunSize)*(1.-uMj);if(uMj>0.){vec3 rr=normalize(cross(uSunDir,vec3(0.,1.,0.)));vec2 q=vec2(dot(d,rr),dot(d,cross(rr,uSunDir)))*13.;float mo=.70+.55*smoothstep(.34,.62,texture2D(uNoise,q*.55+vec2(.37,.18)).a);c=mix(c,vec3(.93,.92,.84)*mo*1.25,smoothstep(.99865,.99888,s)*uMj);}
      if(uDuga>0.){float a=acos(clamp(dot(d,-uSunDir),-1.,1.))*57.3;float h=(a-40.2)/2.2;if(h>-.6&&h<1.6)c+=clamp(vec3(smoothstep(.35,.85,h)*smoothstep(1.5,1.,h),smoothstep(0.,.45,h)*smoothstep(1.,.55,h),smoothstep(-.5,0.,h)*smoothstep(.5,.1,h)),0.,1.)*uDuga*.34*smoothstep(-.02,.08,d.y);}gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`});
    this.mesh=new THREE.Mesh(new THREE.SphereGeometry(400,40,24),m);this.mesh.frustumCulled=false;this.mesh.renderOrder=-10;}
}
/* ---------- teren ---------- */
export class Teren{
  constructor({size=180,seg=180,h,color,rock=.5,detail=.9,wet=0,cx=0,cz=0,slojevi=''}){
    this.size=size;this.seg=seg;this.cx=cx;this.cz=cz;const n=seg+1,g=new THREE.PlaneGeometry(size,size,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position,H=this.H=new Float32Array(n*n);
    for(let i=0;i<n*n;i++){const x=p.getX(i)+cx,z=p.getZ(i)+cz;H[i]=h(x,z);p.setXYZ(i,x,H[i],z);}
    g.computeVertexNormals();const N=g.attributes.normal,c=new Float32Array(n*n*4),t=new THREE.Color();
    for(let i=0;i<n*n;i++){const r=color(p.getX(i),p.getZ(i),H[i],N.getY(i),t);c[i*4]=t.r;c[i*4+1]=t.g;c[i*4+2]=t.b;c[i*4+3]=typeof r==='number'?r:rock;}
    g.setAttribute('color',new THREE.BufferAttribute(c,4));
    this.mat=patch(std({envMapIntensity:.45,roughness:1}),{key:'teren'+wet,
      color:`{vec2 q=vWPos.xz;float a=texture2D(uNoise,q*.021).a,b=texture2D(uNoise,q*.11).r,d=texture2D(uNoise,q*.63).g;float rk=vColor.a;vec3 k=vec3(.62+.32*a+.30*b+.18*d);diffuseColor.rgb*=mix(k,k*(.80+.5*smoothstep(.02,.22,texture2D(uNoise,q*.045+texture2D(uNoise,q*.11).r*.02).b)),rk);${slojevi}}`,
      rough:wet?`roughnessFactor=mix(.95,.16,smoothstep(${(wet+.35).toFixed(2)},${wet.toFixed(2)},vWPos.y+texture2D(uNoise,vWPos.xz*.05).a*.3-.15));diffuseColor.rgb*=mix(1.,.62,smoothstep(${(wet+.4).toFixed(2)},${wet.toFixed(2)},vWPos.y));`:'roughnessFactor=.95;if(uMokro>0.){float lo=smoothstep(.50,.30,texture2D(uNoise,vWPos.xz*.045).r)*smoothstep(.90,.985,normalize((vec4(vNormal,0.)*viewMatrix).xyz).y);float mk=uMokro*(.55+.45*lo);diffuseColor.rgb*=1.-.46*mk;roughnessFactor=mix(.95,mix(.62,.10,lo),mk);}',
      fragPars:`float tH(vec2 q,float r){return texture2D(uNoise,q*.19).r*1.1+.42*texture2D(uNoise,q*.83).g+.16*texture2D(uNoise,q*2.7).r-r*.9*(1.-smoothstep(0.,.16,texture2D(uNoise,q*.045+texture2D(uNoise,q*.11).r*.02).b));}`,
      normal:`{vec2 q=vWPos.xz;float e=max(.012,length(fwidth(q))*.8),r0=vColor.a,h0=tH(q,r0);vec2 g=vec2(tH(q+vec2(e,0.),r0)-h0,tH(q+vec2(0.,e),r0)-h0)/e*${(detail*.055).toFixed(4)};g/=1.+.75*length(g);vec3 wn=inverseTransformDirection(normal,viewMatrix);normal=normalize((viewMatrix*vec4(normalize(wn-vec3(g.x,0.,g.y)),0.)).xyz);diffuseColor.rgb*=.86+.20*h0;}`});
    this.mesh=new THREE.Mesh(g,this.mat);this.mesh.receiveShadow=true;this.n=n;
  }
  y(x,z){const s=this.size,k=this.seg,u=clamp((x-this.cx+s/2)/s*k,0,k-1e-4),v=clamp((z-this.cz+s/2)/s*k,0,k-1e-4),i=u|0,j=v|0,f=u-i,g=v-j,n=this.n,H=this.H,a=H[j*n+i],b=H[j*n+i+1],c=H[(j+1)*n+i],d=H[(j+1)*n+i+1];return f+g<1?a+(b-a)*f+(c-a)*g:d+(c-d)*(1-f)+(b-d)*(1-g);}
  slope(x,z,e=.6){return Math.hypot(this.y(x+e,z)-this.y(x-e,z),this.y(x,z+e)-this.y(x,z-e))/(2*e);}
  heightTex(){const n=this.n,t=new THREE.DataTexture(this.H,n,n,THREE.RedFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;}
}
/* ---------- more ---------- */
export class Voda{
  constructor({teren,y=0,shallow='#5fd0c5',deep='#0b5566',size=700,amp=1,foam=1,murk=1.6,sky='#a9cbe0'}){
    this.y=y;const s=teren.size,h=teren.heightTex();
    this.u={uH:{value:h},uOff:{value:new THREE.Vector4(teren.cx-s/2,teren.cz-s/2,s,teren.n)},uY:{value:y},uSh:{value:new THREE.Color(shallow)},uDp:{value:new THREE.Color(deep)},uFoam:{value:foam},uMurk:{value:murk},uAmp:{value:amp},uSky:{value:new THREE.Color(sky)},uFogC:{value:new THREE.Color()},uFogD:{value:.01}};
    const g=new THREE.CircleGeometry(size/2,64);g.rotateX(-Math.PI/2);
    this.mesh=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,...this.u},vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader:`uniform sampler2D uH,uNoise;uniform vec4 uOff;uniform vec3 uSh,uDp,uSunDir,uSunCol,uSky,uFogC,uFogSun;uniform float uY,uTime,uFoam,uMurk,uAmp,uFogD;varying vec3 vW;
      float hAt(vec2 p){vec2 q=(p-uOff.xy)/uOff.z*(uOff.w-1.);if(q.x<0.||q.y<0.||q.x>uOff.w-2.||q.y>uOff.w-2.)return -30.;ivec2 i=ivec2(floor(q));vec2 f=fract(q);float a=texelFetch(uH,i,0).r,b=texelFetch(uH,i+ivec2(1,0),0).r,c=texelFetch(uH,i+ivec2(0,1),0).r,d=texelFetch(uH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
      void main(){vec2 p=vW.xz;float dist=length(vW-cameraPosition);float dp=uY-hAt(p);if(dp<-.02)discard;vec3 V=normalize(cameraPosition-vW);
      vec2 w1=texture2D(uNoise,p*.021+vec2(uTime*.006,uTime*.004)).rg+texture2D(uNoise,p*.067-vec2(uTime*.011,-uTime*.008)).gr+.6*texture2D(uNoise,p*.19+vec2(-uTime*.02,uTime*.017)).rg-1.3;
      float fl=1./(1.+dist*.012);vec3 N=normalize(vec3(w1.x*.55*uAmp*fl,1.,w1.y*.55*uAmp*fl));float path=dp/max(V.y,.18);float ab=1.-exp(-path/uMurk);
      vec3 body=mix(uSh,uDp,smoothstep(0.,1.,1.-exp(-dp/(uMurk*1.6))));float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.58);vec3 R=reflect(-V,N);float ry=max(R.y,0.);vec3 sk=mix(uFogC*.92,uSky,smoothstep(0.,.22,ry));sk=mix(sk,uFogSun,pow(max(dot(R,uSunDir),0.),8.)*.6);
      vec3 col=mix(body*(.55+.6*max(uSunDir.y,.0)),sk,F);float sp=pow(max(dot(R,uSunDir),0.),260.)*2.6+pow(max(dot(R,uSunDir),0.),40.)*.12;col+=uSunCol*sp;
      float sw=sin(dp*7.-uTime*1.1+texture2D(uNoise,p*.05).r*7.);float fm=texture2D(uNoise,p*.24+vec2(uTime*.01)).b;float foam=(smoothstep(.30,.0,dp)+smoothstep(.62,.98,sw)*smoothstep(.95,.12,dp)*.7)*smoothstep(.55,.05,fm)*uFoam;col=mix(col,vec3(.96,.98,.97)*(.45+.6*uSunDir.y),clamp(foam,0.,.92));
      float al=max(max(ab,F*.95),clamp(foam,0.,.95));al*=smoothstep(-.02,.05,dp);float ff=1.-exp(-pow(uFogD*dist,1.35));vec3 vd=-V;col=mix(col,mix(uFogC,uFogSun,pow(max(dot(vd,uSunDir),0.),7.)*.75),ff);gl_FragColor=vec4(col,max(al,ff));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));this.mesh.position.y=y;this.mesh.renderOrder=2;}
}
/* ---------- polja biljaka i kamenja s odbacivanjem nevidljivih ---------- */
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),S=new THREE.Vector3(),SP=new THREE.Sphere();
/** rjeđa krošnja za daljinu: ostane dio listova, ali većih, pa obris drveta izgleda isto */
export function prorijedi(g){if(g.userData.tanka)return g.userData.tanka;const P=g.attributes.position,N=P.count,I=g.index,T=(I?I.count:N)/3,at=i=>I?I.getX(i):i,par=new Int32Array(N).map((_,i)=>i),f=i=>{while(par[i]!==i)i=par[i]=par[par[i]];return i;},m=new Map();
  for(let i=0;i<N;i++){const q=(P.getX(i)*4096|0)+','+(P.getY(i)*4096|0)+','+(P.getZ(i)*4096|0),k=m.get(q);if(k===undefined)m.set(q,i);else par[f(i)]=f(k);}for(let t=0;t<T;t++){const a=f(at(t*3));par[f(at(t*3+1))]=a;par[f(at(t*3+2))]=a;}
  const C=new Map();for(let t=0;t<T;t++){const c=f(at(t*3));let o=C.get(c);if(!o)C.set(c,o=[]);o.push(t);}const van=[];let red=0;for(const o of C.values()){const list=o.length<=6,q=(red++*.61803)%1;if(list?q>.36:o.length<=20&&q>.6)continue;let sx=0,sy=0,sz=0;const k=list?1.55:1;for(const t of o)for(let j=0;j<3;j++){const i=at(t*3+j);sx+=P.getX(i);sy+=P.getY(i);sz+=P.getZ(i);}const n=o.length*3;van.push([o,sx/n,sy/n,sz/n,k]);}
  let u=0;for(const v of van)u+=v[0].length*3;const h=new THREE.BufferGeometry();for(const ime in g.attributes){const A=g.attributes[ime],B=new Float32Array(u*A.itemSize);let w=0;for(const[o,cx,cy,cz,k]of van)for(const t of o)for(let j=0;j<3;j++){const i=at(t*3+j);for(let c=0;c<A.itemSize;c++){let v=A.getComponent(i,c);if(ime==='position'&&k!==1){const s=c===0?cx:c===1?cy:cz;v=s+(v-s)*k;}B[w++]=v;}}h.setAttribute(ime,new THREE.BufferAttribute(B,A.itemSize));}return g.userData.tanka=h;}
export class Polje{
  constructor(geo,mat,items,{far=90,cast=true,recv=true}={}){this.items=items;this.far=far;const m=this.mesh=new THREE.InstancedMesh(geo,mat,Math.max(1,items.length));m.castShadow=cast;m.receiveShadow=recv;m.frustumCulled=false;m.count=0;const tr=(geo.index?geo.index.count:geo.attributes.position.count)/3;if(tr>1100&&items.length>5){const d=this.dalje=new THREE.InstancedMesh(prorijedi(geo),mat,items.length);d.castShadow=cast;d.receiveShadow=recv;d.frustumCulled=false;d.count=0;m.add(d);}geo.computeBoundingSphere();this.r=geo.boundingSphere.radius;this.cy=geo.boundingSphere.center.y;
    for(const t of items){t.m=new THREE.Matrix4().compose(V.set(t.x,t.y,t.z),Q.setFromEuler(E.set(t.rx||0,t.ry||0,t.rz||0,'YXZ')),S.set(t.s*(t.sx||1),t.s*(t.sy||1),t.s*(t.sz||1)));}
    if(items.some(t=>t.c)){m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(items.length*3),3);}}
  update(cam,fr){const m=this.mesh,D=this.dalje;let k=0,kd=0;for(const t of this.items){const dx=t.x-cam.x,dz=t.z-cam.z,d2=dx*dx+dz*dz,f=this.far*(t.s>1?1.2:1);if(d2>f*f)continue;SP.center.set(t.x,t.y+this.cy*t.s,t.z);SP.radius=this.r*t.s*1.5+1.5;if(d2>144&&!fr.intersectsSphere(SP))continue;if(D&&d2>484){D.setMatrixAt(kd++,t.m);continue;}m.setMatrixAt(k,t.m);if(t.c)m.instanceColor.setXYZ(k,t.c[0],t.c[1],t.c[2]);k++;}
    m.count=k;m.instanceMatrix.needsUpdate=true;if(D){D.count=kd;D.visible=kd>0;D.instanceMatrix.needsUpdate=true;}if(m.instanceColor)m.instanceColor.needsUpdate=true;}
}
/* ---------- upravljanje: dodir, miš, tipke ---------- */
export class Unos{
  constructor(el,ui){this.el=el;this.mx=0;this.mz=0;this.lookX=0;this.lookY=0;this.zoom=0;this.keys=new Set();this.taps=[];this.on=true;this.pts=new Map();this.ui=ui;this.stick=null;
    const st=ui?.querySelector('.palica'),kn=ui?.querySelector('.palica i');
    const down=e=>{if(!this.on)return;el.setPointerCapture?.(e.pointerId);const touch=e.pointerType!=='mouse',r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;const p={id:e.pointerId,x,y,x0:x,y0:y,sx:x,sy:y,t:performance.now(),touch,mode:'look'};
      /* miš: lijevi gumb vodi lika onamo kamo pokazuje, desni gleda uokolo */if(!touch&&e.button===0&&!this.samoPogled&&st){p.mode='mis';p.w=r.width;p.h=r.height;this.mis=p;}
      /* uspravno: jedan palac bilo gdje u donjem dijelu hoda i skreće; položeno: lijeva polovica hoda, desna gleda */
      const uspr=r.height>r.width*1.05;if(touch&&!this.samoPogled&&!this.stick&&(uspr?y>r.height*.38:x<r.width*.5&&y>r.height*.26)){p.mode='stick';this.stick=p;if(st){st.style.left=x+'px';st.style.top=y+'px';st.classList.add('aktivna');}}this.pts.set(e.pointerId,p);};
    const move=e=>{const p=this.pts.get(e.pointerId);if(!p)return;const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,dx=x-p.x,dy=y-p.y;p.x=x;p.y=y;
      if(p.mode==='mis')return;if(p.mode==='stick'){let vx=x-p.x0,vy=y-p.y0;const l=Math.hypot(vx,vy),R=52;if(l>R){vx*=R/l;vy*=R/l;/* palica prati prst, pa promjena smjera odmah djeluje */p.x0=x-vx;p.y0=y-vy;if(st){st.style.left=p.x0+'px';st.style.top=p.y0+'px';}}this.mx=vx/R;this.mz=vy/R;if(kn)kn.style.transform=`translate(${vx}px,${vy}px)`;return;}
      const looks=[...this.pts.values()].filter(q=>q.mode==='look');if(looks.length===2&&p.touch){const[a,b]=looks,d=Math.hypot(a.x-b.x,a.y-b.y);if(this.pd){this.zoom+=(this.pd-d)*.02;this.omjer=(this.omjer||1)*d/this.pd;}this.pd=d;return;}
      const o=p.touch?1.45:1;this.lookX+=dx*o;this.lookY+=dy*o;};
    const up=e=>{const p=this.pts.get(e.pointerId);if(!p)return;this.pts.delete(e.pointerId);this.pd=0;if(this.mis===p)this.mis=null;if(p.mode==='stick'){this.stick=null;this.mx=this.mz=0;if(st){st.classList.remove('aktivna');st.style.left=st.style.top='';}if(kn)kn.style.transform='';}
      if(Math.hypot(p.x-p.sx,p.y-p.sy)<9&&performance.now()-p.t<350){const r=el.getBoundingClientRect();this.taps.push({x:p.x/r.width*2-1,y:-(p.y/r.height*2-1)});}};
    el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('wheel',e=>{if(this.on){this.zoom+=e.deltaY*.005;e.preventDefault();}},{passive:false});el.addEventListener('contextmenu',e=>e.preventDefault());
    this._kd=e=>{if(!this.on||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;this.keys.add(e.code);if(/Arrow|Space/.test(e.code))e.preventDefault();};this._ku=e=>this.keys.delete(e.code);this._bl=()=>{this.keys.clear();if(this.mis){this.pts.delete(this.mis.id);this.mis=null;}};
    addEventListener('keydown',this._kd);addEventListener('keyup',this._ku);addEventListener('blur',this._bl);}
  /** hod mišem: od lika prema pokazivaču; dalje od lika je brže, a uz obzor lik trči */
  hodMisem(){const p=this.mis;if(!p||!this.on||this.samoPogled||performance.now()-p.t<150&&Math.hypot(p.x-p.sx,p.y-p.sy)<9)return null;const dx=p.x-p.w/2,dy=p.y-p.h*.66,R=Math.min(p.w,p.h)*.3,d=Math.hypot(dx,dy*1.15);if(d<R*.16)return null;const s=Math.min(1,.45+.55*d/R)/d;let x=dx*s,z=dy*1.15*s;/* blago ulijevo ili udesno od smjera hoda ne skreće */x=Math.sign(x)*Math.max(0,Math.abs(x)-.06);return{x,z,run:dy<-p.h*.3};}
  get move(){const k=this.keys,a=(q,...n)=>n.some(c=>k.has(c))?q:0,h=this.hodMisem();let x=this.mx+(h?h.x:0)+a(1,'KeyD','ArrowRight')-a(1,'KeyA','ArrowLeft'),z=this.mz+(h?h.z:0)+a(1,'KeyS','ArrowDown')-a(1,'KeyW','ArrowUp');const l=Math.hypot(x,z);if(l>1){x/=l;z/=l;}/* tipka nema jačinu: tko je drži, nakon par koraka potrči; uz Shift hoda polako */const n=performance.now();if(!a(1,'KeyW','ArrowUp','KeyS','ArrowDown'))this.tK=0;else if(!this.tK)this.tK=n;return{x,z,l:Math.min(1,l),run:!(k.has('ShiftLeft')||k.has('ShiftRight'))&&(l>.93&&!!this.stick||!!h?.run||!!this.tK&&n-this.tK>800)};}
  /** drži li igrač prst na dijelu zaslona kojim se gleda */
  get gleda(){for(const p of this.pts.values())if(p.mode==='look')return true;return false;}
  /** omjer razmaka dvaju prstiju od zadnjeg pitanja */
  takeOmjer(){const o=this.omjer||1;this.omjer=1;return o;}
  takeLook(){const r=[this.lookX,this.lookY,this.zoom];this.lookX=this.lookY=this.zoom=0;return r;}
  dispose(){removeEventListener('keydown',this._kd);removeEventListener('keyup',this._ku);removeEventListener('blur',this._bl);}
}
/* ---------- prikaz ---------- */
export class Prikaz{
  constructor(canvas,{shadows=true,maxDpr=1.75}={}){this.canvas=canvas;const r=this.r=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1;r.shadowMap.enabled=shadows;r.shadowMap.type=THREE.PCFSoftShadowMap;this.maxDpr=Math.min(devicePixelRatio||1,maxDpr);this.dpr=this.maxDpr;this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(52,1,.1,900);this.ft=16;this.ftN=0;this.run=false;this.frustum=new THREE.Frustum();this._pm=new THREE.Matrix4();this.fields=[];this.ro=new ResizeObserver(()=>this.resize());this.ro.observe(canvas.parentElement);this.resize();}
  novaScena(){for(const f of this.fields){f.mesh.dispose();f.dalje?.dispose();}this.fields=[];const old=this.scene;old.traverse(o=>{if(o.userData.own){o.geometry?.dispose();o.material?.dispose?.();}});this.env?.dispose();this.env=null;this.sun?.shadow?.map?.dispose();this.scene=new THREE.Scene();this.nebo=null;this.sun=null;}
  /* nova veličina platna isprazni sliku: zato se mijenja tek neposredno prije crtanja, inače ekran na tren pocrni */
  platno(){const[w,h,d]=this._vel;this._novo=false;this.r.setDrawingBufferSize(w,h,d);}
  resize(){const p=this.canvas.parentElement,w=p.clientWidth||2,h=p.clientHeight||2,v=this._vel;if(!v||v[0]!==w||v[1]!==h||v[2]!==this.dpr){this._vel=[w,h,this.dpr];if(this.run)this._novo=true;else this.platno();}this.cam.aspect=w/h;this.baseFov=this.baseFov||52;this.cam.fov=w<h?Math.min(74,this.baseFov*1.32):this.baseFov;this.cam.updateProjectionMatrix();if(this.alt){this.alt.cam.aspect=w/h;this.alt.fit?.();this.alt.cam.updateProjectionMatrix();}}
  atmosfera({sunDir,sunCol='#fff1d6',sunI=3.2,hemiSky='#bcd7ea',hemiGround='#8a7a5c',hemiI=1.1,fog='#c5d8e0',fogD=.008,fogSun='#ffe6bb',sky,exposure=1,shadowR=34,shadowSize=2048,fogH=0}){
    const s=this.scene;U.uSunDir.value.set(...sunDir).normalize();U.uSunCol.value.set(sunCol);U.uFogSun.value.set(fogSun);U.uFogH.value=fogH;this.r.toneMappingExposure=exposure;s.fog=new THREE.FogExp2(fog,fogD);
    this.nebo=new Nebo(sky);s.add(this.nebo.mesh);const l=this.sun=new THREE.DirectionalLight(sunCol,sunI);l.castShadow=true;l.shadow.mapSize.set(shadowSize,shadowSize);const c=l.shadow.camera;c.left=c.bottom=-shadowR;c.right=c.top=shadowR;c.near=1;c.far=190;l.shadow.bias=-.0004;l.shadow.normalBias=.05;this.shadowR=shadowR;s.add(l,l.target);s.add(this.hemi=new THREE.HemisphereLight(hemiSky,hemiGround,hemiI));
    const pm=new THREE.PMREMGenerator(this.r),es=new THREE.Scene();const n2=new Nebo({...sky,sunSize:0,clouds:0});es.add(n2.mesh);const gm=new THREE.Mesh(new THREE.CircleGeometry(300,24),new THREE.MeshBasicMaterial({color:hemiGround}));gm.rotation.x=-Math.PI/2;gm.position.y=-3;es.add(gm);const ex=this.r.toneMapping;this.r.toneMapping=THREE.NoToneMapping;this.env=pm.fromScene(es,0,.1,500);this.r.toneMapping=ex;s.environment=this.env.texture;pm.dispose();n2.mesh.geometry.dispose();}
  follow(p){if(!this.sun)return;const k=this.shadowR/12,x=Math.round(p.x/k)*k,z=Math.round(p.z/k)*k;this.sun.target.position.set(x,p.y,z);this.sun.position.copy(this.sun.target.position).addScaledVector(U.uSunDir.value,95);}
  polje(...a){const f=new Polje(...a);this.fields.push(f);this.scene.add(f.mesh);return f;}
  cull(force){const c=this.cam;c.updateMatrixWorld();this._pm.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);this.frustum.setFromProjectionMatrix(this._pm);for(const f of this.fields)f.update(c.position,this.frustum);}
  start(fn){this.run=true;let last=performance.now(),acc=0;const tick=now=>{if(!this.run)return;this.raf=requestAnimationFrame(tick);const raw=Math.max(0,(now-last)/1000);last=now;const dt=Math.min(.05,raw);U.uTime.value+=dt;fn(dt,now/1000);acc+=dt;if(acc>.12){acc=0;this.cull();}if(this.nebo&&!this.alt)this.nebo.mesh.position.copy(this.cam.position);if(this.stedi)this.r.shadowMap.needsUpdate=(this.fr=(this.fr||0)+1)%3===0||!!this.alt;if(this._novo)this.platno();this.r.render(this.alt?this.alt.scene:this.scene,this.alt?this.alt.cam:this.cam);if(this.rub&&now>(this.rubT||0))this.rubT=now+this.rub(this.canvas);
      if(raw<.5){this.ft=this.ft*.95+Math.min(raw,.09)*1000*.05;if(++this.ftN>70){this.ftN=0;const o=this.dpr;/* stariji uređaji: sjene svaku treću sliku */if(this.ft>31&&this.dpr<=.76&&!this.stedi){this.stedi=true;this.r.shadowMap.autoUpdate=false;}/* oštrina koja je jednom bila prespora ne iskušava se opet odmah, da se slika ne mijenja ukrug */const st=this.strop??this.maxDpr;if(this.ft>27&&this.dpr>.75){this.strop=Math.max(.75,this.dpr*.93);this.stropT=now;this.dpr=Math.max(.75,this.dpr*.86);}else if(this.ft<17.6&&this.dpr<st)this.dpr=Math.min(st,this.dpr*1.07);else if(this.ft<17.6&&st<this.maxDpr&&now-this.stropT>120000){this.strop=Math.min(this.maxDpr,st*1.08);this.stropT=now;}if(o!==this.dpr)this.resize();}}};this.cull();this.raf=requestAnimationFrame(tick);}
  stop(){this.run=false;cancelAnimationFrame(this.raf);if(this._novo)this.platno();}
  dispose(){this.stop();this.ro.disconnect();this.scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.own){o.geometry?.dispose();o.material?.dispose?.();}});this.env?.dispose();this.r.renderLists.dispose();}
}
