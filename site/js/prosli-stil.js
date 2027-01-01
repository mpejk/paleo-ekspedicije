// Stil poziva iz prošlosti učita se tek kad zatreba.
let p=null;
export const stilP=()=>p||(p=new Promise(r=>{if(document.querySelector('link[data-prosli]'))return r();const l=document.createElement('link');l.rel='stylesheet';l.href='css/prosli.css';l.dataset.prosli='1';l.onload=l.onerror=()=>r();document.head.append(l);}));
