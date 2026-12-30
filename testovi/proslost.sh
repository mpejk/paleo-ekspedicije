#!/bin/bash
# proslost.sh ime eksp "js" z — otvori prošlost izravno
S=/tmp/paleo/shots
PRE='document.querySelectorAll(".govor").forEach(e=>e.remove());w.zamrzni(false);window.kam=(a,b,c,d,e,f)=>{w.slob=true;w.prikaz.cam.position.set(a,b,c);w.prikaz.cam.lookAt(d,e,f);w.prikaz.cam.updateMatrixWorld();w.prikaz.cull?.();};'
Z=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$4")
exec timeout 110 node snimi.cjs $S/$1.png "http://localhost:8123/proba.html?e=$2&p=1&z=$Z" ${5:-900x560} "$PRE$3" ${6:-900}
