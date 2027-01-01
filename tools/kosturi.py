"""Cijeli kosturi za Veliko iskapanje: python kosturi.py [protoceratops|parasaurolophus|sve]  ->  ../site/models/kostur-<ime>.glb
Zglobovi i stav isti su kao u vrste.py, pa kostur točno pristaje u živu životinju.
Uz MINI=1 nastaje lagana inačica (kostur-mini-<ime>.glb) za malog pratitelja.
Svaki dio zove se jednako u svakom kosturu, a zglobovi za namještanje poze zapisani su u ../site/js/kosturi-zglobovi.js."""
from skeleton import *
import kosti_krajeva as KK, json, os
MINI=bool(os.environ.get("MINI")); _part=part
def part(n,cl,h,tr,**k): return _part(n,cl,h*1.45,max(240,int(tr*.13)),**k) if MINI else _part(n,cl,h,tr,**k)
KK.fin=lambda nm,cl,*a,**k: cl                      # trebamo glinu, a ne gotovu mrežu
def prenesi(cl,f,o):
    """umanji ili uvećaj glinu pa je pomakni"""
    o=np.array(o,float)
    cl.seg=[[*(np.array(s[0:3])*f+o),*(np.array(s[3:6])*f+o),*(np.array(s[6:12])*f),*s[12:18],s[18]*f] for s in cl.seg]
    cl.box=[[*(np.array(b[:3])*f+o),*(np.array(b[3:])*f+o)] for b in cl.box]; cl.par=[[p[0]*f,p[1],p[2]] for p in cl.par]; return cl
def izdvoji(cl,ids):
    """nova glina samo od zadanih cijevi"""
    N=Clay()
    for i in ids:
        a,b=cl.rng[i]; n=len(N.seg); N.seg+=cl.seg[a:b]; N.rng.append((n,len(N.seg))); N.box.append(cl.box[i]); N.par.append(cl.par[i]); N.meta.append(cl.meta[i])
    return N
def kralj(B,p,t,s,sp,tp,rake=.25,chev=0):
    """kralježak s tankim, pločastim izdankom: širok sprijeda prema natrag, uzak s boka na bok"""
    t=np.array(t,float);t/=np.linalg.norm(t); u=np.array([-t[1],t[0],0]); p=np.array(p,float); l=s*1.02; P=lambda a,b,c,*r:(*(p+t*a+u*b+np.array([0,0,1.])*c),*r)
    B.tube([P(-l,0,0,s,s,s),P(-l*.5,0,0,s*.8,s*.82,s*.8),P(0,0,0,s*.7,s*.74,s*.7),P(l*.5,0,0,s*.8,s*.82,s*.8),P(l,0,0,s,s,s)],k=s*.1,seg=8,up=tuple(u))
    if sp>0: B.tube([P(0,s*.6,0,s*.5,s*.66,s*.66),P(-l*rake*.4,s*1.25,0,s*.26,s*.60,s*.60),P(-l*rake,s+sp*.6,0,s*.11,s*.62,s*.62),P(-l*rake*1.6,s+sp,0,s*.15,s*.66,s*.60)],k=s*.18,up=tuple(t))
    for q in (1,-1):
        if tp>0: B.tube([P(0,s*.95,0,s*.22,s*.3,s*.3),P(-l*.1,s*1.12,q*tp*.6,s*.11,s*.3,s*.26),P(-l*.25,s*1.16,q*tp,s*.08,s*.2,s*.18)],k=s*.15,up=tuple(t))
    if chev>0: B.tube([P(-l,-s*.95,0,s*.20,s*.2,s*.2),P(-l*1.15,-s-chev*.5,0,s*.08,s*.28,s*.28),P(-l*1.5,-s-chev,0,s*.05,s*.36,s*.36)],k=s*.08,up=tuple(t))
def kraljesnica(K,pts,n,a,b,s,sp,tp,rake=.2,chev=None):
    """n kralježaka po crti pts; s,sp,tp,chev su funkcije udjela 0..1 duž cijele crte"""
    Q,t=run([p[0] for p in pts],[p[1] for p in pts],n,a,b)
    for i,(p,d) in enumerate(zip(Q,t)):
        u=a+(b-a)*i/max(1,n-1); kralj(K,(*p,0),(*d,0),s(u),sp(u),tp(u),rake=rake,chev=chev(u) if chev else 0)
    return Q
