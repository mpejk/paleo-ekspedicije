"""Fosili novih krajeva: python kosti_krajeva.py [gobi|alberta|morrison|kemkem|patagonija]  ->  ../site/models/sitno-<kraj>.glb
Mjere: najdulja strana oko 1; u igri svaki predmet dobiva stvarnu veličinu."""
from skeleton import *
def col(a,b,c,f=3.,s=1): return lambda cl: mix(mix(np.tile(hexc(a),(len(cl.v),1)),hexc(b),smooth(-.25,.6,fbm(cl.v*f,4,s))),hexc(c),smooth(.25,.85,fbm(cl.v*f*2.3,3,s+4))*.55)
CREAM,RUST,GREY=("#d8c6a0","#a5825a","#efe4c6"),("#9a6a45","#5f3d28","#c79c6c"),("#6f665c","#3f3a36","#a3968a")
def fin(nm,cl,h,tr,c,rough=.62,disp=None,size=1.,f=3.):
    cl.build(h,tr,disp); C=col(*c,f=f)(cl) if isinstance(c,tuple) else c(cl); v=cl.v; o=(v.min(0)+v.max(0))/2; k=size/max(v.max(0)-v.min(0)); m=dict(name=nm,v=(v-o)*k,n=cl.n,f=cl.f,c=np.c_[C,np.full(len(v),rough)]); return m
def teropod(nm,wb=.62,h=1.,horn=0,c=RUST,teeth=13,long=1.0):
    """lubanja velikog teropoda s pravim otvorima; wb = širina straga, horn = rogovi ispred očiju"""
    S=Clay(); W=lambda P:[(3.9+(x-3.9)*long,4.5+(y-4.5)*h,z*w_(x),r*w_(x),a*h,b*h) for x,y,z,r,a,b in P]; w_=lambda x:np.interp(x,[3.9,4.4,4.8,5.3],[wb,wb*1.08,.9,.92])
    S.tube(W([(3.9,4.6,0,.24,.2,.22),(4.1,4.62,0,.40,.23,.28),(4.36,4.6,0,.33,.24,.25),(4.66,4.55,0,.21,.225,.215),(4.95,4.48,0,.18,.205,.18),(5.17,4.42,0,.155,.18,.15),(5.27,4.38,0,.11,.12,.11)]),k=.05,n=2.8)
    S.tube(W([(4.62,4.78,.12,.035,.03,.05),(4.45,4.85,.21,.06,.05,.07),(4.27,4.82,.27,.05,.05,.07)]),k=.04,mirror=True); S.tube(W([(5.1,4.6,.05,.04,.03,.05),(4.85,4.7,.075,.04,.04,.05),(4.6,4.77,.10,.05,.03,.05)]),k=.04,mirror=True); S.tube(W([(3.94,4.82,.0,.07,.06,.08),(3.86,4.78,.17,.05,.05,.07),(3.86,4.6,.30,.04,.06,.08)]),k=.05,mirror=True); S.tube(W([(4.0,4.42,.33,.035,.09,.09),(3.98,4.28,.33,.04,.05,.05)]),k=.04,up=(1,0,0),mirror=True)
    if horn: S.tube(W([(4.52,4.80,.17,.045,.07,.08),(4.47,4.80+.17*horn,.20,.032,.07,.05),(4.42,4.80+.30*horn,.215,.012,.03,.02)]),k=.05,up=(1,0,0),mirror=True)
    H=lambda P,k=.03: S.tube(W(P),k=k,cut=True,mirror=True)
    H([(4.4,4.70,.36,.16,.085,.085),(4.37,4.60,.36,.16,.05,.07)]); H([(4.16,4.66,.42,.17,.11,.07),(4.12,4.47,.42,.17,.055,.07)]); H([(4.86,4.52,.26,.16,.08,.085),(4.64,4.55,.28,.16,.115,.12)]); H([(5.03,4.42,.21,.1,.022,.022),(5.0,4.42,.21,.1,.022,.022)],.015); H([(5.18,4.50,.14,.10,.040,.036),(5.06,4.54,.14,.10,.035,.032)],.02)
    S.tube(W([(3.95,4.38,0,.24,.16,.2),(4.5,4.40,0,.2,.14,.2),(5.0,4.33,0,.11,.08,.16)]),k=.04,cut=True)
    S.tube(W([(3.95,4.16,.335,.035,.10,.11),(4.25,4.12,.29,.035,.12,.12),(4.6,4.09,.20,.035,.08,.09),(4.95,4.08,.13,.04,.07,.08),(5.16,4.10,.05,.05,.07,.07),(5.19,4.10,0,.05,.065,.07)]),k=.035,mirror=True); S.tube(W([(3.98,4.32,.33,.035,.08,.08),(3.94,4.18,.33,.035,.07,.07)]),k=.03,up=(1,0,0),mirror=True)
    rs=np.random.RandomState(4)
    for xs,y0,ln,dn in ((np.linspace(4.45,5.25,teeth),4.31,.16,-1),(np.linspace(4.5,5.14,teeth-1),4.14,.10,1)):
        for x in xs:
            L=ln*(.7+.5*rs.rand()); z=np.interp(x,[4.3,4.7,4.98,5.18,5.27],[.265,.185,.155,.115,.04]); S.tube(W([(x,y0,z,.018,.024,.024),(x-.01,y0+dn*L*.55,z,.014,.018,.018),(x-.04,y0+dn*L,z*.98,.004,.004,.004)]),k=.004,up=(1,0,0),seg=5,mirror=True)
    return fin(nm,S,.0098,11000,c)
