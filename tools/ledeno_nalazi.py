"""Nalazi iz smrznutog tla Klondikea: python ledeno_nalazi.py [sitno|rijetko|tekunica]  ->  ../site/models/{sitno,rijetko}-yukon.glb, tekunica.glb
Mjere: najdulja strana oko 1; u igri svaki predmet dobiva stvarnu veličinu."""
from kosti_krajeva import *
UP=(1,0,0); SMED=("#8a6641","#4b3321","#b9946a"); BLATO=("#54463a","#332a23","#75644f")   # kosti iz permafrosta su tamnosmeđe
def sitno():
    L=[]
    # lubanja stepskog bizona s rogovima
    S=Clay(); S.tube([(-.10,.10,0,.155,.10,.13),(.03,.09,0,.150,.09,.13),(.16,.03,0,.115,.075,.105),(.30,-.05,0,.085,.060,.085),(.42,-.12,0,.070,.040,.060),(.49,-.155,0,.050,.020,.035)],k=.04,n=2.5); S.tube([(-.13,-.02,0,.10,.09,.09),(-.20,-.05,0,.055,.05,.05)],k=.04); S.tube([(.05,.07,.11,.05,.05,.07),(.08,.06,.155,.035,.05,.06)],k=.04,mirror=True)
    S.ball((.10,.045,.155),(.050,.045,.05),k=.015,cut=True,mirror=True); S.ball((.43,-.06,.0),(.085,.040,.034),k=.015,cut=True); S.ball((.24,-.10,.105),(.06,.03,.03),k=.02,cut=True,mirror=True); S.tube([(-.05,-.10,0,.10,.08,.06),(.25,-.16,0,.06,.06,.05)],k=.03,cut=True)
    S.tube([(-.06,.13,.10,.060,.060,.060),(-.075,.135,.22,.056,.056,.056),(-.085,.15,.34,.048,.048,.048),(-.09,.21,.46,.036,.036,.036),(-.09,.31,.53,.022,.022,.022),(-.095,.40,.545,.004,.004,.004)],k=.02,up=UP,seg=50,mirror=True,part="rog")
    S.tube([(.03,-.035,.074,.03,.045,.038),(.18,-.075,.066,.03,.045,.034),(.36,-.125,.050,.022,.03,.026)],k=.03,mirror=True)
    for i in range(5): S.ball((.07+.055*i,-.098-.016*i,.075-.006*i),(.023,.030,.018),k=.004,mirror=True,part="zub")
    def cs(cl):
        v=cl.v; r=cl.tagw("part","rog",.012); c=col(*SMED)(cl); c=mix(c,mix(np.tile(hexc("#3c2d22"),(len(v),1)),hexc("#7d6344"),smooth(.1,.6,fbm(v*[9,9,2.5],3,4))),r*smooth(.15,.19,np.abs(v[:,2]))); return mix(c,hexc("#d8c69e"),cl.tagw("part","zub",.005))
    L.append(fin("rog_bizona",S,.0088,13000,cs,.55,lambda p,n:.0045*np.sin(np.abs(p[:,2])*95)*smooth(.2,.26,np.abs(p[:,2]))*smooth(.47,.36,np.abs(p[:,2]))+.003*fbm(p*16,3,3)))
    # kutnjak mamuta: nalik daski za ribanje; grebeni cakline poprijeko
    M=Clay(); M.tube([(-.48,.02,0,.13,.17,.16),(-.25,.03,0,.175,.19,.25),(.05,.03,0,.185,.19,.31),(.30,.02,0,.165,.18,.27),(.47,.0,0,.11,.14,.16)],k=.03,n=3.4,seg=40); M.ball((0,.62,0),(1.2,.44,.6),k=.004,cut=True)
    for i in range(7): x=-.36+.12*i; M.tube([(x,-.18,0,.035,.12,.12),(x-.03,-.36-.05*np.sin(i),0,.025,.07,.07),(x-.07,-.47,0,.010,.02,.02)],k=.03,up=UP,part="korijen")
    def lam(p): x=p[:,0]+.035*np.cos(p[:,2]*9)+.012*np.sin(p[:,2]*31+np.floor(p[:,0]*18)); return .5+.5*np.cos(x*2*np.pi*18)
    def cm(cl):
        v=cl.v; t=(cl.n[:,1]>.55)*(v[:,1]>.12)*1.; l=lam(v); c=col("#7a5a3c","#4a3424","#a5835a")(cl); c=mix(c,hexc("#2f231a"),(1-t)*smooth(.55,.15,l)*.6); q=mix(np.tile(hexc("#5b4330"),(len(v),1)),hexc("#e6d6b0"),smooth(.52,.80,l)); q=mix(q,hexc("#a58458"),smooth(.93,.99,l)*.8); return mix(c,q,t)
    L.append(fin("kutnjak_mamuta",M,.0080,12000,cm,.40,lambda p,n:(.016*smooth(.5,.8,lam(p))*(p[:,1]>.10)*(n[:,1]>.5)-.008*(n[:,1]<.5)*smooth(.5,.1,lam(p)))+.003*fbm(p*14,3,3)))
    # kutnjak mastodonta: parovi visokih kvrga
    N=Clay(); N.tube([(-.48,-.10,0,.17,.13,.12),(-.2,-.08,0,.225,.14,.14),(.15,-.08,0,.235,.14,.14),(.48,-.10,0,.19,.13,.12)],k=.03,n=3.)
    for i in range(4):
        x=-.37+.25*i
        for z in (-1,1): N.tube([(x,-.02,.115*z,.105,.11,.11),(x+.01*z,.13,.10*z,.072,.082,.082),(x+.01*z,.235,.082*z,.030,.036,.036)],k=.03,up=UP,part="kvrga")
    for x,z in ((-.34,.1),(-.34,-.1),(-.02,.12),(.02,-.12),(.34,.1),(.34,-.1)): N.tube([(x,-.15,z,.095,.11,.11),(x*1.04,-.36,z*1.05,.055,.07,.07),(x*1.07,-.50,z*1.05,.018,.025,.025)],k=.05,up=UP,part="korijen")
    L.append(fin("kutnjak_mastodonta",N,.0084,10000,lambda cl: mix(mix(mix(np.tile(hexc("#d9c49a"),(len(cl.v),1)),hexc("#8a6a48"),smooth(.02,-.05,cl.v[:,1]+.03*fbm(cl.v*8,3,2))),hexc("#54402c"),smooth(.0,.6,fbm(cl.v*5,3,5))*.5),hexc("#6e4b2e"),smooth(.175,.21,cl.v[:,1])*.55),.34,lambda p,n:.0035*fbm(p*13,3,3)))
    # gnijezdo tekunice: klupko stare trave i hrpica sjemenki
    G=Clay(); rs=np.random.RandomState(5); G.tube([(-.34,-.10,0,.24,.09,.09),(0,-.09,0,.36,.11,.11),(.34,-.10,0,.24,.09,.09)],k=.08,part="tlo")
    for i in range(150):
        a=rs.uniform(0,6.283); r=rs.uniform(.16,.34); y=.02+.13*np.sin((r-.14)/.22*3.0)+rs.uniform(-.03,.03); d=rs.uniform(.35,.8)*rs.choice([-1,1]); P=[((r+.02*np.sin(q*5+i))*np.cos(a+d*q)*1.12,y+.03*np.sin(q*6+i),(r+.02*np.sin(q*5+i))*np.sin(a+d*q)*.95) for q in np.linspace(-.5,.5,5)]; G.tube([(*q,.009,.009,.009) for q in P],k=.003,seg=10,part="trava")
    for i in range(70): a,r=rs.uniform(0,6.283),.13*np.sqrt(rs.rand()); G.ball((r*np.cos(a)*1.1,.035+.05*(1-r/.13)+rs.uniform(-.01,.01),r*np.sin(a)),(.017,.011,.011),k=.003,part="sj")
    L.append(fin("gnijezdo_tekunice",G,.0062,17000,lambda cl: mix(mix(col(*BLATO)(cl),mix(np.tile(hexc("#b3965c"),(len(cl.v),1)),hexc("#6f5a35"),smooth(-.2,.5,noise(cl.v*17,3))),cl.tagw("part","trava",.006)),hexc("#3a2416"),cl.tagw("part","sj",.005)*.85),.85,lambda p,n:.004*fbm(p*16,3,3)*(p[:,1]<-.02)))
    # kocka tla s bijelom prugom vulkanskog pepela i zatrpanom travom
    T=Clay(); T.tube([(0,-.40,0,.30,.26,.26),(0,0,0,.30,.26,.26),(0,.40,0,.29,.25,.25)],k=.03,n=5.,up=UP,part="tlo")
    for i in range(26): a=rs.uniform(-1,1); z=.262; x=a*.24; T.tube([(x,-.10,z,.007,.007,.007),(x+rs.uniform(-.03,.03),-.02,z+.008,.006,.006,.006),(x+rs.uniform(-.06,.06),.03+rs.uniform(0,.05),z+.006,.002,.002,.002)],k=.003,seg=6,part="trava")
    Yp=lambda v:v[:,1]+.02*np.sin(v[:,0]*7+1)+.02*np.sin(v[:,2]*8)
    def cp(cl):
        y=Yp(cl.v); c=col("#4d4034","#2f2720","#6d5c49",f=5.)(cl); c=mix(c,hexc("#221b15"),smooth(-.16,-.10,y)*smooth(-.06,-.10,y)*.9); b=smooth(-.10,-.075,y)*smooth(.17,.145,y); c=mix(c,hexc("#e4e0d6"),b); c=mix(c,hexc("#bdb5a6"),b*smooth(.1,.6,fbm(cl.v*[4,30,4],2,3))*.7); return mix(c,hexc("#9c8048"),cl.tagw("part","trava",.005)*.95)
    L.append(fin("vulkanski_pepeo",T,.0078,9000,cp,.9,lambda p,n:.010*fbm(p*7,4,3)-.006*smooth(-.08,-.02,Yp(p))*smooth(.16,.1,Yp(p))))
    # mamutić iz smrznutog tla: leži na boku, noge skupljene, surla savijena
    A=Clay(); q=lambda P,**k: A.tube([(x,y,z,w,a,b) for x,y,z,w,a,b in P],**k)
    q([(-.33,-.02,.0,.075,.085,.10),(-.20,-.01,.0,.115,.125,.145),(-.02,0,.0,.125,.140,.150),(.12,.0,-.02,.105,.120,.130),(.20,.0,-.04,.075,.085,.09)],k=.05,up=(0,0,-1),part="t",seg=40)
    q([(.22,.0,-.07,.085,.11,.10),(.31,.0,-.09,.090,.125,.11),(.40,-.01,-.06,.070,.095,.09)],k=.05,up=(0,0,-1),part="t"); q([(.40,-.01,-.02,.050,.05,.05),(.455,-.02,.05,.036,.036,.036),(.455,-.03,.13,.028,.028,.028),(.41,-.04,.185,.022,.022,.022),(.35,-.045,.18,.016,.016,.016),(.33,-.045,.14,.010,.010,.010)],k=.015,up=(0,1,0),part="surla",seg=50)
    q([(.245,.085,-.06,.055,.014,.014),(.235,.100,.0,.060,.012,.012),(.25,.085,.06,.025,.008,.008)],k=.012,up=(0,1,0),part="uho"); q([(-.34,-.01,-.02,.02,.02,.02),(-.40,-.02,.05,.012,.012,.012),(-.40,-.03,.11,.006,.006,.006)],k=.02,part="t")
    for x0,y0,P in ((.13,-.035,[(.13,-.03,.08,.055,.06,.06),(.19,-.04,.19,.042,.045,.045),(.13,-.05,.27,.036,.038,.038),(.05,-.055,.305,.038,.045,.045)]),(.10,.05,[(.10,.05,.08,.055,.06,.06),(.16,.05,.20,.042,.045,.045),(.22,.03,.30,.036,.038,.038),(.24,.02,.37,.040,.046,.046)]),(-.24,-.03,[(-.24,-.03,.08,.06,.07,.07),(-.15,-.045,.19,.044,.048,.048),(-.22,-.055,.28,.036,.038,.038),(-.29,-.06,.315,.040,.046,.046)]),(-.27,.045,[(-.27,.045,.07,.06,.07,.07),(-.18,.045,.18,.044,.048,.048),(-.24,.03,.28,.036,.038,.038),(-.25,.02,.35,.040,.046,.046)])): q(P,k=.03,up=(0,1,0),part="noga",seg=30)
    A.ball((.345,.075,-.045),(.012,.006,.008),k=.008,cut=True); A.tube([(.33,.080,-.045,.016,.007,.007),(.36,.078,-.043,.016,.006,.006)],k=.008,up=(0,1,0),part="kapak")
    bora=lambda p:np.sin(p[:,0]*95+7*fbm(p*5,2,3))*.5+np.sin((p[:,2]+p[:,1])*80+6*fbm(p*6,2,8))*.5
    L.append(fin("mamutic_led",A,.0068,17000,lambda cl: mix(mix(mix(np.tile(hexc("#6f5a4a"),(len(cl.v),1)),hexc("#3f322a"),smooth(-.1,.6,fbm(cl.v*5,4,3))),hexc("#a08872"),smooth(.0,.7,fbm(cl.v*7,3,9))*.5),hexc("#2e241e"),smooth(.1,-.8,bora(cl.v))*.4),.58,lambda p,n:.0022*bora(p)*(np.abs(p[:,0])<.5)+.003*fbm(p*12,3,3)))
    # kljova: dug zavoj, uzduž prerezana; na prerezu slojevi
    K=Clay(); t=np.linspace(0,1,15); X=-.50+.98*t; Y=-.20+.52*(1-np.cos(t*1.9))*.52; r=.072*(1-t**3.2)+.004
    K.tube([(a,b,0,d,d,d) for a,b,d in zip(X,Y,r)],k=.004,seg=110,up=(0,0,1)); K.ball((0,0,3.0),(9,9,3.0),k=.002,cut=True); tt=np.linspace(0,1,400); XX=-.50+.98*tt; YY=-.20+.52*(1-np.cos(tt*1.9))*.52
    def ck(cl):
        v=cl.v; d=(v[:,0,None]-XX)**2+(v[:,1,None]-YY)**2; k=d.argmin(1); u=tt[k]; q=np.sqrt(d.min(1))/(.072*(1-u**3.2)+.004)
        c=mix(mix(np.tile(hexc("#cfae78"),(len(v),1)),hexc("#7d5b38"),smooth(-.1,.5,fbm(v*[7,7,7],3,3))*.75),hexc("#4a3826"),smooth(.15,.6,fbm(v*[3,3,3],3,8))*.55)
        f=u+.10*q; l=.5+.5*np.sin(f*120); m=.5+.5*np.sin(f*33+1); w=mix(mix(np.tile(hexc("#f1e3c0"),(len(v),1)),hexc("#b98f58"),smooth(.45,.95,l)*.8),hexc("#8a6238"),smooth(.75,1.,m)*.55); w=mix(w,hexc("#7a5634"),smooth(.86,.97,q)); w=mix(w,hexc("#4a3523"),smooth(.20,.12,u+.20*q))
        return mix(c,w,smooth(.6,.85,cl.n[:,2]))
    L.append(fin("kljova",K,.0042,12000,ck,.36,lambda p,n:.0022*fbm(p*[10,26,26],3,3)*(n[:,2]<.6)))
    # donja čeljust yukonskog konja s visokim zubima
    J=Clay()
    for z in (1,): J.tube([(.48,-.02,.045,.030,.032,.032),(.34,-.05,.055,.030,.055,.05),(.10,-.05,.11,.036,.095,.085),(-.16,-.05,.17,.038,.115,.11),(-.34,.0,.205,.030,.13,.15),(-.42,.14,.215,.020,.09,.09),(-.40,.27,.215,.016,.05,.05)],k=.03,up=(0,0,1),seg=50,mirror=True)
    J.tube([(.50,-.02,0,.045,.022,.03),(.40,-.05,0,.055,.030,.03),(.30,-.06,0,.050,.030,.03)],k=.03); J.ball((-.44,.25,.215),(.035,.022,.045),k=.02,mirror=True)
    for i in range(6): x=-.19+.066*i; z=np.interp(x,[-.2,.15],[.175,.098]); J.tube([(x,.0,z,.026,.030,.030),(x+.004,.062,z,.025,.029,.029)],k=.003,n=4.,up=UP,seg=4,mirror=True,part="zub")
    for z in (.012,.034): J.tube([(.50,-.005,z,.014,.018,.018),(.555,.035,z*1.25,.010,.013,.013)],k=.004,mirror=True,part="zub")
    L.append(fin("celjust_konja",J,.0074,10000,lambda cl: mix(col(*SMED)(cl),mix(np.tile(hexc("#d9c59a"),(len(cl.v),1)),hexc("#5b442f"),smooth(.2,-.5,np.sin(cl.v[:,0]*95))*.6),cl.tagw("part","zub",.006)),.5,lambda p,n:.003*fbm(p*14,3,3)))
    # krilca kornjaša pipe: dva tvrda pokrova s brazdama na grudi smrznutog mulja
    W=Clay(); W.tube([(-.48,-.16,0,.28,.08,.08),(0,-.15,0,.42,.10,.09),(.48,-.16,0,.28,.08,.08)],k=.06,n=2.8,part="tlo"); W.tube([(-.30,-.02,.085,.085,.10,.05),(-.05,.03,.105,.115,.13,.06),(.16,.02,.100,.100,.12,.06),(.27,-.03,.07,.05,.06,.04)],k=.02,up=(0,1,0),part="k"); W.tube([(-.26,-.03,-.16,.085,.09,.05),(-.02,.02,-.20,.110,.12,.06),(.19,.01,-.235,.095,.11,.06),(.30,-.04,-.235,.045,.05,.04)],k=.02,up=(0,1,0),part="k"); jam=lambda p:smooth(.25,.9,np.sin((p[:,0]+.12*p[:,2])*105)*np.sin((p[:,2]-.10*p[:,0])*150))
    L.append(fin("krilca_kornjasa",W,.0066,11000,lambda cl: mix(col(*BLATO)(cl),mix(mix(np.tile(hexc("#4a3526"),(len(cl.v),1)),hexc("#9c8a6c"),smooth(.1,.6,fbm(cl.v*[40,40,40],2,3))*.45),hexc("#1a110c"),jam(cl.v)*.9),cl.tagw("part","k",.010)),.42,lambda p,n:-.010*jam(p)*(p[:,1]>-.05)+.005*fbm(p*12,3,3)*(p[:,1]<-.06)))
    # grumen zlata
    Z=Clay(); rs=np.random.RandomState(21)
    for i in range(22): d=rs.normal(size=3); d/=np.linalg.norm(d); Z.ball(d*[.30,.16,.22]*rs.uniform(.4,1.05),rs.uniform(.07,.16,3),k=.045)
    for i in range(9): d=rs.normal(size=3); d/=np.linalg.norm(d); Z.ball(d*[.42,.24,.32],rs.uniform(.04,.08,3),k=.03,cut=True)
    L.append(fin("zlatni_grumen",Z,.0080,7000,lambda cl: mix(mix(np.tile(hexc("#e0a628"),(len(cl.v),1)),hexc("#8a5a12"),smooth(.1,-.6,fbm(cl.v*6,3,3))),hexc("#ffe07a"),smooth(.2,.7,fbm(cl.v*9,2,7))*.6),.28,lambda p,n:.006*fbm(p*11,3,3)))
    return L
