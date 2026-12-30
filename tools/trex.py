from sculpt import *
import sys
OUT=sys.argv[1] if len(sys.argv)>1 else "../site/models/trex.glb"
B=Clay()
# --- trunk + tail: x,y,z, half width, top, bottom
B.tube([(-7.05,3.62,0,.025,.03,.03),(-6.2,3.5,0,.075,.085,.09),(-5.2,3.4,0,.135,.16,.17),(-4.2,3.36,0,.2,.24,.27),(-3.2,3.36,0,.28,.33,.40),(-2.2,3.4,0,.36,.42,.54),(-1.2,3.45,0,.43,.50,.66),(-.3,3.5,0,.5,.55,.72),(.5,3.5,0,.62,.55,.82),(1.3,3.5,0,.78,.55,.98),(2.05,3.57,0,.78,.54,.93),(2.7,3.75,0,.60,.50,.74),(3.15,3.98,0,.42,.42,.52)],k=.25,seg=70,part="trunk",bones=["pelvis","spine1","spine2","neck1","tail1","tail2","tail3","tail4","tail5","tail6"],soft=.12)
B.tube([(2.7,3.85,0,.54,.50,.62),(3.12,4.15,0,.46,.46,.55),(3.5,4.42,0,.41,.40,.52),(3.92,4.56,0,.39,.33,.42)],k=.22,part="trunk",bones=["spine2","neck1","neck2","head"],soft=.1)
# hip bulk
B.tube([(-.9,3.45,.18,.2,.2,.3),(0,3.62,.26,.26,.28,.4),(.6,3.55,.28,.24,.26,.36)],k=.25,mirror=True,part="trunk",bones=["pelvis"],soft=.1)
# caudofemoral bulge
B.tube([(.0,3.2,.3,.24,.3,.36),(-1.0,3.2,.24,.2,.28,.36),(-2.2,3.2,.16,.14,.2,.28)],k=.25,mirror=True,part="trunk",bones=["pelvis","tail1","tail2"],soft=.1)
B.tube([(-.75,3.88,.13,.07,.08,.12),(0,4.03,.16,.10,.09,.16),(.85,3.95,.17,.08,.08,.14)],k=.16,mirror=True,part="trunk",bones=["pelvis"],soft=.1)
rs0=np.random.RandomState(2)
for x in np.arange(-6.2,3.7,.115):
    y=np.interp(x,[-7.05,-6.2,-5.2,-4.2,-3.2,-2.2,-1.2,-.3,.5,1.3,2.05,2.7,3.12,3.5,3.9],[3.65,3.585,3.56,3.60,3.69,3.82,3.95,4.05,4.05,4.05,4.09,4.3,4.57,4.81,4.88]); q=.028+.03*np.exp(-((x-1)/3.2)**2)*(1+.35*rs0.rand())
    B.tube([(x+.02,y-.03,0,q*.6,q,q),(x-.03,y+q*1.05,0,q*.18,q*.35,q*.3)],k=.03,part="scute",bones=["pelvis","spine1","spine2","neck1","neck2","tail1","tail2","tail3","tail4","tail5","tail6"],soft=.06)