def rogati(nm,nos=1.,ovr=1.,kuke=1,c=GREY,uski=1.,visok=1.):
    """lubanja rogatog dinosaura: kljun, nosni rog, obrazi, ovratnik s dva velika otvora"""
    S=Clay(); w=uski
    S.tube([(-.25,.12,0,.26*w,.22,.24),(.05,.10,0,.27*w,.25,.26),(.32,.02,0,.20*w,.24*visok,.24),(.58,-.08,0,.12*w,.20*visok,.20),(.78,-.17,0,.06*w,.15,.14),(.87,-.27,0,.022,.09,.08)],k=.06,n=2.3)
    S.tube([(.10,-.05,.25*w,.05,.10,.12),(-.08,-.20,.33*w,.04,.07,.08),(-.14,-.32,.36*w,.012,.02,.02)],k=.05,mirror=True)
    for a in np.linspace(-80,80,15):
        r=np.radians(a); d=np.array([-.62*np.cos(r)-.06,.62*np.cos(r),np.sin(r)*.86]); o=np.array([-.20,.24,np.sin(r)*.20]); l=(.62+.06*np.cos(2*r))*ovr; e=o+d*l
        S.tube([(*o,.10,.07,.07),(*(o+d*l*.55),.10,.040,.040),(*e,.095,.045,.045)],k=.05,up=(.7,.7,0))
        if kuke: S.ball(tuple(e+d*.02),(.035,.05,.05),k=.02)
    C=np.array([-.20,.24,0])+np.array([-.62-.06,.62,0])*.36*ovr
    S.tube([(C[0]-.10,C[1]+.12,.235*ovr,.12,.13*ovr,.13*ovr),(C[0]+.08,C[1]-.10,.225*ovr,.10,.13*ovr,.13*ovr)],k=.03,up=(.7,.7,0),cut=True,mirror=True)
    if kuke:
        for q in (.10,): b=C+np.array([-.28,.28,0])*ovr; S.tube([(b[0]+.02,b[1]-.02,q,.035,.045,.045),(b[0]+.09,b[1]+.14,q+.03,.032,.035,.035),(b[0]+.26,b[1]+.10,q+.04,.022,.024,.024),(b[0]+.33,b[1]-.02,q+.04,.006,.008,.008)],k=.03,mirror=True)
    if nos: S.tube([(.40,.16*visok,0,.07,.11,.11),(.43,.40*nos,0,.052,.075,.075),(.49,.62*nos,0,.032,.045,.045),(.58,.78*nos,0,.006,.008,.008)],k=.05,up=(1,0,0))
    S.tube([(.17,.27,.17*w,.055,.05,.05),(.18,.33,.19*w,.025,.02,.02)],k=.04,mirror=True)
    S.ball((.14,.13,.31*w),(.085,.085,.13),k=.02,cut=True,mirror=True); S.ball((.52,.0,.22*w),(.10,.075,.16),k=.03,cut=True,mirror=True); S.tube([(-.12,.04,.36*w,.10,.05,.05),(-.16,-.05,.38*w,.10,.05,.05)],k=.03,cut=True,mirror=True)
    S.tube([(-.05,-.30,.20*w,.05,.07,.07),(.25,-.36,.15*w,.05,.07,.07),(.55,-.40,.07*w,.05,.06,.06),(.76,-.36,0,.045,.07,.05)],k=.05,mirror=True); S.tube([(-.05,-.32,.22*w,.04,.05,.05),(-.10,-.12,.24*w,.04,.06,.06)],k=.04,up=(1,0,0),mirror=True)
    return fin(nm,S,.0115,11000,c)
def gobi():
    N=Clay(); M=lambda x,z:.02+.10*np.exp(-(x*x+z*z)/.10)
    N.tube([(-.55,-.10,0,.30,.10,.05),(-.25,-.05,0,.50,.12,.09),(0,-.02,0,.56,.13,.12),(.25,-.05,0,.50,.12,.09),(.55,-.10,0,.30,.10,.05)],k=.12)
    tag=[]
    for R,n,o in ((.40,9,0),(.44,9,.12)):
        for i in range(n):
            a=(i+.5*(R>.41))/n*2*np.pi+o; c,s=np.cos(a),np.sin(a); r0,r1=R-.155,R+.115; y=.085+(.045 if R<.41 else 0); P=lambda r,t,dy:(c*r,y+dy,s*r,t,t,t)
            N.tube([P(r0,.018,.035),P(r0+.05,.050,.030),P(r0+.13,.058,.010),P(r1-.05,.048,-.02),P(r1,.016,-.035)],k=.008,part="jaje",up=(0,1,0))
    def pn(cl): v=cl.v; e=cl.tagw("part","jaje",.012); c=mix(np.tile(hexc("#b3683f"),(len(v),1)),hexc("#d59a66"),smooth(-.2,.6,fbm(v*6,3,2))); q=mix(np.tile(hexc("#cbb49a"),(len(v),1)),hexc("#7d5a48"),smooth(-.1,.7,fbm(v*9,3,7))*.6); return mix(c,q,e)
    a=fin("gnijezdo",N,.0098,12000,pn,.7,lambda p,n:.004*fbm(p*16,3,3))
    K=Clay(); K.tube([(-.42,.20,0,.10,.15,.16),(-.26,.26,0,.085,.14,.13),(.0,.25,0,.066,.105,.10),(.24,.10,0,.046,.07,.07),(.40,-.14,0,.026,.038,.04),(.47,-.38,0,.004,.006,.006)],k=.02,n=2.4,seg=44); K.tube([(-.44,.05,0,.06,.09,.07),(-.38,.12,0,.05,.08,.07)],k=.05); K.tube([(-.30,.27,.11,.03,.018,.018),(.0,.25,.085,.03,.014,.014),(.26,.08,.06,.03,.010,.010),(.38,-.12,.04,.02,.006,.006)],k=.02,cut=True,mirror=True); K.ball((-.55,.22,0),(.10,.11,.12),k=.03,cut=True)
    b=fin("kandza_velociraptor",K,.0105,4200,("#4a3a2e","#251c17","#8a6b4c"),.42,f=5)
    return [rogati("lubanja_protoceratops",0,.92,0,CREAM,.82,1.06),a,b]
def alberta():
    P=Clay(); P.tube([(-.30,-.02,0,.12,.12,.16),(-.12,.0,0,.13,.14,.16),(.10,-.06,0,.10,.13,.13),(.30,-.15,0,.075,.10,.09),(.46,-.23,0,.095,.045,.05),(.54,-.27,0,.075,.025,.035)],k=.04,n=2.3); P.ball((-.08,.06,.13),(.07,.07,.09),k=.02,cut=True,mirror=True); P.tube([(.36,-.10,.07,.05,.022,.022),(.22,-.05,.10,.05,.022,.022)],k=.02,cut=True,mirror=True); P.tube([(-.24,.0,.14,.05,.05,.05),(-.26,-.10,.14,.05,.04,.04)],k=.02,cut=True,mirror=True)
    P.tube([(.22,-.03,0,.035,.045,.045),(-.02,.16,0,.055,.07,.07),(-.34,.36,0,.056,.078,.078),(-.68,.50,0,.052,.076,.076),(-.98,.54,0,.046,.070,.070),(-1.10,.53,0,.02,.03,.03)],k=.05); P.tube([(-.10,.24,.052,.012,.010,.010),(-.5,.45,.056,.012,.010,.010),(-.95,.545,.046,.012,.010,.010)],k=.015,cut=True,mirror=True)
    P.tube([(-.20,-.18,.10,.032,.06,.06),(.08,-.24,.075,.035,.055,.055),(.34,-.30,.05,.03,.035,.035),(.50,-.31,0,.06,.02,.025)],k=.03,mirror=True); P.tube([(-.24,-.05,.11,.03,.05,.05),(-.24,-.18,.10,.03,.05,.05)],k=.03,up=(1,0,0),mirror=True)
    B=Clay(); B.tube([(.62,.0,0,.055,.06,.06),(.40,.0,0,.055,.062,.062),(.10,.0,0,.075,.07,.07),(-.05,.0,0,.10,.08,.08)],k=.03,n=2.6)
    for x in (.52,.40,.28,.16): B.tube([(x,.0,.045,.02,.05,.05),(x-.09,.0,.075,.02,.025,.025)],k=.02,mirror=True)
    B.ball((-.24,.0,.17),(.21,.095,.155),k=.03,mirror=True); B.ball((-.42,.0,.03),(.12,.085,.12),k=.03,mirror=True); B.ball((-.10,.0,0),(.14,.08,.09),k=.03); B.tube([(-.05,.10,0,.02,.02,.02),(-.40,.09,0,.02,.02,.02)],k=.03,cut=True)
    G=Clay(); G.tube([(0,.50,0,.13,.17,.17),(0,.22,0,.14,.19,.19),(-.02,-.05,0,.115,.15,.15),(-.08,-.30,0,.07,.09,.09),(-.17,-.50,0,.008,.012,.012)],k=.02,up=(1,0,0),seg=34)
    def tp(cl): v=cl.v; e=mix(np.tile(hexc("#6b3d22"),(len(v),1)),hexc("#2b1810"),smooth(-.3,.7,fbm(v*[9,2,9],3,3))); return mix(e,hexc("#a98d63"),smooth(.10,.18,v[:,1]))
    R=Clay(); R.tube([(0,-.45,0,.15,.22,.22),(0,-.22,0,.115,.17,.17),(.02,.05,0,.08,.12,.12),(.08,.30,0,.048,.065,.065),(.17,.50,0,.008,.010,.010)],k=.04,up=(1,0,0),seg=30); R.ball((0,-.58,0),(.14,.12,.18),k=.05,cut=True)
    return [rogati("lubanja_centrosaurus",1.0,.78,1,GREY),fin("lubanja_parasaurolophus",P,.0098,9500,("#7a6a58","#463c33","#a8987f")),fin("batina_euoplocephalus",B,.0088,8000,("#7b6c5a","#463b30","#a7967c"),.72,lambda p,n:.006*fbm(p*14,3,3)),fin("zub_gorgosaurus",G,.0105,3400,tp,.3),fin("rog_centrosaurus",R,.0115,3000,GREY,.7,lambda p,n:.005*fbm(p*[14,4,14],3,3))]
