// Igrači na ovom uređaju. Svatko ima svoj dnevnik, svoje slike i svojeg istraživača.
const KI='paleo-igraci-1',PRVI='paleo-ekspedicije-1',SES='paleo-igra';
export const ZIVOTINJE=[['trex','T. rex'],['triceratops','Triceratops i njegovi rođaci'],['sauropod','Sauropod'],['teropod','Teropod'],['pterosaur','Pterosaur'],['titanoboa','Titanoboa'],['megalodon','Megalodon'],['kornjaca','Kornjača'],['krokodil','Krokodil'],['kit','Kit'],['amonit','Amonit'],['trilobit','Trilobit']];
const citaj=()=>{try{const d=JSON.parse(localStorage.getItem(KI));if(d&&Array.isArray(d.L))return d;}catch{}return{v:1,akt:null,L:[]};};
let D=citaj();const pisi=()=>{try{localStorage.setItem(KI,JSON.stringify(D));return true;}catch{return false;}};
const uLS=k=>{try{return JSON.parse(localStorage.getItem(k));}catch{return null;}};
export const cisto=t=>t.normalize('NFC').trim().replace(/\s+/g,' ').slice(0,20);
/** isto ime vrijedi bez obzira na velika slova, kvačice i razmake */
export const kljucImena=t=>t.toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[^a-z0-9]/g,'');
export const igraci={
  get svi(){return D.L;},get akt(){return D.L.find(x=>x.id===D.akt)||null;},
  /** ključ pod kojim je spremljen dnevnik igrača koji sada igra */
  get kljuc(){return this.akt?.k||PRVI;},
  get slikePredmetak(){return this.predmetak(this.akt);},
  predmetak:p=>!p||p.k===PRVI?'':p.id+'|',
  /** dnevnik nastao prije nego što su postojali igrači */
  get bezImena(){return D.L.some(x=>x.k===PRVI)?null:(d=>d?.lab?d:null)(uLS(PRVI));},
  stanje(p){return uLS(p.k)||{};},
  nadji(ime,ziv){const k=kljucImena(ime);return D.L.find(x=>kljucImena(x.ime)===k&&x.ziv===ziv)||null;},
  /** nov igrač; preuzmi: uzima dnevnik koji je već na uređaju */
  dodaj(ime,ziv,{preuzmi=false,c=null}={}){const id='p'+Date.now().toString(36);const p={id,ime:cisto(ime),ziv,k:preuzmi&&!D.L.some(x=>x.k===PRVI)?PRVI:`${PRVI}:${id}`,kad:Date.now(),c,v:0,baza:null,sl:[]};D.L.push(p);D.akt=id;this.odabran();pisi();return p;},
  spremi(){pisi();},
  odaberi(id){D.akt=id;const p=this.akt;if(p)p.kad=Date.now();this.odabran();pisi();},
  odabran(){try{sessionStorage.setItem(SES,D.akt);}catch{}},
  /** treba li pitati tko igra: na uređaju s više igrača, pri svakom novom otvaranju */
  get pitaj(){if(D.L.length+(this.bezImena?1:0)<2)return false;try{return sessionStorage.getItem(SES)!==D.akt||!D.akt;}catch{return false;}},
  makni(id){const p=D.L.find(x=>x.id===id);if(!p)return;D.L=D.L.filter(x=>x!==p);try{localStorage.removeItem(p.k);}catch{}if(D.akt===id)D.akt=null;pisi();return p;},
  /** radi li spremanje na ovom uređaju */
  get moze(){try{localStorage.setItem('paleo-p','1');localStorage.removeItem('paleo-p');return true;}catch{return false;}},
  naPromjenuDrugdje(f){addEventListener('storage',e=>{if(e.key===KI){D=citaj();f?.();}});}
};