# --- skull (upper)
B.tube([(3.84,4.54,0,.39,.27,.26),(4.10,4.58,0,.43,.30,.28),(4.40,4.57,0,.345,.29,.26),(4.68,4.52,0,.245,.26,.235),(4.96,4.46,0,.215,.235,.21),(5.17,4.41,0,.195,.20,.185),(5.29,4.37,0,.14,.13,.14)],k=.07,n=2.7,part="head",bones=["head"],soft=.05)
B.tube([(4.64,4.78,.14,.035,.035,.05),(4.45,4.84,.225,.065,.055,.08),(4.26,4.82,.30,.055,.05,.08)],k=.06,mirror=True,part="head",brow=1,bones=["head"])     # brow boss
B.tube([(5.12,4.62,.045,.05,.035,.05),(4.86,4.72,.06,.06,.045,.05),(4.62,4.79,.07,.05,.03,.05)],k=.06,mirror=True,part="head",bones=["head"])   # nasal ridge
B.ball((3.98,4.36,.34),(.27,.30,.13),k=.12,mirror=True,part="head",bones=["head"])     # jaw muscle
B.ball((4.38,4.66,.355),(.075,.07,.05),k=.035,cut=True,mirror=True)               # orbit
B.tube([(4.96,4.47,.235,.05,.07,.07),(4.64,4.5,.30,.05,.095,.095)],k=.09,cut=True,mirror=True) # antorbital hollow
B.ball((5.19,4.49,.15),(.045,.028,.035),k=.02,cut=True,mirror=True)               # nostril
# --- legs
up=(1,0,0)
B.tube([(.05,3.55,.40,.25,.50,.56),(.16,3.05,.52,.29,.52,.58),(.34,2.62,.56,.27,.38,.46),(.52,2.2,.54,.20,.24,.27)],k=.15,up=up,mirror=True,part="leg",bones=["pelvis","thigh#"],soft=.09)
B.tube([(.54,2.25,.54,.19,.21,.22),(.38,1.92,.55,.205,.18,.33),(.2,1.6,.54,.165,.13,.26),(.02,1.25,.5,.10,.10,.14),(-.05,1.08,.49,.10,.10,.125)],k=.09,up=up,mirror=True,part="leg",bones=["thigh#","shin#"],soft=.06)
B.tube([(-.06,1.12,.49,.105,.10,.14),(.02,.82,.49,.105,.10,.11),(.13,.5,.49,.12,.11,.10),(.22,.24,.49,.16,.13,.12)],k=.07,up=up,mirror=True,part="leg",bones=["shin#","meta#"],soft=.05)
for a,l,w in ((-28,.48,.088),(0,.64,.10),(26,.52,.088)):
    s,c=np.sin(np.radians(a)),np.cos(np.radians(a)); P=lambda d,y,r,rt,rb:(.2+d*c,y,.49+d*s,r,rt,rb)
    B.tube([P(0,.17,w*1.1,.13,.13),P(l*.4,.12,w,.09,.1),P(l*.75,.095,w*.9,.08,.085),P(l,.085,w*.7,.06,.075)],k=.06,mirror=True,part="foot",bones=["foot#"],soft=.05)
    B.tube([P(l*.95,.1,w*.45,.055,.04),P(l+.11,.085,w*.34,.04,.03),P(l+.21,.035,.008,.01,.01)],k=.012,mirror=True,part="claw",bones=["foot#"],soft=.02)
B.tube([(.12,.42,.41,.04,.04,.04),(.0,.3,.38,.035,.035,.035),(-.07,.23,.37,.02,.02,.02)],k=.03,mirror=True,part="foot",bones=["meta#"],soft=.03)
# --- arms
B.tube([(2.45,3.35,.52,.1,.15,.17),(2.5,3.1,.6,.085,.1,.12),(2.42,2.92,.63,.065,.07,.075)],k=.14,up=up,mirror=True,part="arm",bones=["spine2","arm#"],soft=.05)
B.tube([(2.42,2.93,.63,.058,.06,.06),(2.56,2.83,.62,.045,.045,.05),(2.66,2.76,.6,.04,.035,.04)],k=.04,mirror=True,part="arm",bones=["arm#","hand#"],soft=.04)
for dz,dy in ((-.03,0),(.03,.01)):
    B.tube([(2.65,2.76,.6+dz,.024,.024,.024),(2.76,2.70+dy,.6+dz*1.6,.02,.02,.02),(2.82,2.64+dy,.6+dz*1.7,.016,.016,.016)],k=.02,mirror=True,part="arm",bones=["hand#"])
    B.tube([(2.82,2.645+dy,.6+dz*1.7,.014,.016,.014),(2.86,2.59+dy,.6+dz*1.7,.009,.01,.01),(2.865,2.54+dy,.6+dz*1.7,.003,.003,.003)],k=.006,mirror=True,part="claw",bones=["hand#"])
def folds(p,n):
    body=np.clip(1-smooth(3.6,4.2,p[:,0]),.2,1); neck=np.exp(-((p[:,0]-3.35)/.45)**2); thigh=np.exp(-((p[:,1]-2.9)/.5)**2)*np.exp(-((p[:,0]-.75)/.35)**2)
    return .016*fbm(p*3.2,3,3)*body+.006*noise(p*[9,14,9],8)+.006*neck*np.sin(p[:,0]*34+p[:,1]*16+2*noise(p*3,4))+.012*thigh*np.sin(p[:,0]*30-p[:,1]*14+2*noise(p*3,6))
