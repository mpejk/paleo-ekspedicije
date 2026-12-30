export default async({otvori,otvoriUrl,slika,cekaj,log})=>{
for(const v of['a','b']){otvoriUrl(`http://localhost:8124/${v}.html?`+v);await cekaj(4500);slika(v);}
otvoriUrl('http://localhost:8124/igra.html');await cekaj(16000);slika('igra');await cekaj(6000);slika('igra2');
const w=await otvori();if(!w){log('bez webdrivera');return;}log('sesija',w.id);
for(const v of['a','b']){await w.url(`http://localhost:8124/${v}.html`);await cekaj(2500);await w.prst([[200,500],[200,420],[200,300],[200,150]],60).catch(e=>log('prst',e.message));await cekaj(1200);slika(v+'-povuk');log(v,await w.js("()=>document.querySelector('p').textContent"));}
await w.kraj();};
