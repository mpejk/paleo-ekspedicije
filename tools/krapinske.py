"""Životinje oko krapinske špilje prije 130 000 godina: Merckov nosorog, špiljski medvjed i orao štekavac (u letu i na grani).
python krapinske.py [nosorog|medvjed|orao|dabar]   ->  ../site/models/<ime>.glb"""
import sys
from ledeno import *
def nosorog():
    """Merckov nosorog: 1,8 m u ramenu, dva roga, dulje noge i viša glava nego u runastog rođaka"""
    B=Clay()
    B.tube([(-1.30,1.28,0,.16,.20,.26),(-1.02,1.26,0,.36,.34,.44),(-.50,1.20,0,.46,.42,.52),(.05,1.17,0,.50,.45,.54),(.55,1.20,0,.46,.52,.52),(.92,1.24,0,.38,.50,.46),(1.18,1.24,0,.30,.38,.40)],k=.14,seg=70,part="trup",bones=["pelvis","spine1","spine2"],soft=.09)
    B.tube([(.95,1.28,0,.29,.38,.40),(1.28,1.24,0,.24,.28,.32),(1.52,1.18,0,.20,.22,.25)],k=.12,part="trup",bones=["spine2","neck1","head"],soft=.07)
    for x,y in ((1.30,1.10),(1.12,1.00)): B.tube([(x-.05,y+.30,.20,.05,.045,.045),(x,y+.05,.20,.055,.05,.05),(x+.03,y-.10,.06,.05,.05,.05)],k=.09,mirror=True,part="nabor",bones=["neck1","spine2"],soft=.05)
    B.tube([(1.46,1.24,0,.19,.16,.20),(1.64,1.17,0,.185,.145,.19),(1.84,1.02,0,.155,.125,.155),(2.04,.88,0,.140,.125,.125),(2.17,.79,0,.128,.10,.09),(2.235,.74,0,.085,.055,.055)],k=.05,n=2.35,seg=44,part="head",bones=["head"],soft=.05)
    B.tube([(2.19,.765,0,.075,.045,.050),(2.262,.715,0,.045,.045,.042),(2.285,.675,0,.022,.022,.022)],k=.03,part="usna",bones=["head"])
    B.ball((1.74,1.12,.115),(.10,.05,.045),k=.06,mirror=True,part="head",bones=["head"])
    for P,w in (([(2.06,.965,0,.105,.115,.115),(2.13,1.08,0,.082,.088,.088),(2.19,1.24,0,.058,.062,.062),(2.205,1.42,0,.034,.036,.036),(2.185,1.60,0,.010,.010,.010)],"rog"),([(1.845,1.115,0,.085,.100,.100),(1.895,1.20,0,.062,.072,.072),(1.925,1.30,0,.038,.040,.040),(1.93,1.39,0,.010,.010,.010)],"rog")): B.tube(P,k=.022,up=(0,0,1),seg=50,part=w,bones=["head"],soft=.03)
    B.tube([(1.50,1.33,.115,.034,.045,.045),(1.475,1.42,.155,.046,.030,.030),(1.465,1.52,.185,.040,.018,.018),(1.46,1.585,.20,.010,.007,.007)],k=.02,up=UP,mirror=True,part="uho",bones=["uho#"],soft=.02); B.ball((1.505,1.46,.168),(.030,.072,.026),k=.014,cut=True,mirror=True)
    e=(1.79,1.085,.150); B.ball(e,(.030,.026,.020),k=.02,cut=True,mirror=True); B.ball((2.165,.855,.088),(.030,.020,.022),k=.014,cut=True,mirror=True)
    B.tube([(-1.38,1.36,0,.05,.05,.05),(-1.47,1.12,0,.030,.030,.030),(-1.49,.86,0,.022,.022,.022),(-1.49,.70,0,.030,.026,.026),(-1.49,.58,0,.006,.006,.006)],k=.03,part="rep",bones=["pelvis","tail1","tail2"],soft=.03)
    noge(B,[(-.92,1.20,.24,.20,.36,.34),(-.86,.88,.28,.155,.23,.22),(-.80,.66,.275,.115,.145,.155),(-.90,.44,.26,.092,.098,.105),(-.95,.30,.255,.090,.092,.094),(-.93,.12,.255,.108,.118,.104),(-.92,.05,.255,.118,.132,.108)],[(.80,1.08,.27,.17,.30,.28),(.80,.82,.285,.135,.185,.180),(.76,.62,.275,.108,.125,.125),(.79,.42,.262,.092,.096,.096),(.80,.28,.258,.090,.092,.092),(.81,.12,.258,.108,.116,.104),(.82,.05,.258,.120,.132,.108)],2,2,nokti=3,ns=.050,nw=.105)
    J=Clay(); J.tube([(1.60,1.02,0,.13,.07,.10),(1.82,.885,0,.105,.05,.075),(2.02,.765,0,.095,.038,.055),(2.15,.685,0,.072,.026,.035),(2.20,.665,0,.03,.014,.016)],k=.03,part="jaw",bones=["jaw"])
    b={"pelvis":((-.90,1.28,0),(-.35,1.22,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(-.35,1.22,0),(.25,1.20,0),(1.05,1.28,0),(1.50,1.20,0),(2.23,.74,0)],"pelvis"); chain(b,p,["tail1","tail2"],[(-1.36,1.36,0),(-1.48,1.02,0),(-1.49,.58,0)],"pelvis"); b["jaw"]=((1.62,1.05,0),(2.16,.67,0)); p["jaw"]="head"
    for s_,q in (("R",1),("L",-1)): b["uho"+s_]=((1.495,1.34,.12*q),(1.46,1.58,.20*q)); p["uho"+s_]="head"
    quad_bones(b,p,[(-.92,1.18,.25),(-.80,.68,.275),(-.94,.15,.255),(-.78,.02,.255)],[(.80,1.06,.27),(.755,.62,.275),(.81,.15,.258),(.97,.02,.258)],"spine2")
    def paint(nm,cl,v,n):
        x,y=v[:,0],v[:,1]; c=np.tile(hexc("#6f5a45"),(len(v),1)); c=mix(c,hexc("#8d7458"),smooth(-.2,.9,n[:,1]+.5*fbm(v*2,3,5))*.8); c=mix(c,hexc("#4b3b2e"),smooth(.75,.30,y+.15*fbm(v*3,2,8))*.75); c=mix(c,hexc("#54432f"),smooth(.2,.6,fbm(v*[5,9,5],3,12))*.45); c=mix(c,hexc("#b39573"),smooth(.25,.85,-n[:,1])*.35*(y>.6)); r=.9
        if nm=="koza":
            rg=cl.tagw("part","rog",.014); c=mix(c,hexc("#3b332b"),rg); c=mix(c,hexc("#7d6d58"),rg*smooth(1.15,1.5,y)*.7); nk=cl.tagw("part","nokti",.010); c=mix(c,hexc("#2e2620"),nk*.9); c=mix(c,hexc("#4a3a33"),cl.tagw("part","usna",.02)*.7); c=mix(c,hexc("#2b211a"),smooth(.055,.030,np.hypot(x-e[0],y-e[1]))*(np.abs(v[:,2])>.10)*.7); c=mix(c,hexc("#2b2019"),cl.tagw("part","rep",.01)*smooth(.80,.66,y)); r=np.where(rg>.5,.42,np.where(nk>.5,.45,.9))
        return c*(1+.10*fbm(v*8,2,7))[:,None],r
    def duz(v,n,cl): x,y=v[:,0],v[:,1]; l=.020+.03*smooth(1.42,1.62,y)*smooth(.3,.7,x)*(x<1.4); l=np.where((x<-1.40)*(y<.78),.13,l); l=np.where((x>1.42)*(x<1.60)*(y>1.50),.045,l); return l*smooth(.14,.24,y)*(1-cl.tagw("part","rog",.02))*(1-cl.tagw("part","nokti",.01))*smooth(1.75,1.60,x)
    napravi("nosorog",1.,{"koza":(B,.021,15000,lambda q,n:.006*fbm(q*6,3,3)),"celjust":(J,.012,700,None)},b,p,paint,E(e[0]-.002,e[1]+.001,e[2]-.008,.023,"#2c1a0f"),[("koza",900,dict(duljina=duz,sirina=lambda P:np.full(len(P),.022),smjer=(-.6,-1.,0),dize=.10,sj=4))])
def medvjed():
    """špiljski medvjed: 1,3 m u ramenu, visoko strmo čelo, teška prednja strana, hoda na cijelom stopalu"""
    B=Clay()
    B.tube([(-.92,.90,0,.20,.18,.24),(-.68,.94,0,.33,.27,.34),(-.25,.95,0,.39,.31,.40),(.20,.98,0,.41,.36,.42),(.58,1.02,0,.38,.42,.42),(.86,1.06,0,.29,.34,.36)],k=.12,seg=66,part="trup",bones=["pelvis","spine1","spine2"],soft=.08)
    B.tube([(.70,1.10,0,.28,.30,.32),(.98,1.15,0,.235,.23,.26),(1.18,1.17,0,.20,.19,.20)],k=.10,part="trup",bones=["spine2","neck1","head"],soft=.07)
    B.tube([(1.10,1.20,0,.165,.15,.17),(1.24,1.225,0,.180,.155,.18),(1.36,1.190,0,.155,.135,.155),(1.45,1.105,0,.100,.085,.095),(1.56,1.060,0,.078,.064,.068),(1.655,1.035,0,.066,.056,.050),(1.70,1.030,0,.040,.034,.030)],k=.035,n=2.2,seg=44,part="head",bones=["head"],soft=.04)
    B.ball((1.335,1.285,.055),(.065,.050,.055),k=.04,mirror=True,part="head",bones=["head"]); B.ball((1.25,1.12,.115),(.10,.085,.055),k=.05,mirror=True,part="head",bones=["head"]); B.ball((1.708,1.066,0),(.044,.034,.046),k=.010,part="nos",bones=["head"])
    B.ball((1.135,1.375,.145),(.024,.060,.056),k=.02,mirror=True,part="uho",bones=["head"],soft=.02); B.ball((1.168,1.385,.150),(.020,.040,.038),k=.010,cut=True,mirror=True)
    e=(1.432,1.165,.088); B.ball(e,(.028,.023,.018),k=.014,cut=True,mirror=True); B.ball((1.727,1.064,.018),(.010,.009,.009),k=.005,cut=True,mirror=True)
    B.tube([(-1.02,.96,0,.055,.055,.055),(-1.11,.88,0,.040,.040,.040),(-1.15,.80,0,.012,.012,.012)],k=.03,part="rep",bones=["pelvis","tail1"],soft=.03)
    noge(B,[(-.66,.90,.19,.17,.27,.26),(-.58,.62,.23,.135,.185,.185),(-.52,.43,.225,.100,.125,.130),(-.60,.28,.215,.082,.088,.092),(-.66,.15,.21,.078,.080,.088),(-.62,.065,.21,.082,.090,.085),(-.50,.045,.21,.082,.090,.120)],[(.60,.92,.23,.16,.25,.24),(.60,.68,.25,.130,.165,.160),(.56,.46,.245,.104,.115,.115),(.59,.28,.235,.088,.090,.090),(.62,.15,.23,.084,.086,.086),(.645,.07,.23,.088,.096,.088),(.69,.045,.23,.090,.100,.080)],2,2,nokti=0)
    for bx,bz,bn in ((-.435,.21,"foot#"),(.755,.23,"hand#")):
        for i in range(5): z=bz+(-.064+.032*i); dx=.012*(2-abs(i-2)); B.tube([(bx-.02+dx,.040,z,.019,.026,.026),(bx+.028+dx,.030,z,.018,.022,.022)],k=.010,mirror=True,part="sapa",bones=[bn]); B.tube([(bx+.040+dx,.036,z,.0078,.010,.010),(bx+.085+dx,.024,z,.0060,.008,.008),(bx+.120+dx,.005,z,.0015,.002,.002)],k=.003,mirror=True,part="nokti",seg=8,bones=[bn])
    J=Clay(); J.tube([(1.27,1.065,0,.105,.050,.060),(1.42,1.005,0,.080,.036,.046),(1.55,.985,0,.062,.028,.034),(1.645,.985,0,.046,.022,.026),(1.668,.992,0,.022,.012,.014)],k=.02,n=2.3,part="jaw",bones=["jaw"])
    G=Clay(); G.tube([(1.625,1.015,.040,.0115,.014,.014),(1.630,.975,.041,.0085,.010,.010),(1.624,.945,.040,.002,.002,.002)],k=.001,seg=12,up=UP,mirror=True,bones=["head"]); G.tube([(1.645,.990,.030,.010,.012,.012),(1.655,1.022,.032,.0065,.008,.008),(1.652,1.042,.032,.002,.002,.002)],k=.001,seg=8,up=UP,mirror=True,bones=["jaw"])
    b={"pelvis":((-.70,.96,0),(-.25,.95,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(-.25,.95,0),(.20,.98,0),(.80,1.10,0),(1.14,1.18,0),(1.71,1.04,0)],"pelvis"); chain(b,p,["tail1"],[(-1.0,.97,0),(-1.15,.80,0)],"pelvis"); b["jaw"]=((1.29,1.08,0),(1.66,.985,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.66,.88,.20),(-.52,.44,.225),(-.655,.095,.21),(-.46,.02,.21)],[(.60,.90,.24),(.555,.47,.245),(.63,.095,.23),(.80,.02,.23)],"spine2")
    def paint(nm,cl,v,n):
        x,y=v[:,0],v[:,1]
        if nm=="zubi": return hexc("#efe4c8"),.3
        c=np.tile(hexc("#5a3b25"),(len(v),1)); c=mix(c,hexc("#8a613c"),smooth(-.1,.85,n[:,1]+.45*fbm(v*3,3,5))*.8); c=mix(c,hexc("#3a2417"),smooth(.60,.30,y+.15*fbm(v*4,2,8))*.85); c=mix(c,hexc("#9b7148"),smooth(1.10,1.40,x)*.35); c=mix(c,hexc("#b08a60"),smooth(1.42,1.55,x)*.55*(nm!="x")); r=.9
        if nm=="koza": c=mix(c,hexc("#17110e"),cl.tagw("part","nos",.008)); c=mix(c,hexc("#cbb895"),cl.tagw("part","nokti",.004)*.8); c=mix(c,hexc("#20140d"),smooth(.052,.028,np.hypot(x-e[0],y-e[1]))*(np.abs(v[:,2])>.05)*.9); r=np.where(cl.tagw("part","nos",.006)>.5,.35,np.where(cl.tagw("part","nokti",.004)>.5,.4,.9))
        if nm=="celjust": c=mix(c,hexc("#2a1814"),smooth(.2,.8,n[:,1])*.8)
        return c*(1+.12*fbm(v*8,2,7))[:,None],r
    def duz(v,n,cl):
        x,y=v[:,0],v[:,1]; l=.060+.035*smooth(1.15,1.45,y)*(x<1.05)+.035*smooth(.80,.62,y)*(y>.45); l=l*(1-.45*smooth(.40,.15,y)); l=np.where(x>1.08,.045*smooth(1.52,1.20,x)+.012,l); l=l*(1-.45*smooth(-.82,-.98,x)); return l*smooth(.06,.13,y)*smooth(1.66,1.58,x)*(1-cl.tagw("part","nokti",.006))*(1-cl.tagw("part","nos",.02))*(1-.6*cl.tagw("part","uho",.01))*smooth(.055,.11,np.hypot(x-e[0],y-e[1])+(np.abs(v[:,2])<.05))*(1-.75*smooth(1.30,1.40,x)*smooth(1.10,1.16,y))
    napravi("medvjed",1.,{"koza":(B,.0155,14000,None),"celjust":(J,.009,700,None),"zubi":(G,.0036,400,None)},b,p,paint,E(e[0]+.002,e[1]+.001,e[2]-.004,.0215,"#3a200d"),[("koza",4800,dict(duljina=duz,sirina=lambda P:.022+.010*smooth(1.1,.9,P[:,0]),smjer=(-.55,-1.,0),dize=.20,sj=9)),("celjust",200,dict(duljina=lambda v,n,cl:.045*smooth(1.58,1.46,v[:,0])*smooth(.1,-.4,n[:,1]),sirina=lambda P:np.full(len(P),.016),sj=6))])
def pera(K,ime):
    """K: popis pera (korijen, smjer, gornja normala, duljina, širina, boje (stapka, zastava, rub, vrh), kosti, otklon): dvije plohe, da se vide s obje strane"""
    V=[];N=[];C=[];F=[];J=[];W=[]; o=0
    for k,d,up,l,s,bo,kosti,sav in K:
        k=np.array(k,float); d=np.array(d,float); d/=np.linalg.norm(d); up=np.array(up,float); up-=d*(up@d); up/=np.linalg.norm(up); sd=np.cross(up,d); m=6
        for q in (1,-1):
            for j in range(m+1):
                u=j/m; w=s*.5*(min(1,.45+u*1.9)*(1 if u<.72 else 1-(u-.72)*2.5)); c=k+d*l*u+up*(-sav*l*u*u)
                for e in (-1,0,1):
                    V.append(c+sd*w*e+up*(.0016*q+(0 if e==0 else -.10*w))); N.append(up*q*.95+sd*e*.3); t=mix(hexc(bo[0])[None],hexc(bo[1]),np.array([min(1,u*1.2)]))[0]; t=t*(.80 if e==0 else 1); t=mix(t[None],hexc(bo[2]),np.array([smooth(.80,.98,np.array([u]))[0]*.8]))[0]; C.append(np.r_[t*(1 if q>0 else .92),.62])
                    a=kosti(k+d*l*u*.25); J.append([a[0],a[1],0,0]); W.append([1-a[2],a[2],0,0])
            for j in range(m):
                for e in (0,1): a=o+j*3+e; F+= [(a,a+1,a+3),(a+1,a+4,a+3)] if q>0 else [(a,a+3,a+1),(a+1,a+3,a+4)]
            o+=(m+1)*3
    n=np.array(N); n/=np.linalg.norm(n,axis=1,keepdims=True); r=dict(name=ime,v=np.array(V),n=n,f=np.array(F),c=np.array(C),j=np.array(J,np.uint8),w=np.array(W)); return wind(r)
def orao(sjedi=False):
    """orao štekavac: raspon 2,3 m; široka krila s raširenim „prstima”, kratak bijel rep, svijetla glava i golem žut kljun"""
    B=Clay(); T=(0,1,0)
    if not sjedi:
        B.tube([(-.30,.0,0,.035,.030,.030),(-.20,.005,0,.075,.065,.070),(-.02,.01,0,.105,.095,.105),(.14,.02,0,.098,.090,.095),(.26,.035,0,.066,.062,.064),(.36,.050,0,.052,.050,.050)],k=.04,part="trup",bones=["root","neck"],soft=.03)
        hx,hy=.42,.058; b={"root":((-.05,.01,0),(.12,.02,0)),"neck":((.22,.03,0),(.36,.05,0)),"head":((.36,.05,0),(.56,.04,0))}
    else:
        B.tube([(-.16,.14,0,.040,.035,.035),(-.10,.24,0,.085,.075,.080),(-.01,.38,0,.122,.105,.115),(.045,.49,0,.112,.095,.100),(.075,.57,0,.078,.072,.072),(.090,.635,0,.060,.058,.055)],k=.04,part="trup",bones=["root","neck"],soft=.03)
        hx,hy=.118,.682; b={"root":((-.02,.30,0),(.03,.45,0)),"neck":((.06,.50,0),(.088,.63,0)),"head":((.088,.63,0),(.28,.67,0))}
    p={"root":None,"neck":"root","head":"neck","jaw":"head"}; H=lambda x,y,z=0:(hx+x,hy+y,z)
    B.ball(H(0,0),(.066,.055,.052),k=.03,part="glava",bones=["head"]); B.ball(H(.030,.024,.034),(.030,.010,.014),k=.010,mirror=True,part="glava",bones=["head"]); e=H(.036,.008,.040); B.ball(e,(.013,.012,.010),k=.006,cut=True,mirror=True)
    B.tube([(*H(.046,.002),.026,.024,.022),(*H(.085,-.002),.021,.021,.020),(*H(.122,-.012),.015,.016,.016),(*H(.146,-.034),.009,.011,.011),(*H(.150,-.058),.002,.002,.002)],k=.008,up=(0,0,1),part="kljun",bones=["head"],seg=26)
    J=Clay(); J.tube([(*H(.040,-.026),.020,.009,.010),(*H(.085,-.028),.014,.008,.009),(*H(.122,-.030),.005,.004,.004)],k=.006,part="kljun",bones=["jaw"]); b["jaw"]=(H(.030,-.020),H(.12,-.03))
    L=Clay(); nm=["root"]
    if not sjedi:
        for s_,q in (("R",1),("L",-1)):
            b["wing1"+s_]=((.14,.045,.085*q),(.22,.075,.46*q)); p["wing1"+s_]="root"; b["wing2"+s_]=((.22,.075,.46*q),(.10,.065,1.00*q)); p["wing2"+s_]="wing1"+s_; b["leg"+s_]=((-.10,-.05,.050*q),(-.24,-.075,.055*q)); p["leg"+s_]="root"; b["foot"+s_]=((-.24,-.075,.055*q),(-.34,-.08,.055*q)); p["foot"+s_]="leg"+s_
        b["tail1"]=((-.24,.005,0),(-.50,.0,0)); p["tail1"]="root"
        B.tube([(.13,.040,.06,.040,.030,.060),(.20,.062,.24,.030,.022,.085),(.225,.075,.46,.024,.018,.080),(.20,.072,.66,.017,.012,.055),(.155,.068,.82,.010,.008,.030)],k=.025,up=(1,0,0),mirror=True,part="krilo",bones=["root","wing1#","wing2#"],soft=.03)
        B.tube([(-.08,-.035,.050,.042,.036,.040),(-.17,-.058,.054,.030,.026,.030),(-.25,-.075,.055,.014,.014,.014)],k=.02,mirror=True,part="gace",bones=["leg#"],soft=.02); L.tube([(-.22,-.072,.055,.011,.011,.011),(-.31,-.080,.055,.010,.010,.010)],k=.006,mirror=True,bones=["leg#","foot#"],part="noga",soft=.01)
        for a,l in ((0,.062),(.55,.055),(-.55,.055),(np.pi,.040)): dx,dz=-np.cos(a),np.sin(a); L.tube([(-.31,-.082,.055,.009,.009,.009),(-.31+dx*l*.6,-.092,.055+dz*l*.6,.007,.007,.007),(-.31+dx*l,-.098,.055+dz*l,.0055,.006,.006)],k=.004,mirror=True,bones=["foot#"],part="noga",seg=12); L.tube([(-.31+dx*l,-.098,.055+dz*l,.0052,.006,.006),(-.31+dx*(l+.020),-.110,.055+dz*(l+.020),.0035,.004,.004),(-.31+dx*(l+.026),-.130,.055+dz*(l+.026),.0006,.001,.001)],k=.001,mirror=True,bones=["foot#"],part="kandza",seg=12)
    else:
        B.tube([(.075,.555,.072,.045,.040,.030),(.035,.47,.100,.060,.055,.026),(-.02,.36,.108,.050,.045,.020)],k=.03,mirror=True,up=(0,0,1),part="rame",bones=["root"])
        B.tube([(-.02,.30,.060,.050,.050,.050),(.02,.18,.066,.034,.036,.036),(.03,.10,.066,.016,.016,.016)],k=.03,mirror=True,part="gace",bones=["root"]); L.tube([(.03,.12,.066,.012,.012,.012),(.03,.035,.066,.011,.011,.011)],k=.006,mirror=True,bones=["root"],part="noga")
        for a,l in ((0,.070),(.55,.060),(-.55,.060),(np.pi,.045)): dx,dz=np.cos(a),np.sin(a); L.tube([(.03,.028,.066,.011,.012,.012),(.03+dx*l*.6,.022,.066+dz*l*.6,.009,.010,.010),(.03+dx*l,.006,.066+dz*l,.007,.008,.008)],k=.004,mirror=True,bones=["root"],part="noga",seg=12); L.tube([(.03+dx*l,.006,.066+dz*l,.006,.007,.007),(.03+dx*(l+.016),-.010,.066+dz*(l+.016),.004,.005,.005),(.03+dx*(l+.016),-.032,.066+dz*(l+.016),.0006,.001,.001)],k=.001,mirror=True,bones=["root"],part="kandza",seg=12)
    names=list(b); I={n:i for i,n in enumerate(names)}; K=[]; rs=np.random.default_rng(3); SM=("#3a2a1c","#5d452e","#7d6344","#2a1d13"); LT=("#2a1f17","#3a2b1f","#241a13","#1a120c"); PK=("#6b5136","#8a6c49","#b09468","#4a3724")
    if not sjedi:
        for q,s_ in ((1,"R"),(-1,"L")):
            kr=lambda t:np.array([np.interp(t,[0,.38,.75,1],[.13,.225,.165,.10]),np.interp(t,[0,.38,.75,1],[.045,.075,.068,.066]),q*np.interp(t,[0,.38,.75,1],[.08,.46,.80,.965])])
            ko=lambda P,s_=s_:(I["wing1"+s_],I["wing2"+s_],float(smooth(.40,.54,np.array([abs(P[2])]))[0]))
            for i in range(18): t=.02+.70*i/17; r=kr(t); a=np.radians(184-10*i/17); K.append((r+[-.02,-.004,0],(np.cos(a),0,q*np.sin(a)*-1),T,.46-.03*i/17,.082,SM,ko,.03))
            for i in range(7): t=.76+.24*i/6; r=kr(t); a=np.radians(np.interp(i,[0,6],[163,88])); K.append((r+[-.01,-.002+.002*i,0],(np.cos(a),0,q*np.sin(a)),T,np.interp(i,[0,2,4,6],[.45,.49,.48,.38]),.070,LT,ko,-.07))
            for sl,(lg,sh,bo,n,dy) in enumerate(((.27,.070,SM,17,.010),(.175,.060,PK,18,.018),(.10,.048,PK,18,.024))):
                for i in range(n): t=.01+.97*i/(n-1); r=kr(t); a=np.radians(np.interp(t,[0,.7,1],[184,170,120])); K.append((r+[.012*sl,dy*(1-.5*t),0],(np.cos(a),0,q*np.sin(a)),T,lg*(1-.15*t),sh,bo,ko,.05))
                for i in range(n if sl==1 else 0): t=.01+.95*i/(n-1); r=kr(t); a=np.radians(np.interp(t,[0,.7,1],[184,170,125])); K.append((r+[0,-.018,0],(np.cos(a),0,q*np.sin(a)),T,lg*(1-.15*t),sh,SM,ko,-.03))
        for i in range(12): u=(i/11-.5)*2; K.append(((-.24,.006+.002*(1-abs(u)),u*.030),(-1,0,u*.42),T,.235*(1-.16*abs(u)),.060,("#d9cfba","#f4efe2","#efe6d2","#fff"),lambda P:(I["root"],I["tail1"],1.),.02))
        for i in range(9): u=(i/8-.5)*2; K.append(((-.16,.050-.018*abs(u),u*.050),(-1,-.08,u*.25),T,.15,.060,SM,lambda P:(I["root"],I["tail1"],.5),.03))
    else:
        R0=lambda P:(I["root"],I["root"],0.)
        for q in (1,-1):
            for sl,(lg,sh,bo,n) in enumerate(((.345,.060,LT,7),(.28,.064,SM,8),(.18,.060,SM,8),(.12,.052,PK,8),(.085,.046,PK,7))):
                for i in range(n): u=i/(n-1); y=.565-.27*u*(1-.10*sl); x=.085-.15*u+.014*sl; z=.096+.030*np.sin(u*2.6+.4)+.006*(4-sl)*0+.005*sl; K.append(((x,y,q*z),(-.36,-1,-.10*q),(-.2,.12,q),lg*(1-.22*u),sh,bo,R0,.03))
        for i in range(9): u=(i/8-.5)*2; K.append(((-.13,.17,u*.030),(-.42,-1,u*.16),(-1,.42,0),.25*(1-.1*abs(u)),.050,("#d9cfba","#f4efe2","#efe6d2","#fff"),R0,.0))
    def paint(nm,cl,v,n):
        if nm=="noge": kd=cl.tagw("part","kandza",.003); return mix(np.tile(hexc("#e0a92c"),(len(v),1)),hexc("#17120f"),kd),np.where(kd>.5,.25,.5)
        if nm=="celjust": return hexc("#dfae3a"),.4
        c=np.tile(hexc("#4d3a27"),(len(v),1)); P=v*[26,26,26]; c=mix(c,hexc("#7a6040"),smooth(.0,.5,fbm(P,2,4))*.75); gl=(smooth(.20,.36,v[:,0]) if not sjedi else smooth(.48,.62,v[:,1])); c=mix(c,hexc("#94764d"),gl*.85); c=mix(c,hexc("#a98b5e"),cl.tagw("part","glava",.012)*.6); c=mix(c,hexc("#6f5436"),gl*smooth(.05,.45,fbm(v*[60,60,60],2,11))*.55); kl=cl.tagw("part","kljun",.004); c=mix(c,hexc("#e3b23c"),kl); c=mix(c,hexc("#2a1d12"),smooth(.022,.010,np.hypot(v[:,0]-e[0],v[:,1]-e[1]))*(np.abs(v[:,2])>.02)*.6)
        return c*(1+.12*fbm(v*40,2,7))[:,None],np.where(kl>.5,.35,.62)
    DOD=[pera(K,"pera")]; ime="orao" if not sjedi else "orao_sjedi"
    P_={"koza":(B,.0052,7000,None),"celjust":(J,.0032,300,None),"noge":(L,.0030,1600,None)}; import ledeno; M0=ledeno.merge
    ledeno.merge=lambda ms,name="tijelo":M0(ms+DOD if name=="tijelo" else ms,name)
    napravi(ime,1.,P_,b,p,paint,E(e[0]-.001,e[1],e[2]-.0045,.0100,"#e8c65a",look=(.75,.66)),[]); ledeno.merge=M0
def orao_sjedi(): orao(True)
if __name__=="__main__":
    for n in sys.argv[1:] or ["nosorog","medvjed","orao","orao_sjedi"]: globals()[n]()
