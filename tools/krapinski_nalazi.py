"""Nalazi iz Krapine i glava za prizor s licem.
python krapinski_nalazi.py [sitno|rijetko|lice]  ->  ../site/models/{sitno,rijetko,lice}-krapina.glb"""
import sys
from kosti_krajeva import *
from krapina import zub_nosoroga,kremen
UP=(1,0,0); KOST=("#bda27a","#84694a","#dfcdaa"); PIJ=("#b59a6e","#8a6f49","#d6c194")
def zub(nm,redovi,kvrge,boja,korijeni=(),n=2.8,jaz=.0,disp=None,nu=72,nv=54,rough=.32):
    """zub kao niz prstenova (bez nabora): redovi y,rx,rz; kvrge (x,z,visina,sirina); korijeni = nizovi točaka za Clay.tube"""
    R=np.array(redovi,float); tt=np.linspace(0,1,nv); u=np.r_[0,np.cumsum(np.hypot(np.diff(R[:,0]),np.diff(R[:,1])))]; u/=u[-1]; from scipy.interpolate import PchipInterpolator as P; Q=np.c_[[P(u,R[:,i])(tt) for i in range(3)]].T
    a=np.linspace(0,2*np.pi,nu,endpoint=False); ca,sa=np.cos(a),np.sin(a); sup=(np.abs(ca)**n+np.abs(sa)**n)**(-1/n); V=[]; nk=18
    for s_ in np.linspace(.03,1,10)[:-1]: q=Q[0]; V.append(np.c_[q[1]*s_*sup*ca,np.full(nu,q[0]-.35*q[1]*(1-s_**2)),q[2]*s_*sup*sa])
    for q in Q: V.append(np.c_[q[1]*sup*ca,np.full(nu,q[0]),q[2]*sup*sa])
    for s_ in np.linspace(1,.01,nk)[1:]: q=Q[-1]; V.append(np.c_[q[1]*s_*sup*ca,np.full(nu,q[0]+.16*q[1]*np.sqrt(max(0,1-s_**2.4))),q[2]*s_*sup*sa])
    V=np.concatenate(V); m=len(V)//nu; yt=Q[-1][0]; w=smooth(yt-.10,yt+.02,V[:,1])
    for x,zz,h_,s_ in kvrge: V[:,1]+=w*h_*np.exp(-((V[:,0]-x)**2+(V[:,2]-zz)**2)/s_**2)
    F=[]
    for i in range(m-1):
        for k_ in range(nu): a_,b_=i*nu+k_,i*nu+(k_+1)%nu; F+= [(a_,a_+nu,b_),(b_,a_+nu,b_+nu)]
    V=np.r_[V,[V[:nu].mean(0)],[V[-nu:].mean(0)]]; F+=[(k_,(k_+1)%nu,len(V)-2) for k_ in range(nu)]+[((m-1)*nu+(k_+1)%nu,(m-1)*nu+k_,len(V)-1) for k_ in range(nu)]
    T=trimesh.Trimesh(V,np.array(F),process=False); g=np.asarray(T.vertex_normals); 
    if T.volume<0: T.invert(); g=np.asarray(T.vertex_normals)
    if disp is not None: T.vertices=T.vertices+g*disp(V,g)[:,None]; g=np.asarray(T.vertex_normals)
    class K_: pass
    o=K_(); o.v,o.n,o.f=np.asarray(T.vertices),g.copy(),np.asarray(T.faces); D=[dict(name=nm,v=o.v,n=o.n,f=o.f,c=np.c_[boja(o),np.full(len(o.v),rough)])]
    if len(korijeni):
        C=Clay()
        for P_ in korijeni: C.tube(P_,k=.02,up=UP,seg=26)
        C.build(.0075,2600); D.append(dict(name=nm,v=C.v,n=C.n,f=C.f,c=np.c_[boja(C),np.full(len(C.v),rough)]))
    v=np.concatenate([d["v"] for d in D]); o_=(v.min(0)+v.max(0))/2; k_=1/max(v.max(0)-v.min(0)); nn=0; fs=[]
    for d in D: fs.append(d["f"]+nn); nn+=len(d["v"])
    return dict(name=nm,v=(v-o_)*k_,n=np.concatenate([d["n"] for d in D]),f=np.concatenate(fs),c=np.concatenate([d["c"] for d in D]))
