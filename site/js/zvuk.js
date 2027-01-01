// Svi zvukovi nastaju u pregledniku (WebAudio), bez datoteka.
import {izvodjac} from './glazba.js';
/* ukupna glasnoća, iza kompresora: samo ovdje se sve zajedno stišava ili pojačava */
const GLASNO=.55;
let mot=null;let C=null,master,mg,amb=null,upaljen=true,svira=true,zeljena=null,gl=null,sat=0,nap=0,okolina=null,govori=0,prekid=false,sat0=null;
const sesija=()=>{try{if(navigator.audioSession)navigator.audioSession.type=upaljen?'playback':'auto';}catch{}};/* na iPhoneu zvuk radi i kad je zvono stišano */
const kucaj=()=>{if(!C||C.state!=='running'||!gl)return;gl.zakazi(C.currentTime+2.6);const pr=performance.now()<govori?.12:.50;mg.gain.setTargetAtTime(pr,C.currentTime,.35);};
if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(!C)return;if(document.hidden)C.suspend?.();else{sat0=null;C.resume?.()?.catch?.(()=>{});}});
/** iPhone zna nakon poziva, Siri ili izgovora riječi ostaviti zvuk mrtvim, iako javlja da radi. Sat zvuka tada stoji. */
const mrtav=()=>{const t=performance.now(),q=sat0;if(q&&q.C===C&&t-q.t<700)return false;sat0={C,t,z:C.currentTime,r:C.state==='running'};return!!q&&q.C===C&&q.r&&C.state==='running'&&C.currentTime-q.z<Math.min(.2,(t-q.t)/4000);};
export const zvuk={
  get on(){return upaljen;},get glazbaOn(){return svira;},get stanje(){return{c:C?.state,tema:gl?.tema||null,zeljena,nap};},
  start(){if(C){if(prekid&&performance.now()>govori||mrtav())return this.obnovi();if(C.state!=='running')C.resume?.()?.catch?.(()=>{});if(zeljena&&!gl)this.glazba(zeljena);return;}sesija();try{C=new(window.AudioContext||window.webkitAudioContext)();}catch{return;}{const ja=C;C.addEventListener?.('statechange',()=>{if(ja===C&&ja.state==='interrupted')prekid=true;});}master=C.createGain();master.gain.value=upaljen?.8:0;const k=C.createDynamicsCompressor();const iz=C.createGain();iz.gain.value=GLASNO;master.connect(k);k.connect(iz);iz.connect(C.destination);mg=C.createGain();mg.gain.value=.5;mg.connect(master);if(zeljena)this.glazba(zeljena);},
  /** nov početak zvuka: ista glazba i ista okolina, u svježem uređaju. Zove se iz dodira. */
  obnovi(){const o=C;prekid=false;sat0=null;C=null;clearInterval(sat);sat=0;try{gl?.kraj(.05);}catch{}gl=null;if(amb){clearTimeout(amb.t);clearTimeout(amb.t2);amb=null;}try{o?.close?.()?.catch?.(()=>{});}catch{}const n=nap;nap=0;this._w=null;this.start();if(okolina)this.ambijent(okolina);if(n)this.napetost(n);},
  /** isključi pa uključi uvijek pokrene zvuk ispočetka */
  set(v){const bio=upaljen;upaljen=v;sesija();if(v&&!bio&&C){this.obnovi();return;}if(master)master.gain.linearRampToValueAtTime(v?.8:0,C.currentTime+.2);if(!v)try{speechSynthesis?.cancel?.();}catch{}},
  /** tema svijeta (vidi glazba.js) ili null. Stara se stiša, nova uđe */
  glazba(t){zeljena=t||null;if(!C)return;const s=svira&&upaljen?zeljena:null;if((gl?.tema||null)===s)return;gl?.kraj(s?2.4:1.6);gl=null;nap=0;if(!s){clearInterval(sat);sat=0;return;}gl=izvodjac(C,mg,s,{sjeme:Math.floor(Math.random()*4)});gl.pusti(C.currentTime+.05,1,3.5);kucaj();if(!sat)sat=setInterval(kucaj,600);},
  setGlazba(v){svira=v;this.glazba(zeljena);},
  /** 0 mir, 1 potjera: glazba dobije bubnjeve i gudala */
  napetost(x){if(x===nap)return;if(x>=.7&&nap<.5)this.udar();nap=x;gl?.napetost(x);},
  /** k = 0 do 1: glazba i okolina nakratko utihnu, a 1 ih vrati */
  stisaj(k){if(!C)return;const t=C.currentTime;for(const[g,v]of[[mg,.5*k],[amb?.g,Math.max(k,.4)]])if(g)try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(v,t+(k<1?.4:1.2));}catch{}},
  udar(){if(!C)return;this.ton(82,0,1.5,.34,'sine',38);this.sum(0,.5,.16,240,.7,'lowpass');for(const[f,d]of[[73.4,0],[77.8,.02],[110,.04]])this.ton(f,d,2.4,.05,'sawtooth',f*1.03);},
  buf(sec=2,br=false){const b=C.createBuffer(1,C.sampleRate*sec,C.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;if(br){l=(l+.02*w)/1.02;d[i]=l*3.2;}else d[i]=w;}return b;},
  ton(f,t=0,d=.25,v=.15,tip='sine',f2=null){if(!C)return;const o=C.createOscillator(),g=C.createGain(),n=C.currentTime+t;o.type=tip;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0008,n+d);o.connect(g);g.connect(master);o.start(n);o.stop(n+d+.05);},
  sum(t=0,d=.1,v=.1,f=1200,q=.8,tip='bandpass',f2=null){if(!C)return;const s=C.createBufferSource(),g=C.createGain(),b=C.createBiquadFilter(),n=C.currentTime+t;s.buffer=this._w||(this._w=this.buf(2));b.type=tip;b.frequency.setValueAtTime(f,n);if(f2)b.frequency.exponentialRampToValueAtTime(f2,n+d);b.Q.value=q;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0008,n+d);s.connect(b);b.connect(g);g.connect(master);s.start(n,Math.random());s.stop(n+d+.05);},
  klik(){this.ton(520,0,.07,.07,'triangle');},korak(m='stijena'){m==='pijesak'?this.sum(0,.11,.10,650,.7):m==='blato'?this.sum(0,.13,.13,380,.9,'lowpass'):this.sum(0,.06,.09,1500+Math.random()*500,1.1);},
  /** kratak uzlet za točan odgovor; svaki sljedeći u nizu je viši */
  gas(n=1){const o=[0,2,4,7,9,12,14,16,19][Math.min(8,Math.max(0,n-1))],f=523.25*2**(o/12);this.ton(f,0,.14,.10,'triangle');this.ton(f*1.5,.07,.30,.09,'triangle');this.sum(0,.32,.06,500,.7,'bandpass',2600);},
  tocno(){[523,659,784,1046].forEach((f,i)=>this.ton(f,i*.075,.35,.09,'triangle'));},netocno(){this.ton(233,0,.22,.09,'triangle');this.ton(196,.13,.3,.09,'triangle');},nalaz(){[392,523,659,784,1046,1318].forEach((f,i)=>this.ton(f,i*.09,.7,.08,'sine'));this.sum(.5,.7,.03,6000,.5,'highpass');},
  kucni(j=1){this.sum(0,.05,.22*j,2600,2.5);this.ton(190+Math.random()*40,0,.07,.12*j,'triangle',90);},cetka(){this.sum(0,.16,.05,3600,.5);},snap(){this.ton(330,0,.08,.13,'square',660);this.sum(0,.05,.12,3000,2);},
  portal(){if(!C)return;this.ton(70,0,2.6,.22,'sawtooth',420);this.ton(140,.2,2.4,.08,'sine',1400);this.sum(0,2.6,.14,300,.8,'bandpass',5200);},
  /** dubok glas zatvorenih usta, kakav danas proizvode krokodili i nojevi */
  dubok(v=.5,f=52){if(!C)return;for(let i=0;i<3;i++){this.ton(f*(1+i*.02),i*.09,1.7-.2*i,v*.35,'sawtooth',f*.62);}this.ton(f*2.02,.05,1.3,v*.12,'triangle',f*1.3);this.sum(0,1.5,v*.22,160,.9,'lowpass',90);},
  /** veslo u vodi, zamah u ronjenju */
  veslo(){this.sum(0,.55,.10,700,.6,'lowpass',240);this.sum(.12,.3,.03,2400,.7,'bandpass',900);},zamah(){this.sum(0,.7,.10,320,.6,'lowpass',140);},
  mjehuri(t=0,n=9,v=.035){for(let i=0;i<n;i++){const f=190+Math.random()*330;this.ton(f,t+i*.075+Math.random()*.06,.09,v*(.5+Math.random()*.6),'sine',f*1.75);}},
  /** regulator ronioca: udah pa izdah s mjehurićima */
  dah(){this.sum(0,1.25,.050,1150,1.4,'bandpass',1700);this.sum(2.0,1.7,.075,420,.8,'lowpass',260);this.mjehuri(2.05,16);},
  galeb(v=.03){const f=1150+Math.random()*250,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)this.ton(f*(1-i*.02),i*.30,.26,v*(1-i*.12),'triangle',f*.68);},
  tutanj(v=.3){this.ton(48,0,.28,v,'sine',30);this.sum(0,.18,v*.35,130,.7,'lowpass');},
  ambijent(v){this.tiho();okolina=v;if(!C)return;const g=C.createGain();g.gain.value=0;g.gain.linearRampToValueAtTime(1,C.currentTime+1.5);g.connect(master);const N=[];const sloj=(br,tip,f,q,gain,lf=0,ld=0)=>{const s=C.createBufferSource();s.buffer=this.buf(4,br);s.loop=true;const b=C.createBiquadFilter();b.type=tip;b.frequency.value=f;b.Q.value=q;const a=C.createGain();a.gain.value=gain;if(lf){const o=C.createOscillator(),d=C.createGain();o.frequency.value=lf;d.gain.value=gain*ld;o.connect(d);d.connect(a.gain);o.start();N.push(o);}s.connect(b);b.connect(a);a.connect(g);s.start();N.push(s);};
    if(v.more)sloj(true,'lowpass',620,.4,.42*v.more,.11,.55);if(v.vjetar)sloj(true,'bandpass',420,.5,.30*v.vjetar,.07,.6);if(v.cvrcci)sloj(false,'bandpass',4700,9,.050*v.cvrcci,7.3,.85);if(v.kukci)sloj(false,'bandpass',6100,14,.05*v.kukci,17,.9);if(v.podvodno){sloj(true,'lowpass',210,.7,.75*v.podvodno,.06,.4);}
    const zivo=v.ptice||v.zabe||v.galebi||v.daleko;if(v.disanje){const di=()=>{if(!amb||amb.g!==g)return;if(!document.hidden)this.dah();amb.t2=setTimeout(di,4700+Math.random()*900);};N.d=di;}
    if(zivo){const go=()=>{if(!amb||amb.g!==g)return;if(v.galebi&&Math.random()<.28)this.galeb(.022*v.galebi);else if(v.daleko&&Math.random()<.16)this.dubok(.10*v.daleko,44+Math.random()*30);else if(v.zabe&&Math.random()<.5)for(let i=0;i<3;i++)this.ton(210+Math.random()*60,i*.13,.09,.03,'square');else if(v.ptice){const f=1700+Math.random()*1800;for(let i=0;i<2+Math.random()*4;i++)this.ton(f*(1+Math.random()*.2),i*.11,.09,.02,'sine',f*.8);}amb.t=setTimeout(go,1800+Math.random()*5200);};N.t=1;amb={g,N};amb.t=setTimeout(go,2000);}else amb={g,N};if(N.d)amb.t2=setTimeout(N.d,900);},
  /** motor vozila: v 0 do 1, null gasi */
  motor(v){if(!C)return;if(v==null){if(mot){const m=mot;mot=null;m.g.gain.setTargetAtTime(0,C.currentTime,.15);setTimeout(()=>{try{m.o.stop();m.o2.stop();}catch{}},900);}return;}if(!mot){const o=C.createOscillator(),o2=C.createOscillator(),f=C.createBiquadFilter(),g=C.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=260;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(master);o.start();o2.start();mot={o,o2,f,g};}const t=C.currentTime,h=34+v*46;mot.o.frequency.setTargetAtTime(h,t,.12);mot.o2.frequency.setTargetAtTime(h*.5,t,.12);mot.f.frequency.setTargetAtTime(170+v*330,t,.12);mot.g.gain.setTargetAtTime(.035+v*.05,t,.12);},
  tiho(){okolina=null;this.motor(null);if(!amb)return;const a=amb;amb=null;clearTimeout(a.t);clearTimeout(a.t2);try{a.g.gain.linearRampToValueAtTime(0,C.currentTime+.6);}catch{}setTimeout(()=>a.N.forEach(n=>{try{n.stop();}catch{}}),800);},
  /** izgovor engleskog naziva, ako uređaj ima glas */
  reci(t,lang='en-GB'){try{const S=window.speechSynthesis;if(!S)return false;S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang;u.rate=lang.startsWith('en')?.85:.96;u.volume=.8;const vs=S.getVoices(),g=vs.find(v=>v.lang.replace('_','-').startsWith(lang))||vs.find(v=>v.lang.slice(0,2)===lang.slice(0,2));if(g)u.voice=g;/* izgovor na iPhoneu prekine glazbu: vrati je čim riječ završi, a ako ne ide, na sljedeći dodir */const kr=()=>{if(govori){govori=0;sat0=null;prekid=!!navigator.audioSession||C?.state==='interrupted';C?.resume?.()?.catch?.(()=>{});}};u.onend=u.onerror=kr;govori=performance.now()+4500;setTimeout(kr,4600);S.speak(u);return true;}catch{return false;}}
};
