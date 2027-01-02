"""Životinje ledenog doba: runasti mamut i mladunče, stepski bizon, Homotherium, tekunica. Krzno: kratki pramenovi zalijepljeni na kožu.
python ledeno.py [ime ...]   ->  ../site/models/<ime>.glb"""
import sys
from creatures import *
from scipy.spatial import cKDTree
UP=(1,0,0)
R=np.random.default_rng(7)
def pramenovi(M,n,duljina,sirina,smjer=(-.25,-1.,0),dize=.22,sj=3,uv=3,ton=.5,prag=None,razmak=None):
    """M: mreža kože (v,n,c,j,w). duljina(p,n)->m (0 = bez dlake), sirina(p)->m. Pramen je uska traka koja visi niz kožu."""
    r=np.random.default_rng(sj); v,f=M["v"],M["f"]; A=v[f[:,1]]-v[f[:,0]]; B=v[f[:,2]]-v[f[:,0]]; ar=np.linalg.norm(np.cross(A,B),axis=1)/2
    L=duljina(v,M["n"]); pr=ar*(L[f].mean(1)>0)*(prag(v)[f].mean(1) if prag else 1.); ix=r.choice(len(f),n,p=pr/pr.sum()); u=r.random((n,2)); u=np.where(u.sum(1)[:,None]>1,1-u,u); k=np.c_[1-u.sum(1),u[:,0],u[:,1]]
    F=f[ix]; P=(v[F]*k[...,None]).sum(1); N=(M["n"][F]*k[...,None]).sum(1); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; l=(L[F]*k).sum(1)*(.72+.56*r.random(n)); w=sirina(P)*(.7+.6*r.random(n)); ok=l>.004; P,N,l,w,F,k=P[ok],N[ok],l[ok],w[ok],F[ok],k[ok]; n=len(P)
    b=F[np.arange(n),k.argmax(1)]; D=np.broadcast_to(np.array(smjer,float),(n,3)).copy(); D[:,0]+=.25*(r.random(n)-.5); D[:,2]+=.25*(r.random(n)-.5); D-=N*(D*N).sum(1)[:,None]*.92; D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9
    S=np.cross(D,N); S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9; V=[];NN=[];C=[];J=[];W=[];T=[]; c0=M["c"][b]
    pad=np.array([0,-1.,0]); q=(.80+.5*r.random(n))[:,None]
    for i in range(uv):
        t=i/(uv-1); c=P+D*(l*t)[:,None]+N*(dize*l*np.sin(t*2.2)*.9-.06*l)[:,None]+pad*(l*.30*t*t)[:,None]; ww=w*(1-.15*t if i<uv-1 else .0)
        for s in ((-1,1) if i<uv-1 else (0,)):
            V.append(c+S*(ww*s/2)[:,None]); NN.append(N*.8+S*s*.45+np.array([0,.12,0])); cc=c0.copy(); cc[:,:3]=np.clip(cc[:,:3]*q*(1-ton*.5+ton*t),0,1); cc[:,3]=.9; C.append(cc); J.append(M["j"][b]); W.append(M["w"][b])
    m=len(V); idx=lambda i:np.arange(n)*1+i*n
    for i in range(uv-2): a,b2,c,d=2*i,2*i+1,2*i+2,2*i+3; T+= [np.c_[idx(a),idx(b2),idx(c)],np.c_[idx(b2),idx(d),idx(c)]]
    T.append(np.c_[idx(2*uv-4),idx(2*uv-3),idx(2*uv-2)]); NN=np.concatenate(NN); NN/=np.linalg.norm(NN,axis=1,keepdims=True)
    return dict(name="krzno",v=np.concatenate(V),n=NN,f=np.concatenate(T),c=np.concatenate(C),j=np.concatenate(J),w=np.concatenate(W))
