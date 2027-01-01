// Iskra na daljinu: mali projektor na stolu prikazuje njezinu bistu od svjetla. Okrene se onome tko priđe.
import {THREE,U,dijelovi,propMat,damp,angDiff,clamp} from './jezgra.js';
const VS=`attribute vec4 color;varying vec3 vC,vN,vP;varying float vY;uniform float uD,uV;void main(){vC=color.rgb;vN=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vY=(p.y-uD)/uV;gl_Position=projectionMatrix*viewMatrix*p;}`;
const FS=`uniform float uTime,uG;varying vec3 vC,vN,vP;varying float vY;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float l=.62+.38*max(0.,dot(n,normalize(vec3(.35,.8,.3)+v*.8))),r=pow(1.-max(0.,dot(n,v)),2.4);vec3 c=vC*l*1.25;c=mix(c,vec3(.45,.95,.92)*dot(c,vec3(.35,.5,.15))*1.9,.12);c+=vec3(.30,.95,.90)*r*.65;float s=.93+.07*sin(vP.y*620.-uTime*9.);c*=s*(1.+.05*sin(uTime*23.)*sin(uTime*7.3))*uG;float a=smoothstep(.0,.30,vY);if(a<.02)discard;gl_FragColor=vec4(c,a*.97);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
/** poz je točka na plohi stola; yaw je početni smjer lica */
export async function bista(w,poz,{yaw=0,mj=.86,vel=1.45}={}){const D=await dijelovi('bista'),S=w.prikaz.scene,G=new THREE.Group(),H=new THREE.Group(),gl=new THREE.Group(),own=o=>{o.userData.own=true;return o;};G.position.copy(poz);G.scale.setScalar(vel);S.add(G);
  const pr=new THREE.Mesh(D.projektor.geometry,propMat());pr.castShadow=true;G.add(pr);G.add(own(new THREE.Mesh(new THREE.CircleGeometry(.098,28).rotateX(-Math.PI/2).translate(0,.053,0),new THREE.MeshBasicMaterial({color:'#c9fff6'}))));
  const u={uTime:U.uTime,uD:{value:poz.y+.06*vel},uV:{value:.5*mj*vel},uG:{value:1}},mat=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true}),pre=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying float vY;void main(){if(vY<.3)discard;gl_FragColor=vec4(0.);}',colorWrite:false,transparent:true});mat.shadowSide=2;
  H.scale.setScalar(mj);H.position.y=.075-1.154*mj;G.add(H);/* glava se njiše oko dna vrata, pa vrat ostaje u ovratniku */const VRAT=1.40;gl.position.set(-.02,VRAT-.03,0);H.add(gl);
  for(const[k,par]of[['poprsje',H],['glava',gl]])for(const[m,r]of[[pre,1],[mat,2]]){const o=new THREE.Mesh(D[k].geometry,m);o.renderOrder=r;if(par===gl)o.position.set(.02,-VRAT,0);o.frustumCulled=false;par.add(o);}
  const zr=own(new THREE.Mesh(new THREE.CylinderGeometry(.20,.085,.16,28,1,true).translate(0,.135,0),new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:2,blending:THREE.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uTime;void main(){gl_FragColor=vec4(vec3(.35,.95,.88)*(1.-q.y)*(.30+.05*sin(uTime*11.)),1.);}'})));zr.renderOrder=3;G.add(zr);
  H.rotation.y=yaw;let ya=yaw,gy=0,kima=0;
  return{pos:poz,tijelo:H,
    /** mjesto kamere za razgovor licem u lice */
    kadar(){const a=H.rotation.y,c=(w.prikaz.cam.aspect<1?1.34:1.02)*vel;return[new THREE.Vector3(poz.x+Math.cos(a+.28)*c,poz.y+.42*mj*vel,poz.z-Math.sin(a+.28)*c),new THREE.Vector3(poz.x,poz.y+(w.prikaz.cam.aspect<1?.24:.34)*mj*vel,poz.z)];},
    prica(v){kima=v?1:0;},
    tick(dt){const P=w.igrac?.pos;if(P){const dx=P.x-poz.x,dz=P.z-poz.z,l=Math.hypot(dx,dz),c=w.slob&&kima?Math.atan2(-(w.prikaz.cam.position.z-poz.z),w.prikaz.cam.position.x-poz.x):l<9?Math.atan2(-dz,dx):yaw;const d=angDiff(ya,c);ya+=d*(1-Math.exp(-2.2*dt));H.rotation.y=ya;gy=damp(gy,clamp(d,-.55,.55),4,dt);}const t=U.uTime.value;gl.rotation.set(0,gy+Math.sin(t*.7)*.05,Math.sin(t*1.1)*.014+(kima?Math.sin(t*4.1)*.026+Math.sin(t*2.3)*.016:0));u.uG.value=damp(u.uG.value,kima?1.10:1,5,dt);}};}
/** Iskra govori s projektora: kamera joj gleda u lice, a onda se vrati igraču */
export async function saProjektora(w,B,L){B.prica(true);w._bista=1;const[a,b]=B.kadar();await w.kadar(a,b,null,.7);w.slob=true;const r=await w.govor(L);B.prica(false);w._bista=0;w.vratiKadar();return r;}
/** razgovor uz projektor: najprije što je sljedeće, a zatim što god igrača zanima */
export function uzProjektor(w,B,{pos,r=2.4,zanimljivo=[],vidi=24}){let n=0;return w.tocka({pos,r,ikona:'razgovor',naziv:'Iskra na projektoru',radnja:'Pitaj Iskru',dy:0,vidi,/* kad je zadatak baš za tim stolom, gumb pripada zadatku */uvjet:()=>{const c=w.zad?.cilj?.pos;return!c||Math.hypot(c.x-pos.x,c.z-pos.z)>3.2;},akcija:async()=>{const z=w.zad?.txt,t=z?`Sad ovo: ${z.replace(/^./,x=>x.toLowerCase())}.`:'Sve je napravljeno. Možeš slobodno istraživati.',L=[{t,...(zanimljivo.length?{}:{gumb:'Jasno',ne:'Imam pitanje'})}];if(zanimljivo.length)L.push({t:zanimljivo[n++%zanimljivo.length],gumb:'Jasno',ne:'Imam pitanje'});const ok=await saProjektora(w,B,L);if(!ok)await w.dnevnik('#iskra');}});}