def rijetko():
    L=[]
    # vučica Zhùr: sklupčano mladunče s krznom, na pločici tla
    A=Clay(); A.tube([(-.50,-.16,0,.28,.07,.07),(0,-.15,0,.42,.09,.09),(.50,-.16,0,.28,.07,.07)],k=.06,n=2.8,part="tlo"); q=lambda P,**k: A.tube(P,**k)
    a=np.linspace(-2.6,.9,9); q([(-.05+.20*np.cos(t),-.0+.01*np.sin(i),-.02+.17*np.sin(t),w,w*1.05,w) for i,(t,w) in enumerate(zip(a,(.055,.085,.105,.115,.118,.115,.105,.09,.075)))],k=.05,up=UP,part="v",seg=60)
    q([(.06,.02,.13,.065,.065,.06),(.16,.03,.20,.078,.075,.065),(.26,.01,.22,.060,.055,.05),(.35,-.01,.21,.038,.036,.034),(.41,-.02,.20,.024,.022,.022)],k=.04,part="v"); q([(.13,.085,.155,.032,.012,.012),(.10,.115,.135,.022,.009,.009),(.08,.13,.12,.006,.005,.005)],k=.012,up=UP,part="v"); q([(.13,.06,.265,.032,.012,.012),(.10,.085,.295,.022,.009,.009),(.085,.095,.31,.006,.005,.005)],k=.012,up=UP,part="v")
    for P in ([(.10,-.03,.02,.045,.045,.045),(.24,-.06,.03,.032,.032,.032),(.37,-.075,.06,.030,.026,.026)],[(.08,-.04,-.06,.045,.045,.045),(.22,-.065,-.07,.032,.032,.032),(.36,-.08,-.05,.030,.026,.026)],[(-.18,-.05,-.14,.050,.05,.05),(-.02,-.07,-.24,.034,.034,.034),(.13,-.08,-.24,.030,.026,.026)]): q(P,k=.03,part="v")
    q([(-.19,-.01,-.11,.05,.05,.05),(-.285,-.03,.0,.040,.040,.040),(-.30,-.05,.14,.034,.034,.034),(-.22,-.06,.27,.014,.014,.014)],k=.03,part="v"); A.ball((.245,.045,.262),(.012,.008,.008),k=.006,cut=True)
    L.append(fin("vucic",A,.0066,17000,lambda cl: mix(col(*BLATO)(cl),mix(mix(np.tile(hexc("#7d6246"),(len(cl.v),1)),hexc("#4d3a2a"),smooth(-.1,.5,fbm(cl.v*[30,8,30],3,3))),hexc("#2a1f18"),smooth(.385,.405,cl.v[:,0])*(cl.v[:,1]>-.06)),cl.tagw("part","v",.010)),.85,lambda p,n:.006*fbm(p*[34,9,34],3,3)*(p[:,1]>-.08)+.004*fbm(p*11,3,3)*(p[:,1]<-.08)))
    # sjekutić divovskog dabra: zavijen, izbrazdan, s narančastom caklinom
    D=Clay(); t=np.linspace(-1.05,1.0,11); D.tube([(.50*np.sin(a_)*1.0,.52*np.cos(a_)-.36,0,.062*(1-.75*smooth(.86,1.0,a_)),.070,.070*(1-.75*smooth(.84,1.0,a_))) for a_ in t],k=.004,seg=90,n=2.6)
    br=lambda p:np.sin(p[:,2]*210)
    L.append(fin("sjekutic_dabra",D,.0058,8000,lambda cl: mix(mix(mix(np.tile(hexc("#cfae78"),(len(cl.v),1)),hexc("#7a4f28"),smooth(-.1,.5,fbm(cl.v*6,3,3))*.6),hexc("#b5661f"),smooth(.0,.5,(cl.n*np.c_[cl.v[:,0],cl.v[:,1]+.36,cl.v[:,2]*0]).sum(1)/.5)*.8),hexc("#4a2f1a"),smooth(.1,-.8,br(cl.v))*.35),.32,lambda p,n:.0035*br(p)))
    # kost noge yukonske deve: na dnu razdvojena u dva kraja
    C=Clay(); C.tube([(-.49,.0,0,.085,.080,.080),(-.40,.0,0,.070,.066,.066),(-.15,.0,0,.050,.048,.048),(.14,.0,0,.050,.046,.046),(.28,.0,0,.062,.046,.046)],k=.03)
    for z in (1,-1): C.tube([(.24,.0,.028*z,.035,.042,.042),(.36,.0,.052*z,.034,.042,.042),(.445,.0,.066*z,.040,.050,.050)],k=.014); C.tube([(.46,.0,.066*z-.034,.052,.052,.052),(.46,.0,.066*z+.034,.052,.052,.052)],k=.012); C.ball((.46,.0,.066*z),(.07,.062,.010),k=.01)
    C.ball((.42,0,0),(.13,.09,.014),k=.012,cut=True); C.ball((-.545,0,.035),(.05,.06,.035),k=.02,cut=True,mirror=True); C.tube([(-.35,.055,0,.012,.014,.014),(.2,.050,0,.010,.012,.012)],k=.012,cut=True)
    L.append(fin("kost_deve",C,.0062,8000,SMED,.55,lambda p,n:.0028*fbm(p*[9,26,26],3,3)))
    return L
