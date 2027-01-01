"""Young explorer, 1.35 m. Every zone is its own mesh so colours can be chosen in the game."""
from sculpt import *
P={}
def z(n): return P.setdefault(n,Clay())
UB=["hips","chest"]; up=(1,0,0)
z("majica").tube([(0,.70,0,.115,.085,.085),(.005,.82,0,.105,.082,.08),(.0,.95,0,.118,.088,.082),(-.005,1.03,0,.10,.07,.07),(-.005,1.075,0,.045,.045,.045)],k=.03,up=up,bones=UB+["head"],soft=.02)
z("majica").tube([(0,1.015,.10,.055,.055,.055),(0,.96,.155,.048,.05,.05),(0,.89,.185,.050,.052,.052)],k=.04,up=up,mirror=True,bones=["chest","armU#"],soft=.02)
z("koza").tube([(0,.93,.168,.030,.031,.031),(0,.80,.215,.027,.028,.028),(.01,.70,.24,.022,.024,.024),(.02,.645,.25,.02,.022,.022)],k=.02,up=up,mirror=True,bones=["armU#","armL#"],soft=.015)
z("koza").tube([(.02,.64,.25,.016,.028,.026),(.03,.59,.258,.017,.034,.032),(.035,.545,.262,.012,.026,.026)],k=.015,up=up,mirror=True,bones=["armL#"]); z("koza").tube([(.045,.615,.25,.012,.012,.012),(.075,.575,.245,.009,.01,.01)],k=.012,mirror=True,bones=["armL#"])
z("koza").tube([(0,1.05,0,.040,.042,.042),(.004,1.12,0,.038,.04,.04)],k=.03,up=up,bones=["chest","head"],soft=.02)
z("koza").tube([(.012,1.125,0,.066,.075,.06),(.01,1.18,0,.098,.10,.095),(.005,1.25,0,.108,.106,.112),(-.003,1.32,0,.088,.085,.092)],k=.04,up=up,bones=["head"]); z("koza").ball((.113,1.185,0),(.014,.013,.014),k=.015,bones=["head"]); z("koza").ball((-.002,1.20,.108),(.02,.027,.012),k=.012,mirror=True,bones=["head"]); z("koza").tube([(.098,1.145,-.028,.006,.005,.005),(.106,1.138,0,.006,.005,.005),(.098,1.145,.028,.006,.005,.005)],k=.004,cut=True)
z("koza").tube([(0,.45,.066,.048,.05,.052),(.004,.36,.068,.04,.044,.044),(-.004,.26,.07,.04,.04,.046)],k=.02,up=up,mirror=True,bones=["legU#","legL#"],soft=.02)
# ---- frizure: M1-M3 dječak, Z1-Z3 djevojčica. Sve stoje ispod šešira (r<.118 iznad y 1.31), a duge padaju preko ruksaka da se vide s leđa.
def lice(n,uho=True):
    z(n).tube([(.16,1.14,0,.16,.12,.12),(.15,1.235,0,.16,.11,.11)],k=.02,up=up,n=3,cut=True)
    if uho: z(n).ball((.0,1.195,.12),(.03,.036,.03),k=.01,cut=True,mirror=True)
def kapa(n,dno=1.20,s=1.):
    z(n).tube([(-.012,dno,0,.110*s,.06,.114*s),(-.012,1.27,0,.116,.10,.119),(-.008,1.33,0,.10,.10,.10)],k=.03,up=up,bones=["head"])
def siske(n): z(n).tube([(.075,1.295,-.06,.03,.02,.02),(.10,1.285,.0,.03,.022,.022),(.078,1.295,.06,.03,.02,.02)],k=.03,bones=["head"])
def pletenica(n,P,r,m=11,**kw):
    Q=cr(P,m)
    for i,(x,y,zz) in enumerate(Q):
        q=r*(1-.35*(i/(m-1))**2); o=(.32*q)*(1 if i%2 else -1); z(n).ball((x,y,zz+o),(q*.95,q*1.05,q),k=.006,**kw)