def lubanja(C):
    """lubanja neandertalca u istim mjerama kao glava u glava_nean.py (metri, y=0 u visini brade)"""
    B=lambda *a,**k:C.ball(*a,**k); T=lambda *a,**k:C.tube(*a,**k)
    T([(-.008,.094,0,.066,.060,.096),(-.012,.118,0,.080,.076,.110),(-.028,.138,0,.077,.066,.105),(-.048,.151,0,.056,.044,.074)],k=.026,seg=60,up=UP,part="kost"); B((-.120,.094,0),(.028,.030,.046),k=.040,part="kost"); B((.046,.1175,0),(.046,.0165,.062),k=.022,part="kost"); B((-.050,.072,0),(.060,.022,.050),k=.03,part="kost"); B((-.030,.070,.058),(.020,.026,.014),k=.02,mirror=True,part="kost")
    T([(.058,.102,-.072,.007,.0085,.007),(.080,.1170,-.055,.009,.0115,.009),(.0915,.1225,-.036,.010,.0125,.009),(.0955,.1170,-.016,.010,.0120,.009),(.0950,.1125,0,.010,.0115,.009),(.0955,.1170,.016,.010,.0120,.009),(.0915,.1225,.036,.010,.0125,.009),(.080,.1170,.055,.009,.0115,.009),(.058,.102,.072,.007,.0085,.007)],k=.010,part="kost")
    # lice: gornja čeljust istaknuta, nosne kosti, jagodice koje bježe unatrag
    T([(.092,.112,0,.009,.007,.010),(.1015,.097,0,.008,.0055,.009),(.106,.088,0,.006,.004,.006)],k=.008,up=UP,part="kost"); B((.060,.058,0),(.034,.030,.046),k=.022,part="kost"); B((.074,.034,0),(.022,.016,.036),k=.018,part="kost"); T([(.078,.086,.0165,.006,.007,.006),(.085,.062,.0215,.008,.008,.007),(.086,.040,.018,.009,.008,.008)],k=.010,up=UP,mirror=True,part="kost")
    T([(.072,.056,.034,.012,.012,.010),(.058,.055,.056,.009,.014,.010),(.044,.062,.068,.007,.012,.010),(.052,.084,.072,.006,.007,.008),(.058,.102,.071,.006,.007,.007)],k=.010,mirror=True,part="kost"); T([(.044,.060,.068,.0045,.0085,.007),(.018,.062,.079,.004,.0055,.005),(-.010,.066,.0785,.004,.005,.005),(-.024,.070,.070,.006,.008,.008)],k=.006,mirror=True,part="kost")
    B((.024,.104,.080),(.030,.028,.014),k=.012,cut=True,mirror=True)
    # očne duplje i nosni otvor
    B((.096,.0845,.0365),(.022,.0185,.0205),k=.006,cut=True,mirror=True); B((.074,.084,.033),(.030,.0155,.0165),k=.008,cut=True,mirror=True); B((.096,.064,0),(.026,.0235,.0155),k=.005,cut=True); B((.088,.050,.008),(.022,.010,.009),k=.005,cut=True,mirror=True)
    T([(.066,.090,0,.0011,.010,.010),(.070,.050,0,.0011,.012,.010)],k=.002,up=UP,part="kost")
    # donja čeljust bez izbočene brade
    T([(.074,-.0125,0,.011,.015,.014),(.066,-.0125,.021,.010,.015,.014),(.044,-.0110,.037,.0085,.015,.014),(.016,-.0060,.049,.0075,.017,.015),(-.004,.006,.056,.0065,.022,.018)],k=.010,mirror=True,part="kost"); T([(-.002,.000,.056,.0055,.019,.015),(-.008,.030,.060,.005,.016,.013),(-.014,.050,.062,.005,.009,.008),(-.016,.061,.061,.007,.006,.006)],k=.008,up=UP,mirror=True,part="kost"); T([(.006,.030,.060,.004,.008,.007),(.010,.054,.061,.003,.005,.005)],k=.006,up=UP,mirror=True,part="kost")
    # zubi: gornji i donji luk
    L=[(.0935,.0045),(.0915,.0135),(.0860,.0215),(.0780,.0270),(.0700,.0305),(.0600,.0335),(.0485,.0360),(.0370,.0380)]
    for i,(x,zz) in enumerate(L): w=(.0042,.0042,.0042,.0040,.0042,.0056,.0058,.0054)[i]; d=(.0032,.0034,.0040,.0048,.0050,.0058,.0060,.0056)[i]; a=np.arctan2(zz,x-.045) if i<6 else 1.35; ux=(np.cos(a),0,np.sin(a)); T([(x-.001,.0250,zz,w,d,d),(x,.0150,zz,w*.98,d,d*.9),(x+.0004,.0088,zz,w*.90,d*.55 if i<3 else d*.85,d*.5 if i<3 else d*.85)],k=.0012,n=3.,up=ux,mirror=True,part="zub",seg=14)
    for i,(x,zz) in enumerate(L): x-=.0030; zz*=.96; w=(.0036,.0038,.0040,.0040,.0042,.0056,.0058,.0054)[i]; d=(.0030,.0032,.0040,.0046,.0048,.0056,.0058,.0054)[i]; a=np.arctan2(zz,x-.045) if i<6 else 1.35; ux=(np.cos(a),0,np.sin(a)); T([(x-.001,-.0040,zz,w,d,d),(x,.0020,zz,w*.98,d,d*.9),(x+.0002,.0070,zz,w*.90,d*.55 if i<3 else d*.85,d*.5 if i<3 else d*.85)],k=.0012,n=3.,up=ux,mirror=True,part="zub",seg=14)
