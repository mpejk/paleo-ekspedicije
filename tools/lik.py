"""Portreti javljača (geolozi i čuvari na terenu), istim alatom kao Iskra. python lik.py <izlaz.png> <bolor|tom|elena|idir|marisol|anton|nora|jagoda> [velicina] [uzoraka]"""
import sys,re,os
OUT_,KO=sys.argv[1],sys.argv[2]; sys.argv=["iskra.py",OUT_,"smijeh"]+sys.argv[3:]
T=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"iskra.py")).read()
def dio(a,b): i=T.index(a); return T[i:T.index(b,i)] if b else T[i:]
exec(dio("import sys","# kosa: gusta")); exec(dio("def pramen","h=z("))
import random; R=random.Random(5)
if KO=="tom":   # čuvar parka: kapa sa štitom, sijeda brada
    k.ball((.030,1.478,.030),(.045,.030,.045),k=.03,mirror=True)
    h=z("kosa"); h.tube([(-.040,1.555,0,.080,.050,.078),(-.032,1.610,0,.096,.072,.092),(-.026,1.650,0,.094,.070,.091)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
    for q in (1,-1): pramen("kosa",[(.040,1.625,.080*q),(.034,1.590,.086*q),(.026,1.555,.084*q)],.012,7,k=.008)
    b_=z("brada")   # gusta podloga uz čeljust, pa kovrčice po njoj
    for q in (1,-1): b_.tube([(.020,1.560,.0880*q,.012,.008,.008),(.024,1.530,.0850*q,.020,.013,.013),(.040,1.500,.0700*q,.024,.018,.018),(.066,1.480,.0400*q,.024,.018,.018),(.078,1.473,0,.024,.020,.020)],k=.02)
    for i in range(240):
        t=-1+2*R.random(); g_=R.random(); a=abs(t); C_=cr([(.094,1.482,0),(.082,1.486,.040),(.052,1.503,.074),(.028,1.532,.092),(.022,1.566,.094)],41)[int(a*40)]
        w=(.018 if a<.75 else .010); b_.ball((C_[0]+(R.random()-.5)*.010,C_[1]-w*.6+(g_-.5)*2*w,C_[2]*(1 if t>0 else -1)),(.0085,.011,.0085),k=.005)
    for q in (1,-1): b_.tube([(.1060,1.5290,.002*q,.007,.0060,.0060),(.1010,1.5270,.022*q,.007,.0065,.0065),(.0860,1.5170,.044*q,.006,.0055,.0055),(.0760,1.5000,.050*q,.007,.006,.006)],k=.005)
    c=z("kapa"); c.tube([(-.022,1.652,0,.105,.098,.103),(-.024,1.690,0,.101,.092,.099),(-.026,1.722,0,.076,.066,.074)],k=.035,up=up)
    for q in range(-6,7):
        u_=q/6; c.tube([(.052-.018*u_*u_,1.664,.070*u_,.012,.0055,.012),(.110-.026*u_*u_,1.660,.074*u_,.012,.0050,.012),(.168-.048*u_*u_,1.648-.008*u_*u_,.066*u_,.010,.0042,.012)],k=.008)
    c.ball((-.026,1.786,0),(.010,.005,.010),k=.004); z("znak").ball((.0790,1.704,0),(.010,.019,.022),k=.004)
    BO_=dict(koza="#e2ad8b",usne="#b9675a",kapci="#c98f70",obrve="#8b8178",kosa="#948a80",brada="#b3aaa0",kapa="#35532f",znak="#f0c04a",jakna="#7a6a45",ovratnik="#6a5b39",majica="#efe6d2",marama="#b5452c",dzep="#83734d"); POZ=("#cfe6ee","#7fb2c4","#2f6b80")
elif KO=="elena":   # paleontologinja iz Utaha: kovrče i crvena marama u kosi
    h=z("kosa"); h.tube([(-.040,1.545,0,.086,.05,.078),(-.034,1.605,0,.097,.078,.094),(-.026,1.665,0,.095,.084,.092),(-.020,1.705,0,.068,.062,.068)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True)
    for i in range(210):
        f=i*2.399963; y=1-1.72*(i+.5)/210; r=np.sqrt(max(0,1-y*y)); x,zz=r*np.cos(f),r*np.sin(f); p=np.array([-.030+x*.112,1.632+y*.118,zz*.136])
        if p[0]>.030 and p[1]<1.672 and abs(p[2])<.088: continue
        if p[0]>.052 and p[1]<1.70: continue
        s=.017+R.random()*.010; z("kosa").ball(tuple(p),(s,s*.9,s),k=.006)
    z("traka").tube([(-.024+.106*np.cos(t),1.690+.020*np.cos(t),.112*np.sin(t),.010,.016,.010) for t in np.linspace(0,2*np.pi,25)],k=.004)
    for t in np.linspace(0,2*np.pi,17): z("nausnica").ball((.008+.012*np.cos(t),1.508+.012*np.sin(t),.092),(.0028,.0028,.0028),k=.0015,mirror=True)
    BO_=dict(koza="#b87a52",usne="#a5493f",kapci="#96603f",obrve="#24150f",kosa="#35201a",traka="#d8412c",jakna="#4a78a6",ovratnik="#3f6a95",majica="#f3ead8",marama="#f0b13a",nausnica="#e6b84a",dzep="#5584b2"); POZ=("#ffe0a6","#ef9a55","#a8432b")
elif KO=="idir":   # geolog iz Maroka: kratke tamne kovrče, uredna brada i modra marama
    h=z("kosa"); h.tube([(-.040,1.560,0,.084,.050,.078),(-.034,1.612,0,.095,.072,.091),(-.026,1.662,0,.091,.076,.087),(-.020,1.694,0,.064,.054,.064)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
    h.tube([(-.02,1.722,0,.066,.016,.060),(.030,1.712,0,.056,.016,.014),(.060,1.694,0,.046,.012,.012)],k=.02)
    for i in range(440):
        f=i*2.399963; y=1-1.30*(i+.5)/440; r=np.sqrt(max(0,1-y*y)); x,zz=r*np.cos(f),r*np.sin(f); p=np.array([-.022+x*.106,1.634+y*.102,zz*.101])
        if p[0]>.030 and p[1]<1.684-.25*max(0,abs(p[2])-.05) and abs(p[2])<.084: continue
        if p[0]>.054 and p[1]<1.686: continue
        if abs(p[2])>.080 and p[1]<1.60 and p[0]>-.02: continue
        s=.0090+R.random()*.0045; z("kosa").ball(tuple(p),(s,s*.9,s),k=.004)
    b_=z("brada")
    for q in (1,-1): b_.tube([(.020,1.560,.0872*q,.010,.006,.006),(.024,1.530,.0838*q,.016,.010,.010),(.040,1.500,.0688*q,.019,.014,.014),(.066,1.480,.0390*q,.019,.014,.014),(.078,1.474,0,.019,.016,.016)],k=.018)
    for i in range(300):
        t=-1+2*R.random(); g_=R.random(); a=abs(t); C_=cr([(.092,1.483,0),(.080,1.487,.039),(.050,1.504,.072),(.027,1.532,.090),(.021,1.568,.092)],41)[int(a*40)]
        w=(.014 if a<.75 else .008); b_.ball((C_[0]+(R.random()-.5)*.008,C_[1]-w*.5+(g_-.5)*2*w,C_[2]*(1 if t>0 else -1)),(.0062,.0078,.0062),k=.004)
    for q in (1,-1): b_.tube([(.1050,1.5285,.002*q,.005,.0042,.0042),(.1002,1.5265,.022*q,.005,.0046,.0046),(.0862,1.5165,.043*q,.005,.0042,.0042),(.0762,1.5000,.049*q,.006,.005,.005)],k=.005)
    BO_=dict(koza="#b57d53",usne="#a2564a",kapci="#936340",obrve="#1d1512",kosa="#211814",brada="#2a1f1a",jakna="#c2a06c",ovratnik="#a98852",majica="#f2ead9",marama="#2450a0",dzep="#b2905b"); POZ=("#ffdca8","#e88a4c","#9c3d22")
elif KO=="marisol":   # paleontologinja iz Patagonije: duga valovita smeđa kosa i plava beretka kakvu ondje nose na ranču
    h=z("kosa"); h.tube([(-.040,1.545,0,.086,.05,.078),(-.034,1.605,0,.096,.072,.091),(-.026,1.660,0,.091,.074,.088)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.016,.028,.022),k=.008,cut=True,mirror=True)
    for q in (1,-1):
        for j,(x0,z0,dz,l,w) in enumerate([(.046,.070,.022,.300,.015),(.020,.090,.022,.330,.017),(-.010,.098,.016,.345,.019),(-.040,.090,.008,.350,.020),(-.064,.066,0,.350,.021),(-.078,.030,0,.350,.021)]):
            pts=[]
            for i in range(9):
                u=i/8; s_=np.sin(u*9.5+j*1.3+(0 if q>0 else .8)); pts.append((x0-.010*np.sin(u*3.1)+.016*u*(1 if j<3 else -.4)+.010*s_*u**.5,1.655-l*u,(z0-.006+dz*u+.012*s_*u**.5)*q))
            pramen("kosa",pts,w,15,k=.006)
        pramen("kosa",[(.066,1.690,.004*q),(.074,1.668,.034*q),(.060,1.636,.066*q),(.046,1.606,.078*q)],.015,12)
    c=z("beretka"); c.tube([(-.018,1.664,0,.103,.018,.108),(-.020,1.682,0,.104,.020,.108)],k=.012,up=up); c.ball((-.032,1.706,-.012),(.126,.040,.126),k=.03); c.ball((-.038,1.734,-.018),(.088,.022,.086),k=.03); c.ball((-.038,1.759,-.018),(.006,.011,.006),k=.006)
    for q in (1,-1): z("nausnica").ball((.008,1.512,.0935*q),(.0052,.0052,.0036),k=.0015)
    BO_=dict(koza="#cf9a70",usne="#b5503f",kapci="#b07c55",obrve="#3a261a",kosa="#5a3a24",beretka="#1f5f86",jakna="#8c5a3c",ovratnik="#744729",majica="#f3ead8",marama="#e9a63a",nausnica="#e6b84a",dzep="#9a6746"); POZ=("#dff0f4","#9cc9dc","#c98a66")
elif KO=="anton":   # majstor kamena iz Eichstätta: siva kapa, gusti brkovi i plava radna jakna
    k.ball((.030,1.478,.030),(.040,.026,.042),k=.03,mirror=True)
    h=z("kosa"); h.tube([(-.040,1.545,0,.082,.05,.077),(-.032,1.605,0,.095,.072,.0905),(-.026,1.650,0,.092,.070,.089)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
    for q in (1,-1):
        pramen("kosa",[(.042,1.628,.080*q),(.036,1.592,.087*q),(.028,1.560,.085*q)],.012,7,k=.006)
        for i in range(9): pramen("kosa",[(-.010-.010*i,1.630,.092*q-.006*i*q),(-.014-.010*i,1.590,.095*q-.006*i*q),(-.018-.009*i,1.545,.086*q-.006*i*q)],.010,6,k=.005)
    b_=z("brkovi")
    for q in (1,-1):
        b_.tube([(.1070,1.5300,.000*q,.008,.0075,.0075),(.1040,1.5285,.018*q,.009,.0085,.0085),(.0930,1.5215,.036*q,.008,.0075,.0075),(.0820,1.5160,.050*q,.005,.0045,.0045)],k=.006)
        for i in range(16): b_.ball((.1065-.018*(i/15)**1.6,1.5265-.010*(i/15)**1.5,(.002+.044*i/15)*q),(.0045,.0095-.003*i/15,.0036),k=.003)
    c=z("kapa"); c.tube([(-.020,1.655,0,.104,.022,.104),(-.022,1.676,0,.105,.022,.105)],k=.012,up=up); c.ball((-.030,1.704,0),(.128,.040,.120),k=.03); c.ball((.046,1.690,0),(.076,.032,.098),k=.04); c.ball((-.060,1.722,0),(.080,.026,.088),k=.03); c.ball((-.030,1.750,0),(.010,.006,.010),k=.004)
    for q in range(-6,7):
        u_=q/6; c.tube([(.060-.018*u_*u_,1.668,.066*u_,.012,.0060,.012),(.108-.022*u_*u_,1.664,.066*u_,.012,.0055,.012),(.140-.040*u_*u_,1.655-.006*u_*u_,.058*u_,.010,.0045,.012)],k=.008)
    BO_=dict(koza="#e6b596",usne="#b9675a",kapci="#cd9878",obrve="#8d6a45",kosa="#9a7448",brkovi="#a97f4f",kapa="#4b5356",jakna="#2f5d86",ovratnik="#274c6e",majica="#efe9da",marama="#d9a23a",dzep="#386a96"); POZ=("#efe7cf","#d9c590","#8f9f86")
elif KO=="nora":   # rudarka iz Klondikea: narančasta pletena kapa s kićankom, dvije riđe pletenice i karirana jakna
    h=z("kosa"); h.tube([(-.040,1.545,0,.086,.05,.078),(-.034,1.605,0,.096,.072,.091),(-.026,1.650,0,.090,.066,.087)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
    for q in (1,-1):
        pramen("kosa",[(.070,1.650,.016*q),(.064,1.634,.048*q),(.050,1.608,.074*q),(.034,1.575,.088*q),(.018,1.535,.093*q)],.017,15)
        pramen("kosa",[(.048,1.650,.062*q),(.034,1.612,.084*q),(.018,1.570,.093*q),(.006,1.520,.093*q)],.021,13)
        pramen("kosa",[(.010,1.660,.086*q),(-.004,1.605,.096*q),(-.014,1.550,.096*q),(-.002,1.500,.092*q)],.024,13)
        pramen("kosa",[(-.030,1.660,.088*q),(-.040,1.600,.092*q),(-.040,1.545,.086*q),(-.014,1.500,.088*q)],.024,11)
        Q=cr([(-.004,1.505,.094*q),(.016,1.450,.108*q),(.042,1.385,.104*q),(.056,1.310,.094*q),(.062,1.235,.092*q)],20)
        for i,p in enumerate(Q): t_=1 if i%2 else -1; s_=.0215*(1-.22*i/19); z("kosa").ball((p[0]+.003,p[1],p[2]+t_*.009),(s_*.74,s_*.80,s_*.88),k=.004)
        for t in np.linspace(0,2*np.pi,9): z("vrpca").ball((.062+.013*np.cos(t),1.222,.092*q+.014*np.sin(t)),(.006,.006,.006),k=.004)
        z("kosa").ball((.064,1.200,.092*q),(.013,.020,.014),k=.006)
    c=z("kapa"); c.tube([(-.022,1.655,0,.102,.088,.102),(-.026,1.690,0,.100,.084,.098),(-.032,1.716,0,.080,.060,.078),(-.036,1.732,0,.046,.034,.044)],k=.03,up=up)
    for i in range(44):   # rubac s pletenim rebrima
        a_=i/44*2*np.pi; x_,zz=-.022+.1065*np.cos(a_),.1050*np.sin(a_); c.tube([(x_,1.622+.006*np.cos(a_),zz,.0080,.0080,.0080),(x_*1.0+.002*np.cos(a_),1.646+.006*np.cos(a_),zz*1.02,.0088,.0088,.0088),(x_,1.670+.006*np.cos(a_),zz*.99,.0076,.0076,.0076)],k=.004,seg=8)
    for i in range(30):   # rebra do vrha
        a_=i/30*2*np.pi; c.tube([(-.024+r_*np.cos(a_),y_,r_*np.sin(a_),.0062,.0062,.0062) for r_,y_ in ((.1020,1.676),(.1005,1.698),(.092,1.722),(.070,1.744),(.038,1.757))],k=.004,seg=12)
    for i in range(170):  # kićanka
        f=i*2.399963; y=1-2*(i+.5)/170; r_=np.sqrt(max(0,1-y*y)); s_=.0085+R.random()*.004; z("kitica").ball((-.034+r_*np.cos(f)*.028,1.782+y*.027,r_*np.sin(f)*.028),(s_,s_,s_),k=.003)
    BO_=dict(koza="#f0bfa2",usne="#c25f54",kapci="#dba183",obrve="#8a4a26",kosa="#a8572c",kapa="#e8742c",kitica="#f7ead2",vrpca="#2f7f88",jakna="#a8352f",ovratnik="#862a26",majica="#f2ead9",marama="#2f6f8c",dzep="#8f2d28"); POZ=("#dff1fa","#9fcbe3","#6e8fa6")
elif KO=="jagoda":   # kustosica iz Krapine: tamnosmeđi paž sa šiškama, okrugle zlatne naočale i naušnice kao jagode
    h=z("kosa"); h.tube([(-.040,1.545,0,.086,.05,.080),(-.034,1.605,0,.098,.076,.095),(-.026,1.665,0,.094,.080,.091),(-.020,1.704,0,.066,.060,.066)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.585,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True)
    for q in (1,-1):
        for j,(f,w) in enumerate([(.10,.016),(.30,.018),(.52,.020),(.78,.022),(1.05,.023),(1.32,.023)]):   # od tjemena do čeljusti, vrhovi povijeni prema naprijed
            a_=f*np.pi*.72+.50; c_,s_=np.cos(a_),np.sin(a_); pramen("kosa",[(-.018+.020*c_,1.748,.018*s_*q),(-.022+.072*c_,1.726,.070*s_*q),(-.026+.100*c_,1.670,.104*s_*q),(-.024+.102*c_,1.600,.110*s_*q),(-.018+.100*c_,1.535,.110*s_*q),(-.004+.094*c_,1.492,.100*s_*q)],w,17,k=.006)
        for j in range(5):   # šiške
            zz=(.008+.0165*j)*q; pramen("kosa",[(.018,1.742,zz*.45),(.060,1.716,zz*.75),(.0835-.010*(j/4)**2,1.680,zz*.98),(.0850-.022*(j/4)**2,1.640-.004*(j%2),zz*1.08)],.0118,13,k=.005)
        z("nausnica").ball((.004,1.500,.1000*q),(.0068,.0088,.0062),k=.002); z("list").ball((.004,1.5085,.1000*q),(.0060,.0024,.0054),k=.001)
    BO_=dict(koza="#e8b797",usne="#b8524a",kapci="#cf9a7c",obrve="#4a2f20",kosa="#4b2c1c",jakna="#2f6b5a",ovratnik="#25574a",majica="#f4ecdc",marama="#d8a23a",nausnica="#d8342c",list="#4f8f3a",dzep="#3a7a67"); POZ=("#f6ecc8","#d9c07c","#8f9c5c")
else:   # Bolor: geologinja iz Ulan Batora, ravna crna kosa u debeloj pletenici
    h=z("kosa"); h.tube([(-.036,1.545,0,.086,.05,.078),(-.030,1.605,0,.097,.074,.092),(-.024,1.665,0,.092,.078,.089),(-.020,1.700,0,.064,.056,.064)],k=.03,up=up); h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
    for q in (1,-1):
        pramen("kosa",[(.050,1.704,.006*q),(.070,1.676,.030*q),(.058,1.640,.068*q),(.026,1.600,.092*q),(-.016,1.560,.094*q),(-.050,1.525,.076*q)],.021,13)
        pramen("kosa",[(.020,1.722,.008*q),(.030,1.704,.045*q),(.010,1.660,.088*q),(-.030,1.610,.099*q),(-.056,1.555,.082*q)],.023,11)
        pramen("kosa",[(-.020,1.728,.010*q),(-.026,1.708,.050*q),(-.050,1.660,.086*q),(-.066,1.590,.082*q)],.023,11)
        pramen("kosa",[(.050,1.640,.074*q),(.044,1.600,.086*q),(.046,1.560,.085*q),(.038,1.525,.080*q)],.0055,9,k=.004)
    Q=cr([(-.060,1.500,-.050),(-.020,1.435,-.098),(.040,1.372,-.098),(.072,1.290,-.080),(.080,1.200,-.074),(.082,1.110,-.072)],27)
    for i,p in enumerate(Q): q=1 if i%2 else -1; s=.027*(1-.25*i/26); z("kosa").ball((p[0]+.004,p[1],p[2]+q*.011),(s*.72,s*.78,s*.86),k=.004)
    for q in (1,-1): z("nausnica").ball((.010,1.514,.0935*q),(.0050,.0060,.0040),k=.0015); z("koralj").ball((.012,1.502,.0940*q),(.0058,.0066,.0050),k=.0015)
    BO_=dict(koza="#d6a072",usne="#b8584c",kapci="#bb8357",obrve="#1b1311",kosa="#17110f",jakna="#1e6a8f",ovratnik="#e3b04a",majica="#efe6d2",marama="#d8492f",nausnica="#e6b84a",koralj="#d8412c",dzep="#1a5c7d"); POZ=("#ffe2ae","#eeb067","#c0673a")
exec(dio('z("jakna").tube',"for t in range(26)")); exec(dio('# džepovi',"M=[]")); BO.update(BO_)
if KO in("tom","idir","anton"): P.pop("trep",0)
for n in P: RES.setdefault(n,dict(brada=(.0022,36000),brkovi=(.0018,16000),kapa=((.0022,46000) if KO=='nora' else (.003,16000)),kitica=(.0022,16000),beretka=(.003,16000)).get(n,(.0012,9000)))
G=dio("M=[]","# ---- Cycles").replace('.30*smooth(.40,.62',('.18' if KO in("tom","idir","anton") else '0')+'*smooth(.40,.62').replace('n in("kosa","bijeli")','n in("kosa","bijeli","brada","brkovi")')
if KO not in("tom","idir","anton"): G=G.replace('"#c9674f"),.42','"#c0573f"),.26')
exec(G)
exec(dio("# ---- Cycles","# velike naočale"));
if KO=="jagoda": exec(dio("# velike naočale","def svj(").replace("#c8372a","#b98a2e").replace(".0345,.0024",".0325,.0017").replace("],.0020)","],.0014)"))
J=dio("def svj(",None)
for a,b in zip(("#ffd98a","#f0a03c","#b4551f"),POZ): J=J.replace(a,b)
J=J.replace('Vector((0,-.012,1.592))','Vector((0,-.012,1.600))')
exec(J)
