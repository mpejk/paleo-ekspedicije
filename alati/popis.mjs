// Popis svih datoteka stranice za rad bez interneta: node alati/popis.mjs
import fs from 'node:fs';import {createHash} from 'node:crypto';import path from 'node:path';import {fileURLToPath} from 'node:url';
const S=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','site'),L=[];
const NE=new Set(['proba.html','slike.html','boka.html','pasproba.html','sw.js','data/datoteke.json']);
(function idi(d){for(const f of fs.readdirSync(path.join(S,d)).sort()){const r=d?`${d}/${f}`:f,s=fs.statSync(path.join(S,r));if(f.startsWith('.'))continue;if(s.isDirectory())idi(r);else if(!NE.has(r)&&!/^img\/(otvaranje\/|poveznica)/.test(r))L.push([r,s.size,createHash('sha1').update(fs.readFileSync(path.join(S,r))).digest('hex').slice(0,10)]);}})('');
const t='{"datoteke":[\n'+L.map(x=>JSON.stringify(x)).join(',\n')+'\n]}\n',p=path.join(S,'data/datoteke.json');
if(process.argv[2]==='--provjeri'){const staro=fs.existsSync(p)?JSON.parse(fs.readFileSync(p)).datoteke.map(x=>x[0]).join():'';process.exit(staro===L.map(x=>x[0]).join()?0:1);}
fs.writeFileSync(p,t);console.log(`${L.length} datoteka, ${(L.reduce((a,x)=>a+x[1],0)/1e6).toFixed(1)} MB`);
