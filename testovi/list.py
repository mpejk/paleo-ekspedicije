# python3 list.py mapa izlaz.png sirina visina ime,ime,...
import sys
from PIL import Image
D,o,w,H,N=sys.argv[1:];w=int(w);H=int(H);N=N.split(',');O=Image.new('RGB',((w+10)*len(N)-10,H),'#c33')
for i,n in enumerate(N):
    im=Image.open(f'{D}/{n}.png').convert('RGB');k=w/im.width;O.paste(im.resize((w,int(im.height*k)),3).crop((0,0,w,H)) if im.height*k>=H else im.resize((w,int(im.height*k)),3),(i*(w+10),0))
O.save(o)
