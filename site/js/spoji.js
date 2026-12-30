// Spajanje dvaju dnevnika istog igrača. Ništa se ne gubi: nalazi se zbrajaju, koraci ostaju otključani, a kod izbora vrijedi noviji.
export const SAMO_OVDJE=['zvuk','glazba','citaj','kvaliteta','mentorPovijest'];
export const IZBOR=['lab','izgled','mentor','ime'];
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x),klon=x=>x===undefined?x:JSON.parse(JSON.stringify(x));
const BITOVI=/^(nad|zubi)$/;
function dublje(a,b,noviji,put=''){for(const k in b){const x=a[k],y=b[k];if(y==null)continue;if(x==null)a[k]=klon(y);
  else if(Array.isArray(x)&&Array.isArray(y)){const ima=new Set(x.map(q=>JSON.stringify(q?.id??q)));for(const q of y)if(!ima.has(JSON.stringify(q?.id??q)))x.push(klon(q));}
  else if(obj(x)&&obj(y))dublje(x,y,noviji,put+'.'+k);
  else if(typeof x==='number'&&typeof y==='number')a[k]=BITOVI.test(k)?x|y:Math.max(x,y);
  else if(typeof x==='boolean'&&typeof y==='boolean')a[k]=x||y;
  else if(noviji||x===''||x===false)a[k]=y;}}
/** a (ovdje) se mijenja na mjestu, pa 3D svijet koji upravo traje zadržava svoje veze na podatke. baza: vještine pri zadnjem spajanju */
export function spoji(a,b,baza=null){const noviji=(b._t?.sve||0)>(a._t?.sve||0),ta=a._t||(a._t={}),tb=b._t||{};
  for(const k of IZBOR){if(b[k]===undefined)continue;const prazno=k==='lab'&&!a.lab;if(prazno||(tb[k]||0)>(ta[k]||0)&&!(k==='lab'&&!b.lab)){a[k]=klon(b[k]);ta[k]=tb[k]||0;}}
  if(b.pas){if(!a.pas?.ime||(tb.pas||0)>(ta.pas||0)){a.pas={...a.pas,...b.pas,stap:Math.max(a.pas?.stap||0,b.pas.stap||0)};ta.pas=tb.pas||0;}else a.pas.stap=Math.max(a.pas.stap||0,b.pas.stap||0)||undefined;}
  a.obr={...b.obr,...a.obr};
  /* nalazi: svaki jednom, kataloški broj po vremenu */
  const N=new Map(a.nalazi.map(n=>[n.id,n]));for(const n of b.nalazi||[]){const q=N.get(n.id);if(!q){const m=klon(n);a.nalazi.push(m);N.set(n.id,m);}else q.kad=Math.min(q.kad||1/0,n.kad||1/0);}a.nalazi.sort((x,y)=>x.kad-y.kad||(x.id<y.id?-1:1));a.nalazi.forEach((n,i)=>n.br=i+1);
  for(const z of b.znacke||[])if(!a.znacke.includes(z))a.znacke.push(z);
  /* zapisi: bilješke, slike i crteži; obrisano ostaje obrisano */
  const Z=new Map(a.zapisi.map(z=>[z.id,z]));for(const z of b.zapisi||[]){const q=Z.get(z.id);if(!q)a.zapisi.push(klon(z));else if((z.kad||0)>(q.kad||0))Object.assign(q,klon(z));}for(let i=a.zapisi.length;i--;)if(a.obr[a.zapisi[i].id])a.zapisi.splice(i,1);a.zapisi.sort((x,y)=>(x.kad||0)-(y.kad||0));
  /* vještine: pribroji se samo ono što je na drugom uređaju novo */
  for(const k of new Set([...Object.keys(a.vjestine),...Object.keys(b.vjestine||{})])){const x=a.vjestine[k]||0,y=b.vjestine?.[k]||0;a.vjestine[k]=baza?Math.max(x,y,y+x-(baza[k]||0)):Math.max(x,y);}
  /* kviz: vrijedi kasniji pregled istog pitanja */
  for(const[k,y]of Object.entries(b.kviz||{})){const x=a.kviz[k];if(!x||(y.d||0)>(x.d||0)||(y.d||0)===(x.d||0)&&(y.b||0)>(x.b||0))a.kviz[k]=klon(y);}
  /* istraživanje: uzima se potpunije */
  if(b.istr){a.istr=a.istr||{};for(const[k,y]of Object.entries(b.istr)){const x=a.istr[k],m=q=>(q?.kad?1e6:0)+(q?.R?.length||0);if(!x||m(y)>m(x)||m(y)===m(x)&&noviji){if(x){for(const q in x)delete x[q];Object.assign(x,klon(y));}else a.istr[k]=klon(y);}}}
  const vec=new Set([...IZBOR,...SAMO_OVDJE,'pas','obr','nalazi','znacke','zapisi','vjestine','kviz','istr','_t','v']);const osta={};for(const k in b)if(!vec.has(k))osta[k]=b[k];dublje(a,osta,noviji);
  for(const k in a.obr)if(k.startsWith('p:')&&a.pecati?.[k.slice(2)]&&(a.pecati[k.slice(2)].upis||0)<a.obr[k])delete a.pecati[k.slice(2)];
  ta.sve=Math.max(ta.sve||0,tb.sve||0);return a;}
/** dio dnevnika koji putuje među uređajima */
export function zaPut(d){const o={};for(const k in d)if(!SAMO_OVDJE.includes(k))o[k]=d[k];return o;}
/** isti sadržaj daje isti tekst, bez obzira na redoslijed ključeva */
export const otisak=x=>JSON.stringify(x,(k,v)=>obj(v)?Object.fromEntries(Object.keys(v).sort().map(q=>[q,v[q]])):v);
