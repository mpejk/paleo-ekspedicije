// Pozadinska glazba. Nastaje na uređaju (WebAudio), bez datoteka: teme su skladane, a izvedba se svaki put malo mijenja.
// Tema: ljestvica, tempo, akordi (stupnjevi), dva motiva ([stupanj, dobe], null je stanka) i sastav.
const DUR=[0,2,4,5,7,9,11],LID=[0,2,4,6,7,9,11],MOL=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],FRI=[0,1,3,5,7,8,10];
export const TEME={
  istra:{r:50,l:DUR,bpm:76,ak:[[0,2,4,8],[5,7,9,11],[3,5,7,9],[4,7,8,11],[0,2,4,8],[2,4,6,9],[3,5,7,11],[4,6,8,11]],m:[[[4,1],[5,.5],[7,1.5],[5,1],[4,1],[2,1],[1,.5],[2,1.5]],[[7,.5],[8,.5],[9,1],[8,1],[7,1],[5,1],[4,2],[null,1]]],pod:.75,sj:1100,arp:'kalimba',ga:.62,mel:'flauta',bas:.55,sejk:.35},
  istra_p:{r:53,l:LID,bpm:66,ak:[[0,4,8,9],[1,3,5,8],[0,4,6,9],[5,7,9,11],[3,5,8,11],[1,5,7,10],[0,4,8,11],[4,6,8,11]],m:[[[4,2],[3,1],[4,1],[8,3],[7,1]],[[9,1.5],[8,.5],[7,2],[4,1],[3,1],[4,2]]],pod:1,sj:1300,arp:'zvono',ga:.42,mel:'flauta',bas:.6,zbor:.5},
  hellcreek:{r:45,l:DOR,bpm:68,ak:[[0,2,4,7],[3,5,7,9],[0,4,6,9],[6,8,10,11],[5,7,9,12],[3,5,7,10],[0,2,4,8],[4,6,8,11]],m:[[[4,1.5],[2,.5],[0,2],[null,1],[2,1],[3,1],[4,1]],[[7,1],[6,1],[4,2],[3,1],[2,1],[0,2]]],pod:.7,sj:900,arp:'zica',ga:.5,mel:'flauta',bas:.7},
  hellcreek_p:{r:38,l:MOL,bpm:84,ak:[[0,4,7,9],[0,4,7,9],[5,7,9,14],[3,7,10,12],[0,4,7,11],[6,8,11,13],[5,9,12,14],[4,8,11,13]],m:[[[7,1.5],[8,.5],[9,2],[8,1],[7,1],[4,2]],[[11,1],[10,.5],[9,.5],[8,1],[9,1],[7,4]]],pod:.85,sj:1000,arp:'gudalo',ga:.5,mel:'rog',bas:.9,bubanj:.7,zbor:.35},
  cerrejon:{r:52,l:DOR,bpm:88,ak:[[0,2,4,7],[0,4,6,9],[3,5,7,9],[4,6,8,11],[0,2,4,9],[6,8,10,13],[3,5,7,10],[4,7,8,11]],m:[[[7,.5],[8,.5],[9,1],[7,1],[4,1],[6,1],[4,1],[2,2]],[[4,.5],[6,.5],[7,1.5],[6,.5],[4,1],[3,1],[2,1],[0,2]]],pod:.55,sj:1000,arp:'marimba',ga:.7,mel:'flauta',bas:.7,sejk:.5},
  cerrejon_p:{r:40,l:FRI,bpm:58,ak:[[0,4,7,9],[1,5,8,10],[0,4,7,11],[6,8,10,13],[5,7,9,12],[3,7,10,12],[1,5,8,12],[0,4,7,9]],m:[[[7,2],[8,1],[7,1],[4,3],[null,1]],[[9,1],[8,1],[7,1.5],[5,.5],[4,4]]],pod:.95,sj:700,arp:'marimba',ga:.32,mel:'rog',bas:.9,zbor:.4,duboko:.4},
  more:{r:42,l:LID,bpm:56,ak:[[0,4,8,9],[2,4,8,11],[1,5,7,10],[4,6,8,11],[0,4,6,9],[5,7,9,11],[3,5,8,11],[4,7,8,11]],m:[[[8,2],[9,1],[11,1],[8,4]],[[7,1],[8,1],[4,3],[null,1],[6,2]]],pod:1.1,sj:850,arp:'zvono',ga:.5,mel:'zvono',bas:.85,zbor:.55,duboko:.6,kit:.18},
  more_p:{r:37,l:MOL,bpm:52,ak:[[0,4,7,9],[5,7,9,11],[3,7,9,12],[6,8,11,13],[0,4,8,9],[1,5,7,10],[5,9,11,14],[4,8,11,13]],m:[[[7,3],[8,1],[4,4]],[[9,2],[8,1],[7,1],[5,2],[4,2]]],pod:1.1,sj:650,arp:'zvono',ga:.34,mel:'rog',bas:1,zbor:.6,duboko:.9,kit:.42},
  muzej:{r:48,l:DUR,bpm:62,ak:[[0,2,4,8],[5,7,9,11],[1,3,5,8],[4,7,8,10],[2,4,6,9],[5,7,9,12],[3,5,7,9],[4,6,8,11]],m:[[[9,1.5],[8,.5],[7,1],[4,1],[5,2],[4,2]],[[7,1],[8,1],[9,1],[11,1],[9,2],[7,2]]],pod:.55,sj:1000,arp:'glasovir',ga:.55,mel:'glasovir',bas:.4},
  noc:{r:45,l:MOL,bpm:54,ak:[[0,2,4,8],[5,7,9,11],[3,5,7,11],[4,6,8,11],[0,4,6,9],[1,3,5,8],[5,7,9,14],[4,8,10,13]],m:[[[4,2],[7,1],[8,1],[4,4]],[[9,1],[8,1],[7,2],[5,1],[4,3]]],pod:.8,sj:700,arp:'zvono',ga:.34,mel:'glasovir',bas:.6,zbor:.45},
  kviz:{r:48,l:DUR,bpm:108,ak:[[0,2,4,7],[5,7,9,12],[3,5,7,10],[4,6,8,11]],m:[[[7,.5],[9,.5],[11,1],[9,.5],[7,.5],[8,1],[4,1],[null,3]],[[9,.5],[8,.5],[7,1],[4,1],[5,.5],[7,1.5],[null,3]]],pod:.3,sj:1200,arp:'marimba',ga:.75,mel:'kalimba',bas:.8,sejk:.6,bubanj:.25}
};
/* da su sve teme jednako glasne (izmjereno) */const JAC={istra:1.15,hellcreek:1.12,hellcreek_p:.92,cerrejon:1.15,cerrejon_p:.92,more:.82,more_p:.76,muzej:1.5,noc:1.12,kviz:1.15};
const hz=m=>440*2**((m-69)/12),ran=(a,b)=>a+Math.random()*(b-a);
/** izvođač: zakazuje note malo unaprijed. Radi i s OfflineAudioContextom, pa se glazba može provjeriti i bez slušanja */
export function izvodjac(C,izlaz,tema,{sjeme=0}={}){const T=TEME[tema],D=60/T.bpm,TR=D*8;
  const gl=C.createGain(),suho=C.createGain(),jeka=C.createGain(),kasni=C.createDelay(1.5),pov=C.createGain(),kf=C.createBiquadFilter();gl.gain.value=0;suho.connect(gl);
  /* dvorana: šum koji se gasi */
  const L=Math.floor(C.sampleRate*(T.duboko?4.2:2.8)),ib=C.createBuffer(2,L,C.sampleRate);for(let k=0;k<2;k++){const d=ib.getChannelData(k);let z=0;for(let i=0;i<L;i++){const g=Math.exp(-i/L*6.2);z+=(Math.random()*2-1-z)*(.55-.4*i/L);d[i]=z*g;}}
  const kv=C.createConvolver();kv.buffer=ib;const jg=C.createGain();jg.gain.value=T.duboko?.9:.65;jeka.connect(kv);kv.connect(jg);jg.connect(gl);kasni.delayTime.value=D*1.5;pov.gain.value=.34;kf.type='lowpass';kf.frequency.value=1900;kasni.connect(kf);kf.connect(pov);pov.connect(kasni);kf.connect(gl);kf.connect(jeka);gl.connect(izlaz);
  const sum=C.createBuffer(1,C.sampleRate,C.sampleRate);{const d=sum.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  const val=h=>C.createPeriodicWave(new Float32Array(h.length),new Float32Array(h));const toplo=val([0,1,.42,.24,.13,.08,.05,.03]),puno=val([0,1,.62,.48,.34,.26,.18,.13,.09,.06,.04]),tipka=val([0,1,.38,.16,.10,.03,.02]);
  const st=(s,o=0)=>T.r+12*(o+Math.floor(s/7))+T.l[((s%7)+7)%7];
  /* jedan glas: val, visina, glasnoća kroz vrijeme, prostor */
  const glas=(o,f,t,dur,v,{na=.01,pu=.3,lp=0,q=.6,det=0,jk=.3,ks=0,pan=0,vib=0,trz=false,lp2=0}={})=>{const s=C.createOscillator(),g=C.createGain();if(typeof o==='string')s.type=o;else s.setPeriodicWave(o);s.frequency.setValueAtTime(f,t);s.detune.value=det;let n=s;if(lp){const b=C.createBiquadFilter();b.type='lowpass';b.Q.value=q;b.frequency.setValueAtTime(lp,t);if(lp2)b.frequency.linearRampToValueAtTime(lp2,t+dur*.5);n.connect(b);n=b;}n.connect(g);const kr=t+dur+pu;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+na);if(trz)g.gain.exponentialRampToValueAtTime(.0004,kr);else{g.gain.setValueAtTime(v,Math.max(t+na,t+dur));g.gain.linearRampToValueAtTime(0,kr);}
    if(vib){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=ran(4.4,5.3);lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*vib,t+Math.min(.9,dur*.7));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(kr+.05);}
    let k=g;if(pan&&C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=pan;g.connect(p);k=p;}k.connect(suho);if(jk){const j=C.createGain();j.gain.value=jk;k.connect(j);j.connect(jeka);}if(ks){const j=C.createGain();j.gain.value=ks;k.connect(j);j.connect(kasni);}s.start(t);s.stop(kr+.05);return s;};
  const dah=(t,d,v,f,q,jk=.2,tip='bandpass')=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=sum;s.loop=true;b.type=tip;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d*.2));g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(b);b.connect(g);g.connect(suho);if(jk){const j=C.createGain();j.gain.value=jk;g.connect(j);j.connect(jeka);}s.start(t,Math.random()*.8);s.stop(t+d+.03);};
  const I={
    kalimba:(f,t,d,v,p)=>{glas('sine',f,t,.02,v,{na:.004,pu:1.5,trz:true,jk:.35,ks:.22,pan:p});glas('sine',f*2.99,t,.01,v*.22,{na:.002,pu:.28,trz:true,jk:.2,pan:p});},
    marimba:(f,t,d,v,p)=>{glas('sine',f,t,.02,v*1.05,{na:.003,pu:.75,trz:true,jk:.28,ks:.12,pan:p});glas('sine',f*3.93,t,.01,v*.26,{na:.002,pu:.13,trz:true,jk:.1,pan:p});dah(t,.025,v*.18,1400,1.2,.1);},
    zvono:(f,t,d,v,p)=>{glas('sine',f,t,.05,v*.85,{na:.006,pu:3.4,trz:true,jk:.8,ks:.4,pan:p});glas('sine',f*2.005,t,.03,v*.30,{na:.004,pu:2.0,trz:true,jk:.7,pan:p});glas('sine',f*5.42,t,.01,v*.10,{na:.002,pu:.7,trz:true,jk:.6,pan:p});},
    glasovir:(f,t,d,v,p)=>{glas(tipka,f,t,.05,v*.95,{na:.006,pu:2.6,trz:true,lp:Math.min(5200,f*7),jk:.42,ks:.08,pan:p});glas(tipka,f,t,.05,v*.4,{na:.006,pu:1.7,trz:true,det:4,lp:2600,jk:.3,pan:p});},
    zica:(f,t,d,v,p)=>{glas(puno,f,t,.03,v*.62,{na:.004,pu:1.6,trz:true,lp:2200,lp2:700,q:1.1,jk:.34,ks:.24,pan:p});},
    gudalo:(f,t,d,v,p)=>{glas(puno,f,t,Math.min(d*.55,.3),v*.42,{na:.045,pu:.22,lp:1500,jk:.4,pan:p,det:-5});glas(puno,f,t,Math.min(d*.55,.3),v*.42,{na:.05,pu:.22,lp:1500,jk:.4,pan:-p,det:6});},
    flauta:(f,t,d,v,p)=>{glas('sine',f,t,d*.86,v*.72,{na:.09,pu:.3,vib:.0055,jk:.6,ks:.2,pan:p});glas('sine',f*2,t,d*.8,v*.12,{na:.12,pu:.25,vib:.0055,jk:.5,pan:p});dah(t,d*.7,v*.05,f*2,3,.4);},
    rog:(f,t,d,v,p)=>{glas(puno,f,t,d*.88,v*.42,{na:.16,pu:.45,lp:f*2.2,lp2:f*4.2,q:.5,vib:.003,jk:.65,pan:p});glas(toplo,f,t,d*.88,v*.42,{na:.2,pu:.5,det:5,lp:f*3,jk:.65,pan:p});}
  };
  const podloga=(a,t,d,v)=>{a.forEach((s,i)=>{let m=st(s,1);while(m<T.r+7)m+=12;while(m>T.r+31)m-=12;const f=hz(m),x=v*.085/(1+i*.12);for(const e of[-7,6])glas(toplo,f,t,d-.4,x,{na:d*.34,pu:d*.36,det:e+ran(-2,2),lp:T.sj*.55,lp2:T.sj*ran(.9,1.25),jk:.5,pan:(i-1.5)*.28*(e>0?1:-1)});});};
  const zbor=(a,t,d,v)=>{for(const[i,s]of[a[1],a[2]].entries()){const f=hz(st(s,2));for(const e of[-5,5])glas(puno,f,t,d-.8,v*.020,{na:d*.4,pu:d*.4,det:e,lp:900,q:2.2,vib:.004,jk:.9,pan:i?.4:-.4});}};
  const taiko=(t,v)=>{const s=glas('sine',98,t,.03,v*.62,{na:.004,pu:.85,trz:true,jk:.34});s.frequency.exponentialRampToValueAtTime(46,t+.24);glas('triangle',150,t,.01,v*.16,{na:.002,pu:.16,trz:true,jk:.3});dah(t,.07,v*.24,320,.7,.3,'lowpass');};
  const kitZov=(t,v)=>{const f=ran(170,300),s=glas('sine',f,t,2.6,v*.24,{na:.7,pu:1.6,vib:.012,jk:1.3,ks:.5,pan:ran(-.7,.7)}),u=Math.random()<.5;s.frequency.linearRampToValueAtTime(f*(u?1.45:.72),t+1.5);s.frequency.linearRampToValueAtTime(f*(u?.9:1.1),t+3.8);};
  const bas=(s,t,d,v)=>{let m=st(s,0);while(m>T.r+7)m-=12;while(m<33)m+=12;const f=hz(m);glas('sine',f,t,d,v*.20,{na:.06,pu:.5,jk:.05});glas(toplo,f*2,t,d*.8,v*.055,{na:.08,pu:.5,lp:420,jk:.1});};
  /* oblik: dionice se izmjenjuju da glazba diše */
  const OBL=[['p','a'],['p','a','m'],['p','a','m','z'],['p','z'],['p','a','m2'],['p','a','z','m2'],['p'],['a','m']];
  let n=0,tt=0,nap=0,cilj=0;const UZ=[[0,2,1,3,2,1,3,2],[0,1,2,3,2,3,1,2],[3,1,2,0,2,1,3,1],[0,null,2,null,3,null,1,2]];let uz=UZ[sjeme%4];
  const takt=t=>{const a=T.ak[n%T.ak.length],dio=OBL[Math.floor(n/4+sjeme)%OBL.length],ima=x=>dio.includes(x);if(n%4===0)uz=UZ[Math.floor(Math.random()*4)];nap+=(cilj-nap)*.8;const mir=1-nap*.75;
    if(ima('p')||nap>.2)podloga(a,t,TR,T.pod*(ima('p')?1:.6));if(T.zbor&&(ima('z')||nap>.4))zbor(a,t,TR,T.zbor*(1+nap));
    if(T.bas){bas(a[0],t,D*3.4,T.bas);if(!T.duboko)bas(n%2?a[2]:a[0],t+D*4,D*3.2,T.bas*.8);}
    if(ima('a')){const kr=T.bpm>80||T.arp==='kalimba'?.5:1;for(let i=0;i<8/kr;i++){const u=uz[i%8];if(u==null||Math.random()>(.62+.3*T.ga)*(i%4?1:1.25)*mir)continue;const vis=a[u%a.length]+(i%16>11&&Math.random()<.4?7:0);I[T.arp](hz(st(vis,T.r<46?2:1)),t+i*D*kr+ran(0,.012),D*kr,.16*T.ga*(i%4?.72:1)*ran(.8,1.05),((i%5)-2)*.2);}}
    const mo=ima('m')?T.m[0]:ima('m2')?T.m[1]:null;if(mo&&n%2===0&&nap<.45){let q=t;const u=Math.random()<.3?7:0,okt=T.mel==='rog'||T.r>=48&&T.mel!=='zvono'?1:T.r<43?2:1;for(const[s,d]of mo){if(q>t+TR*1.02)break;if(s!=null){/* na početku akorda nota mora biti u akordu ili korak do njega */let z=s;const jaka=Math.abs((q-t)/D%4)<.01;if(jaka&&!a.some(x=>(x-z)%7===0)){const b=a.map(x=>{let y=x;while(y-z>3)y-=7;while(z-y>3)y+=7;return y;}).sort((x,y)=>Math.abs(x-z)-Math.abs(y-z))[0];z=b;}I[T.mel](hz(st(z+u*(T.mel==='zvono'),okt)),q+ran(0,.015),d*D,(T.mel==='rog'?.15:T.mel==='flauta'?.13:.17),T.mel==='flauta'?.12:-.12);}q+=d*D;}}
    if(T.sejk&&(ima('a')||ima('m')))for(let i=0;i<16;i++)if(i%2===0||Math.random()<.5)dah(t+i*D/2+(i%2?.02:0),.05,T.sejk*(i%4===2?.030:.014),7200,1.1,.05);
    if(T.bubanj||nap>.25){const v=(T.bubanj||0)*.55*(ima('p')?1:.5)+nap*1.05;for(const[b,j]of nap>.5?[[0,1],[1.5,.55],[2,.8],[3,.6],[4,1],[5.5,.55],[6,.8],[6.5,.5],[7,.75],[7.5,.6]]:[[0,1],[3,.5],[4,.75],[6.5,.35]])taiko(t+b*D,v*j*.62);}
    if(nap>.3)for(let i=0;i<16;i++)I.gudalo(hz(st(a[0]+[0,0,2,0,1,0,2,4][i%8],T.r<46?1:0)),t+i*D/2,D/2,.15*nap*(i%4?.75:1),i%2?.3:-.3);
    if(T.kit&&Math.random()<T.kit)kitZov(t+ran(0,TR*.5),1);if(T.duboko&&n%4===2)glas('sine',hz(T.r-12+(T.r<40?12:0))*1.0,t,TR,T.duboko*.10,{na:TR*.4,pu:TR*.4,jk:.6,vib:.01});n++;};
  return{pusti(t,glas=1,ulaz=3){tt=t+.15;gl.gain.cancelScheduledValues(t);gl.gain.setValueAtTime(0,t);gl.gain.linearRampToValueAtTime(glas*(JAC[tema]||1),t+ulaz);},
    zakazi(d){if(tt<C.currentTime-.05&&C.currentTime>0)tt=C.currentTime+.1;while(tt<d){takt(tt);tt+=TR;}},
    /** 0 mir, 1 potjera */napetost(x){cilj=x;},glasno(x,t=.8){const s=C.currentTime;gl.gain.cancelScheduledValues(s);gl.gain.setValueAtTime(gl.gain.value,s);gl.gain.linearRampToValueAtTime(x,s+t);},
    kraj(t=2.2){this.glasno(0,t);setTimeout(()=>{try{gl.disconnect();kasni.disconnect();kv.disconnect();}catch{}},t*1000+300);},get tema(){return tema;},TR};}
