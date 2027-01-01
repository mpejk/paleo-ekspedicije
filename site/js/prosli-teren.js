// Poziv iz prošlosti može stići i usred terena: torba zakrči, a igrač se javi kad želi.
import {naRedu,stigao,poziv} from './prosli.js';
import {zvuk} from './zvuk.js';
export function prosliTeren(X){const{w}=X,st=w.app.st;let t=0,pr=0;
  return{tick(dt){if(w.zauzet||w._ak||X.prisila||w.mod!=='hod')return;t+=dt;if(t<150||(pr-=dt)>0)return;pr=4;const q=naRedu(st.d);if(!q||w.q('.obavijest.vazna')||w.igrac.klekT>0)return;stigao(st);t=0;zvuk.sum(0,.35,.05,1500,.6);for(const a of[.05,.2,.35])zvuk.ton(a===.2?784:988,a,.12,.06,'square');
    w.obavijest('Poziv iz prošlosti',q.zove,'radio',{gumb:'Javi se',radnja:()=>{if(w.zauzet||w._ak)return;const r=poziv(w,q.id);w._ak=r;r.catch(e=>console.error(e)).finally(()=>{if(w._ak===r)w._ak=null;});},traje:24,k:'radio'});}};}