def boja_kosti(cl): v=cl.v; c=col(*KOST,f=26.)(cl); c=mix(c,hexc("#5c4026"),smooth(.25,.6,fbm(v*[22,22,22],3,11))*.5); return mix(c,mix(np.tile(hexc("#e6d4ac"),(len(v),1)),hexc("#a9824f"),smooth(-.1,.6,fbm(v*90,3,3))*.6),cl.tagw("part","zub",.0012))
def sitno():
    L=[]
    # oblutak iz potoka: gladak, sa svijetlom žilom
    O=Clay(); O.tube([(-.34,.0,0,.16,.11,.11),(-.10,.01,0,.30,.19,.18),(.14,.0,0,.31,.19,.19),(.36,-.01,0,.15,.10,.11)],k=.10)
    L.append(fin("oblutak_krapina",O,.0100,5000,lambda cl: mix(mix(np.tile(hexc("#7d7f78"),(len(cl.v),1)),hexc("#5d5d58"),smooth(-.2,.5,fbm(cl.v*5,4,2))),hexc("#d9d3c2"),smooth(.030,.012,np.abs(cl.v[:,0]*.75+cl.v[:,2]*.5-.05+.05*fbm(cl.v*5,2,4)))),.42,lambda p,n:.004*fbm(p*9,3,3)))
    # presjek ognjišta: crvena zemlja, crni ugljen, bijeli pepeo i kamenje oko vatre
    G=Clay()
    for x,z_,r in ((-.37,-.02,.10),(.38,-.04,.105),(-.27,-.16,.09),(.24,-.17,.10),(-.02,-.20,.095)): G.ball((x,.035,z_),(r,r*.72,r*.85),k=.02,part="kamen")
    rs=np.random.RandomState(4)
    for i in range(16): x,zz=rs.uniform(-.24,.24),rs.uniform(-.08,.20); a=rs.uniform(0,3.1); G.tube([(x-.05*np.cos(a),.004,zz-.05*np.sin(a),.014,.016,.016),(x+.05*np.cos(a),.012,zz+.05*np.sin(a),.013,.013,.013)],k=.01,part="ugljen",seg=8)
    def co(cl):
        v=cl.v; x=v[:,0]; u=1-(x/.37)**2; y=v[:,1]+.012*fbm(v*12,3,2); c=col("#a98a5c","#8a6f47","#c4a877",f=7.)(cl); c=mix(c,hexc("#8e4a2e"),smooth(-.02,.25,u)*smooth(-.21*np.clip(u,0,1)-.03,-.14*np.clip(u,0,1)-.02,y)); c=mix(c,hexc("#211a16"),smooth(-.118*np.clip(u,0,1)-.014,-.104*np.clip(u,0,1)-.006,y)*smooth(.02,.16,u)); c=mix(c,hexc("#cfc8ba"),smooth(-.066*np.clip(u,0,1)-.010,-.054*np.clip(u,0,1)-.004,y)*smooth(.10,.3,u)*(1-smooth(.45,.75,fbm(v*9,2,8))*.6)); c=mix(c,col("#8b8478","#5f574d","#a8a092",f=8.)(cl),cl.tagw("part","kamen",.006)); return mix(c,hexc("#15100d"),cl.tagw("part","ugljen",.005))
    # blok tla: kutija zaobljenih bridova
    B=trimesh.creation.box((2,2,2)); 
    for _ in range(5): B=B.subdivide()
    q_=np.asarray(B.vertices); q_=q_/(np.abs(q_)**9).sum(1)[:,None]**(1/9); q_=np.c_[q_[:,0]*.50,-.22+q_[:,1]*.22,q_[:,2]*.27]; B=trimesh.Trimesh(q_,B.faces,process=False); g=np.asarray(B.vertex_normals); B.vertices=q_+g*(.010*fbm(q_*6,3,3)+.004*fbm(q_*20,2,5))[:,None]
    class K_: pass
    o=K_(); o.v,o.n,o.f=np.asarray(B.vertices),np.asarray(B.vertex_normals).copy(),np.asarray(B.faces); o.tagw=lambda *a:np.zeros(len(o.v)); G.build(.009,6000,lambda p,n:.004*fbm(p*14,3,3))
    v=np.r_[o.v,G.v]; k_=1/max(v.max(0)-v.min(0)); o_=(v.min(0)+v.max(0))/2; L.append(dict(name="ognjiste",v=(v-o_)*k_,n=np.r_[o.n,G.n],f=np.r_[o.f,G.f+len(o.v)],c=np.c_[np.r_[co(o),co(G)],np.full(len(v),.85)]))
    # prednji zub: kruna poput lopatice, na njoj kose ogrebotine, i dug korijen
    og=[(.30,.02,.9,.10),(.36,-.05,1.0,.09),(.25,.06,.85,.11),(.20,-.02,.95,.12),(.34,.07,1.05,.07),(.27,-.07,.8,.08),(.17,.05,.9,.09),(.40,.01,1.,.08)]
    def ogr(v): d=np.full(len(v),9.); 
    def crte(v):
        d=np.full(len(v),9.)
        for y,zz,a,l in og: t=(v[:,2]-zz)*np.cos(a)+(v[:,1]-y)*np.sin(a); q=np.abs(-(v[:,2]-zz)*np.sin(a)+(v[:,1]-y)*np.cos(a))+10*np.maximum(np.abs(t)-l,0); d=np.minimum(d,q)
        return d*1.+9*(v[:,0]<.005)
    def cz(cl): v=cl.v; c=mix(col("#b28d5c","#7d5b38","#d3b585")(cl),col("#e3d2ab","#b9a277","#f1e6c9")(cl),smooth(.05,.13,v[:,1]+.06*np.abs(v[:,2]))); return mix(c,hexc("#4d3720"),smooth(.0095,.0035,crte(v))*.85)
    zs=zub("sjekutic_neandertalca",[(-.52,.022,.022),(-.44,.062,.060),(-.24,.098,.094),(-.04,.118,.112),(.08,.112,.124),(.22,.088,.143),(.34,.058,.150),(.42,.034,.149),(.47,.020,.144)],[],cz,n=2.3,disp=lambda p,n:.0022*fbm(p*14,3,3)-.022*smooth(.02,-.03,p[:,0])*np.exp(-((p[:,1]-.30)/.13)**2-(p[:,2]/.085)**2)*(n[:,0]<0),nu=124,nv=120)
    L.append(zs)
    # kutnjak: četiri kvržice, a tijelo zuba dugačko; korijeni se razdvoje tek pri dnu
    def ck(cl): v=cl.v; c=mix(col("#b28d5c","#7a5836","#d0b283")(cl),col("#dfcda4","#b69b6b","#efe3c6")(cl),smooth(.07,.12,v[:,1]+.02*np.sin(v[:,0]*9))); d=np.minimum(np.abs(v[:,0]-.01+.03*np.sin(v[:,2]*14)),np.abs(v[:,2]+.01+.03*np.sin(v[:,0]*13))); return mix(c,hexc("#5a4126"),smooth(.030,.006,d)*smooth(.27,.30,v[:,1])*smooth(.24,.16,np.hypot(v[:,0],v[:,2]))*.75)
    L.append(zub("kutnjak_neandertalca",[(-.33,.16,.15),(-.28,.215,.20),(-.10,.245,.235),(.05,.262,.252),(.14,.288,.278),(.22,.285,.272),(.28,.235,.225)],[(.14,.13,.085,.10),(-.14,.13,.085,.10),(.14,-.13,.085,.10),(-.14,-.13,.085,.10),(0,0,-.05,.09)],ck,[[(x*.9,-.24,zz*.9,.11,.10,.10),(x*1.1,-.38,zz*1.1,.080,.075,.075),(x*1.2,-.50,zz*1.2,.022,.022,.022)] for x,zz in ((.10,.10),(-.11,.10),(.0,-.11))],n=2.9,disp=lambda p,n:.004*fbm(p*7,3,3)))
    # dvije kandže orla štekavca s urezima i uglačanim mjestima
    E_=Clay(); q=lambda dx,dz,k_,a0:[(dx+k_*.46*np.cos(a)-k_*.15,k_*.44*np.sin(a)-.10,dz+.02*np.sin(a*2),k_*w*.78,k_*w,k_*w) for a,w in zip(np.linspace(a0,2.75,9),(.020,.045,.072,.096,.118,.136,.150,.158,.150))]
    E_.tube(q(.02,-.13,1.,.05),k=.02,up=(0,0,1),seg=46,part="a"); E_.tube(q(.05,.20,.80,.10),k=.02,up=(0,0,1),seg=46,part="b"); E_.ball((-.56,.055,-.13),(.075,.105,.105),k=.03,part="a"); E_.ball((-.415,.02,.20),(.062,.085,.085),k=.03,part="b"); E_.ball((-.50,-.035,-.13),(.08,.07,.085),k=.05,part="a"); E_.ball((-.355,-.05,.20),(.065,.055,.07),k=.04,part="b")
    def ure(v): a=np.arctan2(v[:,1]+.10,v[:,0]+.13); u=np.zeros(len(v)); 
    def ce(cl):
        v=cl.v; c=col("#a68a63","#6f5538","#d3bb90",f=6.)(cl); A=cl.tagw("part","a",.01); ang=np.where(A>.5,np.arctan2(v[:,1]+.10,v[:,0]+.13),np.arctan2(v[:,1]+.10,v[:,0]+.07)); m=np.min([np.abs(ang-t+.25*(v[:,2]+(.13 if True else 0))*(A>.5)) for t in (2.05,2.13,2.20,2.42)],0); c=mix(c,hexc("#3a2414"),smooth(.017,.005,m)*.85); return mix(c,hexc("#e8cb95"),smooth(.06,.02,np.abs(ang-1.75))*.55)
    L.append(fin("kandze_orla",E_,.0052,22000,ce,.28,lambda p,n:.0022*fbm(p*16,3,3)))
    S=Clay(); lubanja(S); L.append(fin("lubanja_neandertalca",S,.0017,24000,boja_kosti,.5,lambda p,n:.0005*fbm(p*90,3,3)))
    # smeđi kamen s crnim grančicama
    rs=np.random.RandomState(12); SE=[]
    def gr(x,y,a,l,d):
        if d==0 or l<.02: return
        x2,y2=x+l*np.cos(a),y+l*np.sin(a); SE.append((x,y,x2,y2,.0002+.0011*d))
        for k_ in range(rs.randint(2,4)): gr(x2,y2,a+rs.uniform(-.75,.75),l*rs.uniform(.6,.88),d-1)
    for x0,l0 in ((-.40,.075),(-.30,.095),(-.17,.07),(-.04,.115),(.10,.08),(.22,.105),(.36,.075)): gr(x0,-.285+.02*rs.rand(),1.57+rs.uniform(-.25,.25),l0,6)
    SE=np.array(SE)
    nx,nz=184,112; X,Z_=np.meshgrid(np.linspace(-1,1,nx),np.linspace(-1,1,nz),indexing="ij"); rb=1+.05*np.sin(7*np.arctan2(Z_,X)+1)+.03*np.sin(13*np.arctan2(Z_,X)); sq=np.maximum(np.abs(X),np.abs(Z_))/(np.hypot(X,Z_)+1e-6); q_=(.55+.45*sq)
    U=X*.50*q_*rb; W_=Z_*.31*q_*rb; rr=np.maximum(np.abs(X),np.abs(Z_)); pt=np.c_[U.ravel(),0*U.ravel(),W_.ravel()]; yv=.075+.014*fbm(pt*5,3,3)-.05*smooth(.80,1.,rr.ravel())**2; top=np.c_[pt[:,0],yv,pt[:,2]]; bot=np.c_[pt[:,0]*.97,-.075-.02*fbm(pt*6,3,8)+.06*smooth(.6,1.,rr.ravel())**2,pt[:,2]*.97]
    F=[]
    for a_ in range(nx-1):
        for b_ in range(nz-1): p_=a_*nz+b_; F+= [(p_,p_+1,p_+nz),(p_+1,p_+nz+1,p_+nz)]
    F=np.array(F); gf=[]; st=6; ix=list(range(0,nx-1,st))+[nx-1]; iz=list(range(0,nz-1,st))+[nz-1]
    for a_,a2 in zip(ix[:-1],ix[1:]):
        for b_,b2 in zip(iz[:-1],iz[1:]): p1,p2,p3,p4=[i_*nz+k_ for i_,k_ in((a_,b_),(a2,b_),(a_,b2),(a2,b2))]; gf+= [(p1,p2,p3),(p2,p4,p3)]
    ob=[i_*nz for i_ in range(nx)]+[(nx-1)*nz+k_ for k_ in range(1,nz)]+[i_*nz+nz-1 for i_ in range(nx-2,-1,-1)]+[k_ for k_ in range(nz-2,-1,-1)]; n0=len(top)
    sd=[]
    for a_,b_ in zip(ob[:-1],ob[1:]): sd+= [(a_,b_,a_+n0),(b_,b_+n0,a_+n0)]
    TM=trimesh.Trimesh(np.r_[top,bot],np.r_[F,np.array(gf)+n0,np.array(sd)],process=False); TM.remove_unreferenced_vertices(); v=np.asarray(TM.vertices); n=np.asarray(TM.vertex_normals).copy(); f_=np.asarray(TM.faces)
    d=np.full(len(v),9.)
    for a_,b_,c_,e_,w in SE: ab=np.array([c_-a_,e_-b_]); tt=np.clip(((v[:,0]-a_)*ab[0]+(v[:,2]-b_)*ab[1])/(ab@ab),0,1); d=np.minimum(d,np.hypot(v[:,0]-a_-tt*ab[0],v[:,2]-b_-tt*ab[1])-w)
    class Q_: pass
    cl=Q_(); cl.v=v; c=col("#a07a4e","#7c5a38","#c8a673",f=5.)(cl); c=mix(c,hexc("#15100c"),smooth(.0042,.0,d)*(v[:,1]>.02)*.93); L.append(dict(name="kamen_grancice",v=v/1.05,n=n,f=f_,c=np.c_[c,np.full(len(v),.5)]))
    # mliječni kutnjak: malen, široka kruna i tanki rašireni korijeni
    L.append(zub("mlijecni_zub",[(-.06,.15,.14),(-.02,.20,.185),(.04,.255,.235),(.11,.315,.295),(.19,.310,.290),(.25,.255,.240)],[(.14,.13,.085,.10),(-.14,.13,.085,.10),(.14,-.13,.085,.10),(-.14,-.13,.085,.10),(0,0,-.055,.10)],lambda cl: mix(col("#c2a273","#8f6d45","#dcc294")(cl),col("#efe5cc","#cdbd97","#fbf5e4")(cl),smooth(.0,.05,cl.v[:,1])),[[(x*.7,.0,zz*.7,.09,.09,.09),(x*1.4,-.20,zz*1.4,.060,.060,.060),(x*1.6,-.40,zz*1.5,.018,.018,.018)] for x,zz in ((.15,.12),(-.17,.12),(.0,-.18))],n=2.7,disp=lambda p,n:.003*fbm(p*8,3,3),rough=.28))
    # očnjak špiljskog medvjeda
    M=Clay(); M.tube([(-.49,-.05,0,.045,.05,.05),(-.33,-.02,0,.115,.12,.12),(-.12,.01,0,.135,.145,.145),(.06,.02,0,.120,.125,.125),(.14,.018,0,.112,.115,.115),(.30,-.01,0,.088,.090,.092),(.42,-.06,0,.052,.052,.055),(.49,-.10,0,.012,.012,.014)],k=.03,seg=70)
    L.append(fin("ocnjak_medvjeda",M,.0070,7000,lambda cl: mix(col("#a8804f","#6e4d2d","#cba874")(cl),col("#e2cfa3","#b0925f","#f3e7c8")(cl),smooth(.10,.16,cl.v[:,0]+.03*np.sin(cl.v[:,2]*16))),.34,lambda p,n:.003*fbm(p*[7,18,18],3,3)))
    s_=kremen("strugalo_krapina",[(-.50,-.02),(-.46,-.16),(-.36,-.25),(-.22,-.30),(-.06,-.32),(.10,-.31),(.25,-.27),(.38,-.19),(.47,-.08),(.50,.04),(.44,.15),(.28,.23),(.08,.27),(-.14,.26),(-.34,.19),(-.46,.09)],.15,("#8a7a66","#5b4f43","#c9bba4"),8); L.append(s_)
    return L
