// Boje za izgled istraživača (dijele ih početna stranica i 3D svijet).
export const BOJE={koza:['#f0c7a4','#dba57c','#b57a50','#8a5636','#5e3824'],kosa:['#3a2415','#7a4a22','#c99746','#1c1614','#a4442a','#d8c79a'],majica:['#e9e4d6','#2f8f9d','#d9502b','#6a8f3c','#3c4f7a','#e0a92e'],sesir:['#b99a62','#7d5a34','#3f5a4a','#e9e4d6']};
// dječak (m) ili djevojčica (z), svatko s tri frizure; imena mreža su kosaM1 … kosaZ3
export const FRIZURE={m:['Kratka','Kovrčava','Razbarušena'],z:['Duga','Pletenice','Rep']};
export const frizura=i=>{const l=i?.lik==='z'?'z':'m';return l.toUpperCase()+((i?.friz|0)%3+1);};
export const ZADANO={lik:'m',friz:0,koza:0,kosa:1,majica:1,sesir:0,bezSesira:false};