def morrison():
    L=Clay(); L.tube([(0,-.50,0,.11,.17,.17),(0,-.38,0,.085,.24,.24),(0,-.10,0,.050,.37,.37),(0,.14,0,.040,.33,.33),(0,.36,0,.028,.17,.17),(0,.50,0,.010,.03,.03)],k=.03,up=(1,0,0),n=2.,seg=40)
    pl=fin("ploca_stegosaurus",L,.0085,6500,("#8d7f70","#544a42","#b9a98f"),.75,lambda p,n:.010*np.abs(fbm(p*[7,4,1],3,3))*(p[:,1]>-.3)+.004*fbm(p*20,2,5))
    T=Clay(); T.tube([(-.50,.0,0,.085,.12,.12),(-.42,.01,0,.075,.10,.10),(-.15,.035,0,.058,.066,.066),(.20,.035,0,.038,.042,.042),(.50,.0,0,.006,.008,.008)],k=.02,seg=34); T.ball((-.56,-.02,0),(.07,.08,.06),k=.03,cut=True)
    V=Clay(); V.tube([(-.30,0,0,.215,.205,.205),(-.20,0,0,.185,.18,.18),(.0,.01,0,.130,.14,.135),(.20,0,0,.180,.175,.175),(.31,0,0,.205,.195,.195)],k=.02,n=2.4,seg=34); V.ball((.62,0,0),(.27,.36,.36),k=.03,cut=True); V.ball((-.62,0,0),(.27,.36,.36),k=.03,cut=True); V.ball((.0,.03,.17),(.14,.085,.10),k=.03,cut=True,mirror=True)
    V.tube([(-.02,.12,0,.14,.13,.15),(-.03,.30,0,.10,.11,.13),(-.05,.44,0,.07,.08,.10)],k=.06,up=(1,0,0)); V.tube([(-.05,.42,.02,.05,.09,.09),(-.09,.62,.07,.035,.08,.08),(-.13,.82,.13,.028,.055,.06)],k=.04,up=(1,0,0),mirror=True)
    V.tube([(-.02,.26,.06,.05,.09,.09),(-.04,.33,.26,.035,.08,.08),(-.05,.34,.44,.04,.07,.07)],k=.05,up=(1,0,0),mirror=True); V.tube([(.02,.20,.07,.04,.03,.03),(.22,.30,.10,.05,.03,.03)],k=.04,mirror=True); V.tube([(-.10,.22,.07,.04,.03,.03),(-.28,.30,.09,.05,.03,.03)],k=.04,mirror=True)
    R=Clay(); R.tube([(-.24,0,0,.185,.19,.19),(-.12,0,0,.15,.16,.16),(.0,.01,0,.120,.135,.13),(.12,0,0,.15,.16,.16),(.24,0,0,.185,.19,.19)],k=.02,n=2.3,seg=34); R.ball((.56,0,0),(.27,.34,.34),k=.03,cut=True); R.ball((-.56,0,0),(.27,.34,.34),k=.03,cut=True)
    R.tube([(-.02,.12,0,.09,.13,.13),(-.10,.32,0,.05,.10,.10),(-.22,.60,0,.035,.085,.08),(-.26,.68,0,.03,.06,.05)],k=.05,up=(1,0,0)); R.tube([(0,.10,.08,.06,.13,.13),(-.02,.12,.26,.040,.17,.16),(-.05,.13,.46,.036,.155,.15),(-.08,.13,.60,.028,.10,.10)],k=.05,up=(1,0,0),n=2.6,mirror=True)
    R.tube([(-.02,.40,.36,.075,.075,.075),(-.03,-.15,.39,.062,.062,.062)],k=.012,cut=True); R.tube([(-.10,.24,0,.04,.03,.03),(-.30,.30,0,.04,.03,.03)],k=.04)
    def pr(cl): v=cl.v; c=col(*RUST)(cl); d=np.hypot(v[:,0]+.02,v[:,2]-.37); return mix(c,hexc("#ecd2a6"),smooth(.135,.08,d)*.85)
    return [teropod("lubanja_allosaurus",.66,1.0,1.0),pl,fin("siljak_stegosaurus",T,.0088,3400,("#83756a","#4b423c","#b09f88"),.6,lambda p,n:.003*fbm(p*[6,24,24],3,3)),fin("kraljezak_diplodocus",V,.0105,8500,("#8f8172","#544b43","#b5a58c")),fin("kraljezak_probijen",R,.0098,7000,pr)]