def rijetko():
    L=[]
    # zub s brazdom od čačkalice
    L.append(zub("zub_cackalica",[(-.50,.025,.025),(-.42,.075,.080),(-.24,.125,.135),(-.04,.150,.180),(.06,.160,.195),(.14,.188,.228),(.27,.186,.224),(.33,.150,.180)],[(0,.10,.06,.085),(0,-.10,.06,.085),(0,0,-.03,.05)],lambda cl: mix(mix(col("#b28d5c","#7a5836","#d0b283")(cl),col("#dfcda4","#b69b6b","#efe3c6")(cl),smooth(.05,.11,cl.v[:,1])),hexc("#5d4226"),np.exp(-((cl.v[:,1]-.005)/.024)**2)*smooth(.07,.11,cl.v[:,0])*.75),n=2.6,disp=lambda p,n:.003*fbm(p*8,3,3)-.034*np.exp(-((p[:,1]-.005)/.026)**2)*smooth(.06,.13,p[:,0])))
    # komad roga divovskog jelena: lopata s parošcima
    R=Clay(); R.tube([(-.50,-.16,0,.050,.050,.050),(-.36,-.11,0,.045,.045,.045),(-.22,-.05,.01,.042,.060,.060),(-.05,.0,.03,.034,.150,.140),(.13,.03,.05,.028,.205,.200),(.26,.05,.05,.022,.170,.190)],k=.03,up=(0,1,0),n=2.1)
    for x,y,dx,dy in ((-.02,.13,.02,.25),(.10,.20,.10,.25),(.24,.17,.22,.18),(.30,.03,.26,.06),(.24,-.12,.22,-.10)): R.tube([(x,y,.045,.030,.036,.036),(x+dx*.55,y+dy*.5,.035,.020,.022,.022),(x+dx,y+dy,.0,.005,.006,.006)],k=.03)
    L.append(fin("rog_divjelena",R,.0062,9000,lambda cl: mix(col("#8d6a42","#5e432a","#b8976a",f=6.)(cl),hexc("#e0cda4"),smooth(.33,.5,np.abs(cl.v[:,0]))*.3),.6,lambda p,n:.005*np.sin(p[:,1]*70+6*fbm(p*5,2,2))*(np.abs(p[:,0])<.3)+.003*fbm(p*16,3,3)))
    z_=zub_nosoroga(); z_["name"]="zub_merckov"; L.append(z_); return L
