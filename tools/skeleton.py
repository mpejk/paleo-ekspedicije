"""Bones. T. rex skeleton as separate, assemblable groups + single study bones. Same pose/scale as trex.py."""
from sculpt import *
import sys
def bonepaint(v,n,base="#cfbd97",dark="#6f5636",f=4.):
    c=np.tile(hexc(base),(len(v),1)); c=mix(c,hexc("#e6dabd"),smooth(.1,.7,fbm(v*f,4,2))); c=mix(c,hexc(dark),smooth(.15,.75,fbm(v*f*.7+9,4,5))*.55); return c*(1+.12*fbm(v*f*7,2,8))[:,None]
def part(nm,cl,h,tr,f=4.,rough=.6,paint=None,recenter=True,disp=None):
    cl.build(h,tr,disp); c=bonepaint(cl.v,cl.n,f=f) if paint is None else paint(cl); m=dict(name=nm,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,np.full(len(cl.v),rough)]); return m
def recenter(ms):
    for m in ms: o=(m["v"].min(0)+m["v"].max(0))/2; m["v"]=m["v"]-o; m["at"]=[round(float(x),4) for x in o]
def vert(B,p,t,s,sp,tp,rake=.25,chev=0):
    """vertebra at p, tangent t (unit, forward), size s (centrum radius), sp spine height, tp transverse length"""
    t=np.array(t,float);t/=np.linalg.norm(t); u=np.array([-t[1],t[0],0]); p=np.array(p,float); l=s*1.02; P=lambda a,b,c,*r:(*(p+t*a+u*b+np.array([0,0,1.])*c),*r)
    B.tube([P(-l,0,0,s,s,s),P(-l*.5,0,0,s*.8,s*.82,s*.8),P(0,0,0,s*.7,s*.74,s*.7),P(l*.5,0,0,s*.8,s*.82,s*.8),P(l,0,0,s,s,s)],k=s*.1,seg=8,up=tuple(u))
    B.tube([P(0,s*.6,0,s*.5,s*.62,s*.62),P(-l*rake*.4,s*1.4,0,s*.34,s*.55,s*.55),P(-l*rake,s+sp*.6,0,s*.15,s*.52,s*.52),P(-l*rake*1.6,s+sp,0,s*.21,s*.56,s*.5)],k=s*.25,up=tuple(t))
    if tp>0: B.tube([P(0,s*.95,0,s*.25,s*.3,s*.3),P(-l*.1,s*1.15,tp*.6,s*.12,s*.3,s*.26),P(-l*.25,s*1.2,tp,s*.09,s*.2,s*.18)],k=s*.18,up=tuple(t),mirror=False); B.tube([P(0,s*.95,0,s*.25,s*.3,s*.3),P(-l*.1,s*1.15,-tp*.6,s*.12,s*.3,s*.26),P(-l*.25,s*1.2,-tp,s*.09,s*.2,s*.18)],k=s*.18,up=tuple(t))
    if chev>0: B.tube([P(-l,-s*.95,0,s*.22,s*.2,s*.2),P(-l*1.15,-s-chev*.5,0,s*.10,s*.24,s*.24),P(-l*1.5,-s-chev,0,s*.07,s*.3,s*.3)],k=s*.1,up=tuple(t))
def run(xs,ys,n,a=0.,b=1.):
    u=np.linspace(a,b,n); P=cr(np.c_[xs,ys],400); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; d/=d[-1]; Q=np.c_[np.interp(u,d,P[:,0]),np.interp(u,d,P[:,1])]; T=np.gradient(Q,axis=0); return Q,T/np.linalg.norm(T,axis=1,keepdims=True)
Z=lambda P,s: [(x,y,z*s,*r) for x,y,z,*r in P]
def long(B,P,k=.05,up=(1,0,0),seg=None): B.tube(P,k=k,up=up,seg=seg)

