"""Rijetki nalazi tjedna: python rijetki_nalazi.py [gobi|alberta|morrison|kemkem|patagonija]  ->  ../site/models/rijetko-<kraj>.glb
Po tri u svakom kraju; najdulja strana je oko 1."""
from kosti_krajeva import *
sph=lambda v:(np.arctan2(v[:,2],v[:,0]),np.arccos(np.clip(v[:,1]/np.linalg.norm(v,axis=1),-1,1)))
def gobi():
    # kukuljice: odljevi komorica u kojima su se razvijali kornjasi, na komadu pjescenjaka
    K=Clay(); K.ball((0,-.16,0),(.52,.13,.36),k=.06); K.ball((.20,-.18,.10),(.30,.11,.30),k=.10); K.ball((-.26,-.17,-.10),(.24,.12,.26),k=.10)
    J=[((-.24,.02,.10),.55,.20,.105),((.10,.03,-.10),-.35,.21,.110),((.30,.0,.16),1.15,.18,.100),((-.02,.02,.24),2.5,.17,.092),((-.33,.0,-.16),-1.0,.17,.098)]
    for (x,y,z),a,l,r in J:
        c,s=np.cos(a),np.sin(a); K.tube([(x-c*l,y+.01,z-s*l,.02,.02,.02),(x-c*l*.7,y+.01,z-s*l*.7,r*.74,r*.74,r*.74),(x,y+.01,z,r,r,r),(x+c*l*.7,y+.01,z+s*l*.7,r*.74,r*.74,r*.74),(x+c*l,y+.01,z+s*l,.02,.02,.02)],k=.006,part="k")
    K.ball((.43,.05,.38),(.11,.13,.11),k=.015,cut=True)
    def kc(cl): v=cl.v; e=cl.tagw("part","k",.010); c=mix(np.tile(hexc("#b5683c"),(len(v),1)),hexc("#d99a66"),smooth(-.2,.6,fbm(v*6,3,2))); q=mix(np.tile(hexc("#ead3ac"),(len(v),1)),hexc("#b98d5e"),smooth(-.1,.7,fbm(v*8,3,7))*.7); return mix(c,q,e)
    a=fin("kukuljice",K,.0085,8000,kc,.78,lambda p,n:.004*fbm(p*18,3,3))
    # otvoreno jaje sa sklupcanim zametkom
    E=Clay(); E.tube([(-.50,0,0,.05,.05,.05),(-.44,0,0,.13,.13,.13),(-.28,0,0,.195,.195,.195),(0,0,0,.225,.225,.225),(.28,0,0,.195,.195,.195),(.44,0,0,.13,.13,.13),(.50,0,0,.05,.05,.05)],k=.01,part="lj"); E.tube([(-.455,.02,0,.04,.04,.04),(-.40,.02,0,.115,.115,.115),(-.27,.02,0,.170,.170,.170),(0,.02,0,.200,.200,.200),(.27,.02,0,.170,.170,.170),(.40,.02,0,.115,.115,.115),(.455,.02,0,.04,.04,.04)],k=.008,cut=True); E.ball((0,.235,0),(.60,.20,.40),k=.012,cut=True)
    E.ball((0,-.17,0),(.36,.10,.15),k=.03,part="p")
    hr=[(-.16,-.03,-.10),(-.28,.0,-.07),(-.345,.03,.01),(-.27,.05,.09),(-.10,.045,.125),(.08,.04,.125),(.23,.03,.09),(.32,.01,.02),(.34,-.02,-.05)]; E.tube([(x,y,z,.022,.024,.024) for x,y,z in hr],k=.012,part="k")
    P=np.array(hr); u=np.linspace(0,len(P)-1,30); 
    for i in u: q=[np.interp(i,range(len(P)),P[:,j]) for j in range(3)]; E.ball(q,(.021,.034,.030),k=.008,part="k")
    E.tube([(-.02,.03,-.02,.075,.060,.055),(-.10,.03,-.055,.062,.055,.050),(-.17,.01,-.10,.030,.036,.034),(-.215,-.005,-.125,.012,.016,.016)],k=.02,part="k"); E.ball((-.065,.085,-.045),(.036,.032,.032),k=.008,cut=True)
    for x0,z0,x1,z1 in ((-.06,.115,-.05,.03),(.0,.118,.01,.03),(.06,.115,.07,.035),(.12,.105,.12,.03)): E.tube([(x0,.05,z0,.010,.010,.010),((x0+x1)/2,.075,(z0+z1)/2,.010,.010,.010),(x1,.03,z1,.007,.007,.007)],k=.008,part="k")
    E.tube([(.24,.04,.07,.020,.020,.020),(.14,.085,-.01,.017,.017,.017),(.06,.06,-.065,.020,.020,.020)],k=.01,part="k"); E.tube([(.06,.06,-.065,.018,.018,.018),(.18,.055,-.095,.014,.014,.014),(.27,.02,-.08,.016,.016,.016)],k=.01,part="k"); E.tube([(.27,.02,-.08,.014,.014,.014),(.20,.03,-.125,.011,.011,.011),(.10,.0,-.145,.007,.007,.007)],k=.008,part="k")
    def ec(cl): v=cl.v; b=smooth(.012,.003,np.abs(cl.d[:,[m.get("part")=="k" for m in cl.meta]].min(1))); l=cl.tagw("part","lj",.008); c=mix(np.tile(hexc("#a95f3a"),(len(v),1)),hexc("#c98656"),smooth(-.2,.6,fbm(v*9,3,2))); s=mix(np.tile(hexc("#d9b48c"),(len(v),1)),hexc("#a97a55"),smooth(-.1,.6,fbm(v*10,3,7))*.7); k=mix(np.tile(hexc("#fff6dc"),(len(v),1)),hexc("#ecd6a8"),smooth(0,.7,fbm(v*12,3,5))*.7); u=smooth(1.16,1.02,(v[:,0]/.47)**2+((v[:,1]-.02)**2+v[:,2]**2)/.205**2); return mix(mix(mix(c,s,l),c*.80,u),k,b)
    b=fin("jaje_zametak",E,.0066,15000,ec,.6); b["sj"]=.30
    # lubanja Estesije: dug, nizak gusterski oblik, velike ocne i sljepoocne supljine, razmaknuti povijeni zubi
    Z=Clay(); Z.tube([(-.42,.02,0,.20,.075,.07),(-.26,.05,0,.235,.085,.075),(-.06,.055,0,.205,.085,.075),(.14,.03,0,.155,.075,.065),(.34,-.01,0,.100,.055,.05),(.47,-.035,0,.055,.036,.036),(.51,-.04,0,.025,.02,.022)],k=.03,n=2.5)
    Z.tube([(-.46,.0,.165,.045,.05,.06),(-.56,-.02,.19,.03,.04,.04)],k=.03,mirror=True); Z.ball((-.02,.10,.135),(.105,.10,.070),k=.02,cut=True,mirror=True); Z.ball((-.27,.10,.125),(.110,.12,.060),k=.02,cut=True,mirror=True); Z.ball((.36,.035,.060),(.050,.05,.026),k=.015,cut=True,mirror=True); Z.tube([(-.50,-.05,0,.14,.05,.06),(0,-.06,0,.12,.05,.05),(.36,-.07,0,.05,.03,.03)],k=.03,cut=True)
    Z.tube([(-.52,-.10,.175,.022,.045,.04),(-.24,-.135,.170,.022,.042,.04),(.08,-.130,.125,.020,.032,.032),(.34,-.115,.062,.017,.024,.024),(.47,-.100,.0,.018,.020,.020)],k=.02,mirror=True); Z.tube([(-.46,-.02,.175,.025,.06,.05),(-.49,-.10,.175,.025,.05,.04)],k=.03,up=(1,0,0),mirror=True)
    for i,x in enumerate(np.linspace(.02,.43,7)): z=np.interp(x,[.02,.25,.43],[.150,.098,.045]); Z.tube([(x+.006,-.035,z,.015,.016,.016),(x,-.075,z+.004,.011,.012,.012),(x-.016,-.108,z+.002,.003,.004,.004)],k=.005,up=(1,0,0),seg=8,mirror=True)
    c=fin("lubanja_estesia",Z,.0080,9000,("#d9c399","#9d7a50","#f0e3c2"),.55)
    return [a,b,c]
