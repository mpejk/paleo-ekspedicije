// Alati iz laboratorija koji koriste isti 3D sustav kao ekspedicije: slobodni iskop, slagalica i vaganje.
import {izmijesaj} from './ikone.js';
import {THREE,dijelovi} from './jezgra.js';
import {iskopavaj,polegni} from './iskop.js';
import {stupanj} from './rast.js';
import {slazi,opseg} from './slagalica.js';
import {FOSILI} from './podaci.js';
const KOPAJ=[['trex-kostur','bedrenaD',1.25],['trex-kostur','stopaloD',1.1],['trex-kostur','rukaD',1.05],['kosti','zub_megalodon',.62],['kosti','zub_trex',.95],['kosti','kraljezak_titanoboa',.62],['stijene','amonit',.72],['stijene','trilobit',.85],['stijene','jezinac',.6],['stijene','nerinea',.8]];
const prazno=naslov=>async w=>{w.prikaz.atmosfera({sunDir:[-.4,.6,.4],sunI:3,hemiSky:'#cfe4f0',hemiGround:'#8a7450',hemiI:.9,fog:'#c9c0a8',fogD:.01,sky:{top:'#5f9fc0',mid:'#a9cfd6',hor:'#e6e0c4',clouds:.2}});return{naslov,glazba:'muzej',tlo:'pijesak',tick(){},pocetak:()=>w._posao()};};
const posao={
  async trag(w){const{pokreni}=await import('./eksp-trag.js');w.prikaz.atmosfera({exposure:.54,sunDir:[-.78,.34,.35],sunI:2.7,sunCol:'#ffeccc',hemiSky:'#cfe4f0',hemiGround:'#9a8458',hemiI:.42,fog:'#b9a882',fogD:.004,sky:{top:'#5f9fc0',mid:'#a9cfd6',hor:'#e6e0c4',clouds:.2}});await pokreni(w);},
  async iskop(w){const Z=w.app.st.koraci('lab');let i=window.__kopaj??(Math.random()*KOPAJ.length|0);if(i===Z.zadnji)i=(i+1)%KOPAJ.length;Z.zadnji=i;w.app.st.spremi();const[f,id,L]=KOPAJ[i],D=await dijelovi(f),g=polegni(D[id].geometry,(Math.random()-.5)*.9);g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3()),k=Math.min(L/Math.max(s.x,s.z),.30/s.y);g.scale(k,k,k);
    const stup=stupanj(w.app.st.d.vjestine.iskopavanje);if(stup>1&&Z.stup!==stup){Z.stup=stup;await w.govor([{t:stup>3?'Ova je kost krhka kao keks. Dlijeto drži što dalje, a zadnje centimetre radi šilom i kistom.':'Danas stiže teži blok. Kost je krhkija, pa zadnje centimetre radi šilom, a ne dlijetom.',gumb:'Idemo'}]);}const r=await iskopavaj(w,{kost:g,s:stup,W:Math.min(2.6,Math.max(s.x*k+.55,(s.z*k+.5)*1.25,.95)),D:Math.min(1.7,Math.max(s.z*k+.5,.78))});const F=FOSILI.find(x=>x.id===id),kr=izmijesaj(FOSILI.filter(x=>x.id!==id&&x.id!=='konkrecija'&&x.lat!==F.lat)).slice(0,3).map(x=>x.naziv);
    const prvi=await w.pitanje({t:'Omot je gotov. Što se skrivalo u ovoj stijeni?',o:[F.naziv,...kr],tocno:0,zasto:F.t,slika:id});w.app.vjestina('iskopavanje',r.stanje>88?2:1);if(prvi)w.app.vjestina('prepoznavanje',1);w.nalaz(id);Z.iskopa=(Z.iskopa||0)+1;w.app.st.spremi();await w.cekaj(1.6);
    const n=await w.pregled(new THREE.Mesh(D[id].geometry,new THREE.MeshStandardMaterial({color:'#d9bd92',roughness:.7})),{naslov:F.naziv,en:F.en,tekst:`Kost je sačuvana ${Math.round(r.stanje)} %. ${r.stanje>88?'Odličan rad, kao pravi preparator!':'Blizu kosti uzmi šilo i kist pa će rezultat biti bolji.'}`,gumbi:['Kopaj opet','Natrag u laboratorij']});if(n===0)return posao.iskop(w);w.app.izadji('#lab');},
  async slagalica(w){await slazi(w);w.app.vjestina('anatomija',1);w.nalaz('kostur_trex');w.app.izadji('#lab');},
  async opseg(w){await opseg(w,{cilj:58});w.app.vjestina('mjerenje',1);w.app.st.korak('lab','opseg');w.app.izadji('#lab-vaga');}
};
export default alat=>({id:'lab',async pocni(w){w._posao=()=>posao[alat](w).catch(e=>console.error(e));await w.scena(prazno({iskop:'Slobodni iskop',slagalica:'Slagalica kostura',opseg:'Vaga za dinosaure',trag:'Nepoznati trag'}[alat]),{naslov:{iskop:'Pripremam blok stijene',slagalica:'Slažem ladice s kostima',opseg:'Donosim bedrenu kost',trag:'Otvaram pošiljku s terena'}[alat]});}});
