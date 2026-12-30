"""Istarski kratkodlaki gonič, 0.50 m u grebenu. Bijel, s narančastim ušima i mrljama. Koža, čeljust, uši i rep imaju kosti."""
from sculpt import *
P={}
def z(n): return P.setdefault(n,Clay())
up=(0,1,0); B=["hips","chest"]
d=z("dlaka")
d.tube([(-.265,.425,0,.045,.050,.055),(-.20,.428,0,.063,.058,.074),(-.08,.425,0,.056,.050,.062),(.04,.415,0,.072,.064,.094),(.14,.405,0,.076,.078,.112),(.215,.415,0,.058,.062,.088),(.25,.425,0,.036,.036,.05)],k=.03,up=up,bones=["hips","chest"],soft=.05)
d.tube([(.185,.445,0,.050,.050,.060),(.255,.530,0,.040,.044,.050),(.305,.605,0,.035,.040,.042),(.325,.640,0,.034,.036,.036)],k=.035,up=(-.6,.8,0),bones=["chest","neck","head"],soft=.035)
d.tube([(.300,.655,0,.030,.028,.030),(.335,.665,0,.046,.041,.040),(.375,.655,0,.041,.036,.034)],k=.02,up=up,bones=["head"])
d.tube([(.375,.645,0,.031,.027,.018),(.42,.638,0,.024,.022,.014),(.465,.632,0,.0195,.019,.012),(.487,.630,0,.015,.015,.010)],k=.02,up=up,n=2.3,bones=["head"])
d.ball((.358,.686,.026),(.016,.010,.013),k=.012,mirror=True,bones=["head"])
d.ball((.383,.663,.029),(.010,.010,.006),k=.005,mirror=True,cut=True)
# prednje noge
d.tube([(.165,.43,.052,.036,.045,.045),(.150,.34,.062,.027,.036,.036),(.135,.265,.060,.021,.025,.025)],k=.03,up=(1,0,0),mirror=True,bones=["chest","armU#"],soft=.03)
d.tube([(.133,.270,.060,.020,.024,.025),(.143,.19,.058,.0165,.019,.019),(.152,.105,.057,.0155,.0165,.017),(.158,.05,.057,.0145,.016,.016)],k=.015,up=(1,0,0),mirror=True,bones=["armU#","armL#"],soft=.02)
d.tube([(.160,.045,.057,.0165,.017,.017),(.182,.022,.058,.022,.020,.019),(.205,.015,.058,.020,.014,.012)],k=.012,up=up,mirror=True,bones=["armL#","pawF#"],soft=.015)
# stražnje noge
d.tube([(-.215,.425,.040,.040,.060,.055),(-.200,.345,.058,.032,.052,.052),(-.170,.275,.060,.023,.032,.034)],k=.035,up=(1,0,0),mirror=True,bones=["hips","legU#"],soft=.03)
d.tube([(-.168,.280,.060,.022,.028,.030),(-.215,.205,.057,.018,.020,.022),(-.262,.142,.055,.0145,.016,.017)],k=.018,up=(1,0,0),mirror=True,bones=["legU#","legL#"],soft=.02)
d.tube([(-.265,.145,.055,.0145,.0165,.017),(-.262,.09,.055,.013,.0145,.0145),(-.255,.04,.055,.0145,.0155,.0155)],k=.012,up=(1,0,0),mirror=True,bones=["legL#","foot#"],soft=.015)
d.tube([(-.253,.040,.055,.0155,.016,.016),(-.232,.021,.056,.021,.019,.018),(-.208,.015,.056,.019,.013,.012)],k=.012,up=up,mirror=True,bones=["foot#"])
# uši: široke, viseće, priljubljene
d.tube([(.322,.688,.036,.022,.010,.008),(.322,.655,.057,.031,.0085,.0075),(.330,.605,.062,.034,.0075,.007),(.338,.560,.057,.026,.0065,.006),(.342,.535,.053,.014,.006,.005)],k=.008,up=(0,.25,1),mirror=True,bones=["head","ear#"],soft=.012)
# rep: pri dnu jak, prema vrhu tanji, blago savijen gore
d.tube([(-.255,.448,0,.024,.024,.024),(-.335,.452,0,.017,.017,.018),(-.425,.470,0,.0135,.0135,.014),(-.510,.512,0,.0105,.0105,.011),(-.570,.565,0,.0065,.0065,.007)],k=.025,up=up,bones=["hips","tail1","tail2","tail3"],soft=.03)
z("celjust").tube([(.360,.628,0,.026,.012,.014),(.41,.617,0,.0205,.0095,.011),(.455,.612,0,.0155,.008,.009),(.476,.611,0,.011,.007,.007)],k=.012,up=up,n=2.3,bones=["jaw"])
z("jezik").tube([(.385,.6265,0,.013,.0045,.003),(.43,.6215,0,.0145,.004,.003),(.468,.6195,0,.0125,.0035,.003)],k=.004,up=up,bones=["jaw"])
z("nos").tube([(.480,.640,0,.0145,.011,.010),(.492,.639,0,.0135,.010,.010)],k=.004,up=up,bones=["head"])
z("rubac").tube([(.246,.462,.058,.013,.010,.010),(.284,.436,.034,.014,.010,.010),(.299,.425,0,.015,.011,.011),(.284,.436,-.034,.014,.010,.010),(.246,.462,-.058,.013,.010,.010),(.204,.508,-.046,.012,.010,.010),(.184,.528,0,.012,.010,.010),(.204,.508,.046,.012,.010,.010),(.246,.462,.058,.013,.010,.010)],k=.004,up=(1,0,0),bones=["neck"]); z("rubac").tube([(.297,.432,0,.046,.008,.008),(.305,.395,0,.030,.007,.007),(.296,.352,0,.007,.006,.006)],k=.010,up=(1,0,0),bones=["neck","chest"],soft=.02)
bones={"hips":((-.19,.43,0),(-.02,.43,0)),"chest":((-.02,.43,0),(.18,.44,0)),"neck":((.19,.46,0),(.31,.625,0)),"head":((.312,.640,0),(.48,.635,0)),"jaw":((.355,.632,0),(.478,.612,0)),"tail1":((-.262,.45,0),(-.36,.457,0)),"tail2":((-.36,.457,0),(-.46,.485,0)),"tail3":((-.46,.485,0),(-.57,.565,0))}; par={"hips":None,"chest":"hips","neck":"chest","head":"neck","jaw":"head","tail1":"hips","tail2":"tail1","tail3":"tail2"}
for s,q in (("R",1),("L",-1)):
    for n,a,b,p in (("armU",(.165,.42,.052*q),(.135,.268,.060*q),"chest"),("armL",(.135,.268,.060*q),(.158,.052,.057*q),"armU"),("pawF",(.158,.050,.057*q),(.205,.015,.058*q),"armL"),("legU",(-.212,.415,.045*q),(-.168,.280,.060*q),"hips"),("legL",(-.168,.280,.060*q),(-.264,.145,.055*q),"legU"),("foot",(-.264,.145,.055*q),(-.252,.030,.055*q),"legL"),("ear",(.322,.682,.040*q),(.340,.545,.055*q),"head")): bones[n+s]=(a,b); par[n+s]=p if p in("hips","chest","head") else p+s