def alberta():
    # amolit: spljostena kucica amonita, sedef koji se prelijeva
    A=Clay(); P=[]; 
    for i in range(61):
        t=i/60*2.35*2*np.pi; r=.060*np.exp(.1235*t); P.append((r*np.cos(t),r*np.sin(t),0,r*.56,r*.25+.010,r*.25+.010))
    A.ball((0,0,0),(.075,.075,.030),k=.01); A.tube(P,k=.004,up=(0,0,1),n=2.6,seg=150)
    def zavoj(v):
        x,y=v[:,0],v[:,1]; r=np.hypot(x,y); a=np.arctan2(y,x); return r,a,np.log(np.maximum(r,1e-3)/.060)/.1235
    def sh(p,n): r,a,t=zavoj(p); return .0045*np.sin((a*1.0+r*3.2)*22)*smooth(.08,.2,r)
    def ac(cl):
        v=cl.v; h=.5+.62*fbm(v*[3.1,3.1,2.],4,5)+.20*np.sin(np.arctan2(v[:,1],v[:,0])*2+1); B=[hexc(q) for q in ("#8b1a1a","#d8311f","#f0722a","#f4c23a","#5fbf4a","#17a68a","#2a78d0","#6a3fb0")]; B=np.array(B); u=np.clip(h,0,1)*(len(B)-1); i=np.minimum(u.astype(int),len(B)-2); f=(u-i)[:,None]; c=B[i]*(1-f)+B[i+1]*f
        q=np.abs(fbm(v*[7,7,3],2,9)); cr=smooth(.045,.012,q); c=mix(c,hexc("#2a1c14"),cr*.85); s=smooth(.35,.62,fbm(v*[2.2,2.2,2],3,14)); return mix(c,hexc("#8a7a66"),s*.8)
    a=fin("amolit",A,.0078,14000,ac,.16,sh)
    # otisak koze hadrosaura: mnogokutne krljusti razlicite velicine u pjescenjaku
    K=Clay(); K.tube([(-.50,.0,0,.26,.045,.05),(-.24,.02,.02,.36,.05,.06),(.04,.03,0,.38,.055,.06),(.30,.01,-.03,.33,.05,.06),(.50,-.02,0,.22,.04,.05)],k=.03,n=3.2)
    R=np.random.default_rng(4); T=[]
    while len(T)<210:
        q=R.uniform([-.52,-.40],[.52,.40]); 
        if all(np.hypot(*(q-w))>.050 for w in T): T.append(q)
        elif R.random()<.004: T.append(q)
    T=np.array(T)
    def cel(p): 
        d=np.sort(np.hypot(p[:,None,0]-T[None,:,0],p[:,None,2]-T[None,:,1]),1)[:,:2]; return d[:,1]-d[:,0]
    rub=lambda p:smooth(.14,-.10,fbm(p*[2.3,0,2.3]+[0,3,0],3,8)-.30+1.1*np.maximum(np.abs(p[:,0])-.40,0))
    def kd(p,n): return (.019*smooth(0,.030,cel(p))-.006)*(n[:,1]>.35)*rub(p)+.0025*fbm(p*25,2,3)
    def kk(cl): v=cl.v; c=col("#a8977c","#7d6c55","#cdbd9f",f=4.)(cl); e=smooth(.018,.002,cel(v))*(cl.n[:,1]>.2)*rub(v); return mix(c,hexc("#4f4030"),e*.8)
    b=fin("otisak_koze",K,.0070,16000,kk,.82,kd)
    # koprolit tiranosaurida: kvrgav, s komadicima kosti
    C=Clay(); C.tube([(-.50,-.02,0,.12,.10,.10),(-.34,.0,.03,.20,.17,.14),(-.20,.0,.02,.155,.13,.12),(-.04,.01,-.03,.21,.18,.15),(.11,.0,.0,.16,.13,.12),(.26,.01,.04,.19,.16,.14),(.38,-.01,.01,.125,.10,.10),(.48,-.02,-.02,.13,.11,.10),(.56,-.03,-.03,.05,.045,.045)],k=.03)
    G=np.random.default_rng(7)
    for i in range(20): x=G.uniform(-.44,.44); ku=G.uniform(0,6.28); r=.155*(1-.5*abs(x)**2); C.ball((x,np.sin(ku)*r*.75,np.cos(ku)*r),(G.uniform(.03,.075),G.uniform(.018,.04),G.uniform(.02,.05)),k=.022,part="kost" if i%2 else "x")
    def cc(cl): v=cl.v; e=cl.tagw("part","kost",.008); return mix(col("#7a563c","#4a3223","#a07c58",f=4.)(cl),hexc("#b3926c"),e*.45)
    c=fin("koprolit",C,.0095,6000,cc,.72,lambda p,n:.016*fbm(p*7,3,3)+.005*np.sin(p[:,1]*70+p[:,0]*14)*smooth(.1,.4,fbm(p*3,2,6)))
    return [a,b,c]