B.build(.021,17000,folds)
# --- lower jaw (own mesh so the mouth can open)
J=Clay()
J.tube([(3.96,4.27,0,.36,.14,.17),(4.3,4.2,0,.31,.12,.20),(4.65,4.16,0,.22,.095,.165),(4.95,4.14,0,.185,.085,.145),(5.15,4.15,0,.145,.075,.12),(5.22,4.16,0,.10,.05,.08)],k=.05,n=2.7,part="jaw",bones=["jaw"])
J.tube([(4.3,4.33,0,.17,.05,.1),(4.7,4.27,0,.115,.05,.09),(5.02,4.24,0,.08,.05,.07)],k=.02,cut=True)
J.tube([(4.25,4.2,0,.1,.05,.05),(4.7,4.19,0,.075,.04,.05),(4.95,4.2,0,.04,.025,.03)],k=.03,part="tongue",bones=["jaw"])
J.build(.012,2600)
# teeth
T=Clay(); rs=np.random.RandomState(4)
def row(cl,xs,y,w,ln,dn,bone):
    for i,x in enumerate(xs):
        z=w(x); L=ln(x)*(.8+.35*rs.rand()); r=.021
        for sg in (1,-1): cl.tube([(x,y(x),z*sg,r*.75,r,r),(x-.006,y(x)+dn*L*.55,z*sg*1.0,r*.6,r*.8,r*.8),(x-.03,y(x)+dn*L,z*sg*.98,.004,.004,.004)],k=.002,up=(1,0,0),seg=5,bones=[bone],part="tooth")
wU=lambda x: np.interp(x,[4.3,4.7,4.98,5.18,5.26],[.285,.21,.185,.145,.06]); 
row(T,np.linspace(4.42,5.26,12),lambda x:np.interp(x,[4.3,4.7,5.0,5.26],[4.335,4.30,4.265,4.25]),wU,lambda x:np.interp(x,[4.3,4.75,5.05,5.26],[.07,.15,.13,.09]),-1,"head")
row(T,np.linspace(4.42,5.13,11),lambda x:np.interp(x,[4.3,4.7,5.15],[4.28,4.235,4.22]),lambda x:np.interp(x,[4.3,4.7,4.95,5.15],[.215,.15,.115,.06]),lambda x:np.interp(x,[4.3,4.8,5.15],[.06,.10,.09]),1,"jaw")
T.build(.006,3000)
bones={"pelvis":((0,3.45,0),(.6,3.5,0)),"spine1":((.6,3.5,0),(1.7,3.55,0)),"spine2":((1.7,3.55,0),(2.8,3.8,0)),"neck1":((2.8,3.8,0),(3.35,4.15,0)),"neck2":((3.35,4.15,0),(3.88,4.48,0)),"head":((3.88,4.48,0),(5.2,4.35,0)),"jaw":((3.98,4.3,0),(5.15,4.15,0))}
par={"pelvis":None,"spine1":"pelvis","spine2":"spine1","neck1":"spine2","neck2":"neck1","head":"neck2","jaw":"head"}
tx=[(-.5,3.45),(-1.5,3.42),(-2.6,3.38),(-3.7,3.36),(-4.8,3.38),(-5.9,3.47),(-7.05,3.62)]
for i in range(6): bones[f"tail{i+1}"]=((*tx[i],0),(*tx[i+1],0)); par[f"tail{i+1}"]="pelvis" if i==0 else f"tail{i}"
for s,q in (("R",1),("L",-1)):
    z=.49*q
    for n,a,b,p in (("thigh",(.05,3.35,.36*q),(.54,2.22,.52*q),"pelvis"),("shin",(.54,2.22,.52*q),(-.05,1.1,z),"thigh"),("meta",(-.05,1.1,z),(.22,.2,z),"shin"),("foot",(.22,.2,z),(.78,.08,z),"meta"),("arm",(2.45,3.25,.52*q),(2.42,2.92,.63*q),"spine2"),("hand",(2.42,2.92,.63*q),(2.8,2.66,.6*q),"arm")):
        bones[n+s]=(a,b); par[n+s]=p if p in("pelvis","spine2") else p+s
