export default async({otvori,otvoriUrl,slika,cekaj,log,sh})=>{
otvoriUrl('http://localhost:8124/igra.html');for(const[t,n]of[[35000,'igra-potez'],[30000,'igra-1'],[25000,'igra-2']]){await cekaj(t);slika(n);}
/* vodoravno, ako simulator dopušta tipkovnicu */
log('simulator',sh('open -a Simulator; sleep 6; osascript -e \'tell application "Simulator" to activate\' -e \'delay 1\' -e \'tell application "System Events" to keystroke (character id 28) using command down\' 2>&1').slice(0,300));log('rotacija',sh('osascript -e \'tell application "System Events" to key code 124 using command down\' 2>&1').slice(0,300));await cekaj(15000);slika('polozeno');await cekaj(8000);slika('polozeno-2');};
