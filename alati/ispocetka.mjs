// Svi igrači počinju ispočetka: briše sve dnevnike u spremištu i na svim uređajima.
//   node alati/ispocetka.mjs 1 otvori    novo, prazno spremište; „otvori” ujedno pušta sve u igru bez lozinke
//   (objavi i pričekaj da se spremište postavi)
//   node alati/ispocetka.mjs 2           stari dnevnici trajno se brišu iz spremišta
//   (objavi)
import {readFileSync as cit,writeFileSync as pis} from 'node:fs';
const [,,korak,otvori]=process.argv,K=new URL('..',import.meta.url),f=p=>new URL(p,K);
const mijenjaj=(p,...L)=>{let s=cit(f(p),'utf8');for(const[a,b,vise]of L){const n=s.split(a).length-1;if(!n||(n>1&&!vise))throw Error(`${p}: „${a}” nađeno ${n} puta`);s=s.split(a).join(b);}return()=>pis(f(p),s);};
const iz=cit(f('site/js/izdanje.js'),'utf8'),E=+iz.match(/epoha:(\d+),kljuc/)[1],wr=cit(f('wrangler.jsonc'),'utf8'),tag=Math.max(...[...wr.matchAll(/"tag": "v(\d+)"/g)].map(x=>+x[1])),kraj=/("tag": "v\d+"[^\n]*\})\n  \]/;
const korakom=red=>{if(!kraj.test(wr))throw Error('wrangler.jsonc: ne nalazim kraj popisa');return wr.replace(kraj,`$1,\n    ${red}\n  ]`);},ostatak=n=>`\n/* prethodno spremište: prazni ga drugi korak, node alati/ispocetka.mjs 2 */\nexport class Dnevnik${n} extends Dnevnik${n+1} {}\n`;
let radi=[];
if(korak==='1'){const N=E+1;if(wr.includes(`Dnevnik${N}`))throw Error('Prvi je korak već napravljen.');
  radi=[mijenjaj('site/js/izdanje.js',[`epoha:${E},kljuc`,`epoha:${N},kljuc`],...(otvori==='otvori'?[['{otvoreno:false','{otvoreno:true']]:[])),
    mijenjaj('spremiste/src/index.js',[`export class Dnevnik${E} `,`export class Dnevnik${N} `],[`'v${E}'`,`'v${N}'`],['\nexport default {',ostatak(E)+'\nexport default {']),
    mijenjaj('testovi/spremiste.cjs',[`/v${E}/`,`/v${N}/`,true]),
    ()=>pis(f('wrangler.jsonc'),korakom(`{ "tag": "v${tag+1}", "new_sqlite_classes": ["Dnevnik${N}"] }`).replace(`"class_name": "Dnevnik${E}"`,`"class_name": "Dnevnik${N}"`))];
}else if(korak==='2'){const S=E-1;radi=[mijenjaj('spremiste/src/index.js',[ostatak(S),'']),()=>pis(f('wrangler.jsonc'),korakom(`{ "tag": "v${tag+1}", "deleted_classes": ["Dnevnik${S}"] }`))];}
else throw Error('Koji korak: 1 ili 2?');
for(const r of radi)r();
console.log(korak==='1'?`Epoha ${E} → ${E+1}${otvori==='otvori'?', igra je otvorena':''}. Objavi, pričekaj spremište, pa pokreni drugi korak.`:`Stari dnevnici (Dnevnik${E-1}) brišu se pri sljedećoj objavi.`);