def trex_parts():
    out=[]
    # skull with real openings
    S=Clay(); S.tube([(3.9,4.6,0,.24,.2,.22),(4.1,4.62,0,.40,.23,.28),(4.36,4.6,0,.33,.24,.25),(4.66,4.55,0,.21,.225,.215),(4.95,4.48,0,.18,.205,.18),(5.17,4.42,0,.155,.18,.15),(5.27,4.38,0,.11,.12,.11)],k=.05,n=3.)
    S.tube([(4.62,4.78,.12,.035,.03,.05),(4.45,4.85,.21,.06,.05,.07),(4.27,4.82,.27,.05,.05,.07)],k=.04,mirror=True); S.tube([(5.1,4.6,.03,.05,.03,.05),(4.85,4.7,.045,.05,.035,.05),(4.6,4.77,.05,.05,.03,.05)],k=.05,mirror=True); S.tube([(3.94,4.82,.0,.07,.06,.08),(3.86,4.78,.17,.05,.05,.07),(3.86,4.6,.30,.04,.06,.08)],k=.05,mirror=True); S.tube([(4.0,4.42,.33,.035,.09,.09),(3.98,4.28,.33,.04,.05,.05)],k=.04,up=(1,0,0),mirror=True)
    hole=lambda P,k=.03: S.tube(P,k=k,cut=True,mirror=True)
    hole([(4.4,4.70,.36,.16,.085,.085),(4.37,4.60,.36,.16,.05,.07)]); hole([(4.16,4.66,.42,.17,.11,.07),(4.12,4.47,.42,.17,.055,.07)]); hole([(4.86,4.52,.24,.16,.07,.075),(4.66,4.55,.26,.16,.10,.11)]); hole([(5.03,4.42,.21,.1,.022,.022),(5.0,4.42,.21,.1,.022,.022)],.015); hole([(5.18,4.50,.14,.10,.036,.036),(5.08,4.54,.14,.10,.032,.032)],.02)
    S.tube([(3.95,4.38,0,.24,.16,.2),(4.5,4.40,0,.2,.14,.2),(5.0,4.33,0,.11,.08,.16)],k=.04,cut=True); 
    a=part("lubanja",S,.0105,9000,5)
    J=Clay(); J.tube([(3.95,4.24,.335,.035,.10,.11),(4.25,4.2,.29,.035,.13,.13),(4.6,4.17,.20,.035,.08,.10),(4.95,4.16,.13,.04,.075,.09),(5.16,4.18,.05,.05,.07,.08),(5.19,4.18,0,.05,.065,.075)],k=.04,mirror=True); J.ball((4.2,4.18,.30),(.05,.03,.06),k=.02,cut=True,mirror=True); b=part("celjust",J,.0095,3600,5)
    T1=Clay();T2=Clay(); rs=np.random.RandomState(4)
    for cl,xs,y0,w,ln,dn in ((T1,np.linspace(4.42,5.26,13),lambda x:np.interp(x,[4.3,4.7,5.0,5.26],[4.36,4.33,4.29,4.28]),lambda x:np.interp(x,[4.3,4.7,4.98,5.18,5.27],[.265,.185,.155,.115,.04]),lambda x:np.interp(x,[4.3,4.75,5.05,5.27],[.10,.2,.17,.11]),-1),(T2,np.linspace(4.45,5.15,12),lambda x:np.interp(x,[4.3,4.7,5.15],[4.27,4.235,4.235]),lambda x:np.interp(x,[4.3,4.7,4.95,5.15],[.25,.165,.118,.05]),lambda x:np.interp(x,[4.3,4.8,5.15],[.08,.13,.11]),1)):
        for x in xs:
            L=ln(x)*(.75+.4*rs.rand()); r=.024; cl.tube([(x,y0(x),w(x),r*.75,r,r),(x-.008,y0(x)+dn*L*.55,w(x),r*.62,r*.8,r*.8),(x-.045,y0(x)+dn*L,w(x)*.98,.004,.004,.004)],k=.002,up=(1,0,0),seg=5,mirror=True)
    tp=lambda cl:mix(np.tile(hexc("#8a5a2f"),(len(cl.v),1)),hexc("#3d2a18"),smooth(-.4,.6,fbm(cl.v*20,2,3))); c1=part("zubi_gore",T1,.0066,2600,rough=.25,paint=tp); c2=part("zubi_dolje",T2,.0066,2200,rough=.25,paint=tp)
    out+= [("glava",[a,c1]),("celjust",[b,c2])]
    # neck
    N=Clay(); Q,t=run([2.72,3.1,3.5,3.9],[3.98,4.22,4.5,4.64],10)
    for i,(p,d) in enumerate(zip(Q,t)): vert(N,(*p,0),(*d,0),.118-.003*i,.17,.2,rake=.1)
    out.append(("vrat",[part("vrat",N,.0125,7500)]))
    # back + ribs
    D=Clay(); Q,t=run([.55,1.3,2.05,2.72],[3.73,3.74,3.80,3.98],13)
    for i,(p,d) in enumerate(zip(Q,t)): vert(D,(*p,0),(*d,0),.135-.0015*i,.30-.004*i,.26,rake=.1)
    out.append(("leda",[part("leda",D,.0135,9000)]))
    R=Clay()
    for i,(p,d) in enumerate(zip(Q[1:],t[1:])):
        x=p[0];y=p[1]+.12; l=np.interp(i,[0,2,6,9,11],[.45,.72,1.0,.95,.75]); w=np.interp(x,[.6,1.4,2.1,2.75],[.58,.70,.70,.46]); R.tube([(x,y,.17,.02,.035,.035),(x-.02,y-.03,w*.62,.02,.04,.04),(x-.02,y-l*.33,w*.98,.02,.04,.04),(x+.02,y-l*.72,w*.95,.018,.036,.036),(x+.10,y-l*1.12,w*.6,.014,.026,.026)],k=.02,up=(1,0,0),mirror=True)
    for i in range(12): x=.75+i*.13; R.tube([(x+.09,2.62+.02*i,0,.014,.016,.016),(x,2.66+.02*i,.22,.013,.014,.014),(x-.06,2.80+.02*i,.44,.008,.009,.009)],k=.015,mirror=True)
    out.append(("rebra",[part("rebra",R,.0135,10000)]))
    # pelvis
    V=Clay(); Q,t=run([-.52,.0,.5],[3.72,3.74,3.73],5)
    for p,d in zip(Q,t): vert(V,(*p,0),(*d,0),.14,.26,.2)
    V.tube([(-.72,3.90,.2,.025,.12,.18),(-.35,4.0,.21,.028,.2,.32),(.05,4.02,.22,.03,.2,.40),(.45,3.98,.23,.028,.18,.30),(.72,3.92,.24,.022,.14,.2)],k=.05,mirror=True); V.tube([(.1,3.55,.24,.07,.13,.13),(.35,3.1,.12,.05,.08,.08),(.52,2.62,.03,.045,.09,.09),(.45,2.45,.0,.05,.26,.36)],k=.06,up=(1,0,0),mirror=True); V.tube([(-.1,3.55,.24,.06,.12,.12),(-.38,3.2,.12,.04,.07,.08),(-.62,2.85,.03,.03,.035,.035)],k=.05,up=(1,0,0),mirror=True); V.tube([(.02,3.5,.2,.09,.085,.085),(.02,3.5,.36,.09,.085,.085)],k=.03,cut=True,mirror=True)
    out.append(("zdjelica",[part("zdjelica",V,.0135,8500)]))
    # tail in two
    Q,t=run([-.7,-1.7,-2.8,-4.0,-5.2,-6.2,-7.05],[3.71,3.67,3.62,3.58,3.57,3.62,3.72],36)
    for nm,a,b in (("rep1",0,14),("rep2",14,36)):
        K=Clay()
        for i in range(a,b): u=i/35; vert(K,(*Q[i],0),(*-t[i],0) if 0 else (*(-t[i]),0),max(.022,.135*(1-u)**.8),max(.0,.27*(1-u*1.25)),max(0,.27*(1-u*1.9)),rake=-.3,chev=max(0,.27*(1-u*1.15)))
        out.append((nm,[part(nm,K,.0125 if a==0 else .0095,7500)]))
    for s,nm in ((1,"D"),(-1,"L")):
        F=Clay(); long(F,Z([(.03,3.62,.33,.09,.10,.10),(.06,3.4,.42,.085,.11,.11),(.25,2.95,.48,.07,.085,.085),(.45,2.5,.5,.085,.10,.10),(.55,2.28,.5,.13,.12,.15)],s)); F.ball((.03,3.52,.26*s),(.095,.095,.10),k=.06); F.tube(Z([(.14,3.55,.42,.04,.06,.06),(.16,3.38,.45,.035,.05,.05)],s),k=.05,up=(1,0,0)); out.append(("bedrena"+nm,[part("bedrena"+nm,F,.0105,3200)]))
        G=Clay(); long(G,Z([(.52,2.17,.47,.12,.13,.13),(.42,1.95,.47,.07,.085,.085),(.2,1.55,.47,.06,.065,.065),(.0,1.2,.47,.085,.07,.07),(-.05,1.1,.47,.11,.07,.07)],s)); long(G,Z([(.44,2.12,.6,.035,.09,.09),(.3,1.8,.58,.022,.03,.03),(.0,1.22,.55,.02,.022,.022)],s),k=.02); out.append(("goljenica"+nm,[part("goljenica"+nm,G,.0095,3400)]))
        H=Clay()
        for z,e in ((-.075,-.12),(0,0),(.075,.12)): long(H,Z([(-.05,1.02,.47+z*.7,.045,.07,.07),(.04,.7,.47+z*.75,.035,.045,.045),(.2,.26,.47+z*1.3,.055,.06,.06)],s),k=.02)
        for a,l in ((-26,.50),(0,.64),(24,.54)):
            c,q=np.cos(np.radians(a)),np.sin(np.radians(a)); o=np.array([.22,.47+q*.18]); n=3 if a else 3
            for j in range(n): x0,x1=.03+l*j/n,.03+l*(j+1)/n-.015; r=.052-.01*j; yy=.17-.035*j; H.tube(Z([(o[0]+x0*c,yy,o[1]+x0*q,r,r,r),(o[0]+(x0+x1)/2*c,yy-.02,o[1]+(x0+x1)/2*q,r*.68,r*.68,r*.68),(o[0]+x1*c,yy-.035,o[1]+x1*q,r*.9,r*.86,r*.86)],s),k=.01)
            x0=l+.02; H.tube(Z([(o[0]+x0*c,.10,o[1]+x0*q,.032,.045,.035),(o[0]+(x0+.12)*c,.09,o[1]+(x0+.12)*q,.022,.03,.028),(o[0]+(x0+.22)*c,.035,o[1]+(x0+.22)*q,.005,.006,.006)],s),k=.005)
        out.append(("stopalo"+nm,[part("stopalo"+nm,H,.0088,5200)]))
        A=Clay(); A.tube(Z([(1.75,3.92,.42,.02,.10,.10),(2.1,3.68,.52,.022,.06,.06),(2.45,3.38,.52,.035,.08,.08),(2.62,3.18,.42,.03,.16,.13)],s),k=.03); long(A,Z([(2.48,3.3,.54,.045,.05,.05),(2.47,3.12,.57,.028,.032,.032),(2.42,2.95,.59,.042,.045,.045)],s),k=.015)
        for z in (-.02,.02): A.tube(Z([(2.43,2.93,.59+z,.018,.02,.02),(2.6,2.82,.59+z,.016,.018,.018)],s),k=.008)
        for z in (-.028,.028): A.tube(Z([(2.61,2.81,.59+z,.016,.016,.016),(2.72,2.74,.59+z*1.2,.014,.014,.014),(2.79,2.69,.59+z*1.3,.014,.014,.014)],s),k=.006); A.tube(Z([(2.795,2.69,.59+z*1.3,.014,.017,.014),(2.84,2.62,.59+z*1.3,.008,.01,.009),(2.845,2.57,.59+z*1.3,.002,.003,.003)],s),k=.004)
        out.append(("ruka"+nm,[part("ruka"+nm,A,.0078,4200)]))
    ms=[m for _,g in out for m in g]; ao(ms,40)
    for m in ms: m["c"][:,:3]*=(.35+.65*m["ao"])[:,None]
    allm=[]
    for nm,g in out:
        V_=np.concatenate([m["v"] for m in g]); F_=[];o=0
        for m in g: F_.append(m["f"]+o);o+=len(m["v"])
        allm.append(dict(name=nm,v=V_,n=np.concatenate([m["n"] for m in g]),f=np.concatenate(F_),c=np.concatenate([m["c"] for m in g])))
    recenter(allm); print("kostur",glb("../site/models/trex-kostur.glb",allm),len(allm))

