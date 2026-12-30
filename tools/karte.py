"""Prave karte za ekspedicije: reljef (AWS Terrain Tiles) + obale, jezera i granice (Natural Earth, javno dobro).
python3 karte.py <mapa s ne_*.json> -> ../site/img/karte/*.webp   Projekcija: širina i dužina ravnomjerno, skraćeno za cos(sredine)."""
import sys,json,io,math,os,urllib.request
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import map_coordinates,gaussian_filter
from concurrent.futures import ThreadPoolExecutor
NE=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../site/img/karte');os.makedirs(OUT,exist_ok=True)
SVE=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../site/data/karte.json')))
L={};
def ne(n):
    if n not in L:L[n]=json.load(open(f'{NE}/{n}.json'))['features']
    return L[n]
def prstenovi(n):
    for f in ne(n):
        g=f['geometry']
        if not g:continue
        for P in ([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):yield P,f['properties']
def linije(n):
    for f in ne(n):
        g=f['geometry']
        if not g:continue
        for P in ([g['coordinates']] if g['type']=='LineString' else g['coordinates']):yield P,f['properties']
X=lambda lo,Z:(lo+180)/360*2**Z
Y=lambda la,Z:(1-np.arcsinh(np.tan(np.radians(la)))/math.pi)/2*2**Z
def tile(a):
    z,x,y=a;x%=2**z
    for k in range(4):
        try:b=urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",timeout=30).read();break
        except Exception:
            if k==3:raise
    r=np.asarray(Image.open(io.BytesIO(b)).convert("RGB")).astype(np.float32);return a,r[...,0]*256+r[...,1]+r[...,2]/256-32768
def visine(lo,la,Z):
    """visina u svakoj točki polja lo,la"""
    x,y=X(lo,Z),Y(np.clip(la,-85,85),Z);x0,x1,y0,y1=int(x.min()),int(x.max()),int(max(0,y.min())),int(min(2**Z-1,y.max()))
    big=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
    with ThreadPoolExecutor(10) as ex:
        for (z,a,b),h in ex.map(tile,[(Z,a,b) for a in range(x0,x1+1) for b in range(y0,y1+1)]):big[(b-y0)*256:(b-y0+1)*256,(a-x0)*256:(a-x0+1)*256]=h
    return map_coordinates(big,[(y-y0)*256-.5,(x-x0)*256-.5],order=1,mode='nearest')
K=[(0,(205,214,176)),(120,(226,221,184)),(350,(218,200,154)),(800,(196,170,126)),(1600,(168,140,108)),(2800,(214,204,192)),(4500,(246,246,244))]
def boja(h,kopno,meta,raz=None):
    v=h if raz is None else np.interp(h,[-1e4,0,raz[0],raz[1]],[-1e4,0,30,raz[2]])
    c=np.stack([np.interp(v,[k for k,_ in K],[v[i] for _,v in K]) for i in range(3)],-1)
    t=np.clip(-h/2600,0,1)**.45;m=np.stack([(1-t)*a+t*b for a,b in zip((132,202,205),(18,86,102))],-1)
    gy,gx=np.gradient(gaussian_filter(h,.6));s=np.clip(1+(gx*.72+gy*.72)/meta*2.2,.58,1.28);sm=np.clip(1+(gx+gy)*.72/meta*.5,.85,1.12)
    k=kopno[...,None];return k*c*s[...,None]+(1-k)*m*sm[...,None]
def sava(m,h,LO,LA):
    """tok Save: najniži put kroz reljef između ulaza i izlaza s karte (uz opći tok iz Natural Eartha)"""
    from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import dijkstra;from scipy.ndimage import minimum_filter,distance_transform_edt
    H,W=h.shape;w,e,s,n=m['g'];pt=[p for P,q in linije('ne_10m_rivers_lake_centerlines') if q.get('name')=='Sava' for p in P if w-.05<p[0]<e+.05 and s<p[1]<n];g=Image.new('L',(W,H),255);ImageDraw.Draw(g).line([((x-w)/(e-w)*W,(n-y)/(n-s)*H) for x,y,*_ in pt],fill=0,width=2);D=distance_transform_edt(np.asarray(g));f=gaussian_filter(h,.7);r=f-minimum_filter(gaussian_filter(h,1.5),61)
    c=(.05+np.clip(r,0,12)**1.5+(D/26)**4);I=np.arange(H*W).reshape(H,W);A=[];B=[];V=[]
    for a,b,k in((I[:,:-1],I[:,1:],1),(I[:-1],I[1:],1),(I[:-1,:-1],I[1:,1:],1.414),(I[:-1,1:],I[1:,:-1],1.414)):A.append(a.ravel());B.append(b.ravel());V.append(((c.ravel()[a]+c.ravel()[b])*.5*k).ravel())
    G=coo_matrix((np.concatenate(V),(np.concatenate(A),np.concatenate(B))),(H*W,H*W)).tocsr();st=I[np.argmin(np.where(np.arange(H)[:,None]*0+D[:,:1]<20,c[:,:1],1e9)),0];zad=max(pt,key=lambda p:p[0]) if False else pt[-1];ex=int(np.clip((zad[0]-w)/(e-w)*W,0,W-1));en=I[H-1,ex] if zad[1]<s+.03 else I[int((n-zad[1])/(n-s)*H),W-1];_,pr=dijkstra(G,directed=False,indices=st,return_predecessors=True);o=[];q=en
    while q>=0 and q!=st:o.append(q);q=pr[q]
    y,x=np.unravel_index(o,(H,W));x=gaussian_filter(x.astype(float),5);y=gaussian_filter(y.astype(float),5);print('Sava',len(o));return [(w+a/W*(e-w),n-b/H*(n-s)) for a,b in zip(x,y)]
def regija(id,m):
    w,e,s,n=m['g'];W=1040;c=math.cos(math.radians((s+n)/2));H=round(W*(n-s)/((e-w)*c));Z=min(12,max(3,math.ceil(math.log2(W/256*360/(e-w)))))
    LO,LA=np.meshgrid(np.linspace(w,e,W),np.linspace(n,s,H));h=visine(LO,LA,Z);q=2;P=lambda p:[((x-w)/(e-w)*W*q,(n-y)/(n-s)*H*q) for x,y,*_ in p]
    vid=lambda R:min(p[0] for p in R)<e and max(p[0] for p in R)>w and min(p[1] for p in R)<n and max(p[1] for p in R)>s
    mask=Image.new('L',(W*q,H*q),0);d=ImageDraw.Draw(mask)
    if m.get('dem'):kop=(h>.5).astype(float)
    else:
        for R,_ in prstenovi('ne_10m_land'):
            if vid(R[0]):
                d.polygon(P(R[0]),fill=255)
                for r in R[1:]:d.polygon(P(r),fill=0)
        kop=np.asarray(mask.resize((W,H),Image.LANCZOS))/255.
    jez=Image.new('L',(W*q,H*q),0);dj=ImageDraw.Draw(jez)
    for R,_ in prstenovi('ne_10m_lakes'):
        if vid(R[0]):
            dj.polygon(P(R[0]),fill=255)
            for r in R[1:]:dj.polygon(P(r),fill=0)
    J=np.asarray(jez.resize((W,H),Image.LANCZOS))/255.
    meta=(e-w)*111320*c/W;rgb=boja(np.where(kop>.5,np.maximum(h,1),np.minimum(h,-1)),kop,meta,m.get('raz'));rgb=rgb*(1-J[...,None])+np.array((132,202,205))*J[...,None]
    im=Image.fromarray(np.clip(rgb,0,255).astype(np.uint8)).resize((W*q,H*q),Image.BICUBIC);d=ImageDraw.Draw(im,'RGBA')
    def crt(n,f,sir,od=None):
        for R,p in linije(n):
            if vid(R) and (od is None or od(p)):d.line(P(R),fill=f,width=sir,joint='curve')
    if not m.get('sava'):crt('ne_10m_rivers_lake_centerlines',(92,170,180,255),4,lambda p:(p.get('scalerank') or 9)<=m.get('rijeke',5))
    else:d.line(P(sava(m,h,LO,LA)),fill=(92,170,180,255),width=7,joint='curve')
    if m.get('drzave1'):crt('ne_50m_admin_1_states_provinces_lines',(19,43,49,95),3)
    crt('ne_10m_admin_0_boundary_lines_land',(255,255,255,130),9);crt('ne_10m_admin_0_boundary_lines_land',(19,43,49,215),4)
    im.resize((W,H),Image.LANCZOS).save(f'{OUT}/{id}.webp',quality=82,method=6);print(id,(W,H),'z',Z,os.path.getsize(f'{OUT}/{id}.webp')//1024,'KB')
ZG=(45.813,15.977)
v=lambda la,lo:np.array([math.cos(math.radians(la))*math.cos(math.radians(lo)),math.cos(math.radians(la))*math.sin(math.radians(lo)),math.sin(math.radians(la))])
_kop=None
def svijet_kopno():
    global _kop
    if _kop is None:
        W,H=4096,2048;m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);P=lambda p:[((x+180)/360*W,(90-y)/180*H) for x,y,*_ in p]
        for n,f in(('ne_50m_land',255),('ne_50m_lakes',0)):
            for R,_ in prstenovi(n):
                d.polygon(P(R[0]),fill=f)
                for r in R[1:]:d.polygon(P(r),fill=255-f)
        _kop=np.asarray(m)/255.
    return _kop
def globus(id,m):
    N=1240;a,b=v(*ZG),v(m['lat'],m['lon']);kut=math.degrees(math.acos(float(a@b)));c=a+b;c/=np.linalg.norm(c)
    if kut<12:c=a
    up=np.array([0,0,1.]);r=np.cross(up,c);r/=np.linalg.norm(r);u=np.cross(c,r);y,x=np.mgrid[1:-1:N*1j,-1:1:N*1j]*np.array(1.02);q=x*x+y*y;z=np.sqrt(np.clip(1-q,0,1));p=x[...,None]*r+y[...,None]*u+z[...,None]*c
    la=np.degrees(np.arcsin(np.clip(p[...,2],-1,1)));lo=np.degrees(np.arctan2(p[...,1],p[...,0]));h=visine(lo,la,3);h=np.where(la>84,-3200,h);kop=map_coordinates(svijet_kopno(),[(90-la)/180*2048-.5,(lo+180)/360*4096-.5],order=1,mode='nearest')
    rgb=boja(np.where(kop>.5,np.maximum(h,1),np.minimum(h,-1)),kop,9000/np.maximum(z,.3)*.35);sv=np.clip(.62+.5*(x*-.35+y*.45+z*.75),.35,1.12)[...,None];rgb=rgb*sv+(1-z[...,None])**3*np.array((40,90,96));al=np.clip((1-np.sqrt(q))*N/2/1.02+.5,0,1)*255
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255),al]).astype(np.uint8),'RGBA');d=ImageDraw.Draw(im);pr=lambda w:((float(w@r)/1.02*.5+.5)*N,(.5-float(w@u)/1.02*.5)*N)
    if kut>=2:
        w=math.radians(kut);L=[(math.sin((1-t)*w)*a+math.sin(t*w)*b)/math.sin(w) for t in np.linspace(0,1,80)]
        for i in range(0,79,4):d.line([pr(q) for q in L[i:i+3]],fill=(255,255,255,255),width=7)
    im.resize((N//2,N//2),Image.LANCZOS).save(f'{OUT}/{id}-svijet.webp',quality=84,method=6)
    A,B=pr(a),pr(b);print(id,'globus',os.path.getsize(f'{OUT}/{id}-svijet.webp')//1024,'KB','km',round(6371*math.radians(kut)));return [round(A[0]/N*100,2),round(A[1]/N*100,2),round(B[0]/N*100,2),round(B[1]/N*100,2),round(6371*math.radians(kut))]
samo=sys.argv[2:]
for e in SVE['mjesta']:
    if samo and e['id'] not in samo:continue
    e['globus']=globus(e['id'],e)
    for k in e['karte']:regija(f"{e['id']}-{k['id']}",k)
json.dump(SVE,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../site/data/karte.json'),'w'),ensure_ascii=False,indent=1)