def tekunica():
    """tekunica dugačka 35 cm: jedna stoji na stražnjim nogama, druga trči; mjere u metrima"""
    L=[]
    for ime in ("stoji","trci"):
        B=Clay(); st=ime=="stoji"; M=(lambda P:[(.0+x*.16-y*.0,y,z,w,a,b) for x,y,z,w,a,b in P])
        if st:
            B.tube([(-.035,.045,0,.040,.042,.042),(-.020,.095,0,.044,.044,.046),(.002,.155,0,.036,.036,.038),(.012,.195,0,.025,.025,.026)],k=.02,up=UP,part="t"); hx,hy=.022,.222; B.tube([(-.05,.030,0,.014,.014,.014),(-.11,.014,0,.013,.012,.012),(-.155,.022,0,.008,.008,.008)],k=.012,part="rep")
            for z in (1,): B.tube([(.018,.150,.026,.010,.010,.010),(.040,.118,.022,.007,.007,.007),(.050,.128,.012,.005,.005,.005)],k=.006,mirror=True,part="t"); B.tube([(-.02,.030,.030,.018,.018,.018),(.020,.010,.034,.010,.008,.008),(.045,.008,.034,.006,.005,.005)],k=.010,mirror=True,part="t")
        else:
            B.tube([(-.10,.050,0,.030,.030,.030),(-.05,.060,0,.042,.040,.040),(.02,.060,0,.040,.038,.038),(.075,.070,0,.027,.027,.028)],k=.02,part="t"); hx,hy=.112,.090; B.tube([(-.115,.050,0,.014,.014,.014),(-.17,.052,0,.014,.013,.013),(-.22,.060,0,.008,.008,.008)],k=.012,part="rep")
            B.tube([(.050,.045,.024,.012,.012,.012),(.085,.020,.026,.008,.008,.008),(.110,.008,.026,.006,.005,.005)],k=.008,mirror=True,part="t"); B.tube([(-.07,.042,.028,.018,.018,.018),(-.11,.020,.032,.010,.009,.009),(-.135,.008,.034,.006,.005,.005)],k=.008,mirror=True,part="t")
        B.tube([(hx-.022,hy-.004,0,.023,.022,.022),(hx,hy+.004,0,.024,.022,.022),(hx+.026,hy-.002,0,.016,.014,.015),(hx+.044,hy-.007,0,.008,.007,.008)],k=.012,part="g"); B.ball((hx-.014,hy+.021,.016),(.005,.007,.006),k=.004,mirror=True,part="g"); B.ball((hx+.008,hy+.006,.0205),(.0062,.0062,.0045),k=.001,mirror=True,part="oko")
        cl=B; cl.build(.0034,2600 if st else 2400,None); v,n=cl.v,cl.n; pj=smooth(.25,.6,noise(v*130,3))
        c=np.tile(hexc("#8a6a44"),(len(v),1)); c=mix(c,hexc("#c98f4e"),smooth(.2,.9,n[:,0]*(1 if st else 0)-n[:,1]*(0 if st else 1))*.8); c=mix(c,hexc("#efe2c2"),pj*smooth(-.1,.5,(-n[:,0] if st else n[:,1]))*.75); c=mix(c,hexc("#b0703a"),cl.tagw("part","g",.004)*.45); c=mix(c,hexc("#4a3423"),smooth(-.12,-.15,v[:,0]) if st else smooth(-.18,-.21,v[:,0])); ok=cl.tagw("part","oko",.0008); c=mix(c,hexc("#0d0906"),ok)
        L.append(dict(name=ime,v=v,n=n,f=cl.f,c=np.c_[c,np.where(ok>.5,.1,.85)]))
    return L
if __name__=="__main__":
    for e in sys.argv[1:] or ("sitno","rijetko","tekunica"):
        M=globals()[e](); x=0
        for m in M: m["at"]=[round(x,3),0,0]; x+=1.4 if e!="tekunica" else 0
        ao1(M,24)
        for m in M: m["c"][:,:3]*=(.40+.60*m["ao"])[:,None]
        print(e,glb(f"../site/models/{e+'-yukon' if e!='tekunica' else e}.glb",M),[(m["name"],len(m["f"])) for m in M])