# mali skriveni nalazi, po tri u svakom kraju
def gobi_mali():
    A=Clay(); A.tube([(-.50,-.13,0,.10,.022,.022),(-.36,-.02,.02,.30,.028,.028),(-.12,.06,0,.36,.030,.030),(.14,.06,-.03,.33,.030,.030),(.34,-.01,0,.24,.028,.028),(.47,-.10,.05,.08,.022,.022)],k=.02)
    def lj(p,n): return .011*np.clip(np.sin(p[:,2]*62+fbm(p*[5,5,5],3,2)*5),0,1)*(n[:,1]>.2)
    Z=Clay(); Z.tube([(-.46,.03,0,.17,.12,.12),(-.30,.06,0,.21,.15,.14),(-.12,.05,0,.155,.13,.12),(.02,.02,0,.105,.10,.10),(.22,-.02,0,.070,.066,.07),(.42,-.05,0,.045,.046,.05),(.50,-.06,0,.022,.026,.026)],k=.03,n=2.2); Z.tube([(-.30,-.02,.21,.022,.030,.030),(-.14,-.05,.245,.020,.028,.028),(.03,-.05,.17,.020,.026,.026),(.10,-.04,.08,.02,.03,.03)],k=.03,mirror=True); Z.ball((-.06,.05,.155),(.105,.085,.075),k=.02,cut=True,mirror=True)
    Z.tube([(-.36,-.05,.17,.018,.055,.05),(-.24,-.15,.13,.020,.035,.035),(.05,-.135,.055,.018,.030,.026),(.30,-.115,.022,.018,.022,.020),(.45,-.105,0,.018,.018,.018)],k=.02,mirror=True)
    for x in np.linspace(-.02,.26,7): Z.tube([(x,-.055,np.interp(x,[-.02,.26],[.075,.04]),.016,.018,.018),(x,-.098,np.interp(x,[-.02,.26],[.072,.038]),.007,.008,.008)],k=.006,up=(1,0,0),seg=6,mirror=True)
    Z.tube([(.47,-.07,.012,.010,.014,.014),(.485,-.125,.012,.004,.006,.006)],k=.005,up=(1,0,0),seg=6,mirror=True); Z.tube([(.44,-.10,.010,.008,.012,.012),(.53,-.085,.010,.004,.005,.005)],k=.005,seg=6,mirror=True)
    U=Clay(); U.tube([(-.50,.02,0,.060,.085,.075),(-.40,.0,0,.052,.062,.060),(-.20,.022,0,.040,.044,.044),(.05,.034,0,.037,.040,.040),(.30,.018,0,.040,.042,.042),(.45,-.01,0,.056,.056,.056),(.50,-.015,0,.050,.046,.046)],k=.03,seg=26); U.ball((-.46,.105,0),(.05,.05,.045),k=.03); U.ball((-.40,.10,0),(.045,.045,.08),k=.02,cut=True)
    for x in np.linspace(-.20,.26,6): U.ball((x,np.interp(x,[-.20,.05,.30],[.062,.072,.058]),.012),(.020,.014,.014),k=.012)
    O=Clay(); O.tube([(-.50,-.05,0,.12,.05,.05),(-.28,-.02,0,.30,.09,.06),(0,.0,0,.36,.11,.06),(.28,-.02,0,.28,.09,.06),(.50,-.05,0,.10,.05,.05)],k=.05); O.tube([(-.46,.0,0,.035,.05,.05),(-.10,.10,0,.05,.13,.05),(.20,.09,0,.045,.11,.05),(.46,.0,0,.03,.05,.05)],k=.10); O.ball((0,-.18,0),(.36,.11,.24),k=.05,cut=True)
    return [fin("ljuska_jajeta",A,.0085,3000,("#c9b294","#8a6a52","#e6d5ba"),.6,lj),fin("lubanja_sisavca",Z,.0085,8000,("#e0cda4","#a9855a","#f3e8cb"),.55,None),fin("podlaktica_velociraptor",U,.0075,5000,("#cdb48c","#93714b","#ead9b6"),.55),fin("ostoderm_pinacosaurus",O,.0095,3200,("#b99c7c","#74573f","#d9c2a0"),.75,lambda p,n:-.016*np.clip(fbm(p*17,2,4)+.1,0,1))]
def alberta_mali():
    J=Clay(); J.ball((-.08,0,0),(.36,.27,.26),k=.08); J.ball((.24,.05,.04),(.24,.20,.21),k=.10); J.ball((-.30,-.08,-.06),(.18,.14,.16),k=.08)
    def ja(cl): v=cl.v; c=mix(np.tile(hexc("#d9861d"),(len(v),1)),hexc("#7a3207"),smooth(-.3,.5,fbm(v*4,4,3))*.75); c=mix(c,hexc("#ffc861"),smooth(.15,.5,cl.n[:,1])*.5); d=np.min([np.hypot((v[:,0]-.02-x)/.05,(v[:,1]-.05-y)/.026)+20*(v[:,2]<0) for x,y in ((0,0),(.055,.01),(-.05,-.004))],0); l=np.min([np.abs((v[:,1]-.05)-s*(v[:,0]-.02-x)*2.2)*18+3*(np.hypot(v[:,0]-.02,v[:,1]-.05)>.11)+20*(v[:,2]<0) for x in (-.03,.02,.05) for s in (1,-1)],0); return mix(c,hexc("#2a1204"),np.maximum(smooth(1.05,.8,d),smooth(.35,.15,l)*.7))
    K=Clay(); K.tube([(-.50,.0,0,.22,.03,.03),(-.26,.035,0,.33,.04,.04),(.0,.05,0,.36,.045,.045),(.26,.035,0,.34,.04,.04),(.50,.0,0,.24,.03,.03)],k=.02,n=3.4)
    def ja2(p,n):
        q=p*[13,1,13]; h=np.zeros(len(p))
        for i in range(-8,9):
            for j in range(-7,8): h=np.maximum(h,np.clip(1-np.hypot(q[:,0]-i-.5*(j%2),q[:,2]-j*.87)/.42,0,1))
        return -.020*h*(n[:,1]>.4)
    P=Clay(); P.tube([(-.48,.0,0,.13,.14,.13),(-.36,.0,0,.125,.13,.12),(-.10,-.01,0,.070,.080,.075),(.20,-.01,0,.065,.070,.065),(.38,.0,0,.095,.10,.095),(.48,.0,0,.085,.09,.085)],k=.03,seg=30); P.ball((.42,.03,.12),(.07,.05,.05),k=.02,cut=True,mirror=True); P.ball((.55,.0,0),(.07,.16,.035),k=.02,cut=True); P.ball((-.58,.0,0),(.09,.10,.10),k=.03,cut=True)
    return [fin("jantar",J,.0085,4200,ja,.14,lambda p,n:.008*fbm(p*6,3,3)),fin("ploca_kornjace",K,.0078,6500,("#6f6152","#40362d","#9c8b74"),.6,ja2),fin("kost_ornitomima",P,.0095,3000,("#7c6a57","#4a3d31","#a9977d"),.6)]
