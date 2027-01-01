"""Nove vrste za krajeve: predlošci (dvonožac, rogati, kljunaš, oklopnik, stegosaur, sauropod) s mjerama svake vrste.
python vrste.py [ime ...]   ->  ../site/models/<ime>.glb"""
from creatures import *
UP=(1,0,0)
def scaled(P,s): return [(r[0]*s,r[1]*s,r[2]*s,*[q*s for q in r[3:]]) for r in P]
def finish(name,s,parts,b,p,paint,eyes):
    """sve se modelira u mjeri predloška, a na kraju dobije stvarnu veličinu vrste"""
    for nm,(cl,h,tr,dp) in parts.items():
        S=np.array(cl.seg,float); S[:,:12]*=s; S[:,18]*=s; cl.seg=[list(x) for x in S]; cl.box=[[q*s for q in x] for x in cl.box]; cl.par=[[x[0]*s,x[1],x[2]] for x in cl.par]
        for m in cl.meta:
            m["soft"]=m.get("soft",.05)*s
    b2={k:(tuple(np.array(a,float)*s),tuple(np.array(c,float)*s)) for k,(a,c) in b.items()}
    P={nm:(cl,h*s,tr,(lambda f:(lambda v,n:s*f(v/s,n)))(dp) if dp else None) for nm,(cl,h,tr,dp) in parts.items()}
    class V: pass
    def pt(nm,cl,v,n):
        q=V(); q.tagw=lambda key,val,k=.03: cl.tagw(key,val,k*s); return paint(nm,q,v/s,n)
    make(name,P,b2,p,pt,[((e[0][0]*s,e[0][1]*s,e[0][2]*s),e[1]*s,*e[2:]) for e in eyes])