def study():
    """Titanoboa vertebra (~12 cm wide), megalodon tooth (~15 cm), boid vertebra of a modern anaconda, turtle & croc bits, T. rex tooth. Units: decimetres (1 = 10 cm)."""
    ms=[]
    def snakev(nm,s,x0):
        C=Clay(); C.tube([(-.34,.0,0,.20,.19,.19),(-.1,.0,0,.24,.2,.2),(.2,.0,0,.24,.21,.2),(.34,.0,0,.27,.24,.22)],k=.05); C.ball((-.40,.0,0),(.12,.2,.2),k=.03); C.ball((.42,.0,0),(.12,.17,.18),k=.03,cut=True)
        C.tube([(-.25,.32,0,.52,.10,.10),(.0,.33,0,.46,.11,.10),(.22,.34,0,.50,.09,.09)],k=.10,n=2.4); C.tube([(-.3,.28,.42,.17,.05,.05),(-.36,.26,.5,.13,.035,.04)],k=.08,mirror=True); C.tube([(.28,.26,.46,.18,.045,.05),(.38,.24,.5,.13,.03,.035)],k=.07,mirror=True); C.tube([(.18,.02,.42,.09,.13,.15),(.2,-.03,.50,.05,.08,.10)],k=.09,mirror=True)
        C.tube([(.05,.42,0,.09,.09,.09),(-.08,.62,0,.06,.16,.18),(-.14,.76,0,.055,.14,.16)],k=.08,up=(1,0,0)); C.tube([(.1,.38,0,.2,.08,.08),(.36,.40,0,.18,.05,.07),(.47,.40,0,.14,.04,.05)],k=.06); C.tube([(-.24,.2,.2,.05,.10,.12),(.2,.2,.2,.05,.10,.12)],k=.08,mirror=True); C.tube([(-.7,.23,0,.10,.085,.05),(.7,.23,0,.10,.085,.05)],k=.02,cut=True); m=part(nm,C,.0125,7000,3,.55); m["v"]=m["v"]*s; ms.append(m); m["at"]=[x0,0,0]
    snakev("kraljezak_titanoboa",1.04,0); snakev("kraljezak_anakonda",.42,2.2)
    T=Clay(); T.tube([(0,-.98,0,.02,.02,.02),(0,-.6,0,.10,.21,.21),(0,-.2,0,.155,.39,.39),(0,.12,0,.18,.53,.53),(0,.26,0,.17,.56,.56)],k=.05,up=(1,0,0),n=1.6,seg=40); T.tube([(-.50,.33,0,.17,.2,.2),(-.2,.42,0,.21,.19,.2),(0,.38,0,.21,.15,.2),(.2,.42,0,.21,.19,.2),(.50,.33,0,.17,.2,.2)],k=.07); T.tube([(-.56,.38,0,.13,.17,.2),(-.5,.60,0,.10,.10,.1)],k=.08,up=(1,0,0)); T.tube([(.56,.38,0,.13,.17,.2),(.5,.60,0,.10,.10,.1)],k=.08,up=(1,0,0))
    for i in range(34):
        y=-.95+i*.034; w=np.interp(y,[-.98,-.6,-.2,.12,.26],[.02,.21,.39,.53,.56]); T.tube([(w-.012,y,0,.02,.017,.017),(w+.008,y,0,.012,.012,.012)],k=.006,seg=2); T.tube([(-w+.012,y,0,.02,.017,.017),(-w-.008,y,0,.012,.012,.012)],k=.006,seg=2)
    def tp(cl):
        v=cl.v; en=np.tile(hexc("#5f6b70"),(len(v),1)); en=mix(en,hexc("#2d3436"),smooth(-.2,.8,fbm(v*[9,1.6,9],3,3))*.6); en=mix(en,hexc("#a98a5c"),smooth(.3,.8,fbm(v*3,3,8))*.4); rt=mix(np.tile(hexc("#7d674a"),(len(v),1)),hexc("#40331f"),smooth(-.2,.7,fbm(v*7,4,4))); line=.17-.22*np.exp(-(v[:,0]/.30)**2)*1-0; b=line-.05; c=mix(en,hexc("#1b1a18"),smooth(b-.03,b+.01,v[:,1])); return mix(c,rt,smooth(line,line+.03,v[:,1]))
    m=part("zub_megalodon",T,.0115,9000,paint=tp); m["c"][:,3]=np.where(m["v"][:,1]<.05,.18,.75); m["v"]*=1.0; m["at"]=[0,0,3]; ms.append(m)
    X=Clay(); X.tube([(0,1.1,0,.17,.24,.24),(.0,.45,0,.18,.25,.25),(-.03,-.1,0,.15,.21,.21),(-.14,-.6,0,.09,.13,.13),(-.3,-.95,0,.015,.02,.02)],k=.03,up=(1,0,0),seg=30); m=part("zub_trex",X,.012,3600,paint=lambda cl:mix(mix(np.tile(hexc("#7a4a22"),(len(cl.v),1)),hexc("#2f1f12"),smooth(-.3,.7,fbm(cl.v*[8,2,8],3,3))),hexc("#b59a6a"),smooth(.2,.4,cl.v[:,1]))); m["c"][:,3]=np.where(m["v"][:,1]<.3,.2,.7); m["at"]=[2.2,0,3]; ms.append(m)
    ao(ms[:0] or ms,40)
    for q in ms: q["c"][:,:3]*=(.35+.65*q["ao"])[:,None]
    print("study",glb("../site/models/kosti.glb",ms))
if __name__=="__main__":
    (trex_parts if sys.argv[1]=="trex" else study)()