def morrison_mali():
    G=Clay(); G.ball((0,0,0),(.50,.31,.37),k=.1); G.ball((.16,.05,.05),(.30,.26,.28),k=.12); G.ball((-.18,-.04,-.05),(.28,.24,.28),k=.12)
    L=Clay(); L.tube([(-.52,0,0,.36,.055,.07),(-.2,.005,.02,.43,.055,.08),(.2,.0,-.02,.45,.055,.075),(.52,0,.02,.33,.055,.07)],k=.03,n=3.6)
    def li(cl):
        v=cl.v; c=col("#c3ab84","#8f795a","#ddcaa4",f=4.)(cl); x,z=v[:,0]+.26,v[:,2]; r,a=np.hypot(x,z),np.arctan2(z,x); R=.50*(1+.07*np.sin(a*9))*(1-.35*np.exp(-(a/.10)**2)); e=smooth(1.15,1.02,np.abs(a))*smooth(R+.012,R-.012,r)*smooth(.02,.05,r)*(cl.n[:,1]>.3); s=smooth(.018,.008,np.abs(z-.03*np.sin(x*9)))*(x<.04)*(x>-.24)*(cl.n[:,1]>.3); q=.75+.25*np.sin(a*70); return mix(c,hexc("#4a3420"),np.maximum(e*(.62+.3*q),s*.85))
    Z=Clay(); Z.tube([(0,-.50,0,.062,.066,.066),(0,-.20,0,.072,.078,.078),(.0,.12,0,.075,.082,.082),(.012,.34,0,.066,.072,.072),(.03,.47,0,.040,.044,.044),(.04,.50,0,.014,.016,.016)],k=.02,up=(1,0,0),seg=26); Z.ball((.12,.47,0),(.08,.10,.10),k=.02,cut=True)
    def zd(cl): v=cl.v; return mix(col("#8a7a66","#5b4b3c","#b3a288")(cl),mix(np.tile(hexc("#4b3222"),(len(v),1)),hexc("#7a5638"),smooth(-.2,.6,fbm(v*[9,3,9],3,2))),smooth(-.02,.08,v[:,1]))
    return [fin("gastrolit",G,.0105,2600,("#7d5a4a","#4d3a38","#a98a72"),.18),fin("list_ginka",L,.0072,15000,li,.8,lambda p,n:.004*fbm(p*13,3,3)),fin("zub_diplodocus",Z,.0085,2600,zd,.35)]
SAND=("#b98a62","#7d4f38","#e0bf92")
def kemkem():
    """rijeka Kem Kem: zubi i kosti boje crvenog pješčenjaka"""
    up=(1,0,0)
    def caklina(y0,a="#5a3320",b="#2c1a14",f=(10,2,10)): return lambda cl: mix(mix(np.tile(hexc(a),(len(cl.v),1)),hexc(b),smooth(-.3,.6,fbm(cl.v*list(f),3,3))),col("#c39a6c","#8a5f40","#e4c79c",f=5.)(cl),smooth(y0-.03,y0+.05,cl.v[:,1]))
    # zub spinosaura: stožast i ravan kao u krokodila, s uzdužnim žljebovima, bez nazubljenog ruba
    Z=Clay(); Z.tube([(-.02,.50,0,.135,.15,.15),(-.02,.30,0,.150,.165,.165),(-.01,.08,0,.138,.150,.150),(.01,-.16,0,.100,.108,.108),(.045,-.38,0,.050,.053,.053),(.07,-.50,0,.006,.007,.007)],k=.02,up=up,seg=40); Z.ball((-.02,.60,0),(.09,.13,.09),k=.03,cut=True)
    z=fin("zub_spinosaurus",Z,.0078,6500,caklina(.14,"#7a4526","#3b2116"),.22,lambda p,n:-.0075*np.clip(np.sin(np.arctan2(p[:,2],p[:,0]-.045*smooth(.1,-.5,p[:,1]))*15),0,1)*smooth(.14,.08,p[:,1])*smooth(-.50,-.30,p[:,1])+.003*fbm(p*[18,5,18],2,4)*(p[:,1]>.12))
    # zub karharodontosaura: plosnat kao list, nazubljen, naborana caklina uz rub
    K=Clay(); K.tube([(0,.50,0,.085,.22,.22),(0,.28,0,.098,.235,.245),(-.005,.04,0,.080,.225,.235),(-.03,-.20,0,.052,.150,.165),(-.08,-.40,0,.026,.062,.075),(-.115,-.50,0,.005,.008,.008)],k=.02,up=up,seg=44,n=1.75); K.ball((0,.60,0),(.15,.13,.06),k=.03,cut=True)
    c0=lambda y:np.interp(y,[-.50,-.40,-.20,.04,.28],[-.115,-.08,-.03,-.005,0]); hw=lambda y:np.interp(y,[-.50,-.40,-.20,.04,.28],[.008,.068,.157,.230,.240])
    rub=lambda p:np.abs(p[:,0]-c0(p[:,1]))/np.maximum(hw(p[:,1]),.01)
    k=fin("zub_karharodontosaurus",K,.0070,9500,caklina(.10,"#4a3226","#241815",(6,6,6)),.24,lambda p,n:(.012*np.sign(np.sin(p[:,1]*135))*smooth(.90,.97,rub(p))*smooth(.10,.06,p[:,1])+.0050*np.sin(p[:,1]*52+np.abs(p[:,0]-c0(p[:,1]))*34)*smooth(.55,.80,rub(p))*smooth(.97,.90,rub(p))*smooth(.10,.05,p[:,1])))
    # zubac s njuške ribe Onchopristis: široka brazdasta osnova, sjajna krunica i kuka na kraju
    O=Clay(); O.tube([(-.50,0,0,.115,.17,.17),(-.36,.0,0,.100,.145,.145),(-.20,.005,0,.066,.105,.105)],k=.03,n=2.4,part="baza"); O.tube([(-.26,.005,0,.056,.090,.085),(.0,.035,0,.045,.075,.065),(.26,.045,0,.034,.055,.050),(.44,.010,0,.018,.028,.028),(.50,-.012,0,.004,.006,.006)],k=.03); O.tube([(.28,.01,0,.026,.045,.040),(.21,-.08,0,.020,.030,.030),(.12,-.135,0,.005,.007,.007)],k=.035); O.ball((-.58,0,0),(.13,.13,.07),k=.03,cut=True)
    o=fin("zubac_onchopristis",O,.0072,5200,lambda cl: mix(mix(np.tile(hexc("#a8622f"),(len(cl.v),1)),hexc("#5b2f1a"),smooth(-.3,.6,fbm(cl.v*[4,9,9],3,2))),col("#d0aa7c","#93694a","#ecd6ae",f=5.)(cl),smooth(-.20,-.28,cl.v[:,0])),.26,lambda p,n:-.010*np.clip(np.sin(p[:,1]*70),0,1)*smooth(-.24,-.32,p[:,0]))
    # repni kralježak s visokim trnom i kosti ispod: iz takvih je bio rep kao veslo
    V=Clay(); V.tube([(-.115,-.16,0,.072,.072,.072),(-.06,-.16,0,.058,.060,.060),(0,-.155,0,.050,.052,.052),(.06,-.16,0,.058,.060,.060),(.115,-.16,0,.072,.072,.072)],k=.012,n=2.3,seg=26); V.ball((.185,-.16,0),(.085,.10,.10),k=.012,cut=True); V.ball((-.185,-.16,0),(.085,.10,.10),k=.012,cut=True)
    V.tube([(0,-.12,0,.040,.055,.060),(-.012,-.05,0,.026,.036,.044),(-.040,.16,0,.016,.024,.026),(-.085,.40,0,.015,.026,.026),(-.108,.50,0,.012,.028,.024)],k=.025,up=up,seg=40); V.tube([(.03,-.075,.018,.014,.016,.016),(.12,-.045,.026,.010,.014,.014)],k=.02,mirror=True); V.tube([(-.04,-.06,.014,.012,.014,.014),(-.12,-.04,.018,.008,.012,.012)],k=.02,mirror=True); V.tube([(0,-.15,.05,.014,.030,.030),(-.02,-.14,.13,.010,.024,.022)],k=.025,up=up,mirror=True)
    V.tube([(-.105,-.225,.026,.012,.016,.016),(-.125,-.30,.014,.011,.016,.016),(-.165,-.42,0,.012,.018,.018),(-.195,-.50,0,.009,.016,.014)],k=.02,up=up,mirror=True)
    v=fin("kraljezak_spinosaurus",V,.0062,9500,SAND,.7,lambda p,n:.0022*fbm(p*[26,8,26],3,3))
    # bedrena kost prerezana popola: na prerezu se vidi da je gotovo puna
    B=Clay(); B.tube([(-.50,.02,0,.155,.125,.125),(-.38,.01,0,.135,.110,.110),(-.16,.0,0,.090,.085,.085),(.10,.0,0,.080,.078,.078),(.34,.005,0,.092,.088,.088),(.52,.01,0,.100,.096,.096)],k=.04,seg=40); B.tube([(-.44,.05,.08,.07,.07,.07),(-.48,.07,.20,.07,.075,.075)],k=.05); B.tube([(-.16,-.06,-.01,.05,.03,.05),(-.02,-.085,-.01,.02,.02,.02)],k=.05); B.ball((.60,.01,0),(.12,.20,.20),k=.004,cut=True)
    def pc(cl):
        v=cl.v; c=col(*SAND)(cl); r=np.hypot((v[:,1]-.01)/.092,v[:,2]/.096); m=smooth(.468,.474,v[:,0])*(cl.n[:,0]>.6); q=mix(np.tile(hexc("#7a4b34"),(len(v),1)),hexc("#e2bd90"),smooth(.0,.5,fbm(v*[3,60,60],3,5)+.25)); q=mix(q,hexc("#3a2018"),smooth(.22,.12,r)); q=mix(q,hexc("#9d6a48"),.5*(np.sin(r*46)>.6)); return mix(c,q,m)
    b=fin("bedrena_spinosaurus",B,.0078,8000,pc,.6,lambda p,n:.003*fbm(p*[6,24,24],3,3)*(p[:,0]<.46))
    return [z,k,o,v,b]