def paint(p,n,part):
    top=hexc("#5c4a2c");mid=hexc("#a17740");bel=hexc("#dcc796");dark=hexc("#221d16");red=hexc("#a83a1c")
    c=np.tile(mid,(len(p),1)); ny=n[:,1]; 
    c=mix(c,top,smooth(-.1,.75,ny+.25*fbm(p*1.3,3,5))); c=mix(c,bel,smooth(.1,.85,-ny+.1*fbm(p*2,2,9))*.9)
    bands=np.sin(p[:,0]*4.6+1.6*fbm(p*[.8,1.2,.8],3,2)+p[:,1]*.9)
    t=smooth(.25,.75,bands)*smooth(-.55,.35,ny)*(1-smooth(3.1,3.9,p[:,0])); c=mix(c,dark,t*.8)
    c=c*(1+.16*fbm(p*5,3,7))[:,None]; return c,top,bel,dark,red
def finish(cl,name):
    p,n=cl.v,cl.n; c,top,bel,dark,red=paint(p,n,name); r=np.full(len(p),.78)
    if name=="koza":
        h=cl.tagw("part","head",.05); c=mix(c,mix(np.tile(hexc("#8a6335"),(len(p),1)),bel,smooth(.0,.9,-n[:,1])),h*.6)
        c=mix(c,red,cl.tagw("brow",1,.02)*.75); c=mix(c,red,smooth(4.66,4.84,p[:,1])*h*.6)
        eye=np.exp(-(((np.abs(p)-[4.38,4.66,.32])/[.12,.1,.1])**2).sum(1)); c=mix(c,dark,eye*.8)
        c=mix(c,dark,cl.tagw("part","claw",.01)); r=np.where(cl.tagw("part","claw",.01)>.5,.35,r)
        c=mix(c,dark,smooth(1.4,.1,p[:,1])*.45*(1-smooth(1,3,np.abs(p[:,0]))))
        mouth=h*smooth(.35,.85,-n[:,1])*smooth(4.36,4.28,p[:,1])*smooth(4.15,4.3,p[:,0]); c=mix(c,hexc("#7c3a34"),mouth); r=np.where(mouth>.5,.4,r)
    if name=="celjust":
        c=mix(c,bel,.35*np.ones(len(p))); ins=smooth(.2,.7,n[:,1])*smooth(4.2,4.3,p[:,0])*(np.abs(p[:,2])<np.interp(p[:,0],[4.2,5.1],[.2,.09])); ins=np.maximum(ins,cl.tagw("part","tongue",.01)); c=mix(c,hexc("#8d423c"),ins); r=np.where(ins>.5,.35,r)
    if name=="zubi": c=np.tile(hexc("#d9ccaa"),(len(p),1))*(1-.25*smooth(.0,.5,np.abs(n[:,0])))[:,None]; r[:]=.3
    j,w=skin(cl,bones); return dict(name=name,v=p,n=n,f=cl.f,c=np.c_[c,r],j=j,w=w)
M=[finish(B,"koza"),finish(J,"celjust"),finish(T,"zubi")]
E=trimesh.creation.icosphere(2,.062)
for i,sg in enumerate((1,-1)):
    v=E.vertices+[4.375,4.66,.305*sg]; d=E.vertices/.062; look=d@(np.array([.5,.05,.86*sg])/np.linalg.norm([.5,.05,.86])); c=np.tile(hexc("#c98a1e"),(len(v),1)); c=mix(c,hexc("#050505"),smooth(.86,.9,look)); c=mix(c,hexc("#1a120a"),smooth(.55,.35,look))
    M.append(dict(name="oko"+"RL"[i],v=v,n=d,f=E.faces,c=np.c_[c,np.full(len(v),.08)],j=np.tile(np.array([[list(bones).index("head"),0,0,0]],np.uint8),(len(v),1)),w=np.tile([[1.,0,0,0]],(len(v),1))))
ao(M[:3]); 
for m in M[:3]: m["c"][:,:3]*=(.4+.6*m["ao"])[:,None]
print("tris",glb(OUT,M,bones,par,True))