def napravi(name,s,parts,b,p,paint,eyes,krzno,aom=.42):
    """kao finish() u vrste.py, s dodatkom krzna; krzno: popis (dio, argumenti za pramenovi)"""
    M=[]; b={k:(tuple(np.array(a,float)*s),tuple(np.array(c,float)*s)) for k,(a,c) in b.items()}
    for nm,(cl,h,tr,dp) in parts.items():
        S=np.array(cl.seg,float); S[:,:12]*=s; S[:,18]*=s; cl.seg=[list(x) for x in S]; cl.box=[[q*s for q in x] for x in cl.box]; cl.par=[[x[0]*s,x[1],x[2]] for x in cl.par]
        for m in cl.meta: m["soft"]=m.get("soft",.05)*s
        cl.build(h*s,tr,(lambda v,n:s*dp(v/s,n)) if dp else None)
        class V: pass
        q=V(); q.tagw=lambda key,val,k=.03,cl=cl: cl.tagw(key,val,k*s); c,r=paint(nm,q,cl.v/s,cl.n); c=np.broadcast_to(c,(len(cl.v),3)); m=dict(name=nm,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,np.broadcast_to(r,(len(cl.v),))]); m["j"],m["w"]=skin(cl,b); m["cl"]=q; M.append(m)
    ao(M,40)
    for m in M: m["c"][:,:3]*=(aom+(1-aom)*m["ao"])[:,None]
    K=[]
    for dio,n,kw in krzno:
        m=next(x for x in M if x["name"]==dio); g=dict(m); g["v"]=m["v"]/s; a=dict(kw); dl=a.pop("duljina"); a["duljina"]=(lambda f,cl:lambda v,n:f(v,n,cl))(dl,m["cl"]); t=pramenovi(g,n,**a); t["v"]=t["v"]*s; K.append(t)
    O=[]
    hd=list(b).index("head")
    for i,(q0,r,iris,look,slit) in enumerate(eyes):
        r*=s; E0=trimesh.creation.icosphere(2,r); d=E0.vertices/r; q=np.array(look,float); q/=np.linalg.norm(q); l=d@q; c=np.tile(hexc(iris),(len(d),1)); c=mix(c,hexc("#040404"),smooth(.80,.88,l)); c=mix(c,hexc("#120d08"),smooth(.5,.3,l)); O.append(dict(name=f"oko{i}",v=E0.vertices+np.array(q0)*s,n=d,f=E0.faces,c=np.c_[c,np.full(len(d),.07)],j=np.tile(np.array([[hd,0,0,0]],np.uint8),(len(d),1)),w=np.tile([[1.,0,0,0]],(len(d),1))))
    for m in M: m.pop("cl",None); m.pop("ao",None)
    L=[merge(M+O,"tijelo")]
    if K: L.append(merge(K,"krzno"))
    print(name,glb(f"../site/models/{name}.glb",L,b,p),[len(x["f"]) for x in L])
def noge(B,straga,sprijed,kS,kF,nokti=4,ns=.05,nw=.06,papak=None):
    """stupaste ili vitke noge: redovi (x,y,z,širina,naprijed,natrag); prva dva dijela pripadaju bedru, ostatak potkoljenici"""
    for P,top,a,f,g in ((straga,"pelvis","thigh#","shin#","foot#"),(sprijed,"spine2","uarm#","farm#","hand#")):
        k=kS if g=="foot#" else kF; B.tube(P[:k+1],k=P[0][3]*.55,up=UP,mirror=True,part="leg",bones=[top,a],soft=.06); B.tube(P[k-1:],k=P[k][3]*.4,up=UP,mirror=True,part="leg",bones=[a,f,g],soft=.04)
        x,y,z,w,fr,_=P[-1]
        if nokti:
            for i in range(nokti): t=(i/(nokti-1)-.5)*1.9; B.ball((x+np.cos(t)*(fr+.005),ns*.8,z+np.sin(t)*w*.98),(ns*.55,ns,nw*.62),k=.012,mirror=True,part="nokti",bones=[g])
        if papak:
            for d in (-1,1): B.tube([(x-.05*papak,.030,z+d*w*.42,w*.52,.05*papak,.03),(x+.06*papak,.028,z+d*w*.40,w*.48,.045*papak,.028),(x+.15*papak,.014,z+d*w*.30,w*.22,.014,.014)],k=.010,mirror=True,part="nokti",bones=[g])
