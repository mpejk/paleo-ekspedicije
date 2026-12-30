// Provjera imena: ružna riječ ne može biti ime igrača, psa, laboratorija ni mjesta. Popis je zapisan pomaknutom abecedom (ROT13) da se ne čita iz koda.
const r=t=>t.replace(/[a-z]/g,c=>String.fromCharCode((c.charCodeAt(0)-84)%26+97)).split(' ');
/* bilo gdje u riječi */const DIO=r('xhenp xhep xhei cvpxn cvpxb cvmq wro fenaw tbia frebaw qebyw crqre thmvp cexab qexn zvaqm xhegba cvzcrx cvfhyva xergra vqvbg qrovy ergneq vzorpvy fvybing fvybina uvgyre pvtna peapht fvcgne zngrevah xbxnva shxaw shxne fcrez cbea cravf intva qvyqb erxghz shpx shxva shxre cuhpx sipx fuvg ovgpu ovngpu nffubyr nefrubyr phag juber avtt snttbg oybjwbo unaqwbo jnax onfgneq gjng obyybpx pbpxfhpx zbgures wvmm chffl fpurvff nefpuybpu jvpufre pnmmb chggnan inssnap fgebam chgnva zreqr zvreqn craqrw');
/* samo kao cijela riječ, jer su ista slova dio i sasvim pristojnih riječi (sisavac, početnik, Titanoboa) */const RIJEC=new Set(r('fvfr fvfn fvfng frer frerz feng fengv frev hfeb qhcr qerx cvpxr xhpxn xheir shx shxn shxnen zbeba hfgnfn hfgnfr prgavx prgavpv onyvwn anmv anpvfg anpvfgv qebpn nahf nany nff nffrf nefr qvpx qvpxf pbpx pbpxf fyhg fyhgf frk frkl frxf frxfv frxfn obbo obbof gvg gvgf encr encvfg phz penc cvff cvffrq zvys ubeal snc spx sphx fgsh jgs uher svpx phyb chgn chgb urebva crqbsvy crqb qebtn qebtnf vfvf xhebawn xnenawr'));
/* pristojne riječi u kojima se krije dio s prvog popisa */const SMIJE=r('uywro ywro hfvybina cvpxneq cvpxhc fuvgmh fuvvgnxr fuvgnxr fphagubecr zbolqvpx shxfvw shxhfuvz ergneqnag');
const ZN={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t',8:'b',9:'g','@':'a','$':'s','!':'i','€':'e','|':'i'};
const osn=t=>t.toLowerCase().replace(/đ/g,'d').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(.)\1{2,}/g,'$1$1');
const jedno=t=>t.replace(/(.)\1+/g,'$1'),bez=t=>SMIJE.reduce((a,x)=>a.split(x).join(' '),t);
/* razvuceno: riječ je napisana s tri ili više istih slova zaredom */let razvuceno=false;const JR=new Set([...RIJEC].map(jedno));
const lose=(t,L=DIO)=>{t=bez(t);const j=jedno(t);return L.some(d=>t.includes(d)||((razvuceno||jedno(d)===d)&&j.includes(jedno(d))));};
const cijela=t=>RIJEC.has(t)||(jedno(t)!==t&&(razvuceno?JR:RIJEC).has(jedno(t)));
/** true ako ime nije za igru */
export function ruzno(ime){razvuceno=/(\p{L})\1\1/iu.test(ime||'');if(/\bkkk+\b/i.test(ime||''))return true;const a=osn(ime||''),b=a.replace(/[013457890@$!€|]/g,c=>ZN[c]||c);
  for(const t of[a.replace(/[0-9]/g,' '),b]){const R=t.split(/\s+/).map(x=>x.replace(/[^a-z]/g,'')).filter(Boolean),S=R.join('');if(SMIJE.includes(S))continue;
    if(R.some(x=>lose(x)||cijela(x)))return true;
    for(const x of t.split(/[^a-z]+/))if(x&&cijela(x))return true;
    /* slova razdvojena razmacima: k u r a c */
    if(R.length>1&&lose(S,DIO.filter(d=>d.length>4)))return true;
    let n='';for(const x of[...R,'....'])if(x.length<=2)n+=x;else{if(n.length>2&&(lose(n)||cijela(n)))return true;n='';}}
  return false;}
export const RUZNO='To ime ne može u igru. Smisli neko drugo.';
