// Vitrina: jedan 3D predmet ili živa životinja koju se može okretati prstom.
import {THREE,Prikaz,Unos,dijelovi,skinMat} from './jezgra.js';
import {Studio} from './studio.js';
import {stvori} from './bica.js';
import {Istrazivac} from './istrazivac.js';
import {h,ikona,slicica} from './ui.js';
import {datoteka,materijal,naopako,odozgo} from './modeli.js';
export class Preglednik{
  constructor({slika,cim='Povuci prstom i okreni',bg,bg2,klasa='vitrina'}={}){this.el=h('div.'+klasa);const cv=h('canvas',{'aria-label':'3D prikaz, okreće se povlačenjem',role:'img'});this.ceka=h('div.ceka',slika&&slicica(slika));this.cim=h('div.cim',cim);this.kon=h('div.kontrole');this.el.append(cv,this.ceka,this.cim,this.kon);this.cv=cv;this.bg=bg;this.bg2=bg2;this.mrtav=false;}
  /** pozvati kad je element u stranici */
  async pokreni(fn){try{const p=this.p=new Prikaz(this.cv,{maxDpr:1.75});this.unos=new Unos(this.cv,this.el);this.unos.samoPogled=true;const st=this.st=new Studio(p,{bg:this.bg,bg2:this.bg2});p.alt=st;p.resize();await fn(this);if(this.mrtav){this._kraj();return;}p.resize();st.fit();p.start(dt=>{this.naTick?.(dt);st.tick(dt,this.unos);});this.ceka.remove();}catch(e){console.error(e);this.cim.textContent='3D prikaz na ovom uređaju nije dostupan.';}}
  async fosil(id){const f=datoteka(id),D=await dijelovi(f),m=skinMat(materijal(f));if(f==='trex-kostur')m.color.set('#d9bd92');const g=new THREE.Group(),q=new THREE.Mesh(D[id].geometry,m);q.castShadow=q.receiveShadow=true;if(naopako(id))q.rotation.z=Math.PI;if(id.startsWith('kralj')&&f==='kosti')q.rotation.y=-Math.PI/2;g.add(q);this.st.postavi(g,{az:.5,el:odozgo(id)||id==='kraljezak_champsosaura'?.75:.2,fill:1.2});}
  async zivotinja(id){const a=this.a=await stvori(id),G=new THREE.Group();let v=0;const T=new THREE.Vector3(),plo=['megalodon','kit'].includes(id);
    if(id==='titanoboa'){a.reset(0,0,0);let x=0,z=0;a.trail=[];for(let i=0;i<230;i++){const g=Math.sin(i*.043)*1.45;x-=Math.cos(g)*.075;z+=Math.sin(g)*.075;a.trail.push(new THREE.Vector3(x,0,z));}a.liftT=.7;a.lift=.7;}
    a.tick(.01);G.add(a.obj);if(id!=='titanoboa'){a.obj.position.set(0,0,0);a.obj.rotation.set(0,0,0);}this.st.postavi(G,{az:-.5,el:id==='titanoboa'?.45:['kornjaca','krokodil','pterosaur'].includes(id)?.35:.08,fill:id==='titanoboa'?1.0:1.12,drop:!plo&&id!=='pterosaur'});if(['megalodon','trex'].includes(id))this.st.fill=1.05;
    this.hoda=false;this.naTick=dt=>{v+=((this.hoda?(plo?2:id==='sauropod'||id==='triceratops'||id==='edmontosaurus'?1.1:id==='kornjaca'||id==='krokodil'?.35:1.35):0)-v)*Math.min(1,dt*3);if(id==='titanoboa'){a.lookYT=Math.sin(a.t*.4)*.5;a.liftT=.62+Math.sin(a.t*.5)*.1;a.jawT=this.zijev>0?1:0;const p=a.pos.clone();a.v=0;a.tick(dt);a.pos.x=p.x;a.pos.z=p.z;}else{a.v=v;a.yaw=0;a.turn=0;a.pitch=0;a.lookYT=Math.sin(a.t*.35)*.35;a.jawT=this.zijev>0?1:0;a.tick(dt);a.pos.x=0;a.pos.z=0;if(plo||id==='pterosaur')a.pos.y=0;}this.zijev=Math.max(0,(this.zijev||0)-dt);};}
  async kostur(naDio){const D=await dijelovi('trex-kostur'),G=new THREE.Group(),L=[];for(const k in D){const m=skinMat(materijal('trex-kostur'));m.color.set('#d9bd92');const q=new THREE.Mesh(D[k].geometry,m);q.position.copy(D[k].position);q.castShadow=q.receiveShadow=true;q.name=k;G.add(q);L.push(q);}this.st.postavi(G,{az:.35,el:.08,fill:1.08,auto:false});const ray=new THREE.Raycaster(),n=new THREE.Vector2();
    this.oznaci=k=>{for(const q of L)q.material.color.set(q.name===k?'#ff8a55':'#d9bd92');};this.naTick=()=>{for(const t of this.unos.taps.splice(0)){n.set(t.x,t.y);ray.setFromCamera(n,this.st.cam);const s=ray.intersectObjects(L)[0];if(s){this.oznaci(s.object.name);naDio(s.object.name);}}};}
  async istrazivac(iz){const v=this.v=await Istrazivac.stvori(iz),G=new THREE.Group();G.add(v.obj);v.tick(.02);this.st.postavi(G,{az:1.1,el:.08,fill:1.22,auto:false});this.naTick=dt=>v.tick(dt);v.mah=2.2;}
  gumb(ik,naziv,f,prekidac){const b=h('button.okr',{type:'button','aria-label':naziv,title:naziv,'aria-pressed':prekidac?'false':null},ikona(ik));b.onclick=()=>{if(prekidac)b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));f(b);};this.kon.append(b);return b;}
  _kraj(){this.unos?.dispose();if(this.p){this.p.dispose();this.p.r.dispose();this.p.r.forceContextLoss?.();this.p=null;}}
  dispose(){this.mrtav=true;this._kraj();}
}
