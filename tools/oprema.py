"""Oprema za velike krajeve: terensko vozilo i ger. python oprema.py"""
from skeleton import *
def paintparts(cl,base,L,f=6.):
    v=cl.v; c=np.tile(hexc(base),(len(v),1)); r=np.full(len(v),.55)
    for p,h,ro in L: k=cl.tagw("part",p,.012); c=mix(c,hexc(h),k); r=r*(1-k)+ro*k
    d=smooth(-.1,.7,fbm(v*3,3,4))*smooth(1.0,.35,v[:,1])*.45; c=mix(c,hexc("#a88a62"),d); r=r*(1-d)+.95*d; return c*(1+.05*fbm(v*f,2,3))[:,None],r
def P(nm,cl,h,tr,base,L):
    cl.build(h,tr,None); c,r=paintparts(cl,base,L); return dict(name=nm,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,r])
def terenac():
    B=Clay(); U=(0,1,0); T=lambda Q,**k: B.tube(Q,**{**dict(k=.02,n=7.),**k})
    T([(-1.62,.72,0,.72,.26,.16),(-1.0,.74,0,.76,.28,.18),(.35,.74,0,.76,.28,.18),(.75,.76,0,.70,.27,.18),(1.45,.74,0,.62,.22,.16),(1.62,.72,0,.58,.17,.14)],part="lim")
    T([(-1.42,1.02,0,.60,.30,.22),(.46,1.02,0,.60,.30,.22)],cut=True,k=.015)                 # kabina
    T([(-1.42,.66,0,.62,.06,.06),(.40,.66,0,.62,.06,.06)],part="tamno")                       # pod
    for x in (-1.02,1.02): T([(x-.46,.50,.70,.20,.30,.16),(x+.46,.50,.70,.20,.30,.16)],cut=True,k=.01,mirror=True); T([(x-.56,.70,.78,.12,.05,.05),(x-.36,.90,.78,.12,.035,.035),(x+.36,.90,.78,.12,.035,.035),(x+.56,.70,.78,.12,.05,.05)],k=.015,mirror=True,part="tamno",n=4.)
    T([(1.66,.56,-.66,.06,.07,.07),(1.66,.56,.66,.06,.07,.07)],part="tamno",n=4.,up=U); T([(-1.72,.56,-.66,.05,.06,.06),(-1.72,.56,.66,.05,.06,.06)],part="tamno",n=4.,up=U)
    for z in (.42,): B.ball((1.62,.80,z),(.06,.10,.10),k=.01,mirror=True,part="svjetlo"); 
    for z in np.linspace(-.24,.24,6): T([(1.60,.72,z,.018,.09,.09),(1.65,.72,z,.018,.09,.09)],part="tamno",n=4.)
    for z in (.33,): T([(-.42,.80,z,.21,.07,.07),(.02,.80,z,.21,.07,.07)],k=.03,mirror=True,part="sjed",n=4.); T([(-.40,.84,z,.20,.05,.05),(-.50,1.22,z,.19,.05,.05)],k=.03,mirror=True,part="sjed",n=4.,up=(1,0,0))
    T([(.52,.98,0,.66,.05,.05),(.60,1.02,0,.66,.05,.05)],part="tamno",n=5.); 
    F=lambda Q,p="cijev",r=.028: B.tube([(*q,r,r,r) for q in Q],k=.01,part=p,mirror=True)
    F([(.60,1.0,.62),(.42,1.48,.56),(.42,1.50,0)]); F([(-.62,.92,.66),(-.62,1.62,.54),(-.62,1.66,0)]); F([(-1.36,.92,.66),(-.62,1.62,.54)]); F([(-.62,1.62,.52),(.42,1.49,.54)])
    T([(-1.02,1.70,0,.56,.03,.03),(.10,1.66,0,.56,.03,.03)],part="tamno",n=4.); T([(-.95,1.76,.30,.17,.035,.035),(.05,1.72,.30,.17,.035,.035)],part="ploce",n=5.)   # daske za pijesak
    T([(-.80,1.80,-.26,.20,.09,.09),(-.20,1.78,-.26,.20,.09,.09)],part="sanduk",n=6.); T([(-1.36,.98,-.36,.20,.20,.16),(-1.02,.98,-.36,.20,.20,.16)],part="sanduk",n=6.); T([(-1.34,.92,.34,.10,.18,.12),(-1.12,.92,.34,.10,.18,.12)],part="ploce",n=5.)
    B.tube([(.36,1.04,-.33,.20,.018,.018),(.38,1.10,-.33,.20,.018,.018)],k=.01,part="tamno"); B.tube([(.33,1.05,-.33,.15,.05,.05),(.42,1.12,-.33,.15,.05,.05)],k=.01,cut=True)
    k=P("karoserija",B,.017,13000,"#e8e2cf",[("tamno","#2a3135",.6),("cijev","#30393d",.45),("sjed","#5a4636",.8),("svjetlo","#fff3cf",.15),("ploce","#ff6a2b",.6),("sanduk","#4d6a4a",.75)])
    W=Clay(); W.tube([(0,0,-.12,.36,.36,.36),(0,0,.12,.36,.36,.36)],k=.03,n=2.,seg=30,part="guma",up=(0,1,0)); W.tube([(0,0,.10,.20,.20,.20),(0,0,.24,.20,.20,.20)],k=.015,cut=True,up=(0,1,0),n=2.); W.ball((0,0,.14),(.07,.07,.05),k=.02,part="felga")
    for a in np.linspace(0,2*np.pi,6)[:-1]: W.tube([(.06*np.cos(a),.06*np.sin(a),.12,.03,.03,.03),(.20*np.cos(a),.20*np.sin(a),.12,.03,.03,.03)],k=.01,part="felga")
    for a in np.linspace(0,2*np.pi,23)[:-1]: W.tube([(.375*np.cos(a),.375*np.sin(a),-.12,.022,.022,.022),(.375*np.cos(a+.07),.375*np.sin(a+.07),.12,.022,.022,.022)],k=.008,part="guma")
    w=P("kotac",W,.0135,3600,"#c9c4b4",[("guma","#23282a",.9),("felga","#d9d3c2",.5)])
    ao([k,w],24)
    for m in (k,w): m["c"][:,:3]*=(.45+.55*m["ao"])[:,None]
    print("terenac",glb("../site/models/terenac.glb",[k,w]))