def morrison():
    # okamenjeni ceser: ljuske poslagane u zavojnicu
    C=Clay(); C.tube([(0,-.46,0,.08,.08,.08),(0,-.40,0,.20,.20,.20),(0,-.20,0,.34,.34,.34),(0,.04,0,.365,.365,.365),(0,.26,0,.28,.28,.28),(0,.40,0,.15,.15,.15),(0,.46,0,.05,.05,.05)],k=.02,up=(1,0,0)); C.tube([(0,-.44,0,.055,.055,.055),(.01,-.56,0,.05,.05,.05)],k=.03,up=(1,0,0)); C.ball((.30,.40,.30),(.15,.16,.15),k=.02,cut=True)
    N=190; i=np.arange(N); yy=np.linspace(-.43,.44,N); aa=i*2.39996; rr=np.interp(yy,[-.46,-.40,-.20,.04,.26,.40,.46],[.08,.20,.34,.365,.28,.15,.05]); Q=np.c_[rr*np.cos(aa),yy,rr*np.sin(aa)]
    def lj(p):
        d=p[:,None]-Q[None]; d[...,1]*=1.35; D=np.sqrt((d**2).sum(2)); j=np.argsort(D,1)[:,:2]; d1=np.take_along_axis(D,j,1); k=j[:,0]; return d1[:,1]-d1[:,0],(p[:,1]-Q[k,1])
    def cd(p,n): e,dy=lj(p); return .030*smooth(0,.030,e)+.12*np.clip(dy,-.05,.05)*smooth(0,.02,e)
    def cb(cl): e,dy=lj(cl.v); c=col("#9a5a34","#5c3322","#cf9a5c",f=4.)(cl); c=mix(c,hexc("#e8c48a"),smooth(.02,.05,dy)*.5); return mix(c,hexc("#2e1a12"),smooth(.022,.003,e)*.85)
    a=fin("ceser",C,.0085,15000,cb,.42,cd)
    # jaje iz Kamenoloma dinosaura: tamna, ispucala ljuska, malo spljosteno
    E=Clay(); E.ball((0,0,0),(.50,.335,.40),k=.02); E.ball((-.10,-.12,.05),(.36,.20,.30),k=.05); E.ball((.30,.30,.24),(.13,.10,.12),k=.006,cut=True)
    G=np.random.default_rng(11); D=G.normal(size=(95,3)); D/=np.linalg.norm(D,axis=1)[:,None]; D*=[.50,.335,.40]
    def pl(p): d=np.sort(np.sqrt(((p[:,None]-D[None])**2).sum(2)),1); return d[:,1]-d[:,0]
    def ed(p,n): return -.010*smooth(.013,.002,pl(p+.02*np.c_[fbm(p*9,2,1),fbm(p*9,2,2),fbm(p*9,2,3)]))+.0025*fbm(p*40,2,5)
    def eb(cl): v=cl.v; e=pl(v+.02*np.c_[fbm(v*9,2,1),fbm(v*9,2,2),fbm(v*9,2,3)]); c=col("#4a4743","#26231f","#77706a",f=5.)(cl); return mix(c,hexc("#8d7a62"),smooth(.011,.002,e)*.75)
    b=fin("jaje_alosaura",E,.0085,9000,eb,.5,ed)
    # zubna ploca plucasice: grebeni se sire iz jednog kuta
    Z=Clay(); K=(-.62,-.25,.12,.50,.92); L=(.70,.78,.78,.72,.60)
    for u,l in zip(np.linspace(-.66,.96,12),np.interp(np.linspace(-.66,.96,12),K,L)):
        c,s=np.cos(u),np.sin(u); Z.tube([(-.36,-.03,0,.05,.045,.05),(-.36+c*l*.5,-.03,s*l*.5,.085,.050,.05),(-.36+c*l*.93,-.045,s*l*.93,.075,.035,.045)],k=.05)
    for u,l in zip(K,L):
        c,s=np.cos(u),np.sin(u); Z.tube([(-.35+c*.05,.02,s*.05,.020,.018,.05),(-.36+c*l*.5,.035,s*l*.5,.028,.030,.06),(-.36+c*l*.90,.030,s*l*.90,.030,.040,.07),(-.36+c*l*1.02,-.03,s*l*1.02,.022,.020,.03)],k=.045)
    for u,l in ((-.435,.90),(-.065,.93),(.31,.89),(.71,.79)):
        c,s=np.cos(u),np.sin(u); Z.ball((-.36+c*l,.01,s*l),(.060,.12,.052),k=.05,cut=True)
    def zb(cl): v=cl.v; return mix(mix(np.tile(hexc("#3a2c26"),(len(v),1)),hexc("#15110f"),smooth(-.2,.6,fbm(v*6,3,2))),hexc("#a67c4e"),np.maximum(smooth(.030,.075,v[:,1])*.75,smooth(-.055,-.085,v[:,1])*.7))
    c=fin("zub_plucasice",Z,.0080,7000,zb,.24,lambda p,n:.0016*fbm(p*45,2,3))
    return [a,b,c]
