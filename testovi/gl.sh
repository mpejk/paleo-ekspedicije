#!/bin/bash
# gl.sh ime eksp "js" [vel] [z] [ms]  — snimka stanja u svijetu
S=/tmp/paleo/shots
PRE='document.querySelectorAll(".govor").forEach(e=>e.remove());w.zamrzni(false);window.V=(...a)=>new THREE.Vector3(...a);window.kam=(a,b,c,d,e,f)=>{w.slob=true;w.prikaz.cam.position.set(a,b,c);w.prikaz.cam.lookAt(d,e,f);w.prikaz.cam.updateMatrixWorld();w.prikaz.cull?.();};'
exec timeout 110 node snimi.cjs $S/$1.png "http://localhost:8123/proba.html?e=$2${5:+&z=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$5")}" ${4:-900x620} "$PRE$3" ${6:-900}