def lice():
    """glava za kiparski stol: lubanja, glina i koža leže točno jedna preko druge, u stvarnoj mjeri"""
    from glava_nean import glava,koza_boja,oko; from ledeno import pramenovi
    M=[]; S=Clay(); lubanja(S); S.build(.0016,30000,lambda p,n:.0004*fbm(p*90,3,3)); M.append(dict(name="lubanja",v=S.v,n=S.n,f=S.f,c=np.c_[boja_kosti(S),np.full(len(S.v),.5)]))
    P={}; z=lambda n:P.setdefault(n,Clay()); glava(z)
    k=z("kosa"); k.tube([(-.046,.000,0,.084,.020,.080),(-.026,.110,0,.097,.078,.118),(-.028,.155,0,.094,.086,.115),(-.040,.184,0,.071,.064,.089)],k=.03,up=UP,bones=["head"]); k.tube([(.172,-.03,0,.13,.085,.085),(.160,.128,0,.13,.088,.088)],k=.012,up=UP,n=3,cut=True); k.ball((.006,.066,.098),(.026,.038,.026),k=.01,cut=True,mirror=True)
    R_=dict(glava=(.0021,26000),usne=(.0011,1400),kapci=(.0011,1400),obrve=(.0012,700),kosa=(.0044,2600)); D={}
    for n,cl in P.items():
        cl.build(*R_[n],(lambda p,n_:.004*np.sin(np.arctan2(p[:,2],p[:,0]+.03)*30)) if n=="kosa" else ((lambda p,n_:.0004*fbm(p*130,3,3)) if n=="glava" else None)); v=cl.v; c=koza_boja(v,n) if n in("glava","kapci") else np.tile(hexc(dict(usne="#a05a48",obrve="#4b3222",kosa="#5b3a24")[n]),(len(v),1))
        if n=="kosa": c=mix(c,hexc("#2e1c11"),smooth(-.2,.5,fbm(v*[30,8,30],3,8))*.8)
        D[n]=dict(name=n,v=v,n=cl.n,f=cl.f,c=np.c_[c,np.full(len(c),dict(glava=.55,kapci=.5,usne=.42).get(n,.8))],j=np.zeros((len(v),4),np.uint8),w=np.tile([[1.,0,0,0]],(len(v),1)))
    T=[D[n] for n in("glava","kapci","usne")]; ao(T,64,.5)
    for q in T: q["c"][:,:3]*=(.45+.55*q.pop("ao"))[:,None]
    Q=[dict(D[n]) for n in("kosa","glava")]; ao(Q,40,.5); D["kosa"]["c"][:,:3]*=(.5+.5*Q[0]["ao"])[:,None]; ao([M[0]],64,.5); M[0]["c"][:,:3]*=(.35+.65*M[0].pop("ao"))[:,None]
    def pr(n,kom,l,w,**kw): a=pramenovi(D[n],kom,duljina=l,sirina=lambda p:np.full(len(p),w),**kw); a["name"]=n; D[n]=merge([D[n],a],n)
    pr("kosa",2600,lambda v,n_:.045+.080*smooth(.04,-.005,v[:,0])*smooth(.14,.03,v[:,1]),.0075,smjer=(.05,-1.,0),dize=.10,sj=5,uv=4,ton=.4); pr("obrve",260,lambda v,n_:np.full(len(v),.008),.0016,smjer=(-.2,.1,0),dize=.3,sj=6,uv=3,ton=.3)
    for q in D.values(): q.pop("j"); q.pop("w"); q.pop("ao",None); M.append(q)
    for sg in (1,-1): M.append(dict(name="oko"+("R" if sg>0 else "L"),**oko(None,sg,4,"#6a4522")))
    print("lice",glb("../site/models/lice-krapina.glb",M),[(q["name"],len(q["f"])) for q in M])
if __name__=="__main__":
    for kraj in sys.argv[1:] or ["sitno","rijetko","lice"]:
        if kraj=="lice": lice(); continue
        M=globals()[kraj](); ao1(M,40); x=0
        for m in M: m["c"][:,:3]*=(.45+.55*m["ao"])[:,None]; m["at"]=[round(x,3),0,0]; x+=1.4
        print(kraj,glb(f"../site/models/{kraj}-krapina.glb",M),[(m["name"],len(m["f"])) for m in M])