def kemkem_mali():
    up=(1,0,0)
    # zub pterosaura: dug, tanak i svinut
    P=Clay(); P.tube([(-.10,.50,0,.052,.060,.060),(-.045,.28,0,.056,.066,.066),(.0,.02,0,.047,.054,.054),(.0,-.24,0,.032,.036,.036),(-.055,-.43,0,.015,.017,.017),(-.095,-.50,0,.003,.004,.004)],k=.02,up=up,seg=40); P.ball((-.12,.56,0),(.035,.10,.035),k=.02,cut=True)
    pz=fin("zub_pterosaura",P,.0070,3200,lambda cl: mix(mix(np.tile(hexc("#6b3f26"),(len(cl.v),1)),hexc("#2e1b14"),smooth(-.2,.7,fbm(cl.v*[12,2,12],3,3))),hexc("#b98f66"),smooth(.18,.26,cl.v[:,1])),.2)
    # koštana ploča krokodila: četvrtasta, s jamicama i grebenom
    K=Clay(); K.tube([(-.48,-.03,0,.34,.075,.06),(-.2,.0,0,.39,.085,.065),(.15,.0,0,.39,.085,.065),(.48,-.03,0,.33,.07,.06)],k=.03,n=3.6); K.tube([(-.42,.05,0,.03,.03,.03),(-.05,.12,0,.040,.055,.05),(.34,.07,0,.03,.03,.03)],k=.06)
    rs=np.random.RandomState(5)
    for i in range(-4,5):
        for j in range(-3,4):
            x,z=(i+.5*(j%2))*.108+rs.uniform(-.012,.012),j*.105+rs.uniform(-.012,.012)
            if abs(x)>.44 or abs(j)<1: continue
            r=rs.uniform(.030,.041); K.ball((x,np.interp(x,[-.48,-.2,.15,.48],[.045,.085,.085,.04])*(1-.55*(abs(z)/.39)**3.4)+.012,z),(r,.040,r),k=.012,cut=True)
    kz=fin("ploca_krokodila",K,.0080,11000,SAND,.7,lambda p,n:.004*fbm(p*16,3,3))
    # trag moruzgve: čep pijeska u obliku stošca, ispunio je udubinu u kojoj je sjedila
    M=Clay(); M.tube([(0,.34,0,.40,.40,.40),(0,.27,0,.42,.42,.42),(0,.05,0,.335,.335,.335),(0,-.20,0,.215,.215,.215),(0,-.38,0,.105,.105,.105),(0,-.46,0,.03,.03,.03)],k=.03,up=up,seg=40); M.ball((0,.47,0),(.28,.15,.28),k=.05,cut=True)
    mz=fin("trag_moruzgve",M,.0095,6500,("#b4623f","#7d3b28","#dba070"),.85,lambda p,n:.011*np.sin(p[:,1]*46+2*fbm(p*3,2,2))*(np.abs(n[:,1])<.8)+.006*fbm(p*12,3,3))
    return [pz,kz,mz]
# ------------------------------------------------------------------ Patagonija: Auca Mahuevo
MUD=("#a8705a","#7d4c3e","#cf9d7d"); JAJE=("#8d8078","#5b504c","#b9aa9c")
def fib(n):
    i=np.arange(n)+.5; y=1-2*i/n; r=np.sqrt(1-y*y); f=i*np.pi*(1+5**.5); return np.c_[r*np.cos(f),y,r*np.sin(f)]
def kvrz(u,P,r):
    """visina kvržica: najbliža točka iz P na jediničnoj kugli"""
    from scipy.spatial import cKDTree
    d,_=cKDTree(P).query(u); return np.clip(1-(d/r)**2,0,1)**.6
