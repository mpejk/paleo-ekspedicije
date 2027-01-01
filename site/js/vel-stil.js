// Stil velikog iskapanja i radionice učita se tek kad zatreba.
export const stilV=new Promise(r=>{if(document.querySelector('link[data-vel]'))return r();const l=document.createElement('link');l.rel='stylesheet';l.href='css/vel.css';l.dataset.vel='1';l.onload=l.onerror=()=>r();document.head.append(l);});
