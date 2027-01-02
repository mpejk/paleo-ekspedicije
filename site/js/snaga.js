// Snaga na terenu: pet srca, padovi, ugrizi i bolnica. Ništa što je pronađeno nikad se ne gubi.
import {THREE,clamp} from './jezgra.js';
import {el,ikona} from './svijet.js';
import {zvuk} from './zvuk.js';
import {moc} from './kartice.js';
export const NAJ=5;
export const SRCA=[{t:'Vidiš srca gore? To je tvoja snaga. Jak pad ili ugriz uzme jedno srce.'},{t:'Kad staneš i odmoriš se, srca se vraćaju. Bez srca ideš u bolnicu, ali sve što nađeš ostaje tvoje.',gumb:'Razumijem'}];
/** srca u zaglavlju; pada(n,{razlog,kost,tekst}) oduzima, vrati(n) vraća; spas() je mjesto na koje se dolazi iz bolnice */
export function snaga(w,{spas}){const A=w.app;if(!(A.snaga>0))A.snaga=NAJ;const T=el('div','snaga');T.setAttribute('role','img');w.ui.append(T);let stit=0,tres=0,mir=0,gore=null,oklop=moc(A.st.d,'oklop');
  let mirno=0;const objasni=async()=>{A.st.d.srca=1;A.st.spremi();T.classList.add('sjaji');await w.govor(SRCA);T.classList.remove('sjaji');};
  const crtaj=()=>{T.setAttribute('aria-label',`Snaga: ${A.snaga} od ${NAJ}`);T.replaceChildren(...Array.from({length:NAJ},(_,i)=>{const s=ikona('srce');s.classList.toggle('prazno',i>=A.snaga);return s;}));T.classList.toggle('malo',A.snaga<=2);};crtaj();
  const X={get n(){return A.snaga;},T,
    /** udarac: vraća true ako je igrač završio u bolnici */
    async pada(n,{razlog='Udarac',tekst='',kost='podlaktica',ikona:ik='srce'}={}){if(stit>0||w.zauzet&&!w._smijeBoljeti||X.bol)return false;stit=2.2;tres=.32;mir=0;if(oklop){/* otkriće o oklopu: prvi udarac ne boli */oklop=false;zvuk.kucni(.6);w.obavijest(razlog,'Čvrst ruksak te zaštitio!','stit',{k:'bol',traje:4});return false;}A.snaga=Math.max(0,A.snaga-n);crtaj();T.classList.remove('udar');void T.offsetWidth;T.classList.add('udar');zvuk.tutanj(.55);zvuk.sum(0,.16,.3,380,1);const b=el('div','bol');w.ui.append(b);setTimeout(()=>b.remove(),700);
      if(A.snaga>0){w.obavijest(razlog,tekst||(A.snaga<=2?'Pazi! Odmori se u kampu.':''),ik,{k:'bol',traje:4});return false;}
      X.bol=true;await X.bolnica(razlog,kost);X.bol=false;return true;},
    async bolnica(razlog,kost){w.zamrzni(true);const bl=w.q('.bljesak');bl.style.background='#eef4f4';bl.classList.add('pun');await w.cekaj(.7);const{bolnica}=await import('./bolnica.js');const D=w.app.st.d;await bolnica(w,{razlog,kost,put:(D.ozljede||0)});D.ozljede=(D.ozljede||0)+1;w.app.st.spremi();A.snaga=NAJ;A.gips=kost;crtaj();gips();spas?.();await w.cekaj(.1);bl.classList.remove('pun');w.zamrzni(false);w.osvjezi?.();},
    vrati(n=NAJ){if(A.snaga>=NAJ)return;A.snaga=Math.min(NAJ,A.snaga+n);crtaj();zvuk.tocno();T.classList.remove('dobro');void T.offsetWidth;T.classList.add('dobro');},
    trzaj(v=.2){tres=Math.max(tres,v);},
    /** pad s visine: boli samo trk preko prave litice; padine i hodanje ne bole, a prvi put stigne samo upozorenje */
    tick(dt){stit-=dt;const P=w.igrac;if(!P)return;if(!A.st.d.srca){/* prvi put: čemu služe srca */if(w.zauzet||!w.hod||w.studio||w._ak||w._X?.prisila||w.mod==='vozilo'&&P.v>1)mirno=0;else if((mirno+=dt)>1.6)objasni();}if(tres>.002){tres*=Math.exp(-6*dt);if(!w.slob){const c=w.prikaz.cam.position,s=performance.now()/1000*55;c.x+=Math.sin(s)*tres*.5;c.y+=Math.cos(s*1.3)*tres*.5;}}
      if(w.mod!=='hod'||w.zauzet||!w.teren||Math.hypot(P.pos.x-(X.px??P.pos.x),P.pos.z-(X.pz??P.pos.z))>3){/* premješten, a ne pao */gore=null;X.px=P.pos.x;X.pz=P.pos.z;return;}const dd=Math.hypot(P.pos.x-(X.px??P.pos.x),P.pos.z-(X.pz??P.pos.z));X.px=P.pos.x;X.pz=P.pos.z;const g=w.teren.y(P.pos.x,P.pos.z),str=gore&&dd>.001?(gore.g-g)/dd:0;
      if(gore&&str>1.35){gore.od=gore.od??gore.g;gore.g=g;gore.t=.16;gore.trk=(gore.trk||0)+(P.v>3.4?dt:0);}else if(gore?.od!=null&&(gore.t-=dt)>0)gore.g=g;
      else{if(gore?.od!=null){const h=gore.od-g,d=moc(w.app.st.d,'korak')?9:6;if(h>d&&gore.trk>.12){if(!X.opomena){X.opomena=true;zvuk.tutanj(.35);tres=.2;w.obavijest('Uh, zamalo!','Niz liticu hodaj, nemoj trčati.','oprez',{k:'bol',traje:4});}else X.pada(h>14?2:1,{razlog:`Pad s ${Math.round(h)} metara`,tekst:'Niz liticu hodaj, nemoj trčati.',kost:'goljenica'});}else if(h>2.5){zvuk.tutanj(.2);tres=.1;}}gore={g};}
      /* mirovanje polako vraća snagu */if(P.v<.2&&A.snaga<NAJ&&A.snaga>0){if((mir+=dt)>(moc(A.st.d,'gorgo')?11:22)){mir=0;X.vrati(1);}}else mir=0;}};
  /* poslije bolnice ostaje gips, dok se ne izađe iz igre */
  const gips=()=>{const P=w.igrac;if(!P||!A.gips)return;const no=A.gips==='goljenica',b=P.b[no?'legLL':'armLL'];if(!b||b.userData.gips)return;const ko=P.b[no?'footL':null];const m=new THREE.Mesh(new THREE.CapsuleGeometry(no?.062:.045,no?.15:.10,6,14),new THREE.MeshStandardMaterial({color:'#f6f4ec',roughness:.95}));m.castShadow=true;m.userData.own=true;if(ko)m.position.copy(ko.position).multiplyScalar(.5);else m.position.set(0,-.075,0);b.add(m);b.userData.gips=m;};
  gips();return X;}