def patagonija():
    up=(1,0,0)
    # jaje titanosaura u muljnjaku: gotovo okruglo, ljuska puna sitnih kvržica, na vrhu probijena
    O=Clay(); O.ball((0,.10,0),(.36,.345,.36),k=.02,part="jaje"); O.ball((.13,.45,.10),(.15,.11,.12),k=.012,cut=True)
    O.tube([(-.50,-.20,0,.36,.10,.10),(-.15,-.15,0,.50,.12,.12),(.22,-.15,0,.48,.12,.12),(.50,-.20,0,.34,.10,.10)],k=.05,n=2.6,part="tlo"); O.ball((-.30,-.06,.20),(.20,.10,.16),k=.08,part="tlo"); O.ball((.34,-.06,-.14),(.18,.11,.20),k=.08,part="tlo")
    F=fib(1100); uu=lambda p:(p-np.array([0,.10,0]))/np.maximum(np.linalg.norm(p-np.array([0,.10,0]),axis=1),1e-6)[:,None]
    puk=lambda u:smooth(.035,.008,np.abs(fbm(u*2.6,3,3)))*(u[:,1]>-.2)
    def dj(p,n):
        r=np.linalg.norm(p-np.array([0,.10,0]),axis=1); e=smooth(.40,.375,r)*smooth(.325,.34,r); u=uu(p); return e*(.0085*kvrz(u,F,.062)-.012*puk(u))+(1-e)*.008*fbm(p*9,3,3)
    def cj(cl):
        v=cl.v; e=cl.tagw("part","jaje",.012); u=uu(v); r=np.linalg.norm(v-np.array([0,.10,0]),axis=1); q=mix(mix(np.tile(hexc(JAJE[1]),(len(v),1)),hexc(JAJE[2]),kvrz(u,F,.062)*.85),hexc("#7a5f50"),smooth(.0,.5,fbm(v*5,3,5))*.5); q=mix(q,hexc("#2c2422"),puk(u)*.8); q=mix(q,hexc("#b07c60"),smooth(.345,.33,r)); return mix(col(*MUD)(cl),q,e)
    a=fin("jaje_titanosaur",O,.0092,11000,cj,.72,dj)
    # komad ljuske iz blizine: zakrivljena pločica, na njoj okrugle kvržice, na rubu se vide stupići
    L=Clay(); R=1.15
    for i in range(-3,4):
        t=i*.13; w=.36*np.sqrt(max(.05,1-(i/3.9)**2)); L.tube([(R*np.sin(t),R*np.cos(t)-R-.03*abs(z)**2,z,.085,.075,.075) for z in np.linspace(-w,w,5)],k=.05,up=(0,1,0),n=2.6)
    G=np.array([(x+.5*(j%2)*.088,0,j*.076) for j in range(-7,8) for x in np.arange(-8,9)*.088]); G=G+np.random.RandomState(3).uniform(-.012,.012,G.shape)*[1,0,1]
    def gd(p):
        from scipy.spatial import cKDTree
        d,_=cKDTree(G[:,[0,2]]).query(p[:,[0,2]]); return np.clip(1-(d/.044)**2,0,1)**.55
    b=fin("ljuska_titanosaur",L,.0078,9500,lambda cl: mix(mix(np.tile(hexc("#4c423f"),(len(cl.v),1)),hexc("#a8998b"),gd(cl.v)*smooth(.2,.6,cl.n[:,1])*.9),hexc("#8d6a55"),smooth(.35,-.2,cl.n[:,1])*(.5+.5*np.sin(cl.v[:,0]*160+cl.v[:,2]*160))),.68,lambda p,n:.030*gd(p)*smooth(.3,.7,n[:,1])+.003*fbm(p*20,2,3))
    # koža zametka: pločica muljnjaka, na njoj kvržice složene poput cvijeta
    K=Clay(); K.tube([(-.50,-.02,0,.27,.07,.07),(-.2,.0,.02,.36,.08,.08),(.2,.0,-.02,.37,.08,.08),(.50,-.02,0,.26,.07,.07)],k=.04,n=3.2)
    C=[]; 
    for cx,cz,n_,r0 in ((-.20,.06,9,.105),(.17,-.09,10,.115),(.10,.20,8,.085),(-.30,-.19,8,.080),(.38,.10,7,.072)):
        C.append((cx,cz,r0*.52)); C+=[(cx+r0*np.cos(2*np.pi*k/n_+cx),cz+r0*np.sin(2*np.pi*k/n_+cx),r0*.33) for k in range(n_)]
    rs=np.random.RandomState(8)
    for _ in range(2600):
        x,z=rs.uniform(-.52,.52),rs.uniform(-.34,.34); r=rs.uniform(.015,.022)
        if all(np.hypot(x-a_,z-b_)>r+c_*.93 for a_,b_,c_ in C): C.append((x,z,r))
    C=np.array(C)
    def ko(p):
        h=np.zeros(len(p)); 
        for a_,b_,c_ in C: d=np.hypot(p[:,0]-a_,p[:,2]-b_)/c_; m=d<1; h[m]=np.maximum(h[m],np.sqrt(1-d[m]**2)*(c_/.055)**.5)
        return h*smooth(.50,.44,np.abs(p[:,0])+.06*fbm(p*5,2,2))*smooth(.34,.28,np.abs(p[:,2])+.06*fbm(p*6,2,7))
    c=fin("koza_zametka",K,.0064,12000,lambda cl: mix(col("#b98a6e","#8c5d49","#d9b295")(cl),hexc("#5a3a30"),np.clip(ko(cl.v),0,1)*(cl.n[:,1]>-.1)*.80),.7,lambda p,n:.024*ko(p)*(n[:,1]>.5)+.003*fbm(p*12,3,3))
    # čeljust zametka sa zubima poput klinova, na pločici
    J=Clay(); J.tube([(-.52,-.16,0,.27,.07,.07),(-.15,-.14,.0,.36,.08,.08),(.22,-.14,0,.35,.08,.08),(.52,-.16,0,.25,.07,.07)],k=.05,n=3.,part="tlo")
    J.tube([(-.40,-.02,-.12,.05,.045,.05),(-.22,-.03,-.14,.045,.05,.05),(.05,-.02,-.11,.048,.060,.055),(.26,-.01,-.04,.05,.065,.055),(.38,-.02,.07,.045,.055,.05),(.38,-.03,.17,.03,.035,.035)],k=.03,part="kost"); J.ball((-.36,.0,-.13),(.10,.05,.10),k=.04,part="kost")
    P=[(-.14,-.13),(-.05,-.125),(.04,-.110),(.13,-.085),(.21,-.055),(.285,-.010),(.335,.045),(.37,.105)]
    for i,(x,z) in enumerate(P):
        d=np.array([-.10-.02*i,0,.95+.0*i]); d=np.array([-np.sin(i*.17)*.9,0,np.cos(i*.17)]); o=np.array([x,.03,z]); l=.155+.02*np.sin(i*2.1); J.tube([(*(o-d*.02),.026,.026,.026),(*(o+d*l*.55),.024,.024,.024),(*(o+d*l*.9+np.array([0,-.01,0])),.017,.018,.018),(*(o+d*l+np.array([0,-.014,0])),.006,.006,.006)],k=.010,up=(0,1,0),part="zub")
    j=fin("celjust_zametka",J,.0066,10000,lambda cl: mix(mix(col("#b98a6e","#8c5d49","#d9b295")(cl),hexc("#4a3029"),cl.tagw("part","kost",.014)*.85),hexc("#2b1d1a"),cl.tagw("part","zub",.008)*.9),.6,lambda p,n:.003*fbm(p*14,3,3))
    # ruka aukasaura: ravna nadlaktica s okruglom glavom, kratka podlaktica, četiri koščice šake i dva sićušna prsta
    H=Clay(); H.ball((-.43,.01,0),(.085,.095,.095),k=.03); H.tube([(-.42,.0,0,.075,.08,.08),(-.30,-.005,0,.058,.062,.062),(-.06,.0,0,.045,.048,.048),(.10,.0,0,.056,.050,.050),(.155,.0,0,.066,.050,.050)],k=.03)
    for q in (-1,1): H.tube([(.205,.0,.036*q,.032,.040,.040),(.27,.0,.036*q,.025,.030,.030),(.335,.0,.040*q,.030,.036,.036)],k=.012)
    for i,(z,l) in enumerate(((-.075,.050),(-.026,.072),(.026,.072),(.075,.050))): H.tube([(.372,.0,z*.9,.020,.022,.022),(.372+l,-.002,z*1.1,.016,.019,.019)],k=.008)
    for z,l in ((-.029,.048),(.029,.040)): H.tube([(.462,-.002,z,.014,.016,.016),(.462+l*.7,-.004,z*1.05,.010,.011,.011)],k=.006)
    h=fin("ruka_aucasaurus",H,.0056,6500,("#a87a5c","#70463a","#d8b494"),.62,lambda p,n:.0022*fbm(p*[14,30,30],3,3))
    # leglo: kupola muljnjaka iz koje vire jaja (rekvizit za teren)
    N=Clay(); N.tube([(-.55,-.10,0,.30,.10,.05),(-.25,-.07,0,.50,.11,.08),(0,-.05,0,.56,.12,.10),(.25,-.07,0,.50,.11,.08),(.55,-.10,0,.30,.10,.05)],k=.10,part="tlo"); Q=[]
    for i in range(19):
        f=i*2.399963; r=.083*np.sqrt(i+.4)*.98; Q.append((r*np.cos(f),.055-.16*r*r+.012*np.sin(i*3.1),r*np.sin(f)))
    for q in Q: N.ball(q,(.066,.064,.066),k=.006,part="jaje")
    for i in (2,7,12): N.ball((Q[i][0]+.01,Q[i][1]+.066,Q[i][2]),(.034,.024,.030),k=.006,cut=True)
    n_=fin("gnijezdo_titanosaur",N,.0098,9000,lambda cl: mix(col(*MUD)(cl),mix(np.tile(hexc("#857870"),(len(cl.v),1)),hexc("#564a46"),smooth(-.1,.6,fbm(cl.v*11,3,7))*.7),cl.tagw("part","jaje",.010)),.75,lambda p,n:.0035*fbm(p*22,3,3))
    return [a,b,c,j,h,n_]