# M1 kratka: uredna, uši slobodne, razdjeljak i mali čuperak
kapa("kosaM1",1.225,.97); z("kosaM1").tube([(-.075,1.175,0,.062,.02,.03),(-.06,1.21,0,.09,.04,.05)],k=.025,up=up,bones=["head"]); z("kosaM1").tube([(.05,1.36,.05,.03,.02,.02),(.085,1.335,.01,.032,.028,.02),(.08,1.31,-.055,.026,.02,.02)],k=.03,bones=["head"]); siske("kosaM1"); lice("kosaM1")
# M2 kovrčava
import random; R=random.Random(4)
kapa("kosaM2",1.225,.95)
for a in range(26):
    f=a/26*2*np.pi*2.6; y=1.205+.19*(a/25); rr=.104*np.sqrt(max(.05,1-((y-1.27)/.17)**2)); x,zz=-.012+rr*np.cos(f),rr*np.sin(f)
    if x>.045 and y<1.30: continue
    z("kosaM2").ball((x,y,zz),(.026,.024,.026),k=.008,bones=["head"])
for q in (-.066,-.024,.022,.064): z("kosaM2").ball((.088-abs(q)*.35,1.302,q),(.026,.022,.024),k=.008,bones=["head"])
lice("kosaM2")
# M3 razbarušena
kapa("kosaM3",1.215,1.0); z("kosaM3").tube([(-.075,1.155,0,.066,.02,.035),(-.06,1.21,0,.095,.04,.055)],k=.025,up=up,bones=["head"])
for (x,y,zz),(u,v,w) in [((-.10,1.16,-.05),(-.045,-.03,-.01)),((-.105,1.165,.0),(-.05,-.032,0)),((-.10,1.16,.05),(-.045,-.03,.012)),((-.07,1.19,.085),(-.03,-.03,.03)),((-.07,1.19,-.085),(-.03,-.03,-.03)),((.02,1.385,.03),(.03,.03,.02)),((.0,1.39,-.03),(.02,.032,-.022)),((-.04,1.38,.0),(-.03,.035,0)),((.05,1.36,-.045),(.032,.022,-.02)),((.06,1.355,.03),(.035,.02,.01)),((-.05,1.36,.05),(-.02,.03,.025)),((-.06,1.36,-.045),(-.03,.028,-.02))]:
    z("kosaM3").tube([(x,y,zz,.024,.022,.022),(x+u,y+v,zz+w,.007,.006,.006)],k=.018,bones=["head"])
