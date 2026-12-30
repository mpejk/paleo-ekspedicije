"""Real elevation of Istria from AWS Terrain Tiles (terrarium encoding)."""
import numpy as np, io, urllib.request, math
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import map_coordinates
Z=11; W,E,S,N=13.40,14.45,44.72,45.58
X=lambda lo:(lo+180)/360*2**Z
Y=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*2**Z
x0,x1,y0,y1=int(X(W)),int(X(E)),int(Y(N)),int(Y(S))
def tile(a):
    x,y=a; b=urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png",timeout=30).read()
    r=np.asarray(Image.open(io.BytesIO(b)).convert("RGB")).astype(float); return a,r[...,0]*256+r[...,1]+r[...,2]/256-32768
big=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with ThreadPoolExecutor(6) as ex:
    for (x,y),h in ex.map(tile,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]): big[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=h
n=640; lo=np.linspace(W,E,n); la=np.linspace(N,S,n)
XX=(X(lo)-x0)*256-.5; YY=(np.array([Y(v) for v in la])-y0)*256-.5
H=map_coordinates(big,np.meshgrid(YY,XX,indexing="ij"),order=1,mode="nearest")
print("grid",H.shape,"min",H.min(),"max",H.max(),"land %",(H>0).mean())
q=np.clip(np.round((H+200)*16),0,65535).astype(np.uint32)
Image.fromarray(np.dstack([q>>8,q&255,np.zeros_like(q)]).astype(np.uint8)).save("../site/data/istra-reljef.png",optimize=True)
g=np.gradient(H); s=np.clip(.6-(g[1]*.012-g[0]*.012),0,1); Image.fromarray((np.where(H>0,s,.25)*255).astype(np.uint8)).save("/tmp/paleo/relief.png")
