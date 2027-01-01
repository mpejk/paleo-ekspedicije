"""Fosili u pločastom vapnencu (Solnhofen). Svaki je reljef: karta visine i karta boje, nacrtane potezima.
python ploce.py            ->  ../site/models/sitno-solnhofen.glb i rijetko-solnhofen.glb
python ploce.py slike      ->  ../site/img/sol/<ime>.webp (boja), <ime>-n.webp (nagib), <ime>-uv.webp (pod UV svjetlom)
python ploce.py pogled D   ->  brzi pregled reljefa u mapu D
Dulja stranica ploče je 1; u igri svaka dobije stvarnu veličinu."""
import sys,os
import numpy as np
from sculpt import cr,fbm,hexc,mix,smooth,glb,ao1,wind
from scipy.ndimage import gaussian_filter,distance_transform_edt,zoom
from scipy.spatial import Delaunay
VAP=("#e4d2a8","#d3bb8a","#efe2c2")
FINO=True   # sitni zastavci pera: za slike da, za mrežu ne
def sum2(x,y,f,o=4,s=1):
    """glatki šum na mreži: računa se rjeđe pa se razvuče"""
    h,w=x.shape; k=max(1,int(min(h,w)/(f*2**o*3.2))); X,Y=x[::k,::k],y[::k,::k]; n=fbm(np.c_[X.ravel()*f,np.zeros(X.size),Y.ravel()*f],o,s).reshape(X.shape)
    return n if k==1 else zoom(n,(h/n.shape[0],w/n.shape[1]),order=1,mode="nearest",grid_mode=True)[:h,:w]
class Ploca:
    def __init__(s,a,b,px=1000,sj=1,deb=.055,boje=VAP,ox=0.,kut=1.):
        """a × b: širina i visina ploče u jedinicama (dulja je 1)"""
        s.a,s.b,s.px,s.sj,s.deb=a,b,px,sj,deb; s.w,s.h=int(a*px),int(b*px); s.y,s.x=np.mgrid[0:s.h,0:s.w].astype(np.float32)/px; s.H=np.zeros((s.h,s.w),np.float32); s.M={}; s.boje=boje; s.D=np.zeros((s.h,s.w),np.float32); s.x-=ox; s.ox,s.kut=ox,kut; s.tlo=.0022*sum2(s.x,s.y,5,4,sj)
    def _m(s,m): 
        if m not in s.M: s.M[m]=np.zeros((s.h,s.w),np.float32)
        return s.M[m]
    def _okvir(s,x0,y0,x1,y1): p=s.px; return slice(max(0,int(y0*p)-1),min(s.h,int(y1*p)+2)),slice(max(0,int((x0+s.ox)*p)-1),min(s.w,int((x1+s.ox)*p)+2))
    def potez(s,P,v=1.,m="kost",n=8,ravno=.5,jace=1.,urez=False):
        """P: redovi (x,y,r). Zaobljen potez; v = visina prema polumjeru; urez = udubljen trag"""
        R=np.array(P,float); Q=cr(np.c_[R[:,:2],np.zeros(len(R)),R[:,2],R[:,2],R[:,2]],(len(R)-1)*n+1)[:,[0,1,3]] if len(R)>1 else np.vstack([R,R+[1e-4,0,0]]); K=s._m(m)
        for A,B in zip(Q[:-1],Q[1:]):
            r=max(A[2],B[2])+2/s.px; o=s._okvir(min(A[0],B[0])-r,min(A[1],B[1])-r,max(A[0],B[0])+r,max(A[1],B[1])+r); x,y=s.x[o]-A[0],s.y[o]-A[1]
            if not x.size: continue
            d=B[:2]-A[:2]; t=np.clip((x*d[0]+y*d[1])/(d@d+1e-12),0,1); rr=np.maximum(A[2]+(B[2]-A[2])*t,1e-4); q=np.hypot(x-d[0]*t,y-d[1]*t)/rr; e=np.clip(1-q*q,0,1)**ravno*rr*v
            if urez: s.D[o]=np.maximum(s.D[o],e)
            else: s.H[o]=np.maximum(s.H[o],e)
            K[o]=np.maximum(K[o],np.clip((1-q)*rr*s.px*.9+.5,0,1)*jace)
        return s
    def tocka(s,x,y,r,**k): return s.potez([(x,y,r)],**k)
    def lik(s,f,x0,y0,x1,y1,m,v=None,jace=1.):
        """slobodan oblik: f(x,y) -> (maska 0..1, visina)"""
        o=s._okvir(x0,y0,x1,y1); q,h=f(s.x[o],s.y[o]); s.H[o]=np.maximum(s.H[o],h); K=s._m(m); K[o]=np.maximum(K[o],q*jace); return s
    def pero(s,k,kut,l,sir,sav=0.,v=.0032,m="pero",gust=230,jace=.85,asim=.5,dno=.0):
        """otisak pera: korijen k, smjer u stupnjevima (0 = desno, 90 = dolje), duljina, širina; sav = zakrivljenost, asim = udio prednjeg zastavka"""
        a=np.radians(kut); c,z=np.cos(a),np.sin(a); R=l+sir; o=s._okvir(k[0]-R,k[1]-R,k[0]+R,k[1]+R); x,y=s.x[o]-k[0],s.y[o]-k[1]; u=x*c+y*z; w=-x*z+y*c; t=u/l; w=w-sav*l*t*t
        g=np.clip(t,0,1); pr=sir*np.clip(np.minimum(smooth(-.05,.30,g),1)*np.clip((1-g)/.22,0,1)**.55,0,1); gore=pr*2*asim; dolje=pr*2*(1-asim); e=np.where(w<0,w/-np.maximum(gore,1e-5),w/np.maximum(dolje,1e-5)); un=(t>dno)*(t<1)*np.clip((1-e)*pr*s.px*.7,0,1)
        b=.5+.5*np.sin((u-np.abs(w)*1.15)*gust*3.4) if FINO else np.full_like(u,.6); ra=np.clip(1-np.abs(w)/(sir*.075*(1.25-g)+.0009),0,1)*(t>-.03)*(t<.97); h=un*v*(.50+.50*b)*(1-.45*e)+ra*v*1.25
        s.H[o]=np.maximum(s.H[o],h); K=s._m(m); K[o]=np.maximum(K[o],np.clip(un*(.52+.48*b)*(1-.25*g)+ra*.5,0,1)*jace); K=s._m(m+"_r"); K[o]=np.maximum(K[o],un*jace); return s
    def drvce(s,x,y,kut,l,sj=3,m="dendrit",deb=.0035):
        """mangansko drvce: grana se od pukotine i nema debljinu"""
        r=np.random.RandomState(sj); Q=[(x,y,np.radians(kut),l,deb)]
        while Q:
            x,y,a,l,d=Q.pop()
            if l<.012: continue
            n=max(2,int(l/.016)); P=[(x,y,d)]
            for i in range(n):
                a+=r.uniform(-.32,.32); x+=np.cos(a)*l/n; y+=np.sin(a)*l/n; P.append((x,y,d*(1-.6*(i+1)/n)))
                if r.rand()<.72: Q.append((x,y,a+r.choice([-1,1])*r.uniform(.45,.95),l*r.uniform(.22,.48)*(1-.55*i/n),d*.72))
            s.potez(P,v=.02,m=m,n=3)
        return s
    def karte(s,boje):
        """konačna visina i boja. boje: maska -> (glavna, mrlje, jačina)"""
        x,y=s.x,s.y; n=sum2(x,y,3.2,4,s.sj+3); n2=sum2(x,y,11,3,s.sj+9); c=mix(mix(np.tile(hexc(s.boje[0]),(x.size,1)),hexc(s.boje[1]),smooth(-.1,.6,n.ravel())*.8),hexc(s.boje[2]),smooth(.0,.6,n2.ravel())*.6); z=sum2(x,y,60,2,s.sj+5).ravel(); c*=(1+.035*z)[:,None]
        H=s.H-s.D+s.tlo*(1-np.clip(s.H*120,0,1)*.6)+.0005*z.reshape(x.shape)
        for m,(a,b,k) in boje.items():
            if m in s.M: q=mix(np.tile(hexc(a),(x.size,1)),hexc(b),smooth(-.35,.45,sum2(x,y,16,3,s.sj+20).ravel())); c=mix(c,q,np.clip(s.M[m].ravel()*k,0,1))
        return H,c.reshape(s.h,s.w,3)
    def rub(s,g=.030):
        """maska ploče: nepravilan, odlomljen rub"""
        x,y=s.x+s.ox,s.y; d=np.minimum(np.minimum(x,s.a-x),np.minimum(y,s.b-y)); q=np.random.RandomState(s.sj*7+1).uniform(-.02,.11,4)*s.kut; g2=np.random.RandomState(s.sj*3+2).uniform(.6,1.6,4); k=np.minimum.reduce([(a*g_+b/g_)*.62-q_ for a,b,q_,g_ in zip((x,s.a-x,x,s.a-x),(y,y,s.b-y,s.b-y),q,g2)]); return np.minimum(d,k)-g*(.55+.75*sum2(x,y,3.1,3,s.sj+31))