# ------------------------------------------------------------------ dvonošci
def biped(name,s,skull,jaw,eye,col,iris="#d9a21b",crest=None,horn=None,neck=0.,bulk=1.,legw=1.,arm=1.,armw=1.,fingers=3,tailk=1.,bands=7.5,feather=0,sickle=False,teeth=10,tooth=1.,sail=None,beak=False,mark="#1f8c94",snout=None,headup=0.,fan=None,tris=14000,comb=None,headk=1.,neckw=1.,markk=.9):
    """mjera predloška: kuk na 1,6 m, duljina oko 5,7 m. skull: redovi (x,y,w,gore,dolje) od zatiljka prema njušci"""
    q=headk; skull=[tuple(a*q for a in r) for r in skull]; jaw=[tuple(a*q for a in r) for r in jaw]; eye=(eye[0]*q,eye[1]*q,eye[2]*q,eye[3]*(.5+.5*q)); comb=comb and [tuple(a*q for a in r) for r in comb]
    B=Clay(); T=["tail1","tail2","tail3","tail4","tail5"]; bw=bulk; hx,hy=1.70+neck*.10,2.25+neck*.34+headup; tl=lambda x:-.5+(x+.5)*tailk if x<-.5 else x
    B.tube([(tl(-3.35),1.72,0,.012,.015,.015),(tl(-2.7),1.66,0,.045,.05,.055),(tl(-2.0),1.6,0,.085,.10,.12),(tl(-1.2),1.58,0,.135,.16,.2),(-.5,1.6,0,.185*bw,.21,.28*bw),(0,1.63,0,.21*bw,.24,.34*bw),(.45,1.62,0,.25*bw,.24,.38*bw),(.85,1.66,0,.24*bw,.24,.36*bw),(1.15,1.76,0,.185*bw,.2,.28*bw)],k=.1,seg=60,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.05)
    B.tube([(1.0,1.78,0,.17*bw,.18,.24*bw),(1.28+neck*.05,1.96+neck*.08,0,.125*neckw,.13*neckw,.17*neckw),(1.5+neck*.08,2.12+neck*.2,0,.105*neckw,.105*neckw,.125*neckw),(hx+.02,hy-.01,0,.10*neckw,.09*neckw,.105*neckw)],k=.09,part="trunk",bones=["spine2","neck1","neck2","head"],soft=.04)
    H=lambda P:[(hx+x,hy+y,0,w,a,c) for x,y,w,a,c in P]
    B.tube(H(skull),k=.03,n=2.5,part="head",bones=["head"],soft=.02)
    if crest: crest(B,hx,hy)
    if horn: horn(B,hx,hy)
    if comb: B.tube([(hx+x,hy+y,0,w,a,a) for x,y,w,a in comb],k=.02,part="crest",bones=["head"])
    ex,ey,ez,er=eye; B.ball((hx+ex,hy+ey,ez+.004),(er*1.3,er*1.2,er*.9),k=.012,cut=True,mirror=True); nx,ny,nw=skull[-2][0],skull[-2][1],skull[-2][2]; B.ball((hx+nx,hy+ny+.02,nw*.9),(.016,.01,.014),k=.006,cut=True,mirror=True)
    lw=legw
    B.tube([(.02,1.65,.15,.10*lw,.2,.22),(.1,1.42,.2,.115*lw,.2*lw,.23*lw),(.2,1.2,.215,.10*lw,.145*lw,.17*lw),(.27,1.03,.21,.07*lw,.085*lw,.095*lw)],k=.07,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.04)
    B.tube([(.28,1.05,.21,.066*lw,.075*lw,.08*lw),(.19,.88,.215,.07*lw,.065*lw,.12*lw),(.09,.7,.21,.05*lw,.045*lw,.085*lw),(-.02,.48,.2,.034*lw,.036*lw,.045*lw)],k=.035,up=UP,mirror=True,part="leg",bones=["thigh#","shin#"],soft=.03)
    B.tube([(-.025,.5,.2,.036*lw,.034*lw,.048*lw),(.02,.34,.2,.034*lw,.032*lw,.036*lw),(.07,.18,.2,.038*lw,.034*lw,.034*lw),(.1,.09,.2,.05*lw,.042*lw,.042*lw)],k=.025,up=UP,mirror=True,part="leg",bones=["shin#","meta#"],soft=.02)
    for i,(a,l,w) in enumerate(((-27,.2,.029),(0,.27,.032),(26,.21,.029))):
        sn,c=np.sin(np.radians(a)),np.cos(np.radians(a)); P=lambda d,y,r,rt,rb:(.09+d*c,y,.2+d*sn,r,rt,rb)
        if sickle and i==0:   # srpasta kandža na drugom prstu, podignuta od tla
            B.tube([P(0,.075,w*1.1,.045,.05),P(l*.5,.13,w,.034,.036)],k=.02,mirror=True,part="foot",bones=["foot#"],soft=.02); B.tube([P(l*.45,.13,.020,.034,.034),P(l*.78,.20,.015,.026,.026),P(l*1.15,.17,.009,.018,.018),P(l*1.3,.07,.002,.003,.003)],k=.006,mirror=True,part="claw",bones=["foot#"]); continue
        B.tube([P(0,.065,w*1.1*lw,.045,.05),P(l*.5,.04,w*lw,.032,.036),P(l,.03,w*.75*lw,.022,.028)],k=.025,mirror=True,part="foot",bones=["foot#"],soft=.02); B.tube([P(l*.95,.036,w*.5,.02,.016),P(l+.05,.03,w*.35,.014,.012),P(l+.09,.01,.003,.003,.003)],k=.005,mirror=True,part="claw",bones=["foot#"])
    A=np.array([.95,1.46,.18]); aP=lambda x,y,z,r,a,c:(A[0]+(x-.95)*arm,A[1]+(y-1.46)*arm,A[2]+(z-.18)*(.5+.5*arm),r*armw,a*armw,c*armw)
    B.tube([(.95,1.54,.15,.045*armw,.075,.085),aP(.93,1.36,.21,.035,.045,.05),aP(.88,1.24,.22,.028,.03,.032)],k=.05,up=UP,mirror=True,part="arm",bones=["spine2","arm#"],soft=.02);
    if fingers: B.tube([aP(.88,1.245,.22,.026,.026,.026),aP(1.0,1.17,.21,.02,.02,.022),aP(1.09,1.11,.2,.018,.016,.018)],k=.018,mirror=True,part="arm",bones=["arm#","hand#"],soft=.02)
    else:  # abelisaurid: podlaktica i šaka vrlo kratke, četiri batrljka bez pandža
        B.tube([aP(.88,1.245,.22,.030,.030,.030),aP(.915,1.19,.222,.028,.030,.032),aP(.945,1.15,.222,.020,.030,.036)],k=.018,mirror=True,part="arm",bones=["arm#","hand#"],soft=.02)
        for dz,l in ((-.030,.030),(-.010,.046),(.011,.042),(.030,.024)): B.tube([aP(.945,1.15,.222+dz,.011,.011,.011),aP(.945+l*.62,1.15-l*.8,.222+dz*1.25,.009,.009,.009)],k=.006,mirror=True,part="arm",bones=["hand#"])
    for d in {3:(-.022,0,.022),2:(-.013,.013),0:()}[fingers]:
        q=.6+.4*arm; o=aP(1.08,1.115,.2+d*.6,0,0,0)[:3]; B.tube([(*o,.010*armw,.010*armw,.010*armw),(o[0]+.09*q,o[1]-.055*q,o[2]+d*.9,.008*armw,.009*armw,.009*armw),(o[0]+.12*q,o[1]-.115*q,o[2]+d*1.1,.002,.003,.003)],k=.008,mirror=True,part="claw" if d else "arm",bones=["hand#"])
    if sail: B.tube([(x,y,0,.045,a,.1) for x,y,a in sail],k=.05,part="sail",bones=["pelvis","spine1","spine2","tail1","tail2"],soft=.05)
    F=None
    if feather:
        # krila uz podlakticu, lepeza na repu i mekši obris tijela
        w0,w1,w2=aP(.92,1.30,.235,0,0,0)[:3],aP(1.0,1.18,.235,0,0,0)[:3],aP(1.10,1.10,.215,0,0,0)[:3]; f=feather
        for t in np.linspace(0,1,11):
            q=np.array(w0)*(1-t)+np.array(w2)*t if t<.5 else np.array(w1)*(2-2*t)+np.array(w2)*(2*t-1); l=(.20+.26*t)*f; dx,dy=-.93+.35*t,-.35-.35*t
            B.tube([(*q,.012,.04,.04),(q[0]+dx*l*.55,q[1]+dy*l*.55,q[2]+.05*f,.011,.052,.052),(q[0]+dx*l,q[1]+dy*l,q[2]+.07*f,.005,.022,.022)],k=.012,up=(.35,-.9,0),mirror=True,part="wing",bones=["arm#","hand#"],soft=.05)
        xs=np.linspace(*(fan or (-2.4,-3.3)),9)
        for x in xs:
            u=(x-xs[0])/(xs[-1]-xs[0]); l=(.16+.24*u)*f; X=tl(x); Y=np.interp(x,[-3.35,-2.7,-2.0],[1.72,1.66,1.6]); tb=[T[min(4,int(np.interp(-x,[.2,3.35],[0,4.99])))]]
            B.tube([(X,Y,0,.045,.012,.012),(X-l*.6,Y,l*.55,.056,.010,.010),(X-l*1.0,Y-.01,l*.72,.013,.004,.004)],k=.014,mirror=True,part="wing",bones=tb,soft=.05)
        B.tube([(tl(-3.3),1.72,0,.03,.012,.012),(tl(-3.3)-.28*f,1.72,0,.045,.008,.008),(tl(-3.3)-.46*f,1.71,0,.012,.004,.004)],k=.014,part="wing",bones=["tail5"])
    J=Clay(); J.tube(H(jaw),k=.02,n=2.4,part="jaw",bones=["jaw"]); parts={"koza":(B,.0092,tris,lambda p,n:.004*fbm(p*7,3,3)+(.006*fbm(p*[9,26,26],3,5) if feather else 0)),"celjust":(J,.006,1200,None)}
    if not beak:
        G=Clay(); x0,x1=skull[-1][0]-(skull[-1][0]-ex)*.78,skull[-1][0]-.03; sk=np.array([r[:5] for r in skull]); jw=np.array([r[:5] for r in jaw])
        for i,x in enumerate(np.linspace(x0,x1,teeth)):
            z=np.interp(x,sk[:,0],sk[:,2])*.86; y=np.interp(x,sk[:,0],sk[:,1]-sk[:,4])+.012; l=.036*tooth*(1+.3*np.sin(i*2.4)); G.tube([(hx+x,hy+y,z,.006*tooth**.5,.009*tooth**.5,.009*tooth**.5),(hx+x-.012*tooth,hy+y-l,z,.001,.002,.002)],k=.001,seg=3,up=UP,mirror=True,bones=["head"],soft=.0012)
            z=np.interp(x-.01,jw[:,0],jw[:,2])*.82; y=np.interp(x-.01,jw[:,0],jw[:,1]+jw[:,3])-.008; G.tube([(hx+x-.012,hy+y,z,.005*tooth**.5,.008*tooth**.5,.008*tooth**.5),(hx+x-.02,hy+y+l*.7,z,.001,.002,.002)],k=.001,seg=3,up=UP,mirror=True,bones=["jaw"],soft=.0012)
        parts["zubi"]=(G,.0030,1500,None)
    b={"pelvis":((0,1.6,0),(.35,1.62,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","neck2","head"],[(.3,1.62,0),(.72,1.65,0),(1.1,1.78,0),(1.38+neck*.06,2.04+neck*.14,0),(hx,hy,0),(hx+skull[-1][0],hy+skull[-1][1],0)],"pelvis"); chain(b,p,T,[(-.2,1.6,0),(tl(-.8),1.58,0),(tl(-1.45),1.58,0),(tl(-2.05),1.6,0),(tl(-2.7),1.66,0),(tl(-3.35),1.72,0)],"pelvis"); b["jaw"]=((hx+jaw[0][0]+.02,hy+jaw[0][1]+.01,0),(hx+jaw[-1][0],hy+jaw[-1][1],0)); p["jaw"]="head"
    for sd,q in (("R",1),("L",-1)):
        chain(b,p,["thigh"+sd,"shin"+sd,"meta"+sd,"foot"+sd],[(.03,1.58,.17*q),(.28,1.04,.21*q),(-.022,.49,.2*q),(.1,.07,.2*q),(.36,.03,.2*q)],"pelvis"); a1,a2=aP(.88,1.24,.22,0,0,0)[:3],aP(1.15,1.08,.2,0,0,0)[:3]; chain(b,p,["arm"+sd,"hand"+sd],[(.95,1.46,.18*q),(a1[0],a1[1],a1[2]*q),(a2[0],a2[1],a2[2]*q)],"spine2")
    def paint(nm,cl,v,n):
        if nm=="zubi": return hexc("#e2d8bd"),.3
        c=rgn(v,None,n,col,bands,4,freq=5); r=.72 if not feather else .86
        if nm=="koza":
            c=mix(c,hexc(mark),cl.tagw("part","crest",.01)*markk); c=mix(c,hexc(col[3]),cl.tagw("part","wing",.012)*(.45+.4*np.sin(v[:,0]*30+v[:,1]*22))); c=mix(c,hexc("#17150f"),cl.tagw("part","claw",.004))
            if not feather: c=mix(c,hexc("#22241b"),smooth(.7,.1,v[:,1])*.5*(np.abs(v[:,0])<.7))
            else: c=mix(c,hexc("#6b5436"),smooth(.62,.5,v[:,1])*(np.abs(v[:,0])<.75)*.85)
            if sail: c=mix(c,hexc(mark),cl.tagw("part","sail",.03)*smooth(1.95,2.3,v[:,1])*.75)
        if beak: c=mix(c,hexc("#3b3226"),smooth(hx+skull[-1][0]-.16,hx+skull[-1][0]-.08,v[:,0]))
        elif nm=="celjust": c=mix(c,hexc("#9a4a43"),smooth(.4,.8,n[:,1])*(np.abs(v[:,2])<.05))
        if snout: c=mix(c,hexc(snout),smooth(hx+ex,hx+skull[-1][0],v[:,0])*.6)
        return c,r
    finish(name,s,parts,b,p,paint,E(hx+ex,hy+ey,ez*.86,er,iris))

def velociraptor():
    biped("velociraptor",.31,[(-.02,0,.10,.09,.085),(.12,.03,.12,.105,.095),(.3,.015,.088,.09,.085),(.5,-.015,.06,.068,.066),(.66,-.012,.05,.058,.05),(.74,-.015,.032,.036,.034)],[(.02,-.085,.085,.035,.045),(.25,-.105,.066,.03,.04),(.5,-.11,.05,.024,.036),(.71,-.085,.030,.018,.022)],(.18,.045,.088,.03),("#7a4a2c","#b98a55","#efe2c2","#2c1d14"),arm=1.45,armw=1.15,tailk=1.12,bands=9,feather=1.35,sickle=True,teeth=11,tooth=.8,legw=.86,bulk=.88,neck=.15,neckw=1.12,comb=[(-.16,.06,.02,.03),(-.05,.10,.026,.035),(.08,.125,.022,.024)],mark="#7a2f22",markk=.7)
def citipati():
    biped("citipati",.52,[(-.02,0,.085,.08,.08),(.1,.03,.1,.115,.09),(.24,.02,.075,.12,.085),(.36,-.02,.05,.09,.07),(.43,-.06,.028,.05,.05)],[(.02,-.09,.075,.035,.045),(.2,-.12,.06,.035,.045),(.34,-.13,.042,.03,.035),(.40,-.12,.022,.022,.022)],(.13,.03,.082,.03),("#2f5a66","#8a7a62","#ecdcbc","#1d2c33"),neck=1.05,arm=1.4,armw=1.1,tailk=.62,bands=0,feather=1.5,beak=True,legw=.92,bulk=.95,comb=[(.02,.12,.022,.06),(.16,.21,.03,.10),(.30,.18,.026,.09),(.38,.07,.016,.04)],mark="#c8642e",fan=(-2.6,-3.35))
def allosaurus():
    def h(B,x,y): q=1.28; B.tube([(x+.27*q,y+.13*q,.055,.022,.03,.03),(x+.20*q,y+.18*q,.096,.024,.05,.035),(x+.15*q,y+.185*q,.10,.010,.018,.018)],k=.02,mirror=True,part="crest",bones=["head"]); B.tube([(x+.60*q,y+.045*q,.03,.012,.02,.02),(x+.42*q,y+.085*q,.05,.014,.022,.02),(x+.26*q,y+.115*q,.07,.012,.02,.02)],k=.015,mirror=True,part="crest",bones=["head"])
    biped("allosaurus",1.32,[(-.02,0,.105,.09,.085),(.14,.02,.12,.105,.10),(.32,.01,.092,.095,.095),(.5,-.02,.07,.085,.08),(.64,-.045,.055,.065,.06),(.70,-.06,.036,.036,.04)],[(.02,-.085,.092,.042,.05),(.22,-.115,.078,.034,.055),(.44,-.13,.056,.026,.045),(.6,-.13,.042,.022,.032),(.67,-.12,.026,.016,.02)],(.19,.05,.092,.026),("#5a3b28","#a5754a","#e6cfa2","#2a1a12"),crest=h,arm=1.05,armw=1.35,legw=1.16,bulk=1.16,bands=6.5,teeth=12,tooth=1.25,mark="#a8402a",markk=.7,headk=1.28,neckw=1.32,neck=-.1)
def gorgosaurus():
    def h(B,x,y): q=1.34; B.tube([(x+.30*q,y+.095*q,.066,.024,.03,.03),(x+.235*q,y+.125*q,.09,.02,.036,.034)],k=.02,mirror=True,part="crest",bones=["head"])
    biped("gorgosaurus",1.45,[(-.02,0,.115,.10,.09),(.14,.02,.145,.115,.11),(.32,0,.10,.10,.10),(.5,-.03,.072,.085,.08),(.62,-.05,.058,.065,.065),(.69,-.065,.038,.038,.04)],[(.02,-.085,.10,.05,.06),(.22,-.115,.085,.04,.065),(.44,-.13,.06,.03,.05),(.6,-.135,.044,.024,.034),(.66,-.125,.026,.016,.02)],(.19,.045,.105,.026),("#3f4438","#7f8468","#d9d2ae","#20241d"),crest=h,arm=.62,armw=1.0,fingers=2,legw=1.2,bulk=1.2,bands=5.5,teeth=11,tooth=1.35,neck=-.15,mark="#8e2f22",headk=1.34,neckw=1.42)

# ------------------------------------------------------------------ rogati
def ceratops(name,s,col,nose=None,brow=None,frill=1.,fc="#8e3f22",fc2="#e0c68e",hooks=0,studs=0,bodyw=1.,iris="#8a5a1a",headk=1.,tall=0.,tris=16000,bands=0):
    """mjera predloška: Triceratops, 8 m"""
    B=Clay(); T=[f"tail{i}" for i in range(1,5)]; w=bodyw
    B.tube([(-4.1,1.35,0,.03,.04,.04),(-3.3,1.5+tall*.5,0,.12,.14+tall,.15),(-2.4,1.72+tall*.5,0,.24*w,.27+tall,.32),(-1.4,1.98,0,.42*w,.45+tall*.4,.58),(-.4,2.12,0,.66*w,.6,.88),(.6,2.12,0,.92*w,.68,1.08),(1.6,2.02,0,.95*w,.68,1.05),(2.4,1.95,0,.72*w,.62,.85),(2.95,1.92,0,.5,.5,.62)],k=.22,seg=60,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.1)
    B.tube([(2.6,1.95,0,.52,.5,.62),(3.1,1.9,0,.44,.44,.5),(3.45,1.85,0,.38,.38,.4)],k=.2,part="trunk",bones=["spine2","neck1","head"],soft=.08)
    k=headk; C=np.array([3.4,1.85,0]); h=lambda P:[tuple(C+(np.array(r[:3])-C)*k)+tuple(q*k for q in r[3:]) for r in P]
    B.tube(h([(3.3,1.92,0,.42,.32,.4),(3.7,1.8,0,.40,.32,.4),(4.1,1.62,0,.28,.32,.34),(4.45,1.46,0,.17,.27,.26),(4.72,1.3,0,.075,.18,.2),(4.82,1.2,0,.03,.10,.12)]),k=.08,n=2.2,part="head",bones=["head"],soft=.05)
    for a in np.linspace(-78,78,13):
        r=np.radians(a); l=(1.12+.10*np.cos(r*2))*frill; d=np.array([-.52*np.cos(r)-.05,.80*np.cos(r),np.sin(r)*.98]); o=np.array([3.42,2.05,np.sin(r)*.30]); e=o+d*l
        B.tube(h([(*o,.16,.10,.10),(*(o+d*l*.55),.17,.062,.062),(*e,.155,.05,.05)]),k=.09,up=(.85,.5,0),part="frill",bones=["head"])
        if studs: B.ball(tuple(C+(e+d*.02-C)*k),(.05*k,.075*k,.075*k),k=.03,part="horn2",bones=["head"])
    if hooks:   # dva kukasta roga na vrhu ovratnika savijena naprijed i dva prema unutra
        for a,q in ((16,1),(34,-1)):
            r=np.radians(a); d=np.array([-.52*np.cos(r)-.05,.80*np.cos(r),np.sin(r)*.98]); e=np.array([3.42,2.05,np.sin(r)*.30])+d*1.12*frill
            if q>0: B.tube(h([(*(e-d*.04),.055,.06,.06),(e[0]+.12,e[1]+.20,e[2]+.02,.048,.05,.05),(e[0]+.38,e[1]+.10,e[2]+.03,.034,.036,.036),(e[0]+.48,e[1]-.10,e[2]+.03,.008,.01,.01)]),k=.05,mirror=True,part="horn2",bones=["head"])
            else: B.tube(h([(*(e-d*.03),.06,.05,.05),(e[0]-.05,e[1]+.12,e[2]-.12,.045,.04,.04),(e[0]-.05,e[1]+.13,e[2]-.30,.01,.01,.01)]),k=.05,mirror=True,part="horn2",bones=["head"])
    if brow: B.tube(h(brow),k=.05,mirror=True,part="horn",bones=["head"])
    if nose: B.tube(h(nose),k=.05,up=UP,part="horn",bones=["head"])
    B.tube(h([(3.55,1.6,.38,.07,.08,.08),(3.45,1.46,.56,.02,.02,.02)]),k=.05,mirror=True,part="horn2",bones=["head"])
    ey=C+(np.array([3.86,1.88,.325])-C)*k; B.ball(tuple(ey),(.05*k,.045*k,.035*k),k=.02,cut=True,mirror=True); B.ball(tuple(C+(np.array([4.48,1.5,.155])-C)*k),(.08*k,.07*k,.05*k),k=.03,cut=True,mirror=True)
    B.tube([(-.35,2.05,.42*w,.28*w,.55,.5),(-.15,1.6,.56*w,.27*w,.4,.38),(.05,1.2,.58*w,.2*w,.25,.25),(.1,1.0,.57*w,.17*w,.2,.2)],k=.16,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.08); B.tube([(.1,1.05,.57*w,.17*w,.19,.2),(-.05,.7,.56*w,.16*w,.16,.2),(-.14,.4,.55*w,.145*w,.15,.15),(-.05,.13,.55*w,.2*w,.24,.18),(-.03,.04,.55*w,.21*w,.26,.19)],k=.06,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.05)
    B.tube([(2.05,1.85,.55*w,.22*w,.32,.34),(1.95,1.45,.66*w,.2*w,.24,.25),(1.85,1.12,.68*w,.16*w,.18,.19),(1.84,.95,.67*w,.14*w,.16,.17)],k=.14,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.07); B.tube([(1.84,1.0,.67*w,.14*w,.155,.165),(1.98,.65,.62*w,.125*w,.13,.14),(2.06,.35,.6*w,.12*w,.125,.125),(2.1,.11,.6*w,.16*w,.18,.14),(2.11,.03,.6*w,.17*w,.2,.15)],k=.05,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.05)
    for d in (-.13,-.045,.045,.13): B.ball((.19-abs(d)*.4,.05,(.55+d)*w),(.07,.05,.04),k=.015,mirror=True,part="claw",bones=["foot#"])
    for d in (-.09,0,.09): B.ball((2.28-abs(d)*.4,.045,(.6+d)*w),(.06,.045,.036),k=.015,mirror=True,part="claw",bones=["hand#"])
    J=Clay(); J.tube(h([(3.55,1.5,0,.26,.14,.18),(3.95,1.32,0,.19,.10,.16),(4.35,1.14,0,.11,.08,.13),(4.6,1.04,0,.05,.07,.09),(4.69,1.03,0,.02,.04,.04)]),k=.05,part="jaw",bones=["jaw"])
    tip=C+(np.array([4.8,1.4,0])-C)*k; b={"pelvis":((-.4,2.1,0),(.3,2.1,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(.3,2.1,0),(1.4,2.05,0),(2.6,1.95,0),(3.3,1.9,0),tuple(tip)],"pelvis"); chain(b,p,T,[(-.7,2.08,0),(-1.6,1.92,0),(-2.5,1.7,0),(-3.3,1.5,0),(-4.1,1.35,0)],"pelvis"); j0,j1=C+(np.array([3.55,1.55,0])-C)*k,C+(np.array([4.7,1.05,0])-C)*k; b["jaw"]=(tuple(j0),tuple(j1)); p["jaw"]="head"
    quad_bones(b,p,[(-.25,1.9,.5*w),(.1,1.02,.57*w),(-.12,.25,.55*w),(.18,.05,.55*w)],[(2.02,1.7,.6*w),(1.84,.97,.67*w),(2.08,.2,.6*w),(2.26,.05,.6*w)],"spine2"); nx=C[0]+(4.5-C[0])*k
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,col,bands,4,freq=2); r=.82
        if nm=="koza":
            f=cl.tagw("part","frill",.05); u=C+(v-C)/k; rad=np.sqrt((u[:,0]-3.42)**2+(u[:,1]-2.05)**2+u[:,2]**2)/frill; c=mix(c,hexc(fc),f*.8); c=mix(c,hexc(fc2),f*smooth(.72,.6,np.abs(rad-.72)*4)*smooth(-.2,.5,fbm(v*3,2,6)+.2)*.7)
            c=mix(c,hexc("#d8caa4"),cl.tagw("part","horn",.02)); c=mix(c,hexc("#cbb891"),cl.tagw("part","horn2",.015)*.8); c=mix(c,hexc("#4a4034"),smooth(nx,nx+.2*k,v[:,0])); c=mix(c,hexc("#39322a"),cl.tagw("part","claw",.01)*.8)
        else: c=mix(c,hexc("#4a4034"),smooth(nx-.25*k,nx,v[:,0]))
        return c,r
    finish(name,s,{"koza":(B,.024,tris,lambda p,n:.014*fbm(p*3.4,3,3)*(p[:,0]<3.4)),"celjust":(J,.016,900,None)},b,p,paint,E(ey[0]+.005,ey[1]+.005,ey[2]*.925,.04*k,iris))
def centrosaurus():
    ceratops("centrosaurus",.66,("#4a5a4c","#8c8a62","#d8cda0","#2a352c"),nose=[(4.2,1.72,0,.10,.14,.14),(4.26,2.1,0,.075,.10,.10),(4.36,2.45,0,.045,.06,.06),(4.52,2.72,0,.008,.01,.01)],brow=[(3.74,2.1,.24,.075,.08,.08),(3.76,2.24,.27,.03,.03,.03)],frill=.86,fc="#b5562a",fc2="#efd9a0",hooks=1,studs=1)
def protoceratops():
    ceratops("protoceratops",.235,("#8a6a44","#c39c66","#ecdcb6","#5a4128"),frill=.86,fc="#c06a34",fc2="#f1dfae",bodyw=.72,headk=1.32,tall=.22,iris="#b5791e",tris=13000,bands=2.2)

# ------------------------------------------------------------------ kljunaš
def parasaurolophus():
    s=1.0; B=Clay(); T=[f"tail{i}" for i in range(1,6)]; N=["neck1","neck2","neck3"]
    B.tube([(-5.2,2.1,0,.03,.05,.05),(-4.2,2.14,0,.075,.26,.24),(-3.0,2.2,0,.13,.38,.36),(-1.8,2.28,0,.22,.46,.48),(-.7,2.37,0,.4,.56,.66),(.2,2.4,0,.54,.6,.84),(1.2,2.32,0,.64,.64,.9),(2.0,2.24,0,.56,.54,.76),(2.55,2.22,0,.38,.38,.52)],k=.2,seg=64,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.09)
    B.tube([(2.3,2.25,0,.38,.38,.5),(2.85,2.5,0,.28,.32,.38),(3.3,2.85,0,.21,.25,.27),(3.65,3.12,0,.17,.18,.2)],k=.16,part="trunk",bones=["spine2"]+N+["head"],soft=.07)
    B.tube([(3.6,3.16,0,.17,.16,.18),(3.85,3.17,0,.17,.17,.19),(4.12,3.06,0,.13,.16,.15),(4.38,2.93,0,.11,.12,.10),(4.56,2.84,0,.135,.065,.065),(4.65,2.79,0,.11,.035,.045)],k=.05,part="head",bones=["head"],soft=.04); B.ball((3.9,3.23,.15),(.045,.04,.03),k=.02,cut=True,mirror=True); B.tube([(4.42,2.96,.08,.03,.03,.03),(4.28,3.02,.10,.03,.03,.03)],k=.03,cut=True,mirror=True)
    B.tube([(4.28,3.06,0,.05,.05,.06),(3.95,3.33,0,.075,.085,.09),(3.5,3.62,0,.075,.09,.09),(3.05,3.80,0,.07,.085,.085),(2.68,3.84,0,.06,.075,.075),(2.55,3.83,0,.03,.04,.04)],k=.07,part="crest",bones=["head"]);
    B.tube([(-.1,2.3,.33,.22,.48,.46),(.05,1.85,.42,.22,.38,.38),(.25,1.42,.43,.16,.22,.24),(.32,1.2,.42,.14,.17,.18)],k=.14,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.07); B.tube([(.32,1.24,.42,.135,.155,.165),(.15,.95,.42,.13,.13,.2),(-.02,.6,.41,.09,.095,.11),(-.04,.4,.4,.09,.1,.1),(.05,.16,.4,.14,.15,.13),(.1,.05,.4,.16,.22,.17)],k=.055,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.05)
    for d in (-.13,0,.13): B.tube([(.12,.08,.4+d*.5,.06,.07,.07),(.36-abs(d)*.6,.05,.4+d*1.1,.065,.045,.045)],k=.03,mirror=True,part="leg",bones=["foot#"])
    B.tube([(1.9,1.95,.33,.16,.26,.26),(1.82,1.6,.4,.14,.18,.18),(1.78,1.32,.4,.11,.13,.13)],k=.1,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.05); B.tube([(1.78,1.35,.4,.105,.125,.125),(1.9,.95,.38,.085,.092,.098),(1.96,.5,.37,.074,.078,.082),(2.0,.2,.37,.082,.09,.078),(2.03,.05,.37,.095,.115,.078)],k=.04,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.04)
    J=Clay(); J.tube([(3.72,2.98,0,.13,.08,.10),(4.0,2.86,0,.09,.05,.085),(4.32,2.77,0,.075,.04,.055),(4.54,2.74,0,.105,.025,.035),(4.60,2.74,0,.08,.015,.02)],k=.03,part="jaw",bones=["jaw"])
    b={"pelvis":((-.3,2.35,0),(.4,2.35,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2"]+N+["head"],[(.4,2.35,0),(1.3,2.28,0),(2.2,2.25,0),(2.7,2.45,0),(3.2,2.8,0),(3.65,3.13,0),(4.65,2.85,0)],"pelvis"); chain(b,p,T,[(-.7,2.34,0),(-1.7,2.27,0),(-2.6,2.2,0),(-3.5,2.15,0),(-4.4,2.12,0),(-5.2,2.1,0)],"pelvis"); b["jaw"]=((3.74,3.02,0),(4.57,2.75,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.02,2.15,.38),(.32,1.22,.42),(-.03,.42,.4),(.3,.05,.4)],[(1.88,1.85,.36),(1.78,1.33,.4),(2.0,.22,.37),(2.12,.05,.37)],"spine2")
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,("#6a4a2c","#a88a52","#e9dcb2","#33502f"),4.2,3,freq=2.4); r=.78
        if nm=="koza": c=mix(c,hexc("#c2452a"),cl.tagw("part","crest",.03)*.9); c=mix(c,hexc("#e8b64e"),cl.tagw("part","crest",.03)*smooth(.3,.8,np.sin(v[:,0]*13))*.8); c=mix(c,hexc("#3a362a"),smooth(4.42,4.54,v[:,0])*.8)
        else: c=mix(c,hexc("#3a362a"),smooth(4.4,4.52,v[:,0])*.8)
        return c,r
    finish("parasaurolophus",s,{"koza":(B,.024,17000,lambda p,n:.010*fbm(p*3.2,3,3)),"celjust":(J,.012,800,None)},b,p,paint,E(3.905,3.232,.13,.034,"#a8701c"))

# ------------------------------------------------------------------ oklopnik s batinom
def euoplocephalus():  # oko 5,5 m
    B=Clay(); T=[f"tail{i}" for i in range(1,5)]
    B.tube([(-3.1,.92,0,.05,.05,.05),(-2.4,.93,0,.075,.07,.075),(-1.7,.98,0,.16,.14,.17),(-1.0,1.08,0,.40,.28,.36),(-.2,1.16,0,.72,.36,.56),(.6,1.16,0,.86,.38,.62),(1.3,1.10,0,.76,.36,.56),(1.8,1.04,0,.5,.3,.42)],k=.16,seg=60,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.08)
    B.tube([(1.6,1.04,0,.44,.28,.36),(1.95,1.02,0,.30,.24,.27),(2.2,1.03,0,.26,.2,.22)],k=.12,part="trunk",bones=["spine2","neck1","head"],soft=.06)
    B.tube([(2.12,1.05,0,.30,.17,.2),(2.35,1.03,0,.32,.17,.2),(2.6,.97,0,.25,.16,.17),(2.78,.90,0,.16,.12,.12),(2.86,.86,0,.09,.07,.08)],k=.05,n=2.6,part="head",bones=["head"],soft=.04)
    B.tube([(2.18,1.16,.24,.05,.06,.07),(2.08,1.22,.38,.02,.03,.03)],k=.04,mirror=True,part="arm",bones=["head"]); B.tube([(2.24,.93,.27,.05,.06,.06),(2.14,.84,.40,.015,.02,.02)],k=.04,mirror=True,part="arm",bones=["head"])
    B.ball((2.5,1.06,.265),(.04,.034,.03),k=.015,cut=True,mirror=True); B.ball((2.8,.92,.08),(.04,.03,.03),k=.015,cut=True,mirror=True)
    for x,z,r in ((2.42,.10,.06),(2.58,.07,.05),(2.30,.17,.06),(2.52,.18,.045),(2.68,.12,.04),(2.42,0,.05),(2.62,0,.045)): B.ball((x,1.19-(x-2.3)*.17,z),(r,.03,r),k=.015,part="arm",bones=["head"],mirror=z>0)
    # oklop: poprečni redovi koštanih pločica
    for x in np.arange(-1.35,1.75,.31):
        Y=np.interp(x,[-1.7,-1.0,-.2,.6,1.3,1.8],[.98,1.08,1.16,1.16,1.10,1.04]); W=np.interp(x,[-1.7,-1.0,-.2,.6,1.3,1.8],[.16,.40,.72,.86,.76,.5]); U=np.interp(x,[-1.7,-1.0,-.2,.6,1.3,1.8],[.14,.28,.36,.38,.36,.3])
        for a in (12,38,64):
            q=np.radians(a); y,z=Y+U*np.cos(q),W*np.sin(q); r=.085 if a<60 else .07; nrm=np.array([0,np.cos(q)/U,np.sin(q)/W]); nrm/=np.linalg.norm(nrm)
            B.tube([(x+.07,y-.01,z,r*.8,.03,.03),(x,y+nrm[1]*.045,z+nrm[2]*.045,r*.35,.03,.03)] if a<60 else [(x,y-.02,z,.06,.10,.10),(x-.05,y+nrm[1]*.17,z+nrm[2]*.19,.012,.02,.02)],k=.03,mirror=True,part="arm",bones=["pelvis","spine1","spine2","tail1"],soft=.05)
    for x,w in ((1.88,.34),(1.66,.46)):  # dva ovratna prstena
        for a in (0,30,58): q=np.radians(a); B.ball((x,1.04+.29*np.cos(q),w*np.sin(q)),(.075,.05,.085),k=.03,part="arm",bones=["neck1","spine2"],mirror=a>0)
    for x in (-2.05,-1.75): B.tube([(x,.98,.12,.05,.05,.05),(x-.06,1.0,.25,.01,.02,.02)],k=.03,mirror=True,part="arm",bones=T)
    # batina
    B.ball((-3.18,.93,.13),(.20,.10,.15),k=.05,part="club",bones=["tail4"],mirror=True); B.ball((-3.34,.93,0),(.13,.09,.14),k=.05,part="club",bones=["tail4"]); B.ball((-3.0,.93,0),(.16,.08,.10),k=.05,part="club",bones=["tail4"])
    B.tube([(-.35,1.05,.38,.24,.36,.34),(-.2,.78,.52,.2,.25,.24),(-.05,.56,.53,.14,.16,.16)],k=.1,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.06); B.tube([(-.05,.58,.53,.135,.15,.15),(-.14,.36,.53,.11,.11,.12),(-.12,.12,.53,.13,.15,.12),(-.10,.03,.53,.14,.17,.13)],k=.05,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.04)
    B.tube([(1.30,.98,.42,.19,.24,.24),(1.24,.72,.56,.16,.18,.18),(1.2,.52,.58,.11,.13,.13)],k=.09,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.05); B.tube([(1.2,.54,.58,.108,.12,.12),(1.28,.32,.55,.09,.095,.095),(1.30,.1,.54,.11,.13,.11),(1.31,.03,.54,.12,.14,.11)],k=.04,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.04)
    for d in (-.07,0,.07): B.ball((.05-abs(d)*.4,.035,.53+d),(.05,.035,.028),k=.012,mirror=True,part="claw",bones=["foot#"]); B.ball((1.43-abs(d)*.4,.03,.54+d),(.04,.03,.026),k=.012,mirror=True,part="claw",bones=["hand#"])
    J=Clay(); J.tube([(2.3,.88,0,.22,.07,.09),(2.55,.80,0,.17,.05,.075),(2.74,.77,0,.10,.04,.05),(2.80,.77,0,.05,.025,.03)],k=.03,part="jaw",bones=["jaw"])
    b={"pelvis":((-.4,1.12,0),(.1,1.14,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","head"],[(.1,1.14,0),(.8,1.12,0),(1.7,1.04,0),(2.15,1.04,0),(2.86,.88,0)],"pelvis"); chain(b,p,T,[(-.6,1.1,0),(-1.2,1.05,0),(-1.8,.97,0),(-2.4,.93,0),(-3.3,.92,0)],"pelvis"); b["jaw"]=((2.3,.92,0),(2.8,.78,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.28,1.0,.46),(-.05,.57,.53),(-.13,.16,.53),(.05,.03,.53)],[(1.28,.9,.5),(1.2,.53,.58),(1.3,.14,.54),(1.42,.03,.54)],"spine2")
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,("#5d4a36","#8f7350","#d5c096","#33281c"),0,3,freq=3); r=.84
        if nm=="koza": a=cl.tagw("part","arm",.02); c=mix(c,hexc("#b59a6c"),a*(.55+.35*fbm(v*9,2,4))); c=mix(c,hexc("#4a3a2a"),cl.tagw("part","club",.02)*.7); c=mix(c,hexc("#2f2820"),cl.tagw("part","claw",.01)*.8); c=mix(c,hexc("#3b3226"),smooth(2.74,2.84,v[:,0])*.8)
        else: c=mix(c,hexc("#3b3226"),smooth(2.66,2.76,v[:,0])*.8)
        return c,r
    finish("euoplocephalus",.92,{"koza":(B,.0175,19000,lambda p,n:.008*fbm(p*5,3,3)),"celjust":(J,.010,700,None)},b,p,paint,E(2.505,1.062,.247,.028,"#a5661c"))

# ------------------------------------------------------------------ stegosaur
def stegosaurus():  # oko 7 m
    B=Clay(); T=[f"tail{i}" for i in range(1,6)]; N=["neck1","neck2"]
    X=[-3.9,-3.1,-2.3,-1.5,-.7,.1,.9,1.7,2.3]; Y=[1.35,1.45,1.6,1.8,2.0,2.05,1.88,1.55,1.32]
    B.tube([(-3.9,1.35,0,.03,.035,.035),(-3.1,1.45,0,.08,.10,.10),(-2.3,1.6,0,.15,.19,.19),(-1.5,1.8,0,.26,.32,.36),(-.7,2.0,0,.44,.46,.66),(.1,2.05,0,.56,.5,.86),(.9,1.88,0,.56,.48,.82),(1.7,1.55,0,.42,.36,.56),(2.3,1.32,0,.26,.24,.32)],k=.18,seg=64,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.09)
    B.tube([(2.1,1.38,0,.28,.26,.36),(2.55,1.26,0,.17,.17,.19),(2.95,1.24,0,.125,.13,.135),(3.25,1.27,0,.10,.10,.10)],k=.12,part="trunk",bones=["spine2"]+N+["head"],soft=.06)
    B.tube([(3.2,1.28,0,.10,.09,.09),(3.38,1.26,0,.095,.085,.08),(3.56,1.20,0,.068,.065,.055),(3.70,1.15,0,.05,.045,.04),(3.76,1.12,0,.035,.028,.03)],k=.04,part="head",bones=["head"],soft=.03); B.ball((3.40,1.29,.088),(.026,.022,.018),k=.01,cut=True,mirror=True)
    # 17 ploča u dva naizmjenična reda
    xs=np.linspace(2.85,-2.75,17)
    for i,x in enumerate(xs):
        y=np.interp(x,X+[2.95],Y+[1.24])+np.interp(x,X+[2.95],[.035,.10,.19,.32,.46,.5,.48,.36,.24,.13]); h=np.interp(x,[-2.75,-1.6,-.35,.5,1.6,2.85],[.26,.52,.80,.74,.46,.16]); w=h*.56; sg=1 if i%2 else -1; z=sg*np.interp(x,[-2.7,0,2.8],[.04,.10,.035]); sl=np.interp(x,[-2.7,0,2.8],[-.30,-.12,.02]); bn=["pelvis","spine1","spine2"]+T[:4]+N
        B.tube([(x,y-.05,z,.028,w*.30,w*.30),(x+sl*h*.3,y+h*.34,z*1.15,.026,w*.58,w*.58),(x+sl*h*.7,y+h*.68,z*1.3,.019,w*.44,w*.44),(x+sl*h,y+h,z*1.4,.006,w*.05,w*.05)],k=.03,up=UP,part="plate",bones=bn,soft=.05)
    for x,y in ((-3.22,1.47),(-3.62,1.41)): B.tube([(x,y,.05,.045,.05,.05),(x-.22,y+.16,.32,.032,.036,.036),(x-.42,y+.24,.62,.006,.008,.008)],k=.03,mirror=True,part="spike",bones=["tail4","tail5"],soft=.04)
    B.tube([(-.35,1.95,.36,.24,.46,.46),(-.18,1.5,.46,.22,.32,.32),(0,1.1,.47,.16,.2,.2),(.04,.9,.46,.13,.16,.16)],k=.13,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.07); B.tube([(.04,.95,.46,.13,.155,.16),(-.05,.6,.46,.115,.12,.14),(-.08,.3,.46,.105,.11,.11),(-.03,.1,.46,.14,.17,.13),(-.02,.03,.46,.15,.18,.13)],k=.05,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.05)
    B.tube([(1.62,1.34,.34,.16,.22,.24),(1.56,1.05,.44,.14,.17,.17),(1.52,.78,.46,.105,.12,.12)],k=.09,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.05); B.tube([(1.52,.8,.46,.10,.115,.115),(1.60,.5,.43,.082,.088,.09),(1.63,.2,.42,.095,.10,.09),(1.65,.03,.42,.12,.13,.10)],k=.04,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.04)
    for d in (-.08,0,.08): B.ball((.13-abs(d)*.4,.035,.46+d),(.05,.035,.03),k=.012,mirror=True,part="claw",bones=["foot#"]); B.ball((1.76-abs(d)*.4,.03,.42+d*.8),(.04,.03,.025),k=.012,mirror=True,part="claw",bones=["hand#"])
    J=Clay(); J.tube([(3.28,1.17,0,.07,.035,.045),(3.48,1.11,0,.052,.026,.04),(3.66,1.08,0,.036,.02,.026),(3.72,1.08,0,.022,.014,.016)],k=.02,part="jaw",bones=["jaw"])
    b={"pelvis":((-.4,1.95,0),(.2,1.98,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2"]+N+["head"],[(.2,1.98,0),(1.0,1.8,0),(2.1,1.4,0),(2.65,1.26,0),(3.22,1.27,0),(3.76,1.13,0)],"pelvis"); chain(b,p,T,[(-.6,1.95,0),(-1.3,1.82,0),(-2.0,1.67,0),(-2.7,1.53,0),(-3.3,1.44,0),(-3.9,1.36,0)],"pelvis"); b["jaw"]=((3.3,1.19,0),(3.72,1.09,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.22,1.75,.42),(.03,.93,.46),(-.06,.2,.46),(.12,.03,.46)],[(1.6,1.2,.4),(1.52,.79,.46),(1.63,.15,.42),(1.75,.03,.42)],"spine2")
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,("#4b5a35","#87894d","#dcd3a2","#2a331e"),3.6,3,freq=2.6); r=.82
        if nm=="koza":
            pl=cl.tagw("part","plate",.02); yb=np.interp(v[:,0],X,Y)+.45; c=mix(c,hexc("#a9572c"),pl*.9); c=mix(c,hexc("#e4b45a"),pl*smooth(.15,.75,v[:,1]-yb)*.75); c=mix(c,hexc("#6b2f1c"),pl*smooth(.25,.7,fbm(v*[5,3,1],3,4))*.5); c=mix(c,hexc("#ded0a8"),cl.tagw("part","spike",.015)); c=mix(c,hexc("#2f2a20"),cl.tagw("part","claw",.01)*.8); c=mix(c,hexc("#3b3426"),smooth(3.6,3.7,v[:,0])*.8)
        return c,r
    finish("stegosaurus",.92,{"koza":(B,.0165,20000,lambda p,n:.008*fbm(p*4,3,3)),"celjust":(J,.007,500,None)},b,p,paint,E(3.402,1.292,.078,.018,"#7a4a16"))

# ------------------------------------------------------------------ dugi vrat i rep poput biča
def diplodocus():  # mjera predloška 13 m bez biča; u stvarnosti oko 25 m
    B=Clay(); T=[f"tail{i}" for i in range(1,8)]; N=[f"neck{i}" for i in range(1,6)]
    B.tube([(-10.6,1.2,0,.008,.010,.010),(-9.2,1.25,0,.018,.02,.02),(-7.8,1.45,0,.034,.04,.04),(-6.2,1.75,0,.065,.075,.08),(-4.8,2.05,0,.12,.15,.15),(-3.4,2.35,0,.2,.25,.27),(-2.2,2.52,0,.3,.36,.42),(-1.1,2.62,0,.42,.44,.58),(-.2,2.64,0,.54,.46,.72),(.8,2.5,0,.66,.5,.88),(1.7,2.4,0,.66,.5,.86),(2.4,2.4,0,.5,.44,.68),(3.0,2.5,0,.36,.34,.46)],k=.2,seg=90,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.1)
    B.tube([(2.7,2.48,0,.38,.36,.46),(3.5,2.68,0,.25,.26,.29),(4.6,2.95,0,.18,.19,.2),(5.8,3.18,0,.14,.15,.155),(7.0,3.36,0,.11,.115,.12),(7.9,3.46,0,.09,.09,.095),(8.25,3.48,0,.085,.08,.085)],k=.16,seg=40,part="trunk",bones=["spine2"]+N+["head"],soft=.08)
    B.tube([(8.15,3.5,0,.088,.08,.075),(8.32,3.5,0,.095,.08,.07),(8.52,3.42,0,.078,.065,.06),(8.72,3.32,0,.075,.045,.05),(8.80,3.28,0,.06,.03,.035)],k=.035,n=2.3,part="head",bones=["head"],soft=.03); B.ball((8.33,3.53,.092),(.026,.024,.018),k=.01,cut=True,mirror=True)
    for x in np.arange(-7.5,3.4,.28):  # niz kožnih šiljaka po hrptu
        y=np.interp(x,[-7.8,-6.2,-4.8,-3.4,-2.2,-1.1,-.2,.8,1.7,2.4,3.0,3.5],[1.49,1.82,2.2,2.6,2.88,3.06,3.10,3.0,2.9,2.84,2.84,2.94]); h=np.interp(x,[-7.5,-4,0,3.4],[.05,.13,.14,.09]); B.tube([(x,y-.03,0,.022,.05,.05),(x-.03,y+h,0,.005,.008,.008)],k=.02,up=UP,part="spine",bones=["pelvis","spine1","spine2","neck1"]+T,soft=.05)
    B.tube([(-.15,2.55,.36,.22,.44,.42),(-.05,2.05,.44,.21,.32,.32),(.02,1.55,.45,.17,.22,.23),(.05,1.18,.44,.14,.17,.18)],k=.15,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.08); B.tube([(.05,1.22,.44,.135,.16,.17),(-.03,.8,.44,.12,.13,.155),(-.07,.4,.44,.115,.13,.13),(-.04,.12,.44,.145,.18,.15),(-.03,.03,.44,.16,.2,.16)],k=.055,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.05)
    B.tube([(2.25,2.2,.4,.15,.26,.26),(2.18,1.8,.45,.135,.19,.19),(2.1,1.42,.45,.105,.135,.14),(2.07,1.12,.44,.095,.115,.12)],k=.12,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.06); B.tube([(2.07,1.16,.44,.092,.11,.115),(2.13,.78,.43,.085,.095,.1),(2.17,.4,.43,.082,.09,.09),(2.19,.1,.43,.11,.12,.12),(2.2,.03,.43,.12,.13,.13)],k=.045,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.05)
    J=Clay(); J.tube([(8.22,3.42,0,.075,.035,.045),(8.42,3.36,0,.066,.026,.04),(8.62,3.27,0,.062,.022,.03),(8.73,3.23,0,.048,.014,.02)],k=.02,n=2.4,part="jaw",bones=["jaw"])
    b={"pelvis":((-.3,2.6,0),(.4,2.55,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2"],[(.4,2.55,0),(1.5,2.42,0),(2.6,2.45,0)],"pelvis"); chain(b,p,N+["head"],[(2.6,2.46,0),(3.6,2.7,0),(4.7,2.96,0),(5.8,3.18,0),(7.0,3.36,0),(8.17,3.49,0),(8.8,3.3,0)],"spine2"); chain(b,p,T,[(-.6,2.6,0),(-1.8,2.55,0),(-3.1,2.4,0),(-4.5,2.12,0),(-6.0,1.8,0),(-7.6,1.48,0),(-9.1,1.27,0),(-10.6,1.2,0)],"pelvis"); b["jaw"]=((8.24,3.44,0),(8.73,3.24,0)); p["jaw"]="head"
    quad_bones(b,p,[(-.08,2.4,.4),(.05,1.2,.44),(-.05,.2,.44),(.16,.04,.44)],[(2.22,2.05,.43),(2.07,1.14,.44),(2.18,.18,.43),(2.32,.04,.43)],"spine2")
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,("#5a5646","#928a6c","#ddd3ae","#37342a"),1.7,4,freq=1.8); r=.8
        if nm=="koza": c=mix(c,hexc("#6b3f28"),cl.tagw("part","spine",.02)*.7); c=mix(c,hexc("#33302a"),smooth(.6,.0,v[:,1])*.35)
        return c,r
    finish("diplodocus",1.30,{"koza":(B,.021,18000,lambda p,n:.010*fbm(p*3,3,3)),"celjust":(J,.009,600,None)},b,p,paint,E(8.335,3.532,.082,.022,"#5a3410"))

# ------------------------------------------------------------------ rijeka Kem Kem
def carcharodontosaurus():  # oko 12 m; duga niska lubanja, uska njuška
    def h(B,x,y): q=1.42; B.tube([(x+.62*q,y+.03*q,.036,.014,.02,.02),(x+.44*q,y+.085*q,.052,.018,.026,.022),(x+.27*q,y+.13*q,.072,.018,.028,.026)],k=.02,mirror=True,part="crest",bones=["head"]); B.tube([(x+.245*q,y+.125*q,.095,.02,.03,.026),(x+.17*q,y+.135*q,.108,.014,.022,.02)],k=.02,mirror=True,part="crest",bones=["head"])
    biped("carcharodontosaurus",1.98,[(-.02,0,.10,.10,.09),(.14,.02,.115,.115,.11),(.34,.015,.09,.11,.105),(.54,-.02,.066,.095,.09),(.72,-.06,.05,.07,.07),(.80,-.085,.034,.04,.045)],[(.02,-.085,.09,.045,.055),(.24,-.12,.078,.036,.06),(.48,-.14,.056,.028,.05),(.68,-.145,.042,.024,.038),(.76,-.135,.026,.018,.022)],(.20,.055,.092,.022),("#4a4a34","#9a8a58","#e6d9ac","#23241a"),crest=h,arm=.72,armw=1.2,legw=1.24,bulk=1.24,bands=4.6,teeth=13,tooth=1.45,mark="#b5532a",markk=.75,headk=1.42,neckw=1.42,neck=-.12,tailk=1.08,iris="#c9881c")

def spinosaurus():  # oko 14 m: nizak trup, jedro na leđima, rep kao veslo
    s=1.55; B=Clay(); T=[f"tail{i}" for i in range(1,8)]; hx,hy=2.78,2.10
    B.tube([(-5.25,1.40,0,.012,.02,.02),(-4.4,1.37,0,.032,.05,.05),(-3.4,1.33,0,.065,.085,.095),(-2.4,1.31,0,.11,.14,.17),(-1.4,1.32,0,.17,.19,.26),(-.5,1.35,0,.22,.24,.34),(.2,1.36,0,.26,.25,.41),(.9,1.37,0,.29,.26,.45),(1.5,1.42,0,.27,.25,.40),(2.0,1.55,0,.19,.20,.29)],k=.1,seg=70,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.06)
    B.tube([(1.8,1.55,0,.19,.19,.27),(2.12,1.76,0,.145,.165,.23),(2.44,1.97,0,.120,.13,.175),(hx+.02,hy,0,.098,.10,.11)],k=.09,part="trunk",bones=["spine2","neck1","neck2","head"],soft=.04)
    H=lambda P:[(hx+x,hy+y,0,w,a,c) for x,y,w,a,c in P]
    B.tube(H([(-.02,0,.098,.095,.085),(.13,.025,.112,.11,.095),(.28,-.005,.086,.095,.08),(.46,-.055,.056,.068,.058),(.66,-.085,.041,.048,.044),(.84,-.10,.036,.042,.038),(.97,-.105,.052,.044,.052),(1.05,-.118,.036,.028,.036)]),k=.025,n=2.4,part="head",bones=["head"],soft=.02)
    B.tube([(hx+.50,hy+.01,0,.012,.02,.02),(hx+.36,hy+.085,0,.018,.045,.04),(hx+.25,hy+.13,0,.018,.05,.04),(hx+.16,hy+.13,0,.014,.03,.03)],k=.02,part="crest",bones=["head"])
    B.ball((hx+.185,hy+.068,.094),(.034,.03,.024),k=.012,cut=True,mirror=True); B.ball((hx+.50,hy-.015,.044),(.022,.010,.014),k=.006,cut=True,mirror=True)
    # jedro: visoki trnovi kralježaka; rep: trnovi gore i dolje
    hi=lambda x:np.interp(x,[-1.05,-.45,.10,.60,1.05,1.45,1.78,2.02],[.10,.30,.62,.94,1.06,.94,.56,.14]); hr=lambda x:np.interp(x,[-5.30,-5.05,-4.4,-3.5,-2.6,-1.7,-.95],[.05,.19,.42,.54,.52,.36,.14]); hd=lambda x:np.interp(x,[-5.30,-5.05,-4.4,-3.5,-2.6,-1.7,-1.25],[.05,.15,.28,.37,.36,.24,.08]); yt=lambda x:np.interp(x,[-5.25,-3.4,-1.4,.2,1.5,2.0],[1.40,1.36,1.36,1.48,1.56,1.66])
    for i,x in enumerate(np.linspace(-1.05,2.0,40)):
        a=hi(x)*(1+.018*(-1)**i); y=yt(x); l=.05*a; B.tube([(x,y-.06,0,.046,.080,.080),(x-l,y+a*.55,0,.036,.066,.066),(x-l*2,y+a-.02,0,.022,.040,.040)],k=.045,up=UP,seg=8,part="sail",bones=["pelvis","spine1","spine2","tail1"],soft=.06)
    for i,x in enumerate(np.linspace(-5.28,-.98,56)):
        a=hr(x)*(1+.02*(-1)**i); y=yt(x); B.tube([(x,y-.03,0,.026,.074,.074),(x-.18*a,y+a*.55,0,.025,.070,.070),(x-.36*a,y+a-.02,0,.016,.040,.040)],k=.045,up=UP,seg=6,part="fin",bones=T,soft=.06)
        if x<-1.2: d=hd(x)*(1+.02*(-1)**i); B.tube([(x,y,0,.026,.074,.074),(x-.20*d,y-d*.55,0,.024,.070,.070),(x-.42*d,y-d+.02,0,.015,.040,.040)],k=.045,up=UP,seg=6,part="fin",bones=T,soft=.06)
    q=lambda P:[(a[0]*.92,a[1]*.845,a[2]*1.08,*a[3:]) for a in P]; lw=1.08
    B.tube(q([(.02,1.65,.15,.10*lw,.2,.22),(.1,1.42,.2,.115*lw,.2*lw,.23*lw),(.2,1.2,.215,.10*lw,.145*lw,.17*lw),(.27,1.03,.21,.07*lw,.085*lw,.095*lw)]),k=.07,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.04)
    B.tube(q([(.28,1.05,.21,.066*lw,.075*lw,.08*lw),(.19,.88,.215,.07*lw,.065*lw,.12*lw),(.09,.7,.21,.05*lw,.045*lw,.085*lw),(-.02,.48,.2,.036*lw,.038*lw,.047*lw)]),k=.035,up=UP,mirror=True,part="leg",bones=["thigh#","shin#"],soft=.03)
    B.tube(q([(-.025,.5,.2,.038*lw,.036*lw,.048*lw),(.02,.34,.2,.036*lw,.034*lw,.038*lw),(.07,.18,.2,.040*lw,.036*lw,.036*lw),(.1,.09,.2,.052*lw,.044*lw,.044*lw)]),k=.025,up=UP,mirror=True,part="leg",bones=["shin#","meta#"],soft=.02)
    for a,l,w in ((-32,.24,.030),(-2,.31,.033),(27,.25,.030)):
        sn,c=np.sin(np.radians(a)),np.cos(np.radians(a)); P=lambda d,y,r,rt,rb:(.085+d*c,y,.216+d*sn,r,rt,rb)
        B.tube([P(0,.06,w*1.15,.042,.046),P(l*.5,.036,w*1.05,.028,.032),P(l,.028,w*.8,.020,.026)],k=.03,mirror=True,part="foot",bones=["foot#"],soft=.02); B.tube([P(l*.95,.032,w*.6,.016,.014),P(l+.07,.022,w*.42,.010,.010),P(l+.13,.008,.004,.003,.003)],k=.005,mirror=True,part="claw",bones=["foot#"])
    B.tube([(1.52,1.40,.17,.075,.15,.17),(1.47,1.14,.25,.068,.098,.104),(1.36,.90,.27,.054,.062,.066)],k=.05,up=UP,mirror=True,part="arm",bones=["spine2","arm#"],soft=.02); B.tube([(1.36,.905,.27,.052,.054,.054),(1.53,.77,.255,.046,.046,.050),(1.69,.64,.24,.040,.034,.040)],k=.02,mirror=True,part="arm",bones=["arm#","hand#"],soft=.02)
    for d,g in ((-.040,1.4),(0,1.1),(.038,.95)): B.tube([(1.67,.645,.24+d*.6,.020,.021,.021),(1.67+.12*g,.555,.24+d*1.3,.017,.020,.020),(1.67+.17*g,.42,.24+d*1.5,.003,.005,.005)],k=.01,mirror=True,part="claw" if d else "arm",bones=["hand#"])
    J=Clay(); J.tube(H([(.02,-.085,.085,.038,.05),(.26,-.125,.062,.028,.045),(.52,-.150,.042,.022,.034),(.78,-.162,.036,.020,.032),(.93,-.164,.044,.022,.036),(1.01,-.158,.028,.014,.020)]),k=.02,n=2.4,part="jaw",bones=["jaw"])
    G=Clay(); sk=([.30,.46,.66,.84,.97,1.05],[.084,.056,.041,.036,.052,.034],[-.085,-.113,-.129,-.138,-.157,-.154]); jw=([.26,.52,.78,.93,1.01],[.062,.042,.036,.044,.026],[-.097,-.128,-.142,-.142,-.144])
    for i,x in enumerate(np.r_[np.linspace(.36,.84,10),.90,.945,.985,1.02]):
        z=np.interp(x,sk[0],sk[1])*.88; y=np.interp(x,sk[0],sk[2])+.014; l=(.062 if x>.88 else .046)*(1+.25*np.sin(i*2.4)); G.tube([(hx+x,hy+y,z,.0095,.0095,.0095),(hx+x-.004,hy+y-l,z*1.03,.0015,.002,.002)],k=.001,seg=3,up=UP,mirror=True,bones=["head"],soft=.0012)
        x=x-.018; z=np.interp(x,jw[0],jw[1])*.86; y=np.interp(x,jw[0],jw[2])-.010; G.tube([(hx+x,hy+y,z,.0085,.0085,.0085),(hx+x-.004,hy+y+l*.8,z*1.06,.0015,.002,.002)],k=.001,seg=3,up=UP,mirror=True,bones=["jaw"],soft=.0012)
    b={"pelvis":((-.05,1.35,0),(.3,1.36,0))}; p={"pelvis":None}; chain(b,p,["spine1","spine2","neck1","neck2","head"],[(.3,1.36,0),(1.0,1.38,0),(1.95,1.55,0),(2.36,1.90,0),(hx,hy,0),(hx+1.05,hy-.12,0)],"pelvis"); chain(b,p,T,[(-.5,1.35,0),(-1.2,1.32,0),(-1.9,1.31,0),(-2.6,1.31,0),(-3.3,1.33,0),(-4.0,1.36,0),(-4.7,1.38,0),(-5.3,1.41,0)],"pelvis"); b["jaw"]=((hx+.04,hy-.075,0),(hx+1.01,hy-.158,0)); p["jaw"]="head"
    for sd,k in (("R",1),("L",-1)):
        chain(b,p,["thigh"+sd,"shin"+sd,"meta"+sd,"foot"+sd],[(x*.92,y*.845,z*1.08*k) for x,y,z in ((.03,1.58,.17),(.28,1.04,.21),(-.022,.49,.2),(.1,.07,.2),(.42,.03,.2))],"pelvis"); chain(b,p,["arm"+sd,"hand"+sd],[(1.52,1.30,.19*k),(1.36,.90,.27*k),(1.82,.50,.24*k)],"spine2")
    def paint(nm,cl,v,n):
        if nm=="zubi": return hexc("#e6dcc0"),.3
        c=rgn(v,None,n,("#37434a","#7d8570","#ded6b4","#1c2429"),3.4,4,freq=3.4); r=.62
        if nm=="koza":
            j=cl.tagw("part","sail",.03); u=smooth(1.62,2.55,v[:,1]); w=.5+.5*np.sin(v[:,0]*34); j=j*smooth(1.52,1.75,v[:,1]); c=mix(c,mix(np.tile(hexc("#7c3a28"),(len(v),1)),hexc("#d58a40"),u)*(.84+.16*w)[:,None],j*.92); o=smooth(.15,.75,np.sin(v[:,0]*6.6+1.2*fbm(v*2,2,3)+v[:,1]*.9)); c=mix(c,hexc("#2b2f2c"),j*o*(.35+.45*u))
            f=cl.tagw("part","fin",.025)*(v[:,0]<-1.1); g=.5+.5*np.sin(v[:,0]*30); e=smooth(.20,.50,np.abs(v[:,1]-1.36)); c=mix(c,mix(np.tile(hexc("#5f6a5e"),(len(v),1)),hexc("#b9623a"),e)*(.84+.16*g)[:,None],f*smooth(.10,.20,np.abs(v[:,1]-1.36))*.9); c=mix(c,hexc("#b9623a"),cl.tagw("part","crest",.01)*.85); c=mix(c,hexc("#17150f"),cl.tagw("part","claw",.005)); c=mix(c,hexc("#23292a"),smooth(.55,.05,v[:,1])*.45)
        else: c=mix(c,hexc("#9a4a43"),smooth(.4,.8,n[:,1])*(np.abs(v[:,2])<.05))
        return c,r
    ribs=lambda p,n:.004*fbm(p*6,3,3)
    finish("spinosaurus",s,{"koza":(B,.0115,21000,ribs),"celjust":(J,.007,1300,None),"zubi":(G,.0032,2000,None)},b,p,paint,E(hx+.185,hy+.068,.083,.024,"#d9a21b"))

def onchopristis():  # oko 3,5 m: plosnato tijelo i duga nazubljena njuška; kosti kao u morskog psa
    B=Clay(); Sg=[f"s{i}" for i in range(6)]
    B.tube([(0,.03,0,.05,.018,.016),(-.35,.035,0,.066,.024,.02),(-.75,.04,0,.082,.032,.028),(-.98,.05,0,.14,.05,.045)],k=.04,part="saw",bones=["head"],soft=.03)
    B.tube([(-.85,.05,0,.13,.05,.045),(-1.05,.07,0,.25,.085,.075),(-1.30,.09,0,.30,.12,.10),(-1.65,.11,0,.27,.14,.11),(-2.05,.12,0,.20,.13,.10),(-2.5,.12,0,.135,.11,.085),(-2.95,.12,0,.08,.075,.06),(-3.3,.13,0,.05,.05,.045)],k=.06,seg=50,part="trunk",bones=["head"]+Sg,soft=.06)
    fin=lambda P,mir=False,bn=None,k=.05: B.tube(P,k=k,mirror=mir,part="fin",bones=bn,soft=.05,up=(1,0,0))
    fin([(-1.45,.06,.22,.035,.26,.26),(-1.55,.045,.42,.024,.20,.20),(-1.68,.035,.62,.008,.05,.06)],True,["s0","fin#"]); fin([(-2.05,.05,.15,.025,.13,.13),(-2.14,.04,.27,.016,.09,.09),(-2.22,.035,.37,.006,.03,.03)],True,["s2"])
    fin([(-2.10,.20,0,.030,.17,.15),(-2.20,.36,0,.020,.11,.10),(-2.32,.50,0,.007,.03,.03)],False,["s2"]); fin([(-2.68,.18,0,.026,.14,.12),(-2.77,.31,0,.017,.09,.08),(-2.87,.42,0,.006,.025,.025)],False,["s3","s4"]); fin([(-3.20,.14,0,.026,.13,.13),(-3.38,.30,0,.018,.12,.10),(-3.58,.47,0,.006,.03,.03)],False,["s5","tail"]); fin([(-3.20,.10,0,.024,.11,.11),(-3.36,.00,0,.014,.07,.07),(-3.46,-.06,0,.006,.02,.02)],False,["s5","tail"])
    B.ball((-1.10,.155,.13),(.030,.022,.024),k=.012,cut=True,mirror=True); B.ball((-1.24,.17,.15),(.030,.016,.016),k=.012,cut=True,mirror=True)
    G=Clay(); rs=np.random.RandomState(5)
    for i,x in enumerate(np.linspace(-.02,-.92,19)):
        w=np.interp(-x,[0,.35,.75,.98],[.048,.064,.080,.125]); l=(.075 if i%2 else .052)*(.9+.3*rs.rand()); y=np.interp(-x,[0,.98],[.030,.048]); G.tube([(x,y,w*.9,.009,.011,.011),(x+.004,y,w+l*.7,.006,.007,.007),(x-.012,y,w+l,.002,.002,.002)],k=.001,seg=4,up=UP,mirror=True,bones=["head"])
    b={"root":((-1.6,.1,0),(-1.61,.1,0))}; p={"root":None}; xs=[-1.30,-1.65,-2.0,-2.35,-2.7,-3.0,-3.25]; chain(b,p,Sg+["tail"],[(x,.11,0) for x in xs]+[(-3.55,.16,0)],"root"); b["head"]=((-1.25,.09,0),(0,.03,0)); p["head"]="s0"
    for sd,q in (("R",1),("L",-1)): b["fin"+sd]=((-1.5,.055,.25*q),(-1.62,.04,.6*q)); p["fin"+sd]="s0"
    def paint(nm,cl,v,n):
        if nm=="zubi": return hexc("#e9dfc4"),.35
        c=np.tile(hexc("#7c7450"),(len(v),1)); c=mix(c,hexc("#4f4b33"),smooth(.0,.5,fbm(v*[5,9,5],3,4))*.8); c=mix(c,hexc("#3a3a2a"),smooth(.35,.6,fbm(v*[13,13,13],2,8))*.6); c=mix(c,hexc("#e4dcc0"),smooth(.1,.6,-n[:,1])); return c*(1+.10*fbm(v*8,3,5))[:,None],.42
    finish("onchopristis",1.0,{"koza":(B,.0085,9000,None),"zubi":(G,.0032,2400,None)},b,p,paint,E(-1.10,.153,.122,.020,"#c9a23a"))

# ------------------------------------------------------------------ Patagonija: polje jaja
def sauropod(name,s,tr,nk,hd,jw,eye,zn,zp,hip,sho,col,bands=0,rog=None,iris="#5a3410",lw=1.,look=(.4,.08),tris=17000,disp=.010,nog=1.):
    """titanosaur: trup, vrat i glava po mjerama; zn/zp = razmak nogu, hip/sho = (x,y) kuka i ramena"""
    B=Clay(); T=[f"tail{i}" for i in range(1,8)]; N=[f"neck{i}" for i in range(1,6)]; hx,hy=hd[0][0],hd[0][1]; px,py=hip; qx,qy=sho
    B.tube(tr,k=.16*lw,seg=90,part="trunk",bones=["pelvis","spine1","spine2"]+T,soft=.1*lw); B.tube(nk,k=.14*lw,seg=44,part="trunk",bones=["spine2"]+N+["head"],soft=.08*lw)
    B.tube(hd,k=.035*lw,n=2.3,part="head",bones=["head"],soft=.03*lw); ex,ey,ez,er=eye; B.ball((ex,ey,ez+.006*lw),(er*1.25,er*1.15,er*.9),k=.012*lw,cut=True,mirror=True)
    nx,ny,nw=hd[-2][0],hd[-2][1]+hd[-2][4]*.75,hd[-2][3]; B.ball((nx-.02*lw,ny,nw*.55),(.022*lw,.014*lw,.016*lw),k=.01*lw,cut=True,mirror=True)
    if rog: B.tube(rog,k=.02*lw,up=UP,part="rog",bones=["head"])
    L=lambda P,z:[(x,y,z*q,a*lw*nog,b*lw*nog,c*lw*nog) for x,y,q,a,b,c in P]
    B.tube(L([(px-.12,py+.10,.72,.25,.46,.42),(px-.02,py*.78,.95,.23,.34,.34),(px+.06,py*.58,1.,.18,.22,.24),(px+.08,py*.45,1.,.15,.18,.19)],zn),k=.15*lw,up=UP,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.08*lw)
    B.tube(L([(px+.08,py*.47,1.,.145,.17,.18),(px,py*.31,1.,.13,.14,.165),(px-.05,py*.16,1.,.125,.135,.14),(px-.02,py*.05,1.,.155,.18,.16),(px-.01,py*.014,1.,.17,.21,.17)],zn),k=.055*lw,up=UP,mirror=True,part="leg",bones=["thigh#","shin#","foot#"],soft=.05*lw)
    B.tube(L([(qx+.05,qy+.02,.70,.19,.34,.32),(qx,qy*.80,.96,.17,.24,.24),(qx-.06,qy*.62,1.,.13,.16,.165),(qx-.08,qy*.50,1.,.115,.135,.14)],zp),k=.13*lw,up=UP,mirror=True,part="leg",bones=["spine2","uarm#"],soft=.06*lw)
    B.tube(L([(qx-.08,qy*.52,1.,.11,.13,.135),(qx-.02,qy*.34,.99,.10,.11,.115),(qx+.02,qy*.17,.98,.098,.105,.105),(qx+.03,qy*.045,.98,.125,.135,.13),(qx+.03,qy*.013,.98,.135,.145,.135)],zp),k=.045*lw,up=UP,mirror=True,part="leg",bones=["uarm#","farm#","hand#"],soft=.05*lw)
    J=Clay(); J.tube(jw,k=.02*lw,n=2.4,part="jaw",bones=["jaw"])
    b={"pelvis":((px-.3*lw,py+.15*lw,0),(px+.45*lw,py+.10*lw,0))}; p={"pelvis":None}; cy=lambda P,x:float(np.interp(x,[r[0] for r in P],[r[1] for r in P]))
    sx=[px+.45*lw,(px+qx)/2+.2*lw,qx+.45*lw]; chain(b,p,["spine1","spine2"],[(x,cy(tr,x)+.05*lw,0) for x in sx],"pelvis")
    xs=np.linspace(sx[-1],hx,6); chain(b,p,N+["head"],[(x,cy(nk,x),0) for x in xs]+[(hd[-1][0],hd[-1][1],0)],"spine2")
    ts=np.linspace(px-.55*lw,tr[0][0],8); chain(b,p,T,[(x,cy(tr,x),0) for x in ts],"pelvis"); b["jaw"]=((jw[0][0]+.02*lw,jw[0][1]+.02*lw,0),(jw[-1][0],jw[-1][1],0)); p["jaw"]="head"
    quad_bones(b,p,[(px-.05,py*.92,zn*.9),(px+.08,py*.46,zn),(px-.03,py*.08,zn),(px+.18*lw,py*.016,zn)],[(qx+.02,qy*.86,zp*.95),(qx-.08,qy*.51,zp),(qx+.02,qy*.08,zp*.98),(qx+.16*lw,qy*.016,zp*.98)],"spine2")
    def paint(nm,cl,v,n):
        c=rgn(v,None,n,col,bands/lw,4,freq=1.8/lw); r=.82
        if nm=="koza":
            c=mix(c,hexc("#3a322a"),smooth(.62*py*.5,.0,v[:,1])*.38)
            if rog: c=mix(c,hexc("#4a3a2c"),cl.tagw("part","rog",.02)*.85)
        elif nm=="celjust": c=mix(c,hexc("#a8605a"),smooth(.4,.8,n[:,1])*.7)
        return c,r
    finish(name,s,{"koza":(B,.0205*lw,tris,lambda p,n:disp*lw*fbm(p*3/lw,3,3)),"celjust":(J,.009*lw,600,None)},b,p,paint,E(ex,ey,ez,er,iris,look=look))
def titanosaur():  # odrasla ženka, oko 12 m: širok trup, podignut vrat, razmaknute noge
    U=lambda P,d:[(r[0],r[1]+d*float(np.interp(r[0],[-5.7,-3.2,-1.2],[.05,.24,.42])),*r[2:]) for r in P]; d=1.
    sauropod("titanosaur",1.,U([(-5.7,.98,0,.010,.014,.014),(-4.9,1.12,0,.045,.055,.055),(-3.9,1.38,0,.095,.11,.115),(-2.9,1.68,0,.175,.20,.21),(-1.9,1.94,0,.30,.32,.37),(-1.0,2.08,0,.50,.46,.60),(-.1,2.12,0,.72,.56,.82),(.8,2.08,0,.86,.62,.96),(1.6,2.16,0,.82,.60,.90),(2.2,2.34,0,.60,.54,.70),(2.6,2.54,0,.42,.42,.52)],d),
     U([(2.3,2.42,0,.46,.44,.56),(2.95,2.80,0,.31,.32,.37),(3.6,3.28,0,.225,.235,.26),(4.25,3.82,0,.18,.185,.20),(4.85,4.30,0,.152,.152,.165),(5.32,4.64,0,.132,.125,.135)],d),
     U([(5.26,4.68,0,.130,.125,.115),(5.46,4.72,0,.150,.135,.115),(5.68,4.65,0,.124,.108,.095),(5.90,4.53,0,.126,.075,.080),(6.01,4.47,0,.104,.048,.060)],d),
     U([(5.34,4.59,0,.115,.045,.060),(5.56,4.545,0,.104,.036,.052),(5.76,4.465,0,.106,.030,.042),(5.90,4.415,0,.086,.020,.028)],d),(5.48,5.195,.128,.030),.60,.58,(-.15,2.48),(1.75,2.66),("#6b4f3a","#a5835c","#e2cfa4","#463226"),bands=1.5,tris=18000,nog=1.24)
def mladunce():  # tek izlegli titanosaur, oko 40 cm: velika glava, kratak vrat i mali rog na njušci
    sauropod("mladunce",.1,[(-1.75,.62,0,.010,.012,.012),(-1.45,.66,0,.030,.034,.034),(-1.1,.74,0,.062,.07,.072),(-.75,.83,0,.11,.12,.13),(-.35,.90,0,.19,.185,.23),(.05,.91,0,.255,.21,.30),(.45,.90,0,.285,.225,.33),(.8,.94,0,.25,.215,.29),(1.02,1.04,0,.185,.175,.22)],
     [(.90,.98,0,.20,.19,.24),(1.12,1.17,0,.140,.145,.17),(1.28,1.36,0,.115,.118,.13),(1.39,1.53,0,.108,.108,.112),(1.47,1.66,0,.108,.108,.108)],
     [(1.41,1.71,0,.135,.145,.125),(1.59,1.745,0,.175,.172,.130),(1.79,1.70,0,.145,.140,.112),(1.97,1.63,0,.130,.090,.085),(2.06,1.60,0,.100,.055,.062)],
     [(1.50,1.60,0,.125,.040,.058),(1.68,1.565,0,.115,.034,.050),(1.86,1.535,0,.108,.026,.040),(1.97,1.525,0,.080,.018,.026)],(1.665,1.79,.135,.064),.235,.225,(-.02,.86),(.78,.90),("#8a6a48","#c29a68","#f0dcb0","#5a3f2c"),bands=3.2,
     rog=[(1.95,1.69,0,.034,.044,.044),(1.985,1.765,0,.021,.026,.026),(2.01,1.825,0,.003,.004,.004)],iris="#7a4a18",lw=.42,look=(.75,.10),tris=9000,disp=.006)
def aucasaurus():  # oko 5,8 m; kratka visoka njuška i sićušne ruke bez pandža
    def h(B,x,y): B.tube([(x+.33,y+.155,.062,.022,.022,.024),(x+.22,y+.195,.098,.032,.030,.034),(x+.12,y+.190,.108,.018,.022,.022)],k=.03,mirror=True,part="crest",bones=["head"])
    biped("aucasaurus",1.0,[(-.02,0,.130,.150,.13),(.13,.035,.152,.168,.15),(.28,.028,.118,.155,.150),(.40,.0,.092,.140,.136),(.48,-.026,.072,.108,.108),(.525,-.045,.048,.062,.066)],[(.02,-.125,.115,.055,.066),(.18,-.165,.098,.040,.066),(.33,-.185,.072,.032,.054),(.445,-.185,.054,.026,.040),(.50,-.175,.032,.018,.024)],(.20,.072,.120,.028),("#6a4330","#b07a4c","#ead2a0","#3a2018"),crest=h,arm=.88,armw=1.05,fingers=0,legw=1.12,bulk=1.06,bands=6.2,teeth=12,tooth=.72,mark="#c4502c",markk=.6,neckw=1.62,neck=.05,tailk=1.04)
def gasparinisaura():  # oko 1,7 m; okretan biljojed na dvije noge
    biped("gasparinisaura",.30,[(-.02,0,.085,.085,.075),(.10,.03,.105,.105,.09),(.24,.015,.078,.09,.085),(.34,-.025,.052,.062,.065),(.40,-.05,.030,.034,.036)],[(.02,-.085,.078,.035,.045),(.18,-.115,.06,.032,.04),(.31,-.120,.042,.026,.03),(.375,-.112,.024,.018,.018)],(.14,.035,.088,.038),("#4f6a4a","#9aa468","#ecdfb4","#2b3a2a"),beak=True,arm=.92,armw=.95,legw=.94,bulk=.98,bands=10,tailk=1.12,neck=.0,neckw=1.0,mark="#3f6f6a",iris="#a8701c",tris=11000)

# ------------------------------------------------------------------ Solnhofen: otoci u jurskoj laguni
def archaeopteryx():  # oko 50 cm, veličine vrane; zubi, pandže na krilima i dug rep s perima u parovima
    biped("archaeopteryx",.090,[(-.02,0,.080,.090,.080),(.10,.028,.098,.110,.090),(.25,.008,.070,.080,.074),(.41,-.030,.044,.048,.050),(.53,-.052,.025,.026,.028)],[(.02,-.085,.074,.032,.038),(.22,-.106,.055,.027,.034),(.41,-.098,.035,.020,.025),(.51,-.086,.019,.012,.014)],(.135,.040,.080,.040),("#1b1b24","#34303a","#8f8474","#0d0c12"),neck=.55,arm=1.75,armw=.95,tailk=1.0,bands=0,feather=0,teeth=9,tooth=.62,legw=.86,bulk=.92,neckw=1.30,iris="#b8701f",tris=12000)
def compsognathus():  # oko 90 cm, teži kao kokoš; duge noge i vrlo dug rep
    biped("compsognathus",.160,[(-.02,0,.078,.080,.075),(.11,.022,.092,.098,.085),(.27,.006,.064,.076,.072),(.44,-.024,.042,.050,.050),(.57,-.044,.025,.028,.030)],[(.02,-.085,.072,.032,.040),(.23,-.106,.054,.027,.034),(.44,-.098,.036,.021,.026),(.55,-.084,.020,.013,.015)],(.145,.036,.080,.038),("#7a6334","#b89c5c","#f0e6c4","#43341c"),neck=.42,arm=1.0,armw=.86,tailk=1.18,bands=10.5,teeth=11,tooth=.62,legw=.82,bulk=.80,neckw=1.0,mark="#3f7f76",iris="#c98a1c",tris=12000)
def rhamphorhynchus():  # raspon oko 1,5 m: zubi poput igala strše naprijed, na kraju dugog repa kožni list
    B=Clay(); T=["tail1","tail2","tail3"]
    B.tube([(-.34,.0,0,.03,.03,.03),(-.18,.02,0,.085,.085,.085),(.1,.04,0,.125,.12,.13),(.30,.065,0,.090,.09,.095),(.44,.11,0,.056,.056,.056),(.56,.165,0,.050,.050,.050)],k=.05,part="body",bones=["root","neck","head"],soft=.03)
    B.tube([(.53,.185,0,.052,.062,.05),(.66,.190,0,.062,.066,.045),(.82,.160,0,.042,.050,.022),(1.02,.125,0,.022,.026,.012),(1.18,.110,0,.006,.008,.006)],k=.02,part="head",bones=["head"])
    B.tube([(-.30,.0,0,.030,.030,.030),(-.62,.012,0,.016,.016,.016),(-1.10,.03,0,.011,.011,.011),(-1.62,.05,0,.008,.008,.008),(-1.86,.055,0,.006,.006,.006)],k=.02,part="body",bones=["root"]+T,soft=.02)
    B.tube([(-1.60,.050,0,.006,.008,.008),(-1.72,.053,0,.0075,.085,.085),(-1.84,.056,0,.0070,.060,.060),(-1.98,.058,0,.004,.006,.006)],k=.008,part="list",bones=["tail3"],n=2.)
    B.tube([(.20,.07,.08,.030,.04,.12),(.27,.1,.36,.024,.03,.30),(.37,.11,.66,.019,.022,.40),(.22,.10,1.1,.017,.018,.24),(-.06,.08,1.6,.014,.012,.13),(-.36,.05,2.10,.006,.006,.03)],k=.02,up=(1,0,0),mirror=True,seg=40,part="wing",bones=["root","wing1#","wing2#"],soft=.03); B.tube([(.22,.08,.1,.03,.03,.03),(.34,.115,.38,.02,.02,.02),(.39,.12,.68,.018,.018,.018),(.20,.105,1.12,.011,.011,.011),(-.34,.055,2.09,.004,.004,.004)],k=.012,mirror=True,part="arm",bones=["root","wing1#","wing2#"],soft=.02); B.tube([(-.20,.0,.05,.022,.022,.022),(-.40,-.01,.13,.012,.012,.012),(-.58,-.01,.16,.008,.008,.008)],k=.02,mirror=True,part="arm",bones=["root"])
    J=Clay(); J.tube([(.60,.135,0,.045,.016,.022),(.80,.110,0,.030,.012,.016),(1.00,.085,0,.016,.009,.010),(1.14,.070,0,.005,.005,.005)],k=.01,part="jaw",bones=["jaw"]); G=Clay()
    for i,x in enumerate(np.linspace(.74,1.10,8)): z=np.interp(x,[.66,.82,1.02,1.18],[.050,.036,.018,.005]); l=.085*(1-.35*i/7); G.tube([(x,.150-.11*(x-.74),z,.0055,.006,.006),(x+l*.62,.150-.11*(x-.74)-l*.42,z+l*.34,.0038,.004,.004),(x+l,.150-.11*(x-.74)-l*.46,z+l*.42,.0008,.001,.001)],k=.001,seg=4,mirror=True,bones=["head"])
    for i,x in enumerate(np.linspace(.76,1.06,7)): z=np.interp(x,[.60,.80,1.0,1.14],[.040,.027,.014,.004]); l=.075*(1-.35*i/6); G.tube([(x,.110-.12*(x-.76),z,.005,.0055,.0055),(x+l*.62,.110-.12*(x-.76)+l*.30,z+l*.40,.0034,.004,.004),(x+l,.110-.12*(x-.76)+l*.36,z+l*.5,.0008,.001,.001)],k=.001,seg=4,mirror=True,bones=["jaw"])
    b={"root":((0,.03,0),(.1,.03,0)),"neck":((.30,.07,0),(.54,.16,0)),"head":((.54,.16,0),(1.18,.11,0)),"jaw":((.60,.14,0),(1.14,.07,0))}; p={"root":None,"neck":"root","head":"neck","jaw":"head"}; chain(b,p,T,[(-.30,0,0),(-.75,.015,0),(-1.25,.035,0),(-1.9,.055,0)],"root")
    for s_,q in (("R",1),("L",-1)): b["wing1"+s_]=((.18,.07,.1*q),(.37,.115,.68*q)); p["wing1"+s_]="root"; b["wing2"+s_]=((.37,.115,.68*q),(-.34,.055,2.09*q)); p["wing2"+s_]="wing1"+s_
    def paint(nm,cl,v,n):
        if nm=="zubi": return hexc("#f3ecd8"),.3
        c=np.tile(hexc("#d8c9ac"),(len(v),1)); c=mix(c,hexc("#8a5b3a"),smooth(-.1,.8,n[:,1]+.3*fbm(v*6,3,4))*.85); c=mix(c,hexc("#4a3226"),smooth(.9,1.7,np.abs(v[:,2]))*.8*(n[:,1]>-.2)); c=mix(c,hexc("#c8742c"),smooth(.75,1.1,v[:,0])*.7)
        if nm=="koza": c=mix(c,hexc("#d2552a"),cl.tagw("part","list",.008)*.85)
        return c,.7
    finish("rhamphorhynchus",.36,{"koza":(B,.0060,8500,None),"celjust":(J,.0035,500,None),"zubi":(G,.0030,1500,None)},b,p,paint,E(.69,.215,.052,.020,"#d8a021"))
def mesolimulus():  # potkovnjak: tijelo i rep zajedno jedna jedinica duljine; u igri oko 35 cm
    B=Clay(); cs=np.linspace(-.985,.985,15)
    B.tube([(.18+.255*c,.045,0,max(.245*q,.02),max(.125*q**.9,.012),.030*q+.006) for c in cs for q in [np.sqrt(1-c*c)] if c>-.62],k=.02,part="stit",bones=["root"],seg=44)
    for sg in (1,): B.tube([(.045,.035,.200,.040,.030,.020),(-.045,.028,.226,.026,.020,.014),(-.130,.022,.222,.004,.005,.005)],k=.03,mirror=True,part="stit",bones=["root"])
    B.tube([(.06,.060,0,.150,.070,.030),(-.03,.055,0,.150,.064,.028),(-.13,.045,0,.110,.050,.024),(-.215,.035,0,.055,.032,.020)],k=.018,part="straga",bones=["root"],seg=24)
    for i in range(6): x=-.005-.032*i; w=np.interp(-x,[0,.06,.13,.215],[.150,.145,.110,.060]); B.tube([(x,.036,w*.92,.014,.010,.010),(x-.020,.034,w+.030,.008,.007,.007),(x-.046,.032,w+.040,.002,.002,.002)],k=.010,mirror=True,part="straga",bones=["root"])
    B.tube([(-.20,.038,0,.022,.020,.018),(-.38,.040,0,.013,.013,.012),(-.55,.046,0,.003,.003,.003)],k=.012,part="rep",bones=["root","tail1"],soft=.02)
    B.tube([(.43,.085,0,.010,.014,.010),(.18,.166,0,.011,.012,.010),(-.02,.112,0,.010,.014,.010),(-.19,.060,0,.008,.012,.010)],k=.018,part="stit",bones=["root"]); B.tube([(.36,.090,.110,.009,.012,.010),(.20,.135,.125,.010,.012,.010),(.06,.100,.130,.008,.010,.010)],k=.018,mirror=True,part="stit",bones=["root"]); B.ball((.215,.140,.135),(.024,.012,.013),k=.010,mirror=True,part="oko",bones=["root"])
    for i,x in enumerate((.30,.235,.17,.105,.04)): B.tube([(x,.022,.030,.014,.014,.014),(x+.008-.012*i,-.012,.115+.008*i,.012,.011,.011),(x-.012*i,-.034,.165+.006*i,.006,.006,.006)],k=.010,mirror=True,part="noge",bones=["arm#" if i<3 else "leg#"],soft=.01)
    b={"root":((0,.05,0),(.1,.05,0)),"head":((.40,.05,0),(.44,.05,0)),"tail1":((-.20,.04,0),(-.55,.045,0))}; p={"root":None,"head":"root","tail1":"root"}
    for s_,q in (("R",1),("L",-1)): b["arm"+s_]=((.235,.02,.03*q),(.235,-.03,.17*q)); p["arm"+s_]="root"; b["leg"+s_]=((.07,.02,.03*q),(.07,-.03,.18*q)); p["leg"+s_]="root"
    def paint(nm,cl,v,n):
        c=np.tile(hexc("#7d6a3a"),(len(v),1)); c=mix(c,hexc("#4f4426"),smooth(-.1,.5,fbm(v*[14,8,14],3,4))*.7); c=mix(c,hexc("#a8935a"),smooth(.20,.25,np.hypot(v[:,0]-.18,v[:,2]))*(v[:,0]>.0)*.6); c=mix(c,hexc("#b89a68"),smooth(.2,.7,-n[:,1])); c=mix(c,hexc("#9a6a3c"),cl.tagw("part","noge",.008)); c=mix(c,hexc("#17120c"),cl.tagw("part","oko",.005)); c=mix(c,hexc("#3d321c"),cl.tagw("part","rep",.008)*.6); return c,.42
    finish("mesolimulus",1.,{"koza":(B,.0052,8000,lambda q,n:.0012*fbm(q*40,2,3))},b,p,paint,[])
def aspidorhynchus():  # oko 60 cm: vitka riba duge šiljaste njuške, prekrivena tvrdim ljuskama
    B=Clay(); Sg=[f"s{i}" for i in range(6)]
    B.tube([(0,.006,0,.004,.004,.003),(-.10,.008,0,.009,.008,.005),(-.20,.012,0,.020,.018,.012),(-.27,.016,0,.034,.032,.030),(-.36,.016,0,.040,.045,.046),(-.50,.014,0,.041,.048,.050),(-.66,.012,0,.034,.041,.042),(-.80,.012,0,.021,.027,.026),(-.90,.012,0,.011,.019,.019)],k=.02,seg=60,part="trunk",bones=["head"]+Sg,soft=.02)
    f=lambda P,mir=False,bn=None: B.tube(P,k=.012,mirror=mir,part="fin",bones=bn,soft=.02,up=(1,0,0))
    f([(-.895,.018,0,.008,.024,.024),(-.950,.060,0,.005,.026,.022),(-1.01,.108,0,.002,.006,.006)],False,["s5","tail"]); f([(-.895,.006,0,.008,.024,.024),(-.950,-.036,0,.005,.026,.022),(-1.01,-.084,0,.002,.006,.006)],False,["s5","tail"])
    f([(-.735,.040,0,.008,.036,.034),(-.765,.085,0,.005,.024,.022),(-.80,.118,0,.002,.006,.006)],False,["s3","s4"]); f([(-.735,-.018,0,.008,.036,.034),(-.765,-.060,0,.005,.024,.022),(-.80,-.090,0,.002,.006,.006)],False,["s3","s4"])
    f([(-.315,-.006,.034,.008,.024,.022),(-.345,-.028,.066,.005,.020,.018),(-.375,-.044,.092,.002,.005,.005)],True,["s0","fin#"]); f([(-.545,-.026,.022,.006,.018,.018),(-.57,-.050,.036,.004,.014,.014),(-.592,-.066,.046,.002,.004,.004)],True,["s2"])
    B.ball((-.235,.024,.028),(.0125,.0125,.008),k=.004,cut=True,mirror=True); J=Clay(); J.tube([(-.235,-.004,0,.022,.008,.014),(-.17,-.001,0,.013,.006,.008),(-.10,.001,0,.006,.004,.005),(-.055,.002,0,.002,.002,.002)],k=.006,part="jaw",bones=["jaw"])
    G=Clay()
    for x in np.linspace(-.19,-.04,15): z=np.interp(-x,[0,.1,.2],[.003,.0085,.019]); G.tube([(x,.004,z,.0014,.0014,.0014),(x-.001,-.006,z,.0003,.0003,.0003)],k=.0005,seg=2,up=UP,mirror=True,bones=["head"])
    b={"root":((-.45,.014,0),(-.46,.014,0))}; p={"root":None}; xs=[-.32,-.42,-.52,-.62,-.72,-.80,-.88]; chain(b,p,Sg+["tail"],[(x,.013,0) for x in xs]+[(-1.0,.013,0)],"root"); b["head"]=((-.30,.014,0),(0,.006,0)); p["head"]="s0"; b["jaw"]=((-.235,0,0),(-.06,.002,0)); p["jaw"]="head"
    for s_,q in (("R",1),("L",-1)): b["fin"+s_]=((-.315,-.006,.034*q),(-.37,-.04,.09*q)); p["fin"+s_]="s0"
    def paint(nm,cl,v,n):
        if nm=="zubi": return hexc("#efe6d0"),.3
        c=np.tile(hexc("#9fb0a4"),(len(v),1)); c=mix(c,hexc("#3d5a5c"),smooth(-.05,.7,n[:,1]+.15*fbm(v*20,3,4))); c=mix(c,hexc("#e9ecdf"),smooth(.1,.7,-n[:,1])); k=np.maximum(np.abs(((v[:,0]*52+v[:,1]*30)%1)-.5),np.abs(((v[:,0]*52-v[:,1]*30)%1)-.5)); c=mix(c,hexc("#2f474b"),smooth(.40,.49,k)*(v[:,0]<-.29)*.45); c=mix(c,hexc("#c9a55a"),cl.tagw("part","fin",.006)*.7); return c,.34
    finish("aspidorhynchus",.62,{"koza":(B,.0042,8000,None),"celjust":(J,.0022,500,None),"zubi":(G,.0011,800,None)},b,p,paint,E(-.235,.024,.0235,.0115,"#e2c25a"))

if __name__=="__main__":
    for n in sys.argv[1:] or [k for k,f in list(globals().items()) if callable(f) and getattr(f,"__module__","")=="__main__" and k not in("scaled","finish","sauropod","biped","ceratops")]: globals()[n]()