def kemkem():
    up=(1,0,0)
    # donja čeljust krokodila palačinke: duga, ravna i posve plosnata, s malim zubima
    C=Clay(); C.tube([(-.50,0,.27,.020,.030,.026),(-.30,.0,.255,.026,.032,.030),(.0,-.005,.225,.024,.026,.026),(.28,-.008,.180,.024,.024,.024),(.42,-.010,.125,.024,.022,.022),(.485,-.010,.06,.022,.020,.020),(.50,-.010,0,.022,.020,.020)],k=.02,seg=60,mirror=True)
    for x in np.linspace(-.18,.47,17):
        z=np.interp(x,[-.3,0,.28,.42,.485],[.255,.225,.180,.125,.065]); C.tube([(x,.012,z,.010,.011,.011),(x,.052,z*.985,.003,.003,.003)],k=.005,up=up,seg=5,mirror=True,part="z")
    a=fin("celjust_laganosuchus",C,.0062,11000,lambda cl: mix(col(*SAND)(cl),hexc("#4a2c1e"),cl.tagw("part","z",.004)*.9),.7,lambda p,n:.0022*fbm(p*[14,30,30],3,3))
    # list vodene biljke otisnut u glini: okrugao, sa žilicama iz sredine
    L=Clay(); L.tube([(-.52,0,0,.40,.05,.06),(-.2,.0,.02,.46,.05,.07),(.2,.005,-.01,.47,.05,.07),(.52,0,.02,.38,.05,.06)],k=.03,n=3.4)
    def li(cl):
        v=cl.v; c=col("#b98d72","#8d6350","#d8b596",f=4.)(cl); x,z=v[:,0]-.0,v[:,2]; r,t=np.hypot(x,z),np.arctan2(z,x); R=.36*(1+.035*np.sin(t*7+1))*(1-.55*np.exp(-((np.abs(t)-np.pi)/.13)**2)); top=cl.n[:,1]>.3; e=smooth(R+.010,R-.010,r)*top; ve=np.abs(np.sin(t*8.5+.15*np.sin(r*30))); g=smooth(.20,.06,ve*np.maximum(r,.05)*3.2)*(r<R); s=smooth(.014,.006,np.abs(z))*(x<-.20)*(x>-.50)*top; c=mix(c,hexc("#54301f"),np.maximum(e*.72,s*.8)); return mix(c,hexc("#2a150d"),g*e*.75)
    b=fin("list_vodene_biljke",L,.0072,15000,li,.8,lambda p,n:.004*fbm(p*13,3,3))
    # odljev troprstog otiska: pijesak je ispunio trag u glini, pa sad strši
    O=Clay(); O.tube([(-.50,-.06,0,.36,.07,.07),(-.15,-.05,0,.46,.08,.08),(.22,-.05,0,.45,.08,.08),(.50,-.06,0,.34,.07,.07)],k=.04,n=3.,part="pl")
    O.ball((-.22,.03,0),(.15,.085,.13),k=.05)
    for t,l in ((-.56,.50),(.02,.62),(.60,.50)):
        c0,s0=np.cos(t),np.sin(t); O.tube([(-.20,.035,0,.075,.07,.07),(-.20+c0*l*.45,.045,s0*l*.45,.072,.075,.07),(-.20+c0*l*.82,.035,s0*l*.82,.052,.055,.05),(-.20+c0*l*1.05,.01,s0*l*1.05,.008,.012,.012)],k=.05)
    d=fin("otisak_kemkem",O,.0088,9500,("#b0613f","#7c3a28","#d99d6f"),.85,lambda p,n:.005*fbm(p*11,3,3))
    d["c"][:,:3]*=(.55+.45*smooth(.035,.085,d["v"][:,1]))[:,None]   # ploča tamnija od odljeva, da se trag vidi
    return [a,b,d]