I=lambda xs,ys: (lambda u: float(np.interp(u,xs,ys)))
def prsti(H,o,smjer,L,r,n,kopito=.9,y0=.16,s=1,pad=.03):
    """jedan prst: n članaka od točke o u smjeru (stupnjevi) s kopitom ili kandžom na kraju"""
    c,q=np.cos(np.radians(smjer)),np.sin(np.radians(smjer)); l=L/n
    for j in range(n):
        x0,x1=.01+l*j,l*(j+1)-.012; a=r*(1-.10*j); y=y0-(y0-pad)*j/n; y1=y0-(y0-pad)*(j+.8)/n; last=j==n-1
        if last: H.tube(Z([(o[0]+x0*c,y,o[1]+x0*q,a,a,a),(o[0]+(x0+x1)/2*c,(y+y1)/2,o[1]+(x0+x1)/2*q,a*kopito*1.15,a*.72,a*.72),(o[0]+x1*c,y1,o[1]+x1*q,a*kopito*.8,a*.34,a*.34)],s),k=r*.12)
        else: H.tube(Z([(o[0]+x0*c,y,o[1]+x0*q,a,a*.95,a*.95),(o[0]+(x0+x1)/2*c,(y+y1)/2-.004,o[1]+(x0+x1)/2*q,a*.72,a*.70,a*.70),(o[0]+x1*c,y1,o[1]+x1*q,a*.95,a*.88,a*.88)],s),k=r*.15)
def kost(C,A,B,r,glava=1.5,peta=1.4,sred=.62,s=1,luk=.0,k=.03,ploh=.86):
    """duga kost od zgloba A do zgloba B: zadebljani krajevi, tanja sredina, blagi luk"""
    A,B=np.array(A,float),np.array(B,float); P=lambda t,f,d=0:(*(A+(B-A)*t+np.array([d,0,0])),r*f*ploh,r*f,r*f)
    C.tube(Z([P(0,glava),P(.13,glava*.80,luk*.3),P(.32,sred*1.12,luk*.8),P(.52,sred,luk),P(.74,sred*1.12,luk*.7),P(.90,peta*.86,luk*.2),P(1,peta)],s),k=k,up=(1,0,0))