z("kosaM3").tube([(.07,1.305,-.07,.026,.02,.02),(.104,1.278,-.012,.026,.02,.02)],k=.02,bones=["head"]); z("kosaM3").tube([(.09,1.30,.0,.026,.02,.02),(.085,1.268,.055,.016,.012,.012)],k=.02,bones=["head"]); lice("kosaM3")
# Z1 duga raspuštena: preko ramena sprijeda i niz ruksak straga
HC=["head","chest"]
kapa("kosaZ1",1.18,1.04); siske("kosaZ1"); z("kosaZ1").tube([(-.05,1.22,0,.114,.06,.075),(-.085,1.12,0,.120,.05,.055),(-.135,1.045,0,.126,.04,.04),(-.205,.975,0,.122,.022,.036),(-.247,.895,0,.108,.02,.03),(-.262,.80,0,.078,.012,.02)],k=.03,up=up,bones=HC,soft=.03)
z("kosaZ1").tube([(.03,1.235,.104,.026,.022,.022),(.030,1.16,.112,.028,.024,.024),(.046,1.075,.108,.030,.026,.026),(.082,.99,.098,.027,.021,.021),(.094,.905,.092,.012,.010,.010)],k=.02,up=up,mirror=True,bones=HC,soft=.03); lice("kosaZ1",False)
# Z2 dvije pletenice
kapa("kosaZ2",1.19,1.02); siske("kosaZ2"); z("kosaZ2").tube([(-.06,1.145,0,.085,.03,.05),(-.05,1.2,0,.11,.05,.07)],k=.03,up=up,bones=["head"])
pletenica("kosaZ2",[(-.05,1.165,.098),(-.085,1.095,.128),(-.165,1.03,.128),(-.225,.95,.118),(-.25,.86,.112),(-.255,.775,.11)],.031,13,mirror=True,bones=HC,soft=.03); z("kosaZ2").tube([(-.255,.755,.11,.014,.014,.014),(-.257,.70,.112,.020,.016,.016),(-.258,.665,.114,.006,.006,.006)],k=.01,mirror=True,bones=["chest"]); lice("kosaZ2")
z("gumiceZ2").tube([(-.255,.772,.11,.021,.021,.021),(-.255,.755,.11,.021,.021,.021)],k=.004,mirror=True,bones=["chest"])
# Z3 konjski rep
kapa("kosaZ3",1.20,1.0); siske("kosaZ3"); z("kosaZ3").tube([(-.08,1.185,0,.07,.03,.03),(-.06,1.22,0,.10,.05,.06)],k=.03,up=up,bones=["head"])
z("kosaZ3").tube([(-.125,1.235,0,.030,.026,.026),(-.185,1.225,0,.036,.034,.034),(-.252,1.15,0,.050,.040,.040),(-.288,1.03,0,.052,.036,.038),(-.298,.90,0,.042,.028,.030),(-.292,.80,0,.012,.010,.010)],k=.02,bones=HC,soft=.05); lice("kosaZ3")
z("gumiceZ3").tube([(-.146,1.234,0,.036,.036,.036),(-.166,1.230,0,.036,.036,.036)],k=.004,bones=["head"])
# trepavice (djevojčica)
z("trepavice").tube([(.1015,1.2260,.0245,.0022,.0022,.0022),(.1070,1.2330,.040,.0034,.0032,.0032),(.0975,1.2300,.0575,.0032,.0030,.0030),(.0905,1.2370,.0670,.0015,.0015,.0015)],k=.002,mirror=True,bones=["head"])
z("hlace").tube([(0,.72,0,.122,.092,.092),(0,.655,0,.125,.098,.10)],k=.04,up=up,bones=["hips"]); z("hlace").tube([(0,.66,.062,.066,.078,.082),(.002,.54,.067,.064,.068,.07),(.004,.42,.069,.062,.064,.064)],k=.03,up=up,mirror=True,bones=["hips","legU#"],soft=.02); z("hlace").ball((.02,.55,.128),(.035,.045,.014),k=.012,mirror=True,bones=["legU#"])
z("carape").tube([(-.003,.22,.07,.043,.044,.047),(-.006,.13,.07,.038,.04,.042)],k=.01,up=up,mirror=True,bones=["legL#"])
z("cizme").tube([(-.006,.165,.07,.045,.047,.049),(-.008,.09,.07,.045,.048,.05),(.0,.045,.07,.046,.06,.05)],k=.02,up=up,mirror=True,bones=["legL#","foot#"],soft=.02); z("cizme").tube([(-.045,.03,.07,.042,.045,.03),(.05,.032,.072,.047,.045,.032),(.115,.026,.074,.042,.034,.026)],k=.03,mirror=True,n=2.4,bones=["foot#"])
z("ruksak").tube([(-.135,.74,0,.098,.055,.06),(-.148,.86,0,.105,.06,.075),(-.14,.98,0,.092,.052,.062)],k=.03,up=up,n=3,bones=["chest"]); z("ruksak").tube([(-.215,.77,0,.066,.03,.03),(-.222,.85,0,.066,.028,.03)],k=.02,up=up,n=3,bones=["chest"]); z("ruksak").tube([(-.10,1.0,.075,.018,.012,.012),(-.0,1.085,.078,.018,.01,.012),(.085,.99,.076,.018,.01,.012),(.10,.88,.08,.017,.01,.01),(.03,.77,.112,.014,.01,.01),(-.10,.76,.09,.014,.01,.01)],k=.01,up=(0,0,1),mirror=True,bones=["chest"])
z("deka").tube([(-.155,.685,-.125,.035,.036,.036),(-.155,.685,.125,.035,.036,.036)],k=.01,n=2.2,bones=["chest"])
bones={"hips":((0,.68,0),(0,.8,0)),"chest":((0,.82,0),(0,1.04,0)),"head":((0,1.08,0),(0,1.35,0))}; par={"hips":None,"chest":"hips","head":"chest"}
for s,q in (("R",1),("L",-1)):
    for n,a,b,p in (("armU",(0,1.01,.105*q),(0,.80,.215*q),"chest"),("armL",(0,.80,.215*q),(.03,.56,.26*q),"armU"),("legU",(0,.665,.064*q),(.004,.36,.068*q),"hips"),("legL",(.004,.36,.068*q),(-.008,.08,.07*q),"legU"),("foot",(-.008,.08,.07*q),(.12,.02,.074*q),"legL")): bones[n+s]=(a,b); par[n+s]=p if p in("hips","chest") else p+s