def patagonija_mali():
    up=(1,0,0)
    # kralježak zmije Dinilysia: kratak i širok, s jamom sprijeda i kuglom straga
    Z=Clay(); Z.tube([(-.20,-.06,0,.17,.14,.14),(.05,-.06,0,.15,.13,.13),(.24,-.06,0,.14,.12,.12)],k=.05); Z.ball((.36,-.06,0),(.11,.125,.13),k=.03); Z.ball((-.33,-.06,0),(.13,.115,.12),k=.02,cut=True)
    Z.tube([(-.16,.06,.13,.11,.07,.07),(-.08,.05,.30,.13,.055,.06),(.02,.03,.42,.10,.04,.05)],k=.05,up=(0,1,0),mirror=True); Z.tube([(.16,.05,.12,.09,.05,.05),(.24,.02,.28,.10,.045,.05),(.28,.0,.37,.07,.03,.04)],k=.05,up=(0,1,0),mirror=True); Z.tube([(-.10,-.13,.20,.06,.08,.08),(-.12,-.16,.30,.045,.06,.06)],k=.05,mirror=True); Z.tube([(.06,.10,0,.10,.04,.05),(.16,.26,0,.07,.028,.035),(.22,.33,0,.045,.018,.02)],k=.05,up=up); Z.ball((0,.085,0),(.5,.052,.065),k=.02,cut=True)
    z=fin("kraljezak_zmije",Z,.0078,6000,("#a8755a","#6d4336","#dab390"),.6,lambda p,n:.003*fbm(p*13,3,3))
    # kamenčići iz želuca: hrpica uglačanih oblutaka na pločici
    K=Clay(); K.tube([(-.50,-.17,0,.26,.05,.05),(-.15,-.16,0,.37,.06,.06),(.2,-.16,0,.37,.06,.06),(.50,-.17,0,.26,.05,.05)],k=.05,n=3.,part="tlo"); rs=np.random.RandomState(12); P=[]
    for i in range(46):
        for _ in range(60):
            a,r=rs.uniform(0,6.28),.30*np.sqrt(rs.rand()); x,zz=r*np.cos(a)*1.15,r*np.sin(a)*.85; s_=rs.uniform(.034,.062)
            y=-.075+(.075 if r<.13 else 0)
            if all(np.linalg.norm(np.array([x,y,zz])-np.array(q[:3]))>(s_+q[3])*.86 for q in P): P.append((x,y,zz,s_)); break
    for i,(x,y,zz,s_) in enumerate(P): K.ball((x,y,zz),(s_*1.15,s_*.85,s_),k=.004,part="k%d"%(i%4))
    def ck(cl):
        c=col(*MUD)(cl); 
        for i,h_ in enumerate(("#8f8a86","#5d5552","#b3988a","#7a6a74")): c=mix(c,hexc(h_),cl.tagw("part","k%d"%i,.006))
        return c
    k=fin("kamencici_zeluca",K,.0070,8500,ck,.34,lambda p,n:.004*fbm(p*16,3,3)*(p[:,1]<-.12))
    # okamenjena palma: odrezan komad stabla, na prerezu točkice umjesto godova
    D=Clay(); D.tube([(0,-.34,0,.38,.36,.36),(0,-.1,0,.37,.35,.35),(0,.16,0,.36,.34,.34),(0,.34,0,.355,.335,.335)],k=.03,up=up,seg=48); D.ball((0,.52,0),(.6,.20,.6),k=.008,cut=True); D.ball((0,-.52,0),(.6,.20,.6),k=.03,cut=True)
    i_=np.arange(150)+.5; T=np.c_[.325*np.sqrt(i_/150)*np.cos(i_*2.399963),.325*np.sqrt(i_/150)*np.sin(i_*2.399963)]
    def pal(cl):
        from scipy.spatial import cKDTree
        v=cl.v; c=mix(col("#9a6f55","#5f4136","#c8a084",f=4.)(cl),hexc("#4a342c"),.55*(np.sin(np.arctan2(v[:,2],v[:,0])*34)>.2)); d,_=cKDTree(T).query(v[:,[0,2]]); t=(cl.n[:,1]>.7)*(v[:,1]>.2); q=mix(np.tile(hexc("#d0a98c"),(len(v),1)),hexc("#4b2f27"),smooth(.0125,.0065,d)); return mix(c,q,t*1.)
    def pd(p):
        from scipy.spatial import cKDTree
        d,_=cKDTree(T).query(p[:,[0,2]]); return smooth(.014,.004,d)*(p[:,1]>.25)
    p_=fin("okamenjena_palma",D,.0068,9500,pal,.5,lambda p,n:-.010*pd(p)*(n[:,1]>.5)+.008*np.sin(np.arctan2(p[:,2],p[:,0])*34)*(np.abs(n[:,1])<.5)+.004*fbm(p*9,3,3)*(n[:,1]<.5))
    return [z,k,p_]
if __name__=="__main__":
    for e in sys.argv[1:] or ("gobi","alberta","morrison","kemkem","patagonija"):
        M=globals()[e]()+globals()[e+'_mali'](); x=0
        for m in M: m["at"]=[round(x,3),0,0]; x+=1.4
        ao1(M,24)
        for m in M: m["c"][:,:3]*=(.40+.60*m["ao"])[:,None]
        print(e,glb(f"../site/models/sitno-{e}.glb",M),[(m["name"],len(m["f"])) for m in M])
