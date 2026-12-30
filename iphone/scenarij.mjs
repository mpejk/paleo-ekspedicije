export default async({otvori,otvoriUrl,slika,cekaj,log,sh})=>{
otvoriUrl('http://localhost:8124/igra.html?a9c3c6');await cekaj(75000);slika('svijetlo');await cekaj(20000);slika('svijetlo-2');
otvoriUrl('http://localhost:8124/igra.html?transparent');await cekaj(60000);slika('prozirno');await cekaj(20000);slika('prozirno-2');};