def tezine(n,v,j,w):
    """Odjeća i koža ispod nje moraju se micati zajedno: svaka noga samo sa svojim kostima, koljeno tek ispod ruba hlačica, lakat ispod rukava, gležanj u čizmi."""
    N=list(bones); W=np.zeros((len(v),len(N)))
    for k in range(4): np.add.at(W,(np.arange(len(v)),j[:,k]),w[:,k])
    I={b:i for i,b in enumerate(N)}; y=v[:,1]; r=smooth(-.015,.015,v[:,2]); O=np.zeros_like(W)
    def noge(k,a): O[:,I[k+"R"]]+=a*r; O[:,I[k+"L"]]+=a*(1-r)
    if n=="hlace": u=smooth(.74,.50,y); noge("legU",u); O[:,I["hips"]]=1-u
    elif n=="carape": noge("legL",np.ones(len(v)))
    elif n=="cizme": f=smooth(.125,.070,y); noge("foot",f); noge("legL",1-f)
    elif n=="majica":
        ar=W[:,[I["armUR"],I["armUL"]]]; s=ar.sum(1); ar=np.where((s<.05)[:,None],0,ar); s=ar.sum(1); c=smooth(.70,.83,y); O[:,I["armUR"]]=ar[:,0]; O[:,I["armUL"]]=ar[:,1]; O[:,I["chest"]]=(1-s)*c; O[:,I["hips"]]=(1-s)*(1-c)
    elif n=="koza":
        leg=(y<.53)&(np.abs(v[:,2])<.16); arm=(~leg)&(np.abs(v[:,2])>.13)&(y<1.0); O=W.copy(); O[leg|arm]=0
        k=smooth(.365,.275,y)*leg; noge("legL",k); noge("legU",leg-k); k=smooth(.835,.765,y)*arm; noge("armL",k); noge("armU",arm-k)
    else: return j,w
    top=np.argsort(-O,1)[:,:4]; q=np.take_along_axis(O,top,1); q/=q.sum(1,keepdims=True); return top.astype(np.uint8),q
res=dict(koza=(.0062,5200),**{k:(.0065,f) for k,f in dict(kosaM1=1500,kosaM2=2400,kosaM3=2000,kosaZ1=2600,kosaZ2=3400,kosaZ3=2200).items()},gumiceZ2=(.004,300),gumiceZ3=(.005,260),trepavice=(.0013,500),majica=(.0068,2200),hlace=(.0068,1900),carape=(.005,500),cizme=(.0058,1500),ruksak=(.0062,2200),deka=(.006,400)); M=[]
for n,cl in P.items():
    for m in cl.meta: m.setdefault("bones",["head"])
    cl.build(*res[n],(lambda p,n:.0035*np.sin(p[:,1]*90+p[:,0]*30+4*noise(p*14,2))*smooth(.2,.9,np.abs(noise(p*9,5))+.3)) if n in("majica","hlace","carape") else ((lambda p,n:.005*np.sin(np.arctan2(p[:,2],p[:,0]+.02)*16+p[:,1]*30)) if n in("kosaM1","kosaZ1","kosaZ3","kosaZ2") else None)); c=np.ones((len(cl.v),3))
    if n=="koza": ck=np.exp(-(((np.c_[cl.v[:,0],cl.v[:,1],np.abs(cl.v[:,2])]-[.085,1.175,.062])/.028)**2).sum(1)); c=mix(c,np.array([1.,.62,.55]),ck*.55); mo=smooth(.006,.002,np.abs(cl.v[:,1]-1.142))*(np.abs(cl.v[:,2])<.028)*(cl.v[:,0]>.08); c=mix(c,np.array([.45,.16,.14]),mo)
    if n=="majica": cl.v[:,[0,2]]*=(1-.24*smooth(.765,.730,cl.v[:,1]))[:,None]  # rub majice uvučen u hlačice
    j,w=tezine(n,cl.v,*skin(cl,bones)); cl.f=cl.f[(cl.v[cl.f][:,:,1].max(1)>.705)] if n=="majica" else cl.f; M.append(dict(name=n,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,np.full(len(c),.75 if n!="cizme" else .5)],j=j,w=w))