res=dict(dlaka=(.0048,9000),celjust=(.0036,500),jezik=(.0032,260),nos=(.0032,260),rubac=(.0036,900)); M=[]
W=hexc("#f3ece0"); O=hexc("#c4742c"); O2=hexc("#a55a1e"); K=hexc("#e2b9a2")
for n,cl in P.items():
    for m in cl.meta: m.setdefault("bones",["head"])
    cl.build(*res[n],None); v=cl.v; c=np.tile(W,(len(v),1)); ro=.72
    if n=="dlaka":
        a=np.abs(v[:,2]); no=noise(v*18,4)*.5+noise(v*45,7)*.25
        ear=smooth(.0,1,((v[:,0]>.285)&(v[:,0]<.385)).astype(float)*smooth(.040,.050,a)*(v[:,1]>.52)*(v[:,1]<.72))
        # narančasta na glavi s bijelom prugom po sredini
        gl=smooth(.55,.35,np.abs((v[:,0]-.345)/.075))*0+smooth(.012,.022,a+no*.008)*smooth(.625,.650,v[:,1]+no*.02)*smooth(.425,.395,v[:,0]+no*.03)*smooth(.285,.305,v[:,0])
        def mr(x,y,zz,r,s=1.): e=np.sqrt(((v[:,0]-x)/1.35)**2+((v[:,1]-y)/1.0)**2+((v[:,2]-zz))**2)+no*.030; return smooth(r,r*.80,e)*s
        body=np.maximum.reduce([mr(-.10,.475,.055,.068),mr(-.235,.475,-.01,.066),mr(.10,.475,-.070,.052),mr(-.16,.40,-.075,.036),mr(-.30,.455,0,.045)])
        o=np.clip(np.maximum.reduce([ear,gl,body]),0,1); c=mix(c,O,o); c=mix(c,O2,np.clip(ear*smooth(.60,.54,v[:,1]),0,1)*.6)
        # sitne pjege na nogama i njušci
        pj=smooth(.50,.62,noise(v*120,9))*smooth(.24,.12,v[:,1])*(1-o)*.55; c=mix(c,O,pj)
        nj=smooth(.44,.49,v[:,0]); c=mix(c,K,nj*.55); c=mix(c,hexc("#5b4336"),smooth(.012,.004,np.hypot(v[:,0]-.383,v[:,1]-.663))*(a>.02)*.6)
        c*=(.95+.08*noise(v*np.array([160,60,160]),3))[:,None]; ro=.70
    elif n=="celjust": c=mix(c,K,np.full(len(v),.45))
    elif n=="jezik": c=np.tile(hexc("#d9757a"),(len(v),1)); ro=.35
    elif n=="nos": c=np.tile(hexc("#2a1d1a"),(len(v),1)); ro=.28
    elif n=="rubac": c=np.tile(hexc("#ff5a1f"),(len(v),1))*(.92+.12*noise(v*90,2))[:,None]; ro=.85
    j,w=skin(cl,bones); M.append(dict(name=n,v=v,n=cl.n,f=cl.f,c=np.c_[c,np.full(len(v),ro)],j=j,w=w))
ao(M,40,.35)
for m in M: m["c"][:,:3]*=(.45+.55*m["ao"])[:,None]
hd=list(bones).index("head")
for sg in (1,-1):
    E=trimesh.creation.icosphere(2,1); r=np.array([.0078,.0082,.0062]); v=E.vertices*r+np.array([.3835,.6635,.0268*sg]); q=np.array([.72,.42,.55*sg]); q/=np.linalg.norm(q); cc=np.tile(hexc("#2b1608"),(len(v),1)); cc=mix(cc,np.ones(3),smooth(.93,.98,E.vertices@q))
    M.append(dict(name="oko"+("R" if sg>0 else "L"),v=v,n=E.vertices.copy(),f=E.faces,c=np.c_[cc,np.full(len(v),.08)],j=np.tile(np.array([[hd,0,0,0]],np.uint8),(len(v),1)),w=np.tile([[1.,0,0,0]],(len(v),1))))
print("dog",glb("../site/models/pas.glb",M,bones,par),sum(len(m["f"]) for m in M))
