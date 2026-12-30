export default async({otvori,otvoriUrl,slika,cekaj,log,sh})=>{
otvoriUrl('http://localhost:8124/igra.html?hellcreek');await cekaj(75000);slika('hellcreek');await cekaj(15000);slika('hellcreek-2');
otvoriUrl('http://localhost:8124/igra.html?more');await cekaj(60000);slika('more');await cekaj(15000);slika('more-2');};