def ger():
    B=Clay(); up=(1,0,0); C=lambda y,r:(0,y,0,r,r,r)
    B.tube([C(.2,2.62),C(1.55,2.62)],k=.05,up=up,seg=6,n=2.); 
    m=[]
    # zid i krov kao tijelo okretanja: čistije nego iz gline
    prof=[(0,2.75),(.05,2.80),(1.55,2.76),(1.66,2.70),(2.05,2.0),(2.42,1.2),(2.62,.62),(2.70,.55),(2.72,.40),(2.60,.36)]; n=72; V,F,Cc=[],[],[]
    for j,(y,r) in enumerate(prof):
        for i in range(n):
            a=i/n*2*np.pi; q=r+.03*np.sin(a*18)*(j in(1,2)); V.append((q*np.cos(a),y+.02*np.sin(a*9)*(j>2),q*np.sin(a))); Cc.append(hexc("#e9e2d0") if j<4 else hexc("#dcd2ba"))
            if j<len(prof)-1: a0,b0=j*n+i,j*n+(i+1)%n; F+= [(a0,a0+n,b0),(b0,a0+n,b0+n)]
    t=trimesh.Trimesh(np.array(V),np.array(F),process=False); v,nn=np.array(t.vertices),np.array(t.vertex_normals); c=np.array(Cc); c=c*(1+.10*fbm(v*3,3,3))[:,None]
    for y0 in (.45,1.0,1.5): c=mix(c,hexc("#8a6b45"),smooth(.05,.025,np.abs(v[:,1]-y0)))
    m.append(dict(name="ger",v=v,n=nn,f=np.array(t.faces),c=np.c_[c,np.full(len(v),.92)]))
    D=Clay(); D.tube([(2.74,.06,0,.46,.12,.12),(2.74,1.62,0,.46,.12,.12)],k=.02,n=9.,up=(1,0,0),part="vrata"); D.tube([(2.80,.0,.46,.07,.10,.10),(2.80,1.68,.46,.07,.10,.10)],k=.02,n=8.,up=(1,0,0),mirror=True,part="okvir"); D.tube([(2.80,1.66,-.52,.07,.10,.10),(2.80,1.66,.52,.07,.10,.10)],k=.02,n=8.,part="okvir",up=(0,1,0))
    for a in np.linspace(0,2*np.pi,27)[:-1]: pass
    for a in np.linspace(0,2*np.pi,17)[:-1]:
        q=np.array([np.cos(a),0,np.sin(a)]); D.tube([(*(q*2.90+[0,1.60,0]),.022,.022,.022),(*(q*1.3+[0,2.44,0]),.022,.022,.022)],k=.01,part="uze")
    D.tube([(0,2.6,0,.09,.09,.09),(0,3.25,0,.09,.09,.09)],k=.01,part="cijev",up=(1,0,0))
    D.build(.032,6500,None); v=D.v; c=np.tile(hexc("#d9d0bb"),(len(v),1)); 
    for p,hx in (("vrata","#d2601f"),("okvir","#1f6f73"),("uze","#8a6b45"),("cijev","#4a4a48")): c=mix(c,hexc(hx),D.tagw("part",p,.02))
    c=mix(c,hexc("#f0c25a"),D.tagw("part","vrata",.02)*smooth(.10,.06,np.abs(np.hypot(v[:,1]-.95,v[:,2])-.26))); m.append(dict(name="ger2",v=v,n=D.n,f=D.f,c=np.c_[c,np.full(len(v),.75)]))
    from sculpt import merge
    g=merge(m,"ger"); ao([g],24); g["c"][:,:3]*=(.5+.5*g["ao"])[:,None]; print("ger",glb("../site/models/ger.glb",[g]))
if __name__=="__main__":
    for n in sys.argv[1:] or ("terenac","ger"): globals()[n]()
