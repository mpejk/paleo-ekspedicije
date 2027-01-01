# python3 tools/slike-nalaza.py <mapa s PNG>: obreže i spremi u site/img/z
import sys,glob,os
from PIL import Image
for f in sorted(glob.glob(sys.argv[1]+'/*.png')):
    m=Image.open(f).convert('RGBA'); m=m.crop(m.getchannel('A').point(lambda a:255*(a>8)).getbbox()); m.thumbnail((360,300),Image.LANCZOS); m.save(os.path.join(os.path.dirname(__file__),'../site/img/z',os.path.basename(f)[:-4]+'.webp'),quality=86,method=6)
