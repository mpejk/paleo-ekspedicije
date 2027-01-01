// Pratitelj ne prolazi kroz igrača: cijelo mu tijelo, od njuške do repa, drži razmak.
import {THREE} from './jezgra.js';
/** prostor koji tijelo zauzima u mirnom položaju: od repa (a) do njuške (f) i pola širine (u) */
function tijelo(z){const o=z.obj,r=o.rotation.y,p=o.position.clone();o.rotation.y=0;o.position.set(0,0,0);o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o,true);o.rotation.y=r;o.position.copy(p);o.updateMatrixWorld(true);return b.isEmpty()?{a:-.2,f:.2,u:.1}:{a:b.min.x,f:b.max.x,u:Math.min(.4,(b.max.z-b.min.z)*.42)};}
export function drziRazmak(z,P,dt){const T=z._tijelo||(z._tijelo=tijelo(z));if(P.mod!=='hod'||Math.abs(P.pos.y-z.pos.y)>1.4)return;const c=Math.cos(z.yaw),s=Math.sin(z.yaw);let m=0,nx=0,nz=0;
  for(let i=0;i<9;i++){const k=i/8,o=T.a+(T.f-T.a)*k,/* rep i njuška uži su od trupa */r=.27+T.u*(i===0||i===8?.45:1)+Math.min(.14,P.v*.035),x=z.pos.x+c*o-P.pos.x,q=z.pos.z-s*o-P.pos.z,l=Math.hypot(x,q)||.01,f=r-l;if(f>m){m=f;nx=x/l;nz=q/l;}}
  if(!m)return;const t=nx*-s-nz*c>0?-1:1,k=Math.min(m,dt*(2.4+P.v*2.2));z.pos.x+=(nx+nz*t*.5)*k;z.pos.z+=(nz-nx*t*.5)*k;}