def patagonija():
    up=(1,0,0)
    # jaje s više ljusaka: prerezano, na rubu se vide slojevi jedan na drugom
    O=Clay(); O.ball((0,.0,0),(.50,.47,.50),k=.02); O.ball((1.62,1.62,1.62),(2.72,2.72,2.72),k=.004,cut=True); F=fib(900)
    R=lambda p:np.sqrt((p[:,0]/.50)**2+(p[:,1]/.47)**2+(p[:,2]/.50)**2); U=lambda p:p/np.maximum(np.linalg.norm(p,axis=1),1e-6)[:,None]
    def co(cl):
        v=cl.v; r=R(v); u=U(v); van=smooth(.965,.985,r); c=mix(mix(np.tile(hexc("#62554f"),(len(v),1)),hexc("#b7a796"),kvrz(u,F,.068)*.85),hexc("#8a6350"),smooth(.0,.5,fbm(v*4,3,5))*.45)
        q=col("#b77f62","#8d5745","#d9a888",f=5.)(cl); t=(r-.74)/.065; lj=.5-.5*np.cos((t%1.)*2*np.pi); q=mix(q,hexc("#33272a"),(t>0)*1.); q=mix(q,hexc("#efe2cc"),(t>0)*smooth(.22,.50,lj)); return mix(q,c,van)
    a=fin("jaje_visestruko",O,.0078,17000,co,.7,lambda p,n:.0095*kvrz(U(p),F,.068)*smooth(.95,.98,R(p))+(.004*fbm(p*12,3,3)-.010*np.cos((R(p)-.74)/.065*2*np.pi)*(R(p)>.74))*(R(p)<.965))
    # lubanja zametka u tri dimenzije: velike očnice okrenute naprijed i mali rog na njušci
    L=Clay(); L.tube([(-.42,.06,0,.20,.20,.20),(-.24,.10,0,.27,.25,.24),(-.02,.06,0,.24,.24,.22),(.20,-.02,0,.19,.19,.18),(.38,-.09,0,.165,.125,.13),(.47,-.12,0,.10,.07,.09)],k=.05,n=2.3)
    L.ball((-.02,.09,.245),(.135,.125,.115),k=.02,cut=True,mirror=True); L.ball((.20,.07,.13),(.05,.035,.06),k=.02,cut=True,mirror=True); L.ball((.27,-.06,.19),(.06,.05,.05),k=.02,cut=True,mirror=True); L.tube([(-.26,.02,.25,.05,.07,.06),(-.30,-.08,.24,.05,.05,.05)],k=.02,cut=True,mirror=True)
    L.tube([(.37,.02,0,.040,.055,.055),(.415,.12,0,.026,.034,.034),(.445,.20,0,.005,.007,.007)],k=.03,up=up)
    L.tube([(-.32,-.17,.19,.030,.045,.045),(-.05,-.20,.165,.032,.050,.045),(.22,-.215,.125,.032,.045,.042),(.40,-.215,.055,.034,.040,.038),(.43,-.215,0,.034,.036,.036)],k=.03,mirror=True); L.tube([(-.33,-.14,.20,.03,.05,.05),(-.33,-.02,.215,.03,.05,.05)],k=.03,up=up,mirror=True)
    for i,x in enumerate(np.linspace(.20,.45,7)):
        zz=np.interp(x,[.2,.38,.45,.47],[.165,.135,.075,.03]); L.tube([(x,-.13,zz,.012,.013,.013),(x+.006,-.19,zz*.97,.004,.005,.005)],k=.004,up=up,seg=5,mirror=True,part="z")
    b=fin("lubanja_rog",L,.0072,14000,lambda cl: mix(col("#b98468","#7c4c3e","#dfb697")(cl),hexc("#3b2722"),cl.tagw("part","z",.004)*.8),.6,lambda p,n:.0035*fbm(p*14,3,3))
    # ptičji otisak: tri tanka široko raširena prsta, unutarnji je odvojen
    K=Clay(); K.tube([(-.50,-.05,0,.33,.07,.07),(-.18,-.04,0,.44,.08,.08),(.20,-.04,0,.43,.08,.08),(.50,-.05,0,.31,.07,.07)],k=.04,n=3.)
    def ot(p):
        h=np.zeros(len(p)); q=p[:,[0,2]]
        for (x0,z0),t,l in (((-.13,.015),.04,.50),((-.13,.03),.86,.36),((-.17,-.085),-1.0,.33)):
            d=np.array([np.cos(t),np.sin(t)]); r=q-np.array([x0,z0]); s_=np.clip(r@d,0,l); e=np.linalg.norm(r-s_[:,None]*d,axis=1); w=.044*(1-.75*s_/l)+.006; w=w*(1+.16*np.sin(s_*38)); h=np.maximum(h,smooth(w*1.25,w*.45,e))
        return h
    d=fin("otisak_ptice",K,.0066,17000,lambda cl: mix(col("#b98a6e","#8c5d49","#d9b295")(cl),hexc("#5f3c30"),ot(cl.v)*(cl.n[:,1]>-.2)*.75),.8,lambda p,n:(-.036*ot(p)+.005*fbm(p*9,3,3)+.005*np.sin(p[:,0]*26+5*fbm(p*2,2,4)))*(n[:,1]>.4))
    return [a,b,d]
if __name__=="__main__":
    for e in sys.argv[1:] or ("gobi","alberta","morrison","kemkem","patagonija"):
        M=globals()[e](); x=0
        for m in M: m["at"]=[round(x,3),0,0]; x+=1.4
        ao1(M,24)
        for m in M: q=m.pop("sj",.60); m["c"][:,:3]*=(1-q+q*m["ao"])[:,None]
        print(e,glb(f"../site/models/rijetko-{e}.glb",M),[(m["name"],len(m["f"])) for m in M])
