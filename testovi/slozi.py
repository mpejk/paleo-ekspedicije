# python3 slozi.py <mapa> <izlaz.png> [stupaca] [širina]: sve slike iz mape na jednom listu
import sys,glob
from PIL import Image,ImageDraw
F=sorted(glob.glob(sys.argv[1]+'/*.png'));n=int(sys.argv[3]) if len(sys.argv)>3 else 7;w=int(sys.argv[4]) if len(sys.argv)>4 else 250
I=[Image.open(f).convert('RGB') for f in F];h=round(max(w*i.height/i.width for i in I));R=(len(I)+n-1)//n;o=Image.new('RGB',(n*(w+6),R*(h+6)),'#888');d=ImageDraw.Draw(o)
for i,m in enumerate(I):x,y=i%n*(w+6),i//n*(h+6);o.paste(m.resize((w,round(w*m.height/m.width))),(x,y));d.text((x+6,y+h-18),F[i].split('/')[-1][:-4],fill='#fff')
o.save(sys.argv[2])
