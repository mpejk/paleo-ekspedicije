#!/bin/bash
# sheet.sh out.png name:view[:view] ...  (views: az,el[,zoom[,x,y,z]])
o=$1; shift; i=0; L=()
for a in "$@"; do n=${a%%:*}; v=${a#*:}; python3 preview.py /tmp/sh$i.png ../site/models/$n.glb ${v//:/ } >/dev/null 2>/tmp/sh$i.err & L+=(/tmp/sh$i.png); i=$((i+1)); (( i%4==0 )) && wait; done; wait
python3 -c "
import sys;from PIL import Image
a=[Image.open(p) for p in sys.argv[2:]]; w=max(i.width for i in a); W=Image.new('RGB',(w,sum(i.height for i in a))); y=0
for i in a: W.paste(i,(0,y)); y+=i.height
W.resize((int(w*.72),int(W.height*.72)),1).save(sys.argv[1])" $o "${L[@]}"