def spremi(nm,out,s,zgl):
    ms=[m for _,g in out for m in g]
    for m in ms: m["v"]=m["v"]*s
    ao(ms,40)
    for m in ms: m["c"][:,:3]*=(.35+.65*m["ao"])[:,None]
    al=[]
    for n,g in out:
        F=[];o=0
        for m in g: F.append(m["f"]+o);o+=len(m["v"])
        al.append(dict(name=n,v=np.concatenate([m["v"] for m in g]),n=np.concatenate([m["n"] for m in g]),f=np.concatenate(F),c=np.concatenate([m["c"] for m in g])))
    iz=f"../site/models/kostur-{'mini-' if MINI else ''}{nm}.glb"; recenter(al); print(nm,glb(iz,al),"trokuta",len(al),"dijelova",os.path.getsize(iz)//1024,"kB")
    if MINI: return
    f="../site/js/kosturi-zglobovi.js"; D={}
    if os.path.exists(f): D=json.loads(open(f).read().split("=",1)[1].rstrip(";\n"))
    D[nm]={k:[round(float(x)*s,4) for x in v] for k,v in zgl.items()}
    open(f,"w").write("// zglobovi kostura (x naprijed, y gore, z udesno, u metrima); piše ih tools/kosturi.py\nexport const ZGLOB="+json.dumps(D,separators=(",",":"))+";\n")
def boja(base,dark,lite="#e6dabd"):
    def f(cl,F=4.):
        v=cl.v; c=np.tile(hexc(base),(len(v),1)); c=mix(c,hexc(lite),smooth(.1,.7,fbm(v*F,4,2))); c=mix(c,hexc(dark),smooth(.15,.75,fbm(v*F*.7+9,4,5))*.55); return c*(1+.12*fbm(v*F*7,2,8))[:,None]
    return f

# ------------------------------------------------------------------ Protoceratops, oko 2 m
def protoceratops():
    s=.235; w=.72; k=1.32; C=np.array([3.4,1.85,0]); pb=boja("#d8c6a0","#a5825a","#efe4c6"); P=lambda n,cl,h,tr,f=1.1:part(n,cl,h,tr,rough=.62,paint=lambda c:pb(c,f)); out=[]
    # lubanja: ista kao fosil iz Gobija, na mjestu glave žive životinje
    S=KK.rogati("x",nos=0,ovr=.80,kuke=0,uski=.92,visok=1.05); n0=len(S.rng); rub=[]
    for a in np.linspace(-82,82,19):
        r=np.radians(a); d=np.array([-.62*np.cos(r)-.06,.62*np.cos(r),np.sin(r)*.86]); rub.append((*(np.array([-.20,.24,np.sin(r)*.20])+d*(.62+.06*np.cos(2*r))*.80*.97),.030,.060,.060))
    S.tube(rub,k=.03,up=(.7,.7,0),seg=54); S.tube([(-.24,.36,0,.045,.05,.05),(-.50,.60,0,.040,.05,.05),(-.66,.75,0,.045,.05,.05)],k=.03,up=(.7,.7,0)); f=1.36*k; o=C+(np.array([3.3+.25*1.36,1.92-.12*1.36,0])-C)*k; prenesi(S,f,o); n=len(S.rng); cel=[n0-4,n0-3,n0-2,n0-1]
    out.append(("glava",[P("glava",izdvoji(S,[i for i in range(n) if i not in cel]),.030,9000)])); J=izdvoji(S,cel); J.tube([(4.30,.98,0,.10,.10,.10),(4.62,.97,0,.06,.11,.09),(4.78,1.10,0,.02,.05,.05)],k=.05); out.append(("celjust",[P("celjust",J,.026,3200)]))
    # vrat: prva tri kralješka srasla su u jedan, jer nose golemu glavu
    N=Clay(); nk=[(2.50,2.20),(2.80,2.24),(3.12,2.12),(3.42,1.98)]; kraljesnica(N,nk,7,0,1,I([0,1],[.115,.125]),I([0,.6,1],[.28,.20,.30]),I([0,1],[.24,.16]),rake=.15); N.tube([(3.14,2.11,0,.13,.15,.13),(3.42,1.98,0,.12,.14,.12)],k=.05); out.append(("vrat",[P("vrat",N,.026,5200)]))
    le=[(-.05,2.34),(.6,2.40),(1.4,2.36),(2.1,2.26),(2.50,2.20)]; D=Clay(); Q=kraljesnica(D,le,12,.02,.97,I([0,1],[.135,.118]),I([0,.5,1],[.36,.32,.27]),I([0,1],[.30,.28]),rake=.25); out.append(("leda",[P("leda",D,.027,8000)]))
    R=Clay()
    for i,p in enumerate(Q):
        u=i/11; x,y=p[0],p[1]+.06; l=np.interp(u,[0,.15,.5,.8,1],[.55,.95,1.35,1.25,.85]); wd=np.interp(u,[0,.2,.55,.85,1],[.50,.64,.70,.56,.40])
        R.tube([(x,y,.14,.028,.045,.045),(x-.03,y-.02,wd*.60,.028,.052,.052),(x-.05,y-l*.30,wd*1.0,.026,.055,.055),(x-.02,y-l*.68,wd*.98,.024,.05,.05),(x+.10,y-l*1.02,wd*.62,.018,.036,.036)],k=.03,up=(1,0,0),mirror=True)
    R.tube([(1.55,1.16,.16,.10,.03,.03),(1.9,1.14,.15,.12,.03,.03),(2.25,1.24,.12,.08,.03,.03)],k=.04,mirror=True); out.append(("rebra",[P("rebra",R,.027,9000)]))
    # zdjelica: dugačka ravna bočna kost, sjedna kost savijena prema natrag
    V=Clay(); kraljesnica(V,[(-1.05,2.24),(-.5,2.32),(-.05,2.34)],7,0,1,I([0,1],[.125,.14]),I([0,1],[.30,.34]),I([0,1],[.24,.24]),rake=.2)
    V.tube([(-.95,2.28,.24,.030,.13,.15),(-.55,2.36,.27,.034,.17,.24),(-.15,2.36,.30,.036,.17,.26),(.35,2.36,.36,.034,.13,.14),(.72,2.34,.46,.030,.10,.08)],k=.05,mirror=True); V.tube([(-.30,2.02,.32,.08,.12,.12),(-.72,1.74,.24,.045,.075,.075),(-1.12,1.34,.12,.040,.07,.07),(-1.30,.98,.05,.030,.055,.055)],k=.06,up=(1,0,0),mirror=True); V.tube([(-.02,2.02,.34,.07,.10,.10),(.30,1.92,.42,.035,.06,.06),(.55,1.90,.50,.026,.05,.05)],k=.05,mirror=True); V.tube([(-.15,2.02,.18,.14,.10,.10),(-.15,2.02,.55,.14,.10,.10)],k=.03,cut=True,mirror=True); out.append(("zdjelica",[P("zdjelica",V,.027,8000)]))
    # rep: u sredini vrlo visoki izdanci
    t=[(-1.05,2.24),(-1.7,2.10),(-2.5,1.86),(-3.3,1.62),(-4.12,1.42)]; sz=I([0,.5,1],[.118,.072,.018]); sp=I([0,.25,.45,.7,1],[.34,.46,.50,.26,.0]); tp=I([0,.4,.7,1],[.24,.12,.0,0]); ch=I([0,.15,.5,.8,1],[.22,.34,.24,.10,0])
    for nm,a,b,c in (("rep1",.02,.40,10),("rep2",.43,1,18)):
        K=Clay(); kraljesnica(K,t,c,a,b,sz,sp,tp,rake=-.25,chev=ch); out.append((nm,[P(nm,K,.025 if a<.1 else .019,6500)]))
    kuk,kolj,gle=(-.25,1.95,.50*w),(.10,1.02,.57*w),(-.12,.27,.55*w); ram,lak,zap=(2.02,1.62,.60*w),(1.84,.99,.66*w),(2.06,.25,.60*w)
    for q,nm in ((1,"D"),(-1,"L")):
        F=Clay(); kost(F,kuk,kolj,.115,1.15,1.45,.66,q,.05); F.ball((-.25,2.0,.38*w*q),(.11,.11,.12),k=.05); F.tube(Z([(-.33,1.93,.58*w,.05,.10,.10),(-.20,1.62,.60*w,.045,.07,.07)],q),k=.05,up=(1,0,0)); out.append(("bedrena"+nm,[P("bedrena"+nm,F,.022,3200)]))
        G=Clay(); kost(G,(.07,.96,.56*w),gle,.095,1.65,1.25,.66,q,-.03); G.tube(Z([(.02,.94,.68*w,.035,.06,.06),(-.06,.60,.67*w,.026,.035,.035),(-.13,.32,.64*w,.030,.045,.045)],q),k=.02,up=(1,0,0)); out.append(("goljenica"+nm,[P("goljenica"+nm,G,.021,3000)]))
        H=Clay(); H.ball((-.12,.22,.55*w*q),(.10,.06,.13),k=.03)
        for dz,a,l,c in ((-.115,-20,.27,2),(-.04,-6,.38,3),(.04,6,.38,4),(.115,20,.31,5)): z=.55*w+dz; kost(H,(-.11,.20,z),(.08,.10,z+dz*.35),.036,1.15,1.15,.72,q,0,.012); prsti(H,(.10,z+dz*.4),a,l,.046,3 if c>2 else 2,1.0,.085,q,.022)
        out.append(("stopalo"+nm,[P("stopalo"+nm,H,.015,4600)]))
        L=Clay(); L.tube(Z([(1.32,2.34,.50*w,.024,.17,.15),(1.60,2.16,.64*w,.030,.11,.11),(1.88,1.88,.70*w,.045,.10,.10),(2.05,1.66,.68*w,.070,.14,.14),(2.22,1.50,.54*w,.045,.15,.15),(2.28,1.40,.38*w,.03,.10,.10)],q),k=.04); out.append(("lopatica"+nm,[P("lopatica"+nm,L,.020,2600)]))
        A=Clay(); kost(A,ram,lak,.100,1.35,1.35,.68,q,.0); A.tube(Z([(2.10,1.52,.64*w,.035,.07,.07),(2.03,1.26,.67*w,.030,.06,.06)],q),k=.04,up=(1,0,0)); out.append(("nadlaktica"+nm,[P("nadlaktica"+nm,A,.020,2400)]))
        B=Clay(); kost(B,(1.90,.96,.60*w),(2.06,.27,.56*w),.060,1.35,1.25,.75,q); kost(B,(1.80,1.02,.72*w),(2.04,.27,.66*w),.060,1.6,1.0,.68,q); B.tube(Z([(1.72,1.10,.70*w,.04,.05,.05),(1.80,1.0,.70*w,.05,.07,.07)],q),k=.03,up=(1,0,0)); out.append(("podlaktica"+nm,[P("podlaktica"+nm,B,.018,2800)]))
        M=Clay(); M.ball((2.07,.21,.60*w*q),(.07,.045,.13),k=.025)
        for dz,a,l,c in ((-.13,-34,.17,2),(-.065,-14,.24,3),(0,0,.27,3),(.065,14,.20,2),(.125,32,.13,2)): z=.60*w+dz; kost(M,(2.08,.19,z),(2.20,.10,z+dz*.4),.030,1.15,1.15,.75,q,0,.01); prsti(M,(2.215,z+dz*.45),a,l,.038,c,1.0,.08,q,.02)
        out.append(("saka"+nm,[P("saka"+nm,M,.014,4200)]))
    spremi("protoceratops",out,s,dict(kuk=kuk,koljeno=kolj,glezanj=gle,rame=ram,lakat=lak,zapesce=zap,vrat=(2.50,2.20,0),glava=(3.36,2.0,0),celjust=(3.40,1.52,0),rep1=(-1.02,2.24,0),rep2=(-2.3,1.92,0),zdjelica=(-.2,2.2,0),vrh=(4.95,1.2,0)))

# ------------------------------------------------------------------ Parasaurolophus, oko 9,5 m
def parasaurolophus():
    s=1.; pb=boja("#7d6a56","#40352c","#b59f82"); P=lambda n,cl,h,tr,f=1.3:part(n,cl,h,tr,rough=.55,paint=lambda c:pb(c,f)); out=[]
    # lubanja s kljunom i šupljom krijestom
    S=Clay(); S.tube([(3.66,3.16,0,.13,.15,.13),(3.86,3.18,0,.145,.14,.13),(4.08,3.09,0,.105,.14,.09),(4.30,2.98,0,.075,.12,.06),(4.48,2.89,0,.085,.08,.045),(4.60,2.82,0,.115,.035,.04),(4.68,2.775,0,.095,.02,.03)],k=.04)
    S.tube([(4.50,2.95,0,.035,.04,.04),(4.22,3.16,0,.052,.055,.06),(3.95,3.35,0,.062,.085,.085),(3.5,3.63,0,.060,.090,.090),(3.05,3.81,0,.056,.085,.085),(2.68,3.85,0,.046,.072,.072),(2.55,3.84,0,.022,.036,.036)],k=.05)
    S.tube([(3.70,3.06,.13,.030,.075,.075),(3.66,2.94,.135,.028,.05,.05)],k=.04,up=(1,0,0),mirror=True); S.tube([(3.74,2.98,.13,.022,.05,.05),(3.98,2.97,.125,.022,.055,.055),(4.20,2.90,.085,.02,.045,.045)],k=.03,mirror=True)
    S.ball((3.88,3.20,.15),(.072,.062,.10),k=.02,cut=True,mirror=True); S.tube([(3.72,3.20,.16,.06,.035,.06),(3.70,3.08,.16,.06,.025,.05)],k=.015,cut=True,mirror=True,up=(1,0,0)); S.tube([(4.44,2.93,.07,.05,.028,.03),(4.26,3.00,.08,.05,.024,.026)],k=.015,cut=True,mirror=True); S.tube([(3.75,2.92,0,.085,.08,.10),(4.1,2.86,0,.06,.07,.10),(4.4,2.80,0,.05,.04,.08)],k=.03,cut=True)
    for x in np.linspace(3.86,4.30,22): S.tube([(x,2.915-(x-3.86)*.13,.088-(x-3.86)*.07,.008,.011,.011),(x,2.868-(x-3.86)*.13,.088-(x-3.86)*.07,.007,.009,.009)],k=.003,up=(1,0,0),seg=3,mirror=True)
    J=Clay(); J.tube([(3.68,2.93,.125,.022,.06,.06),(3.80,2.86,.115,.024,.07,.07),(4.05,2.81,.085,.024,.055,.055),(4.30,2.765,.055,.022,.042,.042),(4.50,2.745,.07,.030,.022,.026),(4.60,2.735,.045,.04,.016,.018)],k=.03,mirror=True); J.tube([(4.52,2.742,0,.07,.016,.022),(4.63,2.735,0,.06,.012,.014)],k=.03); J.tube([(3.84,2.90,.118,.018,.04,.04),(3.81,2.99,.118,.014,.03,.03)],k=.02,up=(1,0,0),mirror=True)
    for x in np.linspace(3.90,4.28,20): J.tube([(x,2.845-(x-3.9)*.14,.088-(x-3.9)*.07,.008,.010,.010),(x,2.878-(x-3.9)*.14,.086-(x-3.9)*.07,.007,.008,.008)],k=.003,up=(1,0,0),seg=3,mirror=True)
    out.append(("glava",[P("glava",S,.0125,9500,4.)])); out.append(("celjust",[P("celjust",J,.0105,3600,4.)]))
    nk=[(2.30,2.42),(2.62,2.50),(3.02,2.72),(3.38,2.98),(3.66,3.14)]; N=Clay(); kraljesnica(N,nk,12,.03,.97,I([0,1],[.098,.070]),I([0,.3,1],[.14,.07,.05]),I([0,1],[.17,.11]),rake=.15); out.append(("vrat",[P("vrat",N,.0135,6500)]))
    le=[(-.10,2.62),(.55,2.66),(1.3,2.60),(1.95,2.48),(2.30,2.42)]; D=Clay(); Q=kraljesnica(D,le,16,.01,.97,I([0,1],[.112,.095]),I([0,.5,.9,1],[.46,.40,.30,.20]),I([0,1],[.24,.22]),rake=.2)
    for y0 in (.22,.32): D.tube([(-.1,2.62+y0+.02,.03,.008,.009,.009),(.8,2.66+y0,.03,.008,.009,.009),(1.6,2.55+y0-.03,.03,.006,.007,.007)],k=.008,mirror=True)
    out.append(("leda",[P("leda",D,.0155,9500)])); R=Clay()
    for i,p in enumerate(Q):
        u=i/15; x,y=p[0],p[1]+.05; l=np.interp(u,[0,.12,.45,.8,1],[.35,.80,1.18,1.12,.70]); wd=np.interp(u,[0,.2,.55,.85,1],[.36,.48,.55,.44,.28])
        R.tube([(x,y,.12,.020,.032,.032),(x-.03,y-.02,wd*.60,.020,.038,.038),(x-.05,y-l*.30,wd,.019,.040,.040),(x-.02,y-l*.70,wd*.98,.017,.036,.036),(x+.10,y-l*1.03,wd*.60,.012,.025,.025)],k=.02,up=(1,0,0),mirror=True)
    out.append(("rebra",[P("rebra",R,.0155,9500)]))
    V=Clay(); kraljesnica(V,[(-1.05,2.56),(-.5,2.62),(-.10,2.62)],8,0,1,I([0,1],[.105,.116]),I([0,1],[.44,.46]),I([0,1],[.2,.2]),rake=.15)
    V.tube([(-.95,2.62,.20,.022,.10,.12),(-.55,2.70,.23,.026,.14,.20),(-.15,2.70,.25,.028,.15,.22),(.30,2.66,.28,.026,.10,.10),(.72,2.58,.33,.020,.07,.06)],k=.04,mirror=True); V.tube([(-.25,2.36,.26,.06,.10,.10),(-.70,2.14,.17,.032,.055,.055),(-1.20,1.94,.07,.028,.045,.045),(-1.55,1.82,.03,.028,.07,.07)],k=.05,up=(1,0,0),mirror=True); V.tube([(.02,2.36,.27,.055,.08,.08),(.28,2.22,.30,.022,.09,.09),(.60,2.10,.28,.018,.20,.18),(.72,2.06,.27,.014,.16,.14)],k=.05,mirror=True); V.tube([(-.10,2.38,.14,.12,.10,.10),(-.10,2.38,.45,.12,.10,.10)],k=.025,cut=True,mirror=True); out.append(("zdjelica",[P("zdjelica",V,.0155,8500)]))
    t=[(-1.05,2.56),(-1.8,2.46),(-2.8,2.33),(-3.9,2.24),(-5.15,2.16)]; sz=I([0,.5,1],[.100,.062,.014]); sp=I([0,.25,.6,1],[.42,.36,.20,.0]); tp=I([0,.3,.55,1],[.22,.12,0,0]); ch=I([0,.08,.3,.6,1],[.18,.40,.36,.22,0])
    for nm,a,b,c in (("rep1",.015,.42,16),("rep2",.445,1,26)):
        K=Clay(); kraljesnica(K,t,c,a,b,sz,sp,tp,rake=-.25,chev=ch); out.append((nm,[P(nm,K,.0145 if a<.1 else .0115,8000)]))
    kuk,kolj,gle=(-.05,2.36,.30),(.30,1.26,.40),(-.05,.46,.40); ram,lak,zap=(1.96,1.92,.36),(1.80,1.34,.40),(1.97,.40,.37)
    for q,nm in ((1,"D"),(-1,"L")):
        F=Clay(); kost(F,(-.02,2.28,.36),kolj,.095,1.2,1.45,.68,q,.02); F.ball((-.05,2.36,.25*q),(.085,.085,.10),k=.05); F.tube(Z([(.02,1.86,.38,.03,.06,.06),(.03,1.70,.38,.03,.11,.11),(.12,1.56,.39,.03,.05,.05)],q),k=.03,up=(1,0,0)); out.append(("bedrena"+nm,[P("bedrena"+nm,F,.0125,3600)]))
        G=Clay(); kost(G,(.28,1.18,.39),gle,.078,1.65,1.30,.64,q,-.03); G.tube(Z([(.20,1.14,.49,.024,.05,.05),(.10,.80,.48,.016,.022,.022),(-.05,.50,.46,.018,.026,.026)],q),k=.015,up=(1,0,0)); out.append(("goljenica"+nm,[P("goljenica"+nm,G,.0115,3200)]))
        H=Clay(); H.ball((-.04,.41,.40*q),(.07,.05,.11),k=.03)
        for dz,a,l in ((-.11,-18,.30),(0,0,.36),(.11,18,.28)): z=.40+dz; kost(H,(-.03,.38,z),(.11,.17,z+dz*.35),.046,1.15,1.2,.72,q,0,.014); prsti(H,(.13,z+dz*.4),a,l,.062,3,1.25,.13,q,.035)
        out.append(("stopalo"+nm,[P("stopalo"+nm,H,.0105,5200)]))
        L=Clay(); L.tube(Z([(1.05,2.52,.38,.016,.15,.13),(1.35,2.42,.45,.020,.10,.10),(1.68,2.20,.46,.030,.075,.075),(1.92,1.98,.44,.048,.10,.10),(2.04,1.84,.36,.035,.10,.10),(2.10,1.78,.28,.022,.07,.07)],q),k=.03); out.append(("lopatica"+nm,[P("lopatica"+nm,L,.0115,2600)]))
        A=Clay(); kost(A,ram,lak,.070,1.35,1.30,.70,q); A.tube(Z([(2.03,1.84,.38,.024,.06,.06),(1.97,1.60,.41,.022,.055,.055)],q),k=.03,up=(1,0,0)); out.append(("nadlaktica"+nm,[P("nadlaktica"+nm,A,.0110,2400)]))
        B=Clay(); kost(B,(1.84,1.30,.35),(1.97,.44,.34),.044,1.30,1.20,.74,q); kost(B,(1.78,1.34,.43),(1.96,.44,.40),.044,1.55,1.0,.70,q); out.append(("podlaktica"+nm,[P("podlaktica"+nm,B,.0100,2800)]))
        M=Clay(); M.ball((1.97,.39,.37*q),(.045,.03,.07),k=.02)
        for dz,a,l,c in ((-.042,-6,.10,2),(0,0,.12,2),(.042,6,.10,2)): z=.37+dz; kost(M,(1.975,.37,z),(2.01,.12,z+dz*.3),.024,1.1,1.15,.72,q,0,.008); prsti(M,(2.015,z+dz*.3),a,l,.030,c,1.2,.085,q,.02)
        kost(M,(1.965,.35,.45),(1.99,.16,.48),.016,1.1,1.1,.8,q,0,.006); prsti(M,(1.99,.485),30,.10,.017,2,.9,.13,q,.05); out.append(("saka"+nm,[P("saka"+nm,M,.0075,3800)]))
    spremi("parasaurolophus",out,s,dict(kuk=kuk,koljeno=kolj,glezanj=gle,rame=ram,lakat=lak,zapesce=zap,vrat=(2.30,2.42,0),glava=(3.64,3.12,0),celjust=(3.72,2.97,0),rep1=(-1.02,2.56,0),rep2=(-2.75,2.34,0),zdjelica=(-.1,2.5,0),vrh=(4.68,2.78,0)))
if __name__=="__main__":
    for n in (["protoceratops","parasaurolophus"] if sys.argv[1]=="sve" else sys.argv[1:]): globals()[n]()