# ------------------------------------------------------------------ mreža za glb
def mreza(s,ime,boje,tocaka=5200,rough=.72,jak=1.):
    """gušće trokute dobiju mjesta gdje se mijenjaju visina ili boja"""
    H,C=s.karte(boje); d=s.rub(); un=d>0; rs=np.random.RandomState(s.sj); h=gaussian_filter(H,.9)*jak; gy,gx=np.gradient(h*s.px); L=C@np.array([.3,.6,.1]); ly,lx=np.gradient(gaussian_filter(L,.9)); w=np.hypot(gx,gy)*.9+np.hypot(lx,ly)*9; w=gaussian_filter(np.minimum(w,1.2),1.1)+.018; w[~un]=0; p=(w/w.sum()).ravel(); I=rs.choice(p.size,int(tocaka*2.6),replace=False,p=p); P=np.c_[I%s.w,I//s.w].astype(float)
    # preblizu: izbaci
    from scipy.spatial import cKDTree
    T=cKDTree(P); ok=np.ones(len(P),bool); rr=np.clip(1.35/np.sqrt(np.maximum(p[I]/p.max(),.004))*.55,1.2,26)
    for i in np.argsort(-p[I]):
        if ok[i]:
            for j in T.query_ball_point(P[i],rr[i]):
                if j!=i: ok[j]=False
    P=P[ok][:int(tocaka)] if ok.sum()<=tocaka else P[ok][rs.permutation(ok.sum())[:tocaka]]
    # rub kao niz točaka na obrisu
    from skimage import measure
    B=max(measure.find_contours(np.pad(d,1,constant_values=-1),0),key=len)[:,::-1]-1; B=B[:-1]; q=np.r_[0,np.cumsum(np.hypot(*(np.roll(B,-1,0)-B).T))]; m=int(q[-1]/(s.px*.022)); t=np.arange(m)/m*q[-1]; B=np.c_[np.interp(t,q,np.r_[B[:,0],B[0,0]]),np.interp(t,q,np.r_[B[:,1],B[0,1]])]; B=np.clip(B,0,[s.w-1,s.h-1]); P=P[[True]*len(P)]; P=P[cKDTree(B).query(P)[0]>s.px*.007]
    A=np.vstack([B,P]); tri=Delaunay(A).simplices; c=A[tri].mean(1).astype(int); tri=tri[d[np.clip(c[:,1],0,s.h-1),np.clip(c[:,0],0,s.w-1)]>-.001]; ix=np.round(A).astype(int); ix[:,0]=np.clip(ix[:,0],0,s.w-1); ix[:,1]=np.clip(ix[:,1],0,s.h-1)
    X=A[:,0]/s.px-s.a/2; Z=A[:,1]/s.px-s.b/2; Y=h[ix[:,1],ix[:,0]]; Cg=gaussian_filter(C,(.7,.7,0)); col=Cg[ix[:,1],ix[:,0]]; N=np.c_[-gx[ix[:,1],ix[:,0]],np.ones(len(A)),-gy[ix[:,1],ix[:,0]]]; N/=np.linalg.norm(N,axis=1)[:,None]; v=[np.c_[X,Y,Z]]; n=[N]; cc=[col]; F=[tri]; nb=len(B); o=len(A)
    # bok u tankim listovima i dno
    cen=np.array([0,0]); dv=np.c_[X[:nb],Z[:nb]]; tg=np.roll(dv,-1,0)-np.roll(dv,1,0); nn=np.c_[tg[:,1],-tg[:,0]]; nn/=np.linalg.norm(nn,axis=1)[:,None]+1e-9; nn*=np.sign((nn*dv).sum(1))[:,None]; sl=4; rw=[]
    for i in range(sl+1):
        f=i/sl; u=(.006*np.sin(np.arange(nb)*.9+i*2.1)+.010*(i%2))*(i>0); y=Y[:nb]*(1-f)-s.deb*f; v.append(np.c_[X[:nb]+nn[:,0]*u,y,Z[:nb]+nn[:,1]*u]); n.append(np.c_[nn[:,0],np.zeros(nb),nn[:,1]]); cc.append(np.tile(hexc(s.boje[i%3]),(nb,1))*(.86+.10*(i%2))); rw.append(o); o+=nb
    for a,b in zip(rw[:-1],rw[1:]): k=np.arange(nb); k2=(k+1)%nb; F+= [np.c_[a+k,a+k2,b+k],np.c_[a+k2,b+k2,b+k]]
    bt=tri[(tri<nb).all(1)]; Bd=Delaunay(B).simplices; cB=B[Bd].mean(1).astype(int); Bd=Bd[d[np.clip(cB[:,1],0,s.h-1),np.clip(cB[:,0],0,s.w-1)]>-.001]; L_=v[-1]; v.append(L_.copy()); n.append(np.tile([0,-1.,0],(nb,1))); cc.append(np.tile(hexc(s.boje[1])*.8,(nb,1))); F.append(Bd+o)
    return dict(name=ime,v=np.vstack(v),n=np.vstack(n),f=np.vstack(F).astype(np.int64),c=np.c_[np.vstack(cc),np.full(sum(map(len,cc)),rough)])
# ------------------------------------------------------------------ fosili
KOST=("#8f5a30","#6a3c1f",.96); OTIS=("#a8875a","#8a6a44",.9)
BOJE={"pero_r":("#c9ac78","#b8935f",.55),"pero":("#8b6a42","#6e5033",.72),"koza":("#c4a06a","#b1874f",.7),"krilo":("#cda873","#bd9158",.72),"ljuska":("#a5763f","#855a2e",.92),"kost":KOST,"tamno":("#4c2e1c","#38231a",.95),"kalcit":("#b9a987","#8f8164",.9),"rebro":("#9a7648","#7d5c36",.85),"dendrit":("#3a2c22","#241b16",.95),"trag":("#c2a677","#a98b5c",.62),"kvarc":("#f5eedb","#e4d8bb",.9)}
def praptica(px=1100):
    """Archaeopteryx poput berlinskoga: glava zabačena, krila raširena, dug rep s perima u parovima"""
    s=Ploca(.98,1.,px,4,.06,ox=.07,kut=.2); p=s.potez; Z=lambda x,y:(x/100,y/100)
    # pera krila: lepeza od šake i podlaktice
    for zr in (1,-1):
        X=lambda x:(42+(x-42)*zr); sm=lambda k:k if zr>0 else 180-k
        hu,la,zg,sa=(47,45.5),(60,39),(66.5,27),(74,16)
        for i in range(12):   # letna pera sa šake
            t=i/11; kx,ky=sa[0]+(zg[0]-sa[0])*t,sa[1]+(zg[1]-sa[1])*t; s.pero(Z(X(kx),ky),sm(-38+94*t**.85),(.172+.050*np.sin(t*2.6)),.0140,sav=.10*zr,asim=.36 if zr>0 else .64,gust=210)
        for i in range(13):   # s podlaktice
            t=i/12; kx,ky=zg[0]+(la[0]-zg[0])*t,zg[1]+(la[1]-zg[1])*t; s.pero(Z(X(kx),ky),sm(57+32*t),.205-.045*t,.0145,sav=.05*zr,gust=210)
        for i in range(9): t=i/8; kx,ky=sa[0]+(la[0]-sa[0])*t,min(99,sa[1]+(la[1]-sa[1])*t); s.pero(Z(X(66+(zg[0]-66)*0+(sa[0]-66)*(1-t)*.8+(la[0]-66)*t*.9),16+t*24),sm(-20+104*t),.10,.0115,sav=.05*zr,v=.0040,gust=260)
    # rep: pera u parovima uz svaki kralježak
    R=np.array(cr(np.array([[43.5,66,0,1,1,1],[45.5,74,0,1,1,1],[49,83,0,1,1,1],[54,93,0,1,1,1]],float),24))[:,:2]
    for i in range(3,24):
        t=i/23; q=R[i]; d=R[min(23,i+1)]-R[max(0,i-1)]; a=np.degrees(np.arctan2(d[1],d[0])); l=.055+.085*np.sin(min(1,t*1.15)*2.0)
        for sg in (1,-1): s.pero(Z(*q),a+sg*(40-18*t),min(l,(99-q[1])/100/.9+.02),.0085,sav=-.06*sg,gust=260)
    for i,(a,b,r) in enumerate(zip(R[:-1],R[1:],np.linspace(.85,.32,23))): p([(a[0]/100,a[1]/100,r/100),((a[0]*.25+b[0]*.75)/100,(a[1]*.25+b[1]*.75)/100,r*.78/100)],n=2)
    # trup: kralješci, rebra, trbušna rebra, zdjelica
    K=np.array(cr(np.array([[43.2,42,0,1,1,1],[42.2,49,0,1,1,1],[41.8,57,0,1,1,1],[43.2,65.5,0,1,1,1]],float),15))[:,:2]
    for a,b in zip(K[:-1],K[1:]): p([(a[0]/100,a[1]/100,.0092),((a[0]*.3+b[0]*.7)/100,(a[1]*.3+b[1]*.7)/100,.0080)],n=2)
    for i in range(1,12):
        q=K[i]; l=9.5*np.sin(.45+i/12*2.3)
        for sg in (1,-1): p([(q[0]/100,q[1]/100,.0030),((q[0]+sg*l*.55)/100,(q[1]+1.2)/100,.0032),((q[0]+sg*l)/100,(q[1]+6.2)/100,.0024),((q[0]+sg*l*.92)/100,(q[1]+9.5)/100,.0014)],m="rebro" if i%4==3 else "kost",n=5)
    for i in range(9): y=55+i*1.15; p([((33.6+i*.35)/100,y/100,.0011),(42/100,(y+1.3)/100,.0013),((50.3-i*.35)/100,y/100,.0011)],m="rebro",n=4)
    p([(.428,.630,.0125),(.433,.655,.0165),(.438,.680,.0115)]); p([(.420,.665,.0060),(.395,.705,.0050),(.385,.735,.0030)]); p([(.452,.668,.0060),(.470,.712,.0050),(.474,.742,.0030)])
    # vilična kost i rame
    p([(.365,.452,.0042),(.400,.492,.0050),(.431,.505,.0058),(.462,.492,.0050),(.497,.452,.0042)],n=7)
    for sg in (1,-1): p([((42+sg*5.2)/100,.452,.0070),((42+sg*3.9)/100,.520,.0052),((42+sg*3.3)/100,.585,.0034)])
    # krilne kosti i tri prsta s pandžama
    for zr in (1,-1):
        X=lambda x:(42+(x-42)*zr)/100
        p([(X(47.5),.452,.0112),(X(50.5),.436,.0078),(X(57),.404,.0072),(X(60.3),.388,.0102)]); p([(X(60.5),.384,.0072),(X(63.6),.330,.0056),(X(66.6),.272,.0066)]); p([(X(62.2),.392,.0062),(X(65.6),.335,.0046),(X(68),.276,.0052)]); s.tocka(X(67.4),.265,.0080)
        for (a,b,c,d,e) in (((66.6,25.6),(66.4,22.2),(66.2,18.6),(67.6,16.4),1),((68,25.6),(70.6,20.2),(73,14.6),(75.6,11.6),1),((69,26),(72.3,21.6),(74.6,18.6),(77.3,17.0),.8)):
            p([(X(a[0]),a[1]/100,.0050*e),(X(b[0]),b[1]/100,.0040*e)],n=4); s.tocka(X(b[0]),b[1]/100,.0052*e); p([(X(b[0]),b[1]/100,.0042*e),(X(c[0]),c[1]/100,.0034*e)],n=4); s.tocka(X(c[0]),c[1]/100,.0046*e); p([(X(c[0]),c[1]/100,.0040*e),(X((c[0]+d[0])/2+.3),(c[1]+d[1])/200-.004,.0030*e),(X(d[0]),d[1]/100,.0007)],m="tamno",n=5)
    # noge
    for F in (((43,67),(33.5,72.5),(31.5,88),(25.5,94)),((44.5,67.5),(58,70),(63.5,84.5),(70.5,91))):
        a,b,c,d=F; p([(a[0]/100,a[1]/100,.0115),((a[0]*.5+b[0]*.5)/100,(a[1]*.5+b[1]*.5-.8)/100,.0084),(b[0]/100,b[1]/100,.0108)]); p([(b[0]/100,b[1]/100,.0112),((b[0]*.55+c[0]*.45)/100,(b[1]*.55+c[1]*.45)/100,.0072),(c[0]/100,c[1]/100,.0084)]); p([(c[0]/100,c[1]/100,.0078),(d[0]/100,d[1]/100,.0062)]); g=np.degrees(np.arctan2(d[1]-c[1],d[0]-c[0]))
        for da,l in ((-30,.062),(-4,.078),(22,.064),(150,.030)):
            q=np.radians(g+da); e=np.array([np.cos(q),np.sin(q)]); o=np.array(d)/100; nx=np.array([-e[1],e[0]])
            for k0,k1 in ((0,.36),(.40,.68),(.72,.94)):
                if o[1]+e[1]*l*k1<.975: p([(*(o+e*l*k0),.0042),(*(o+e*l*k1),.0034)],n=2)
            P=[(*(o+e*l*.94),.0036),(*(o+e*l*1.12+nx*.003),.0024),(*(o+e*l*1.26+nx*.010),.0006)]
            if P[-1][1]<.985: p(P,m="tamno",n=4)
    # vrat i glava zabačeni unatrag
    N=np.array(cr(np.array([[43.2,42,0,1,1,1],[45.6,35.5,0,1,1,1],[45.4,28.4,0,1,1,1],[41.4,23.2,0,1,1,1],[36.2,21.6,0,1,1,1]],float),11))[:,:2]
    for a,b in zip(N[:-1],N[1:]): p([(a[0]/100,a[1]/100,.0084),((a[0]*.3+b[0]*.7)/100,(a[1]*.3+b[1]*.7)/100,.0068)],n=2)
    c_,z_=np.cos(np.radians(16)),np.sin(np.radians(16)); G=lambda x,y,*o:(.350+(x-.290)*c_-(y-.318)*z_,.222+(x-.290)*z_+(y-.318)*c_,*o)
    p([G(.292,.316,.0185),G(.270,.340,.0200),G(.246,.364,.0150),G(.220,.390,.0090),G(.194,.414,.0036)],n=7,v=.62)
    for cx,cy,r in ((.266,.334,.0098),(.242,.357,.0060),(.222,.378,.0038)): cx,cy=G(cx,cy); o=s._okvir(cx-.02,cy-.02,cx+.02,cy+.02); q=np.clip((1-np.hypot((s.x[o]-cx),(s.y[o]-cy))/r)*5,0,1); s.H[o]*=1-.6*q; K=s._m("tamno"); K[o]=np.maximum(K[o],q*.9)
    p([G(.289,.350,.0056),G(.263,.383,.0058),G(.234,.411,.0044),G(.204,.430,.0022)],n=6)
    for i in range(9): t=i/8; x,y=.244-.046*t,.385+.028*t; p([G(x,y,.0018),G(x+.0034,y+.0066,.0006)],m="kvarc",n=2)
    return s
def praptica_uv(s):
    """meka tkiva vide se tek pod UV svjetlom: posebna pera uz nadlakticu i jastučići na stopalima"""
    u=Ploca(s.a,s.b,s.px,s.sj,ox=s.ox); Z=lambda x,y:(x/100,y/100)
    for zr in (1,-1):
        X=lambda x:(42+(x-42)*zr); sm=lambda k:k if zr>0 else 180-k
        for i in range(8): t=i/7; u.pero(Z(X(59-10*t),40+5*t),sm(88-8*t),.135-.035*t,.0135,sav=.04*zr,m="nadlaktica",v=.0036,gust=230)
    for c,g in (((25.5,94),135),((70.5,91),43)):
        for da,l in ((-30,.062),(-4,.078),(22,.064)):
            q=np.radians(g+da); e=np.array([np.cos(q),np.sin(q)]); o=np.array(c)/100
            for k in (.18,.52,.82):
                w=o+e*l*k
                if w[1]<.96: u.tocka(w[0],w[1],.0100,m="jastucic",v=.1)
    return u
def sakokoma(px=900):
    s=Ploca(1.,.92,px,11,.06); c=np.array([.5,.46]); s.potez([(c[0]-.012,c[1],.030),(c[0]+.012,c[1],.030)],v=.7,m="kalcit",n=3)
    for i in range(5):
        a0=i/5*2*np.pi+.3; 
        for g in (-1,1):
            P=[]; a=a0+g*.10; q=c+.026*np.array([np.cos(a),np.sin(a)]); n=34
            for k in range(n):
                t=k/(n-1); P.append((*q,.0092*(1-.78*t)+.0008)); a=a0+g*(.10+.34*smooth(0,.35,np.array([t]))[0])+g*(4.6*max(0,t-.52)**1.6*2.1); q=q+np.array([np.cos(a),np.sin(a)])*.0126*(1-.35*t)
            s.potez(P,v=.72,m="kalcit",n=3)
            for k in range(3,n-3):
                t=k/(n-1); d=np.array(P[k+1][:2])-np.array(P[k-1][:2]); d/=np.linalg.norm(d); w=np.array([-d[1],d[0]]); l=.030*np.sin(.35+t*2.6)*(1-.25*t)
                for sg in (1,-1): o=np.array(P[k][:2]); s.potez([(*o,.0022),(*(o+(w*sg*.8+d*.6)*l*.6),.0018),(*(o+(w*sg*.55+d*.9)*l),.0008)],v=.8,m="kalcit",n=3)
    return s
def amonit(px=900):
    s=Ploca(1.,.94,px,23,.06); cx,cy,R=.50,.48,.37; k=.155   # r=R*exp(-k*theta)
    def f(x,y):
        dx,dy=x-cx,y-cy; r=np.hypot(dx,dy)+1e-6; th=np.arctan2(dy,dx); L=np.log(R/r)/k; w=np.floor((L-th)/(2*np.pi)); H=np.zeros_like(r); M=np.zeros_like(r); Rb=np.zeros_like(r)
        t=th+2*np.pi*np.ceil((L-th)/(2*np.pi)-1e-9); ro=R*np.exp(-k*(t-2*np.pi)); ri=R*np.exp(-k*t)   # vanjski i unutarnji rub zavoja
        u=np.clip((r-ri)/(ro-ri+1e-6),0,1); T=t-2*np.pi; ok=(T>.45+.75*u**2.2)*(r>.022)   # kućica počinje nakon otvora
        pr=np.clip(4*u*(1-u),0,1)**.45; n=52; reb=.5+.5*np.sin(T*n*(.5+.5*np.exp(-T*.06))+1.4*u); r2=.5+.5*np.sin(2*(T*n*(.5+.5*np.exp(-T*.06))+1.4*u)); reb=reb+(r2-reb)*smooth(.42,.66,u); h=(ro-ri)*(.085*pr+.085*reb*pr); q=ok*np.clip((1-np.abs(u-.5)*2)*(ro-ri)*s.px*.7,0,1); return q*(.60+.40*(1-reb)),h*ok
    s.lik(f,cx-R-.03,cy-R-.03,cx+R+.03,cy+R+.03,"ljuska"); 
    # čeljusni poklopac (aptih) u stambenoj komori
    for g in (-1,1): s.potez([(.586+g*.020,.655,.023),(.580+g*.017,.690,.016)],v=1.25,m="kost",n=4,jace=.55)
    return s
def riba(px=1000):
    """mala riba srodnica haringe: kralježnica, tanka rebra, peraje sa žbicama"""
    s=Ploca(1.,.50,px,31,.05); os=lambda t:(.13+.70*t,.250+.020*np.sin(t*3.0)-.008*t); vis=lambda t:np.interp(t,[0,.08,.2,.42,.7,.92,1],[.030,.066,.083,.085,.052,.024,.021])
    def tij(x,y): t=(x-.13)/.70; c=.250+.020*np.sin(np.clip(t,0,1)*3.0)-.008*t; q=np.clip((1-np.abs(y-c)/np.maximum(vis(t),1e-3))*9,0,1)*(t>0)*(t<1); lj=.5+.5*np.sin(x*420)*np.sin(y*420+x*210); return q*.62*(.8+.2*lj),q*.0035*(.7+.3*lj)
    s.lik(tij,.1,.1,.9,.4,"krilo"); n=44; J=np.linspace(.20,.985,n)
    for a,b in zip(J[:-1],J[1:]): x,y=os(a); x2,y2=os(a+(b-a)*.72); r=.0068*(1-.45*a); s.potez([(x,y,r),((x+x2)/2,(y+y2)/2,r*.72),(x2,y2,r)],n=2)
    for i,t in enumerate(J[:-3]):
        x,y=os(t); v=vis(t)*.86
        for sg in (1,-1): s.potez([(x,y,.0020),(x+.022*(1-t*.4),y+sg*v*.55,.0017),(x+.034*(1-t*.4)+.012,y+sg*v,.0008)],m="kost" if sg>0 or t>.45 else "rebro",n=4)
    # glava: škržni poklopac, oko, čeljust
    s.potez([(.172,.245,.036),(.148,.250,.040),(.122,.256,.030),(.098,.262,.012)],v=.34,n=6); s.potez([(.205,.205,.010),(.214,.250,.012),(.202,.300,.010)],v=.7,n=5); s.potez([(.092,.272,.006),(.120,.288,.007),(.152,.292,.006)],n=4); s.potez([(.090,.262,.005),(.118,.270,.006)],n=3); o=s._okvir(.1,.2,.18,.3); q=np.clip((1-np.hypot(s.x[o]-.136,s.y[o]-.240)/.0125)*5,0,1); s.H[o]=s.H[o]*(1-.6*q); K=s._m("tamno"); K[o]=np.maximum(K[o],q)
    def per(x,y,a0,a1,l,n,w=.0016,m="rebro"):
        for i in range(n): a=np.radians(a0+(a1-a0)*i/(n-1)); L=l*(1-.35*i/(n-1)) if a0*a1!=0 or 1 else l; s.potez([(x+i*.0042*np.sign(np.cos(a)),y,w),(x+i*.0042*np.sign(np.cos(a))+np.cos(a)*L*.55,y+np.sin(a)*L*.55,w*.9),(x+i*.0042*np.sign(np.cos(a))+np.cos(a)*L+.006,y+np.sin(a)*L,w*.5)],m=m,n=3)
    per(.445,.176,-78,-30,.088,13); per(.235,.316,82,28,.070,12); per(.500,.338,80,32,.050,8); per(.660,.300,74,26,.046,12)
    x,y=os(1.)
    for sg in (1,-1):
        for i in range(15): t=i/14; a=np.radians(sg*(44-38*t)); l=.128-.070*t**.7; s.potez([(x-.006,y+sg*.010*(1-t),.0022),(x+np.cos(a)*l*.6,y+np.sin(a)*l*.6,.0018),(x+np.cos(a)*l,y+np.sin(a)*l,.0008)],m="rebro" if i%2 else "kost",n=3)
    return s
def dendrit(px=900):
    s=Ploca(1.,.72,px,41,.055)
    for i,(x,k,l) in enumerate(((.12,-84,.22),(.25,-94,.36),(.40,-88,.20),(.52,-86,.46),(.68,-92,.24),(.80,-84,.38),(.91,-98,.17))): s.drvce(x,.655,k,l,sj=50+i,deb=.0042)
    s.potez([(.02,.655,.0022),(.30,.660,.0018),(.66,.653,.0022),(.98,.659,.0018)],urez=True,m="tamno",jace=.7); return s
def kozica(px=1000):
    """Aeger: kozica s dugim nogama punim bodlji i vrlo dugim ticalima"""
    s=Ploca(1.,.74,px,61,.055); p=s.potez; L=[(.285,.300,.046),(.345,.285,.060),(.415,.280,.066),(.478,.292,.060),(.533,.318,.052),(.580,.354,.045),(.615,.398,.038),(.634,.446,.031),(.634,.492,.024)]
    p(L[:4],v=.40,m="ljuska",n=8)
    for a,b in zip(L[3:-1],L[4:]): p([a,((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2*.97),(b[0]*.9+a[0]*.1,b[1]*.9+a[1]*.1,b[2]*.90)],v=.46,m="ljuska",n=4)
    p([(.292,.262,.010),(.232,.238,.0060),(.172,.222,.0012)],m="ljuska",n=5); s.tocka(.262,.292,.0115,m="tamno",v=.8)
    for i in range(5): a=np.radians(64+i*21); q=np.array([.630,.505]); p([(*q,.007),(*(q+np.array([np.cos(a),np.sin(a)])*.050),.013),(*(q+np.array([np.cos(a),np.sin(a)])*.092),.004)],v=.3,m="ljuska",n=4)
    for i,(x,y,a,l) in enumerate(((.310,.338,118,.25),(.342,.346,108,.28),(.376,.350,97,.31),(.412,.350,86,.27),(.446,.348,76,.24))):
        a=np.radians(a); k=np.array([x,y]); e=np.array([np.cos(a),np.sin(a)]); g=k+e*l*.42; a2=a+.55-(i*.16); h=g+np.array([np.cos(a2),np.sin(a2)])*l*.58; p([(*k,.0056),(*g,.0044)],m="ljuska",n=4); p([(*g,.0046),(*h,.0016)],m="ljuska",n=5)
        for t in np.linspace(.15,.9,9):
            o=g+(h-g)*t; w=np.array([-(h-g)[1],(h-g)[0]])/np.linalg.norm(h-g); p([(*o,.0016),(*(o+w*.016+(h-g)*.05),.0005)],m="ljuska",n=2)
    for i in range(5): x,y=L[3+i][:2]; p([(x-.02,y+.045,.0052),(x-.035,y+.082,.0062),(x-.030,y+.108,.0024)],m="ljuska",v=.5,n=3)
    for i,P in enumerate(([(.262,.300,.0026),(.15,.330,.0020),(.075,.430,.0016),(.090,.560,.0013),(.19,.650,.0009)],[(.262,.306,.0026),(.19,.36,.0020),(.155,.47,.0016),(.20,.58,.0012),(.31,.670,.0008)],[(.262,.280,.0020),(.17,.265,.0015),(.085,.290,.0009)],[(.262,.285,.0020),(.18,.290,.0015),(.11,.335,.0009)])): p(P,m="ljuska",n=14)
    return s
def vilin_konjic(px=1100):
    s=Ploca(1.,.70,px,71,.05); p=s.potez; cx=.5
    def krilo(k,a,l,w,sg):
        a=np.radians(a); c,z=np.cos(a),np.sin(a)
        def f(x,y):
            dx,dy=(x-k[0])*sg,y-k[1]; u=(dx*c+dy*z)/l; v=(-dx*z+dy*c)/w; pr=np.interp(u,[0,.06,.14,.25,.40,.55,.70,.82,.90,.96,1.],[.14,.30,.50,.70,.88,.98,1.,.92,.72,.42,.02]); d=np.interp(u,[0,1],[-.10,-.16]); e=np.where(v>0,v/np.maximum(pr,.02),v/d); q=np.clip((1-e)*40*w,0,1)*(u>0)*(u<1)
            z1=np.abs(((v*7.5+.9*u*(1-u))%1)-.5); z2=np.abs(((u*(44+5*np.sin(np.floor(v*7.5)*2.1))+np.sin(np.floor(v*7.5)*3.7))%1)-.5); mr=np.maximum(smooth(.40,.47,z1),smooth(.40,.47,z2)*.8); rb=np.maximum(smooth(.050,.012,np.abs(v+.035)),smooth(.955,.995,e)); mr=np.maximum(mr*.8,rb); pt=(np.abs(u-.86)<.035)*(np.abs(v+.05)<.07); return q*(.26+.74*np.maximum(mr,pt)),q*(.0006+.0030*mr+.003*rb)
        s.lik(f,0,0,s.a,s.b,"krilo2")
    for sg in (1,-1): krilo((cx+sg*.022,.255),-11,.425,.105,sg); krilo((cx+sg*.022,.300),13,.405,.125,sg)
    p([(cx,.185,.0240),(cx,.196,.0250)],v=.7,m="ljuska",n=3)
    for sg in (1,-1): s.tocka(cx+sg*.020,.186,.0190,m="tamno",v=.8)
    p([(cx,.222,.022),(cx,.262,.033),(cx,.305,.028),(cx,.332,.017)],v=.62,m="ljuska",n=7); Y=np.linspace(.335,.640,11)
    for i,(a,b) in enumerate(zip(Y[:-1],Y[1:])): r=.0135 if 0<i<8 else .0158; dx=lambda y:cx+.018*np.sin((y-.33)*7); p([(dx(a),a+.002,r),(dx(b),b-.003,r*.93)],v=.66,m="ljuska",n=3)
    return s
def lumbrikarija(px=800):
    """izmet u dugoj tankoj vrpci, smotan kao špageti"""
    s=Ploca(1.,.80,px,81,.055); r=np.random.RandomState(6); t=np.linspace(0,1,330); w=2*np.pi; x=.5+.225*np.sin(w*2.3*t+.4)*(.75+.25*np.cos(w*5.2*t))+.060*np.sin(w*12.3*t); y=.40+.165*np.cos(w*3.1*t+1.1)*(.8+.2*np.sin(w*4.1*t))+.058*np.cos(w*11.1*t+.3)
    P=[(a,b,.0118+.0024*np.sin(i*.55)) for i,(a,b) in enumerate(zip(x,y))]
    for i in range(0,len(P)-3,3): s.potez(P[i:i+4],v=.72+.35*np.sin(i*.061),m="kalcit",n=3,jace=.8+.2*np.sin(i*.061))
    for _ in range(420): i=r.randint(0,len(P)); s.tocka(P[i][0]+r.uniform(-.008,.008),P[i][1]+r.uniform(-.008,.008),r.uniform(.0016,.0036),v=2.2,m="kvarc",jace=.5)
    return s
def potkovnjak(px=1000,trag=True):
    """Mesolimulus: štit, stražnji dio s bodljama i dug ravan rep"""
    s=Ploca(.66,1.,px,91,.06); p=s.potez; cx=.33
    def st(x,y): dx,dy=(x-cx),(y-.335); q=np.hypot(dx/.205,np.where(dy<0,dy/.190,dy/.150)); m=np.clip((1-q)*26,0,1); m=m*np.clip((.118-(dy-.55*np.abs(dx)**1.15*.9+.02))*60,0,1); g=.035*np.sqrt(np.clip(1-q*q,0,1)); g+=.010*smooth(.022,.0,np.abs(np.abs(dx)-.085-.05*dy*2))+.010*smooth(.016,0,np.abs(dx)); g+=.008*smooth(.05,0,np.abs(q-.96)); return m*.9,m*g
    s.lik(st,.08,.1,.58,.55,"ljuska")
    for sg in (1,-1): p([(cx+sg*.178,.395,.018),(cx+sg*.190,.440,.011),(cx+sg*.186,.488,.0018)],v=.6,m="ljuska",n=5); s.potez([(cx+sg*.100,.318,.0105),(cx+sg*.106,.336,.0090)],v=1.5,m="tamno",n=3)
    def zd(x,y): dx,dy=(x-cx),(y-.425); w=np.interp(dy,[0,.03,.12,.155],[.118,.120,.070,.030]); m=np.clip((1-np.abs(dx)/w)*16,0,1)*(dy>0)*(dy<.155); g=.030*np.sqrt(np.clip(1-(dx/np.maximum(w,.01))**2,0,1))+.008*smooth(.014,0,np.abs(dx)); return m*.9,m*g
    s.lik(zd,.18,.41,.48,.60,"ljuska")
    for sg in (1,-1):
        for i in range(6): y=.452+i*.0215; w=np.interp(y-.425,[0,.03,.12,.155],[.118,.120,.070,.030]); p([(cx+sg*w*.95,y,.0060),(cx+sg*(w+.024),y+.016,.0036),(cx+sg*(w+.034),y+.034,.0006)],m="ljuska",n=4)
    p([(cx,.572,.0130),(cx+.004,.70,.0092),(cx+.002,.84,.0054),(cx-.004,.955,.0008)],v=.9,m="ljuska",n=10); return s
def meduza(px=1000):
    """Rhizostomites: otisak zvona s kružnim borama i četverostrukim križem u sredini"""
    s=Ploca(1.,.98,px,101,.06); cx,cy=.5,.49
    def f(x,y):
        dx,dy=x-cx,y-cy; r=np.hypot(dx,dy); a=np.arctan2(dy,dx); R=.40*(1+.012*np.sin(a*32)+.018*np.sin(a*3+1)); q=r/R; m=np.clip((1-q)*40,0,1); kr=.5+.5*np.sin(q*58+.8*np.sin(a*5)); z=smooth(.30,.42,q)*smooth(.90,.84,q); rp=.5+.5*np.cos(a*32); h=.0060*kr*z+.0070*smooth(.84,.99,q)*rp+.006*smooth(.06,.0,np.abs(q-.96)); k4=np.abs(np.cos(a*2))**.5*.27; lat=smooth(.022,.006,np.abs(q-k4)); h+=.012*lat*(q<.34)+.010*smooth(.035,.010,np.abs(np.sin(a*2+.0))*q)*(q<.30); c8=smooth(.07,.02,np.abs(((a*8/np.pi/2)%1)-.5))*(q>.30)*(q<.80); h+=.0045*c8
        return m*(.34+.46*np.clip(h/.014,0,1)),m*h
    s.lik(f,.05,.03,.95,.95,"rebro"); return s
def ramforinh(px=1100):
    """Rhamphorhynchus: glava s igličastim zubima, opne krila i rep s listom na kraju"""
    s=Ploca(1.,.84,px,111,.06,kut=.2); p=s.potez; B=np.array([.47,.36])
    # opne
    for zr in (1,-1):
        V=np.array([[.0,.0],[.085,-.055],[.155,.045],[.335,-.215],[.45,-.235],[.335,-.08],[.22,.085],[.11,.155],[.02,.145]]); V=V*[zr,1]+B
        from skimage.draw import polygon2mask
        W=np.vstack([cr(np.c_[V,np.zeros(len(V)),np.ones((len(V),3))],60)[:,:2],V[:1]]); m=gaussian_filter(polygon2mask((s.h,s.w),W[:,::-1]*s.px).astype(np.float32),1.5); dx,dy=s.x-B[0],s.y-B[1]; a=np.arctan2(dy+.30,dx*zr+.03); br=.5+.5*np.sin(a*150); s._m("krilo")[:]=np.maximum(s._m("krilo"),m*(.55+.25*br)); s.H=np.maximum(s.H,m*.0026*(.4+.6*br))
        X=lambda x:B[0]+x*zr
        p([(X(.018),B[1]-.004,.0120),(X(.050),B[1]-.030,.0084),(X(.083),B[1]-.052,.0110)]); p([(X(.083),B[1]-.052,.0102),(X(.120),B[1]-.004,.0074),(X(.155),B[1]+.045,.0088)]); p([(X(.153),B[1]+.045,.0076),(X(.176),B[1]+.014,.0070)]); J=[(.176,.014),(.236,-.072),(.292,-.150),(.342,-.212),(.402,-.262)]
        for (a,b),(c,d),r in zip(J[:-1],J[1:],(.0084,.0068,.0052,.0038)): p([(X(a),B[1]+b,r),(X((a+c)/2),B[1]+(b+d)/2,r*.72),(X(c),B[1]+d,r*.95)])
        for i in range(3): p([(X(.172),B[1]+.014+i*.006,.0026),(X(.192+i*.006),B[1]+.030+i*.007,.0020),(X(.200+i*.008),B[1]+.040+i*.010,.0005)],m="tamno",n=4)
        p([(X(.020),.490,.0068),(X(.052),.545,.0054),(X(.040),.600,.0050)]); p([(X(.040),.600,.0044),(X(.060),.645,.0032)])
        for i in range(4): p([(X(.060),.645,.0024),(X(.052+i*.010),.680,.0010)],n=2)
    for i in range(11): y=.352+i*.0135; p([(B[0],y,.0090),(B[0],y+.009,.0076)],n=2)
    for i in range(7): 
        for sg in (1,-1): y=.358+i*.015; p([(B[0],y,.0026),(B[0]+sg*.030,y+.010,.0028),(B[0]+sg*.040*np.sin(.9+i*.25),y+.034,.0012)],n=4)
    p([(B[0]-.022,.398,.008),(B[0],.414,.016),(B[0]+.022,.398,.008)],v=.4,n=4); p([(B[0],.492,.0130),(B[0]+.002,.515,.0100)])
    T=np.array(cr(np.array([[.472,.52,0,1,1,1],[.488,.60,0,1,1,1],[.545,.680,0,1,1,1],[.640,.730,0,1,1,1]],float),30))[:,:2]
    for a,b,r in zip(T[:-1],T[1:],np.linspace(.0052,.0020,29)): p([(*a,r),(*(a*.25+b*.75),r*.85)],n=2)
    def li(x,y): e=np.array([.9,.42]); e/=np.linalg.norm(e); dx,dy=x-.632,y-.727; u=dx*e[0]+dy*e[1]; v=-dx*e[1]+dy*e[0]; t=np.clip(u/.118,0,1); w=.002+.034*np.sin(np.pi*t**1.25)**.85; q=np.clip((1-np.abs(v)/w)*9,0,1)*(u>0)*(u<.118); b=.5+.5*np.sin((u+np.abs(v)*.5)*560); return q*(.60+.3*b),q*.0042*(.5+.5*b)
    s.lik(li,.6,.68,.76,.8,"koza")
    for a,b in zip(*(lambda N:(N[:-1],N[1:]))(np.array(cr(np.array([[.47,.352,0,1,1,1],[.462,.315,0,1,1,1],[.435,.282,0,1,1,1],[.402,.268,0,1,1,1]],float),8))[:,:2])): p([(*a,.0106),(*(a*.3+b*.7),.0086)],n=2)
    p([(.402,.262,.0230),(.372,.246,.0250),(.330,.222,.0160),(.286,.196,.0084),(.246,.170,.0016)],v=.55,n=8); p([(.392,.290,.0070),(.345,.262,.0064),(.298,.230,.0048),(.256,.200,.0010)],n=7)
    for cx,cy,r in ((.378,.246,.0115),(.340,.226,.0068)): o=s._okvir(cx-.03,cy-.03,cx+.03,cy+.03); q=np.clip((1-np.hypot(s.x[o]-cx,s.y[o]-cy)/r)*5,0,1); s.H[o]*=1-.6*q; K=s._m("tamno"); K[o]=np.maximum(K[o],q*.9)
    for i in range(8): t=i/7; x,y=.345-.080*t,.243-.046*t; l=.020*(1-.4*t); p([(x,y,.0028),(x-l*.75,y+l*.45,.0017),(x-l*1.3,y+l*.35,.0005)],m="kvarc",n=3)
    for i in range(7): t=i/6; x,y=.342-.076*t,.256-.046*t; l=.017*(1-.4*t); p([(x,y,.0025),(x-l*.8,y-l*.75,.0015),(x-l*1.3,y-l*.8,.0005)],m="kvarc",n=3)
    return s
def trag(px=1100,a=1.,b=.52,korak=.060,x0=-.05,x1=1.05,sj=121,f=None):
    """trag potkovnjaka: crta repa u sredini, sa svake strane otisci nogu (stražnja noga ostavlja otisak poput kišobrana)"""
    s=Ploca(a,b,px,sj,.055); r=np.random.RandomState(sj); c=b/2; X=np.arange(x0,x1,korak)
    s.potez([(x,c+.010*np.sin(x*9),.0050+.0018*np.sin(x*31)) for x in np.linspace(x0,x1,int((x1-x0)/.05)+2)],v=.9,m="trag",n=3,urez=True)
    for i,x in enumerate(X):
        for sg in (1,-1):
            o=np.array([x+.5*korak*(sg>0)+r.uniform(-.004,.004),c+sg*(.118+r.uniform(-.006,.006))])
            for d in (-34,-12,12,34): q=np.radians(d+(90 if sg>0 else -90)+18*sg); s.potez([(*o,.0036),(*(o+np.array([np.cos(q),np.sin(q)])*.030),.0024)],v=.9,m="trag",n=3,urez=True)
            for k in range(3): w=np.array([x+.012*k+r.uniform(-.004,.004),c+sg*(.070+k*.013)]); s.potez([(*w,.0030),(*(w+[.006,sg*.014]),.0016)],v=.8,m="trag",n=2,urez=True)
    return s
def jedno_pero(px=1000):
    s=Ploca(1.,.46,px,131,.05); s.pero((.10,.275),-6,.80,.056,sav=.075,v=.0060,gust=190,asim=.34,jace=1.); s.potez([(.060,.280,.0036),(.10,.275,.0046),(.16,.268,.0042)],m="pero",n=6); return s
SVE=dict(sakokoma=sakokoma,riba_ploca=riba,amonit_ploca=amonit,dendrit=dendrit,trag_potkovnjaka=trag,praptica=praptica,pero=jedno_pero,kozica=kozica,vilin_konjic=vilin_konjic,lumbrikarija=lumbrikarija)
RIJ=dict(potkovnjak=potkovnjak,meduza=meduza,ramforinh=ramforinh)
TOC=dict(praptica=7600,ramforinh=6000,vilin_konjic=5400,riba_ploca=4300,sakokoma=4300,kozica=4300,pero=3600,dendrit=4300,amonit_ploca=4000,lumbrikarija=3300,trag_potkovnjaka=3400,potkovnjak=4200,meduza=3600)
def paleta(i):
    B=dict(BOJE); B["krilo2"]=("#8a5c33","#6c4426",.92)
    if i=="pero": B["pero_r"]=("#6d5c49","#57483a",.80); B["pero"]=("#2e2722","#1d1917",.92)
    if i=="trag_potkovnjaka": B["trag"]=("#b2946a","#96784f",.5)
    return B
def uvboje(s,i,extra=None):
    """ploča pod ultraljubičastim svjetlom: kamen taman, kost i tkivo svijetle"""
    x=s.x.size; n=sum2(s.x,s.y,4,3,7).ravel(); c=mix(np.tile(hexc("#1a1038"),(x,1)),hexc("#2c1a58"),smooth(-.4,.5,n)); G={"pero_r":("#a8501a",.35),"pero":("#ff9a3c",.50),"krilo":("#c8641e",.6),"koza":("#ffb347",.9),"rebro":("#a9d8e8",.85),"kost":("#e8fbff",.96),"tamno":("#ffd35a",.95),"kvarc":("#ffffff",.9),"ljuska":("#ffd89a",.9)}
    for m,(b,k) in G.items():
        if m in s.M: c=mix(c,hexc(b),np.clip(s.M[m].ravel()*k,0,1))
    if extra:
        for m,b in (("nadlaktica_r","#ffb52e"),("nadlaktica","#fff07a"),("jastucic","#7dffb0")):
            if m in extra.M: c=mix(c,hexc(b),np.clip(extra.M[m].ravel()*.85,0,1)*(1-np.clip(s.M["kost"].ravel(),0,1)*.9))
    return c.reshape(s.h,s.w,3)
def nagib(H,px,jak=1.):
    gy,gx=np.gradient(gaussian_filter(H,.6)*px*jak); n=np.stack([-gx,gy,np.ones_like(H)],-1); n/=np.linalg.norm(n,axis=-1)[...,None]; return n*.5+.5   # y gore, kao u three.js
def spremi(a,put,q=88):
    from PIL import Image
    from sculpt import srgb
    Image.fromarray(np.clip(np.round(a*255),0,255).astype(np.uint8)).save(put,quality=q,method=6)
if __name__=="__main__":
    from sculpt import srgb
    kako=sys.argv[1] if len(sys.argv)>1 else ""
    if kako=="pogled":
        D=sys.argv[2]; os.makedirs(D,exist_ok=True); L=sys.argv[3].split(",") if len(sys.argv)>3 else list(SVE)+list(RIJ)
        for i in L:
            s={**SVE,**RIJ}[i](); H,C=s.karte(paleta(i)); gy,gx=np.gradient(gaussian_filter(H,.7)*s.px); n=np.stack([-gx,-gy,np.ones_like(H)],-1); n/=np.linalg.norm(n,axis=-1)[...,None]; l=np.array([-.52,-.52,.68]); q=np.clip(n@l,0,1)/.68; u=C*(.25+.75*q)[...,None]; u[s.rub()<0]=.02; spremi(srgb(u),f"{D}/{i}.png"); print(i,H.min().round(4),H.max().round(4))
            if i=="praptica": spremi(srgb(uvboje(s,i,praptica_uv(s))),f"{D}/praptica-uv.png")
    elif kako=="slike":   # teksture za zadatke
        D="../site/img/sol"; os.makedirs(D,exist_ok=True)
        for i in ("sakokoma","riba_ploca","amonit_ploca","praptica"):
            s=SVE[i](*([1180] if i=="praptica" else [820])); H,C=s.karte(paleta(i)); spremi(srgb(C),f"{D}/{i}.webp",82); spremi(nagib(H,s.px),f"{D}/{i}-n.webp",84); print(i,s.a,s.b)
            if i=="praptica": spremi(srgb(uvboje(s,i,praptica_uv(s))),f"{D}/{i}-uv.webp",82)
    else:
        for ime,S in (("sitno-solnhofen",SVE),("rijetko-solnhofen",RIJ)):
            M=[]; x=0; globals()["FINO"]=False
            for i,f in S.items(): m=mreza(f(),i,paleta(i),TOC.get(i,5200)); m["at"]=[round(x,3),0,0]; x+=1.4; M.append(m)
            for m in M: m["ao"]=np.ones(len(m["v"]))
            ao1(M,20)
            for m in M: m["c"][:,:3]*=(.5+.5*m["ao"])[:,None]
            print(ime,glb(f"../site/models/{ime}.glb",M),[(m["name"],len(m["v"]),len(m["f"])) for m in M])