# ------------------------------------------------------------------ mamut
def slon(name,s,mali=False,tris=15000):
    """mjera predloška: odrasla životinja visoka oko 2,9 m u ramenu"""
    B=Clay(); g=0. if mali else 1.
    B.tube([(-1.02,1.62,0,.20,.28,.34),(-.62,1.64,0,.52,.58,.58),(.05,1.66,0,.70,.74+.06*mali,.66),(.75,1.72,0,.76,.90-.10*mali,.70),(1.35,1.82,0,.70,1.04-.20*mali,.72),(1.80,1.94,0,.56,1.00-.24*mali,.66),(2.20,2.08,0,.42,.72-.08*mali,.54)],k=.22,seg=70,part="trup",bones=["pelvis","spine1","spine2"],soft=.12)
    # vrat i glava: visoka kupola, ravno čelo
    q=1.08 if mali else 1.; hx,hy=2.28,2.20
    H=lambda P:[(hx+(x-2.28)*q,hy+(y-2.20)*q,z*q,w*q,a*q,c*q) for x,y,z,w,a,c in P]
    B.tube([(1.95,2.02,0,.44,.62,.58),(2.30,2.22,0,.40,.56,.52)],k=.20,part="trup",bones=["spine2","neck1"],soft=.10)
    B.tube(H([(2.22,2.18,0,.36,.48,.44),(2.52,2.22,0,.41,.50,.44),(2.78,2.16,0,.39,.48,.44),(2.96,2.08,0,.32,.44,.42),(3.06,1.98,0,.25,.34,.38)]),k=.12,n=2.2,seg=40,part="head",bones=["neck1","head"],soft=.06)
    vr=.80 if mali else 1.; B.tube(H([(2.24,2.36,0,.24,.38*vr,.30),(2.46,2.56,0,.29,.48*vr,.30),(2.68,2.60,0,.27,.47*vr,.34),(2.86,2.42,0,.24,.38*vr,.34),(2.98,2.20,0,.22,.30*vr,.30)]),k=.16,n=2.1,seg=36,part="head",bones=["neck1","head"],soft=.06)
    # jagodice i korijeni kljova
    B.tube(H([(2.72,2.10,.22,.16,.18,.20),(3.02,1.92,.20,.13,.14,.14),(3.16,1.76,.215,.105,.105,.105)]),k=.07,mirror=True,part="head",bones=["head"],soft=.04)
    e=(hx+(2.84-2.28)*q,hy+(2.24-2.20)*q,.375*q); B.ball((e[0],e[1],e[2]+.01),(.085,.065,.04),k=.05,cut=True,mirror=True)
    # surla
    T=[f"surla{i}" for i in range(1,7)]; S0=[(2.98,2.16,.25,.26,.26),(3.20,1.88,.20,.20,.20),(3.32,1.50,.160,.165,.165),(3.35,1.12,.128,.13,.135),(3.32,.76,.100,.105,.105),(3.28,.44,.080,.082,.085),(3.34,.20,.064,.064,.066),(3.46,.13,.050,.050,.045)]
    if mali: S0=[(2.98,2.16,.25,.26,.26),(3.16,1.94,.20,.20,.20),(3.27,1.68,.165,.165,.165),(3.31,1.42,.135,.135,.135),(3.30,1.18,.112,.11,.11),(3.27,.98,.092,.092,.092),(3.30,.82,.074,.074,.074),(3.38,.77,.056,.056,.052)]
    SP=H([(x,y,0,w,a,c) for x,y,w,a,c in S0]); B.tube(SP,k=.06,up=UP,seg=70,part="surla",bones=["head"]+T,soft=.03); x,y=SP[-1][:2]; B.tube([(x-.01,y+.02,0,.030*q,.02,.02),(x+.05*q,y+.06*q,0,.014*q,.012,.012)],k=.02,part="surla",bones=[T[-1]])
    # uši: male, priljubljene uz glavu
    B.tube(H([(2.44,2.50,.38,.09,.022,.022),(2.37,2.38,.455,.13,.020,.020),(2.33,2.22,.475,.12,.018,.018),(2.35,2.06,.455,.055,.014,.014)]),k=.03,up=(0,.25,1),mirror=True,part="uho",bones=["head","uho#"],soft=.03)
    B.tube([(-.98,1.86,0,.075,.075,.075),(-1.16,1.66,0,.052,.05,.05),(-1.22,1.38,0,.038,.038,.038),(-1.22,1.16,0,.030,.03,.03)],k=.06,part="rep",bones=["pelvis","tail1","tail2"],soft=.04)
    v=.86 if mali else 1.
    noge(B,[(-.50,1.60,.34,.26*v,.44,.40),(-.42,1.20,.40,.235*v,.30,.30),(-.36,.90,.41,.185*v,.20,.215),(-.42,.52,.41,.158*v,.165,.18),(-.40,.20,.41,.170*v,.19,.19),(-.385,.04,.41,.190*v,.22,.205)],[(1.62,1.66,.38,.22*v,.40,.40),(1.58,1.26,.44,.205*v,.26,.26),(1.52,.94,.44,.170*v,.185,.19),(1.56,.52,.43,.152*v,.16,.165),(1.58,.20,.43,.168*v,.19,.18),(1.595,.04,.43,.188*v,.22,.20)],2,2)
    J=Clay(); J.tube(H([(2.56,2.02,0,.24,.14,.20),(2.80,1.84,0,.19,.10,.14),(3.00,1.70,0,.11,.075,.09),(3.10,1.66,0,.05,.045,.05)]),k=.05,part="jaw",bones=["jaw"])
    parts={"koza":(B,.030 if not mali else .028,tris,lambda p,n:.010*fbm(p*3.2,3,3)+.006*np.sin(p[:,1]*52+2*noise(p*3,1))*smooth(3.0,3.15,p[:,0])*smooth(2.1,1.9,p[:,1])),"celjust":(J,.018,700,None)}
    if not mali:
        K=Clay(); K.tube([(3.06,1.92,.205,.082,.082,.082),(3.20,1.62,.245,.084,.084,.084),(3.36,1.22,.36,.083,.083,.083),(3.64,.88,.54,.080,.080,.080),(4.06,.74,.69,.074,.074,.074),(4.50,.88,.70,.065,.065,.065),(4.82,1.24,.56,.052,.052,.052),(4.92,1.64,.36,.036,.036,.036),(4.84,1.92,.20,.012,.012,.012)],k=.004,seg=90,mirror=True,part="kljova",bones=["head"]); parts["kljove"]=(K,.015,3000,None)
    b={"pelvis":((-.5,1.65,0),(.2,1.66,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(.2,1.66,0),(1.0,1.75,0),(1.85,1.98,0),(hx,hy,0),(hx+.8*q,hy-.1*q,0)],"pelvis"); chain(b,p,["tail1","tail2"],[(-.98,1.84,0),(-1.18,1.58,0),(-1.22,1.16,0)],"pelvis"); j0,j1=H([(2.52,2.08,0,0,0,0),(3.06,1.68,0,0,0,0)]); b["jaw"]=(j0[:3],j1[:3]); p["jaw"]="head"; chain(b,p,T,[r[:3] for r in SP[1:]],"head"); b[T[0]]=(SP[1][:3],SP[2][:3])
    u0,u1=H([(2.44,2.48,.385,0,0,0),(2.35,2.10,.46,0,0,0)])
    for sd,z in (("R",1),("L",-1)): b["uho"+sd]=((u0[0],u0[1],u0[2]*z),(u1[0],u1[1],u1[2]*z)); p["uho"+sd]="head"
    quad_bones(b,p,[(-.46,1.58,.38),(-.355,.92,.41),(-.41,.20,.41),(-.20,.04,.41)],[(1.62,1.58,.42),(1.51,.96,.44),(1.575,.20,.43),(1.79,.04,.43)],"spine2")
    SV,SR,TA=("#4b3223","#77533a","#2a1b12") if not mali else ("#6b4a30","#9a7149","#43301f")
    def paint(nm,cl,v,n):
        if nm=="kljove": c=np.tile(hexc("#e9dcbc"),(len(v),1)); c=mix(c,hexc("#b89a68"),smooth(.1,.7,fbm(v*[2,2,2],3,3))*.45); c=mix(c,hexc("#8c6f45"),smooth(3.34,3.12,v[:,0])*.6); return c,.34
        c=np.tile(hexc(SV),(len(v),1)); c=mix(c,hexc(SR),smooth(-.2,.9,n[:,1]+.5*fbm(v*1.6,3,5))*.75); c=mix(c,hexc(TA),smooth(1.35,.75,v[:,1]+.25*fbm(v*2,2,8))*.55); c=mix(c,hexc(SR),smooth(2.75,3.15,v[:,1])*.5*(v[:,0]>2.2)); r=.9
        if nm=="koza":
            su=cl.tagw("part","surla",.03)*smooth(2.0,1.55,v[:,1]); c=mix(c,hexc("#7a6350"),su*.7); c=mix(c,hexc("#8f7c66"),cl.tagw("part","nokti",.006)*.95); c=mix(c,hexc("#4a382c"),smooth(.075,.035,np.hypot(v[:,0]-e[0],v[:,1]-e[1]))*(np.abs(v[:,2])>.2)*.8)
        return c*(1+.12*fbm(v*7,2,7))[:,None],r
    def duz(v,n,cl):
        x,y=v[:,0],v[:,1]; su=cl.tagw("part","surla",.03); l=.16+.05*smooth(1.4,2.6,y); tr=(x>-1.)*(x<2.5); l=l+tr*smooth(1.75,1.15,y)*smooth(.55,.95,y)*(.42 if not mali else .20); l=l+.20*smooth(2.95,3.15,y)*(x>2.3)*(not mali)  # suknja i čuperak na tjemenu
        l=l*(1-.35*smooth(.9,.4,y)); l=np.where(su>.4,.085*smooth(.55,1.1,y),l); l=l*smooth(.10,.26,y)*(1-cl.tagw("part","nokti",.01)); l=l*smooth(.10,.20,np.hypot(x-e[0],(y-e[1])*.8-.05)+(np.abs(v[:,2])<.2)); return l*(.72 if mali else 1.)*(1-.45*cl.tagw("part","uho",.02))
    def duzJ(v,n,cl): return np.where(v[:,1]<2.0,.24*(1 if not mali else .55),.0)*(v[:,0]<hx+.68*q)
    kr=[("koza",5200 if not mali else 3600,dict(duljina=duz,sirina=lambda P:np.full(len(P),.062),uv=3,dize=.20,sj=3)),("celjust",260,dict(duljina=duzJ,sirina=lambda P:np.full(len(P),.05),sj=5))]
    napravi(name,s,parts,b,p,paint,E(e[0]-.002,e[1]+.002,e[2]-.018,.046*q,"#6b3d18"),kr)
    return b
def bizon():
    """stepski bizon: visok oko 1,9 m u grebenu, rogovi puno duži nego u današnjih bizona"""
    B=Clay()
    B.tube([(-1.02,1.22,0,.16,.20,.24),(-.78,1.24,0,.33,.30,.38),(-.30,1.20,0,.40,.36,.42),(.25,1.18,0,.44,.48,.44),(.75,1.20,0,.44,.68,.48),(1.08,1.26,0,.38,.66,.46),(1.36,1.30,0,.29,.42,.40)],k=.14,seg=70,part="trup",bones=["pelvis","spine1","spine2"],soft=.08)
    B.tube([(1.15,1.28,0,.30,.44,.42),(1.45,1.20,0,.25,.30,.36),(1.66,1.14,0,.20,.22,.28)],k=.12,part="trup",bones=["spine2","neck1","head"],soft=.07)
    hx,hy=1.66,1.16; T=lambda P:[(x,y,z,w,a,c) for x,y,z,w,a,c in P]
    B.tube([(1.62,1.24,0,.21,.17,.22),(1.79,1.18,0,.220,.15,.22),(1.93,1.05,0,.175,.135,.18),(2.03,.92,0,.140,.115,.14),(2.10,.82,0,.128,.09,.11),(2.135,.77,0,.095,.062,.075)],k=.05,n=2.3,seg=40,part="head",bones=["head"],soft=.05)
    B.tube([(1.68,1.36,.15,.075,.075,.075),(1.66,1.36,.30,.072,.072,.072),(1.655,1.37,.46,.064,.064,.064),(1.66,1.45,.64,.052,.052,.052),(1.665,1.62,.755,.036,.036,.036),(1.655,1.78,.765,.016,.016,.016),(1.645,1.85,.75,.004,.004,.004)],k=.02,up=UP,seg=60,mirror=True,part="rog",bones=["head"],soft=.03)
    B.tube([(1.62,1.25,.20,.030,.045,.04),(1.575,1.21,.32,.018,.045,.045),(1.55,1.18,.41,.008,.014,.014)],k=.02,up=UP,mirror=True,part="uho",bones=["head"],soft=.02)
    e=(1.875,1.135,.185); B.ball(e,(.032,.030,.02),k=.02,cut=True,mirror=True); B.ball((2.125,.825,.066),(.022,.018,.02),k=.012,cut=True,mirror=True)
    B.tube([(-1.08,1.32,0,.045,.045,.045),(-1.18,1.08,0,.026,.026,.026),(-1.20,.82,0,.018,.018,.018),(-1.20,.62,0,.030,.03,.03),(-1.20,.48,0,.006,.006,.006)],k=.03,part="rep",bones=["pelvis","tail1","tail2"],soft=.03)
    noge(B,[(-.62,1.20,.20,.16,.30,.28),(-.56,.88,.24,.12,.19,.19),(-.50,.66,.235,.090,.115,.125),(-.60,.46,.225,.066,.070,.082),(-.66,.34,.22,.060,.062,.068),(-.63,.14,.22,.055,.058,.058),(-.615,.06,.22,.066,.070,.058)],[(.92,1.12,.23,.14,.25,.25),(.90,.84,.25,.11,.16,.16),(.86,.62,.24,.092,.105,.11),(.90,.40,.225,.070,.074,.076),(.915,.30,.22,.063,.065,.064),(.92,.13,.22,.057,.060,.056),(.93,.06,.22,.068,.070,.058)],2,2,nokti=0,papak=1.0)
    J=Clay(); J.tube([(1.74,1.02,0,.12,.06,.09),(1.90,.89,0,.100,.045,.07),(2.01,.78,0,.085,.035,.05),(2.07,.72,0,.05,.025,.03)],k=.03,part="jaw",bones=["jaw"])
    b={"pelvis":((-.6,1.22,0),(-.1,1.2,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(-.1,1.2,0),(.45,1.2,0),(1.15,1.28,0),(hx,hy,0),(2.14,.78,0)],"pelvis"); chain(b,p,["tail1","tail2"],[(-1.06,1.34,0),(-1.2,.95,0),(-1.2,.48,0)],"pelvis"); b["jaw"]=((1.74,1.04,0),(2.07,.72,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.62,1.16,.21),(-.50,.68,.235),(-.63,.14,.22),(-.50,.02,.22)],[(.92,1.06,.23),(.855,.62,.24),(.92,.13,.22),(1.05,.02,.22)],"spine2")
    def paint(nm,cl,v,n):
        x,y=v[:,0],v[:,1]; c=np.tile(hexc("#5c3c24"),(len(v),1)); gr=smooth(.05,.95,x+.22*fbm(v*3,3,4)); c=mix(c,hexc("#8a6038"),(1-gr)*smooth(-.3,.8,n[:,1]+.5*fbm(v*2,3,5))*.85); c=mix(c,hexc("#2b1a10"),gr*smooth(1.62,1.0,y+.2*fbm(v*3,2,8))*.85); c=mix(c,hexc("#241710"),smooth(.62,.35,y)*.7); c=mix(c,hexc("#a87a45"),smooth(1.55,1.8,y)*smooth(.3,.8,x)*(x<1.35)*.5); r=.9
        if nm=="koza":
            rg=cl.tagw("part","rog",.02); c=mix(c,hexc("#3a322b"),rg); c=mix(c,hexc("#8c7c66"),rg*smooth(.25,.45,np.abs(v[:,2]))*smooth(.72,.55,np.abs(v[:,2]))*.6); c=mix(c,hexc("#17110d"),np.maximum(smooth(2.045,2.10,x+.3*(.8-y)),cl.tagw("part","nokti",.008))); r=np.where(rg>.5,.42,np.where(x+.3*(.8-y)>2.09,.45,.9))
        return c*(1+.12*fbm(v*7,2,7))[:,None],r
    def duz(v,n,cl):
        x,y=v[:,0],v[:,1]; gr=smooth(.25,.85,x); l=.045+.035*(1-gr)*smooth(1.0,1.4,y)*0+gr*.075; l=l+gr*smooth(1.15,.80,y)*smooth(.50,.72,y)*(x<1.35)*.22; l=l+.10*smooth(1.3,1.42,y)*smooth(1.50,1.62,x)*(x<1.86)  # griva i čuperak među rogovima
        l=l+.20*smooth(1.0,.8,y)*smooth(1.66,1.74,x)*smooth(2.0,1.92,x)*(y>.6); l=l*(1-.45*smooth(.62,.35,y)); l=np.where((x<-1.12)*(y<.70),.16,l); l=l*smooth(.12,.20,y)*(1-cl.tagw("part","rog",.02))*(1-cl.tagw("part","nokti",.01)); l=l*smooth(2.00,1.88,x); return l*smooth(.035,.08,np.hypot(x-e[0],y-e[1])+(np.abs(v[:,2])<.10))
    def duzJ(v,n,cl): return .24*smooth(2.03,1.93,v[:,0])
    napravi("bizon",1.0,{"koza":(B,.020,13500,lambda p,n:.008*fbm(p*5,3,3)*(p[:,0]>.2)),"celjust":(J,.012,600,None)},b,p,paint,E(e[0]-.001,e[1]+.001,e[2]-.010,.026,"#3a1f0e"),[("koza",4600,dict(duljina=duz,sirina=lambda P:.030+.016*smooth(.3,.9,P[:,0]),smjer=(-.45,-1.,0),dize=.20,sj=4)),("celjust",240,dict(duljina=duzJ,sirina=lambda P:np.full(len(P),.034),sj=6))])
def homoterij():
    """sabljozuba mačka Homotherium: 1,1 m u ramenu, duge prednje noge, dug vrat, kratak rep; očnjaci skriveni pod usnom"""
    B=Clay()
    B.tube([(-.74,.80,0,.085,.10,.12),(-.56,.80,0,.135,.125,.15),(-.25,.79,0,.150,.135,.170),(.05,.80,0,.165,.150,.205),(.32,.84,0,.180,.185,.235),(.52,.88,0,.145,.195,.205),(.68,.93,0,.110,.140,.155)],k=.06,seg=64,part="trup",bones=["pelvis","spine1","spine2"],soft=.05)
    B.tube([(.52,.93,0,.140,.160,.185),(.74,1.04,0,.118,.122,.145),(.93,1.15,0,.104,.096,.115)],k=.06,part="trup",bones=["spine2","neck1","head"],soft=.05)
    G1=1.16; gx=lambda x:x if x<1.10 else 1.10+(x-1.10)*.74; gt=lambda *c:(.93+(gx(c[0])-.93)*G1,1.155+(c[1]-1.155)*G1,c[2]*G1); gr=lambda *c:tuple(x*G1 for x in c); gl=lambda P:[(*gt(*q[:3]),*gr(*q[3:])) for q in P]
    B.tube(gl([(.90,1.170,0,.098,.092,.095),(1.00,1.195,0,.108,.088,.092),(1.085,1.182,0,.100,.068,.080),(1.155,1.158,0,.078,.052,.068),(1.210,1.142,0,.064,.044,.056),(1.243,1.132,0,.046,.030,.038)]),k=.03,n=2.2,seg=40,part="head",bones=["head"],soft=.03)
    B.ball(gt(1.035,1.140,.082),gr(.060,.046,.030),k=.035,mirror=True,part="head",bones=["head"]); B.ball(gt(1.196,1.116,.036),gr(.044,.036,.030),k=.018,mirror=True,part="njuska",bones=["head"]); B.ball(gt(1.120,1.222,.052),gr(.040,.016,.020),k=.018,mirror=True,part="head",bones=["head"])
    B.ball((.962,1.288,.096),(.013,.047,.044),k=.012,mirror=True,part="uho",bones=["head"],soft=.01); B.ball((.985,1.293,.101),(.012,.033,.031),k=.006,cut=True,mirror=True)
    e=gt(1.120,1.192,.070); B.ball(e,(.030,.021,.016),k=.012,cut=True,mirror=True); B.ball(gt(1.256,1.140,.015),gr(.007,.006,.006),k=.004,cut=True,mirror=True)
    B.tube([(-.78,.84,0,.040,.040,.040),(-.92,.79,0,.030,.030,.030),(-1.04,.70,0,.026,.026,.026),(-1.10,.62,0,.012,.012,.012)],k=.03,part="rep",bones=["pelvis","tail1","tail2"],soft=.03)
    noge(B,[(-.58,.78,.085,.095,.17,.15),(-.52,.58,.120,.085,.125,.115),(-.45,.43,.120,.058,.075,.075),(-.56,.30,.113,.038,.042,.050),(-.64,.205,.110,.034,.035,.040),(-.625,.10,.110,.034,.036,.036),(-.60,.045,.110,.050,.056,.042)],[(.46,.84,.115,.085,.16,.15),(.42,.64,.140,.076,.108,.105),(.36,.47,.140,.060,.072,.072),(.40,.30,.135,.047,.050,.052),(.43,.16,.130,.041,.042,.042),(.44,.09,.130,.045,.048,.042),(.46,.045,.130,.060,.066,.046)],2,2,nokti=0)
    for bx,bz,bn,k in ((-.60,.110,"foot#",1.15),(.46,.130,"hand#",1.35)):
        for dz,dx in ((-.030,.0),(-.011,.016),(.011,.016),(.030,.0)): B.tube([(bx+.02,.044,bz+dz*k,.017,.026,.026),(bx+.068*k+dx,.030,bz+dz*1.1*k,.0165,.024,.024),(bx+.090*k+dx,.022,bz+dz*1.1*k,.010,.014,.014)],k=.008,mirror=True,part="sapa",bones=[bn])
    J=Clay(); J.tube(gl([(1.00,1.118,0,.074,.034,.050),(1.10,1.094,0,.062,.030,.046),(1.175,1.080,0,.048,.028,.048),(1.222,1.078,0,.032,.024,.042)]),k=.02,n=2.3,part="jaw",bones=["jaw"])
    G=Clay(); G.tube(gl([(1.196,1.118,.033,.0085,.014,.014),(1.192,1.072,.035,.0065,.0115,.0115),(1.181,1.034,.035,.0015,.003,.003)]),k=.001,seg=14,up=UP,mirror=True,bones=["head"]); G.tube(gl([(1.208,1.078,.020,.006,.007,.007),(1.213,1.100,.021,.001,.002,.002)]),k=.001,seg=5,up=UP,mirror=True,bones=["jaw"])
    for x in (1.222,1.232): G.tube(gl([(x,1.108,.012,.005,.005,.005),(x+.002,1.094,.012,.001,.002,.002)]),k=.001,seg=4,up=UP,mirror=True,bones=["head"])
    Z=Clay(); Z.tube(gl([(1.02,1.112,0,.034,.008,.008),(1.12,1.096,0,.032,.008,.008),(1.195,1.084,0,.022,.006,.006)]),k=.006,part="jezik",bones=["jaw"])
    b={"pelvis":((-.58,.80,0),(-.2,.79,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(-.2,.79,0),(.12,.82,0),(.60,.95,0),(.92,1.16,0),gt(1.245,1.13,0)],"pelvis"); chain(b,p,["tail1","tail2"],[(-.77,.84,0),(-.94,.78,0),(-1.10,.62,0)],"pelvis"); b["jaw"]=(gt(1.00,1.122,0),gt(1.222,1.068,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.57,.75,.095),(-.445,.435,.115),(-.625,.095,.108),(-.50,.02,.108)],[(.45,.78,.115),(.36,.475,.135),(.44,.085,.125),(.56,.02,.125)],"spine2")
    def paint(nm,cl,v,n):
        x,y=v[:,0],v[:,1]
        if nm=="zubi": return hexc("#efe4c8"),.3
        if nm=="jezik": return hexc("#b0545a"),.4
        X=.93+(x-.93)/G1; X=np.where(X<1.10,X,1.10+(X-1.10)/.74); Y=1.155+(y-1.155)/G1; c=np.tile(hexc("#7a5a3a"),(len(v),1)); c=mix(c,hexc("#553c26"),smooth(-.1,.8,n[:,1]+.4*fbm(v*5,3,5))*.85); c=mix(c,hexc("#c2a67c"),smooth(.15,.85,-n[:,1]+.1*fbm(v*6,2,9))*.8); c=mix(c,hexc("#4a3422"),smooth(.15,.55,fbm(v*[9,7,9],2,12))*.30*(y>.35)); r=.9
        c=mix(c,hexc("#d9c39a"),smooth(1.145,1.11,Y)*(X>.98)*.8*(nm=="koza")); c=mix(c,hexc("#d2bb92"),cl.tagw("part","njuska",.010)*.7) if nm=="koza" else mix(mix(c,hexc("#cbb185"),np.full(len(v),.75)),hexc("#2a1a14"),smooth(1.098,1.108,Y)*smooth(1.02,1.06,X)*.9)
        if nm=="koza":
            c=mix(c,hexc("#2a1a14"),smooth(1.240,1.254,X)*smooth(1.122,1.134,Y)*(np.abs(v[:,2])<.03)); c=mix(c,hexc("#2b1d14"),smooth(.046,.030,np.hypot(x-e[0],(y-e[1])*1.2))*(np.abs(v[:,2])>.045)*.85); c=mix(c,hexc("#2f2016"),cl.tagw("part","uho",.005)*smooth(1.30,1.34,y)*.5); c=mix(c,hexc("#3a2a1c"),smooth(-1.0,-1.07,x)*.8); r=np.where((X>1.248)*(Y>1.125),.4,.9)
        return c*(1+.10*fbm(v*14,2,7))[:,None],r
    def duz(v,n,cl):
        x,y=v[:,0],v[:,1]; l=.032+.018*smooth(.9,.7,y)*(x<.7)*(y>.5)+.030*smooth(.45,.62,x)*smooth(.98,.86,x); l=l*(1-.5*smooth(.5,.25,y)); l=np.where(x>.95,.013*smooth(1.24,1.10,x)+.040*smooth(1.17,1.11,y)*smooth(1.10,.98,x),l); l=np.where(x<-.95,.040,l); return l*smooth(.05,.10,y)*smooth(.032,.06,np.hypot(x-e[0],y-e[1])+(np.abs(v[:,2])<.04))*(1-.6*cl.tagw("part","uho",.006))
    napravi("homoterij",1.0,{"koza":(B,.0088,13500,None),"celjust":(J,.0055,700,None),"zubi":(G,.0024,900,None),"jezik":(Z,.005,200,None)},b,p,paint,E(e[0]-.001,e[1],e[2]-.009,.0205,"#c99326",look=(.95,.05)),[("koza",4200,dict(duljina=duz,sirina=lambda P:np.full(len(P),.016),smjer=(-.9,-.75,0),dize=.16,sj=8))])
def mamut(): slon("mamut",1.0)
def mamutic(): slon("mamutic",.40,True,11000)
if __name__=="__main__":
    for n in sys.argv[1:] or ["mamut","mamutic","bizon","homoterij"]: globals()[n]()