def lathe(nm,prof,ro=.85,seg=72,brim=False):
    pr=np.array(prof,float); a=np.linspace(0,2*np.pi,seg,endpoint=False); n=len(pr); V=np.zeros((n,seg,3))
    for i,(r,y) in enumerate(pr):
        x=r*np.cos(a)*1.04; zz=r*np.sin(a); yy=np.full(seg,y)
        k=smooth(.135,.225,r); yy=yy+k*(.030*np.sin(a)**2-.016*np.cos(a)**2)+k*.004*np.sin(a*3+1)
        if y>1.40: yy=yy-.030*np.exp(-(zz/.030)**2)*smooth(1.40,1.455,y); zz=zz*(1-.12*smooth(1.40,1.46,y)*(x>0)*np.clip(x/.1,0,1))
        V[i]=np.c_[x-.006,yy,zz]
    V=V.reshape(-1,3); F=[]
    for i in range(n-1):
        for j in range(seg): p,q=i*seg+j,i*seg+(j+1)%seg; F+= [(p,q,p+seg),(q,q+seg,p+seg)]
    t=trimesh.Trimesh(V,F,process=False); 
    c=np.ones((len(V),3)); c*=(.93+.10*noise(V*np.array([40,140,40]),3))[:,None]
    M.append(dict(name=nm,v=t.vertices.copy(),n=t.vertex_normals.copy(),f=t.faces.copy(),c=np.c_[c,np.full(len(V),ro)],j=np.tile(np.array([[hd,0,0,0]],np.uint8),(len(V),1)),w=np.tile([[1.,0,0,0]],(len(V),1))))
hd=list(bones).index("head")
lathe("sesir",[(.0,1.452),(.03,1.453),(.06,1.450),(.085,1.440),(.102,1.420),(.112,1.395),(.119,1.36),(.125,1.325),(.128,1.312),(.140,1.306),(.165,1.303),(.195,1.300),(.222,1.297),(.228,1.293),(.224,1.289),(.195,1.291),(.165,1.294),(.140,1.297),(.120,1.300),(.112,1.33),(.0,1.40)])
lathe("traka",[(.1165,1.350),(.1225,1.351),(.1275,1.333),(.1300,1.316),(.1265,1.315)],.6)
ao(M,40,.5)  # šešir i traka
TIJELO=["koza","majica","hlace","carape","cizme"]; TERET=TIJELO+["ruksak","deka"]
def sjene(ime):  # svaka frizura stoji sama, bez šešira i tuđih frizura; majica i koža bez ruksaka, jer se i on skida
    if ime in TIJELO[:3]: return TIJELO
    if ime in TERET: return TERET
    if ime.startswith("kosa"): return [ime]+TERET
    if ime.startswith("gumice"): return [ime,"kosa"+ime[-2:]]+TERET
NOVE={}
for m in M:
    if sjene(m["name"]):
        L=[dict(q) for q in M if q["name"] in sjene(m["name"])]; ao(L,64); NOVE[m["name"]]=next(q["ao"] for q in L if q["name"]==m["name"])
for m in M: m["c"][:,:3]*=((.38+.62*NOVE.get(m["name"],m["ao"]))*(.86 if m["name"].startswith("kosa") else 1))[:,None]
def add(nm,c,r,col,ro):
    for sg in (1,-1):
        E=trimesh.creation.icosphere(2,1); v=E.vertices*r+np.array(c)*[1,1,sg]; q=np.array([.93,.28,.12*sg]); q/=np.linalg.norm(q); cc=np.tile(hexc(col),(len(v),1)); 
        if nm=="oci": cc=mix(cc,np.ones(3)*1.,smooth(.93,.97,E.vertices@q))
        M.append(dict(name=nm+("R" if sg>0 else "L"),v=v,n=E.vertices/np.array(r)/np.linalg.norm(E.vertices/np.array(r),axis=1,keepdims=True),f=E.faces,c=np.c_[cc,np.full(len(v),ro)],j=np.tile(np.array([[hd,0,0,0]],np.uint8),(len(v),1)),w=np.tile([[1.,0,0,0]],(len(v),1))))
add("oci",(.0965,1.211,.040),(.0112,.0205,.0155),"#1c120c",.1); add("obrve",(.099,1.251,.042),(.006,.0038,.016),"#4a3020",.8)
print("explorer",glb("../site/models/istrazivac.glb",M,bones,par))
