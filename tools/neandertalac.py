"""Neandertalci iz Krapine: odrasli (muška i ženska kosa u istom modelu) i dijete. Kosti imaju ista imena kao lik igrača, pa dijele njegov hod.
python neandertalac.py   ->  ../site/models/neandertalac.glb, ../site/models/neandijete.glb"""
import sys
from sculpt import *
from ledeno import pramenovi
from glava_nean import glava,koza_boja,oko
up=(1,0,0)
def lik(ime,dijete=False):
    P={}; z=lambda n:P.setdefault(n,Clay())
    # tijelo: dijete je manje, a glava mu je u odnosu na tijelo veća
    s=.665 if dijete else 1.
    def t(P_): return [(x*s,y*s,zz*s,a*s,b*s,c*s) for x,y,zz,a,b,c in P_]
    tb=lambda c,r:(tuple(q*s for q in c),tuple(q*s for q in r))
    k=z("koza"); kk=lambda q:q*s
    k.tube(t([(0,1.24,0,.115,.085,.085),(-.005,1.32,0,.072,.065,.072),(.0,1.40,0,.064,.062,.070)]),k=.05*s,up=up,bones=["chest","head"],soft=.03)
    # ruke: snažne, kratke podlaktice
    k.tube(t([(0,1.235,.200,.056,.058,.060),(0,1.17,.222,.056,.060,.060),(-.005,1.03,.262,.046,.050,.050),(.0,.96,.275,.050,.050,.050),(.015,.87,.290,.040,.044,.044),(.03,.79,.300,.030,.034,.032)]),k=.035*s,up=up,mirror=True,bones=["chest","armU#","armL#"],soft=.025)
    k.tube(t([(.03,.785,.300,.022,.036,.034),(.042,.72,.306,.022,.044,.042),(.050,.66,.308,.018,.038,.036),(.052,.615,.304,.012,.026,.026)]),k=.02*s,up=up,mirror=True,bones=["armL#"]); k.tube(t([(.062,.755,.292,.016,.016,.016),(.098,.70,.284,.014,.014,.014)]),k=.015*s,mirror=True,bones=["armL#"])
    for i,(dx) in enumerate((-.026,-.008,.010,.028)): k.tube(t([(.052+dx,.655,.308,.0125,.013,.013),(.060+dx,.598,.301,.011,.011,.011),(.061+dx,.578,.299,.005,.006,.006)]),k=.006*s,mirror=True,bones=["armL#"])
    # glava u stvarnoj mjeri, malo uvećana da se lice vidi i izdaleka
    HS=(1.10 if not dijete else .98); H0=(1.372 if not dijete else .915)
    def TH(x,y,zz): return (x*HS+.006,H0+.052*HS+y*HS,zz*HS)
    TH.s=HS; glava(z,TH,dijete); HL=lambda v:np.c_[(v[:,0]-.006)/HS,(v[:,1]-H0-.052*HS)/HS,v[:,2]/HS]
    def g(L): return [(*TH(*q[:3]),*(a*HS for a in q[3:])) for q in L]
    gb=lambda c,r:(TH(*c),tuple(q*HS for q in r)); gs=HS
    # stopala od kože i nogavice vezane trakom
    o=z("obuca"); o.tube(t([(-.005,.40,.095,.062,.066,.070),(-.010,.27,.098,.058,.060,.068),(-.012,.14,.100,.050,.052,.056),(-.005,.07,.100,.052,.060,.056)]),k=.03*s,up=up,mirror=True,bones=["legL#","foot#"],soft=.03); o.tube(t([(-.055,.040,.100,.046,.040,.036),(.05,.045,.103,.052,.046,.038),(.13,.032,.106,.048,.036,.030)]),k=.04*s,mirror=True,n=2.3,bones=["foot#"])
    for y,r in ((.34,.072),(.24,.069),(.13,.060)): z("traka").tube(t([(r*np.cos(a)-.008,y+.010*np.sin(a*2),.098+r*.98*np.sin(a),.006,.006,.006) for a in np.linspace(0,2*np.pi,15)]),k=.003,mirror=True,bones=["legL#"])
    h=z("hlace"); h.tube(t([(0,.90,.085,.088,.095,.100),(.004,.70,.095,.082,.086,.088),(.002,.50,.095,.070,.074,.074),(-.004,.38,.095,.068,.072,.074)]),k=.04*s,up=up,mirror=True,bones=["hips","legU#","legL#"],soft=.03)
    # haljetak od štavljene kože, preko njega krzneni ogrtač na ramenima
    m=z("haljetak"); m.tube(t([(0,.66,0,.196,.150,.160),(0,.76,0,.184,.142,.152),(0,.86,0,.166,.130,.136),(0,.92,0,.156,.126,.126),(0,1.06,0,.172,.130,.126),(-.004,1.20,0,.182,.126,.126),(-.006,1.30,0,.130,.092,.100)]),k=.05*s,up=up,n=2.2,bones=["hips","chest"],soft=.05); m.tube(t([(0,1.285,.135,.078,.080,.082),(0,1.235,.190,.074,.076,.078),(-.002,1.145,.228,.068,.072,.072)]),k=.04*s,up=up,mirror=True,bones=["chest","armU#"],soft=.02); m.tube(t([(-.4,.55,0,.5,.115,.3),(.4,.55,0,.5,.115,.3)]),k=.006,cut=True)
    m.tube(t([(0,.88,.060,.096,.126,.128),(.002,.76,.082,.100,.126,.128),(.004,.66,.090,.102,.124,.124)]),k=.05*s,up=up,mirror=True,n=2.3,bones=["hips","legU#"],soft=.05)
    z("traka").tube(t([(.139*np.cos(a),.925+.006*np.sin(a*3),.170*np.sin(a),.010,.014,.014) for a in np.linspace(0,2*np.pi,25)]),k=.004,bones=["hips","chest"])
    q=z("ogrtac"); q.tube(t([(-.010,1.12,0,.220,.150,.160),(-.008,1.22,0,.214,.140,.150),(-.006,1.305,0,.150,.108,.118),(-.006,1.35,0,.098,.088,.098)]),k=.05*s,up=up,n=2.2,bones=["chest"],soft=.03); q.tube(t([(0,1.10,0,.16,.20,.20),(0,1.02,0,.24,.20,.20)]),k=.02,up=up,n=4,cut=True)
    # kosa i brada: podloga od gline, a preko nje pramenovi
    def kapa(n,dno): z(n).tube(g([(-.046,dno,0,.084,.020,.080),(-.026,.110,0,.098,.080,.120),(-.028,.155,0,.095,.088,.116),(-.040,.186,0,.072,.066,.090)]),k=.03*gs,up=up,bones=["head"]); z(n).tube(g([(.172,-.03,0,.13,.085,.085),(.160,.128,0,.13,.088,.088)]),k=.012,up=up,n=3,cut=True); z(n).ball(*gb((.006,.066,.098),(.026,.038,.026)),k=.01,cut=True,mirror=True)
    VL=["kosaM","kosaZ"] if not dijete else ["kosaD"]
    for n in VL: kapa(n,.010)
    if not dijete: b_=z("brada"); b_.tube(g([(.004,.052,-.084,.008,.010,.010),(.018,.010,-.068,.014,.018,.014),(.050,-.022,-.040,.018,.022,.018),(.070,-.030,0,.020,.022,.020),(.050,-.022,.040,.018,.022,.018),(.018,.010,.068,.014,.018,.014),(.004,.052,.084,.008,.010,.010)]),k=.02,bones=["head"])
    bones={"hips":((0,.86*s,0),(0,1.0*s,0)),"chest":((0,1.02*s,0),(0,1.30*s,0)),"head":((0,H0-.02,0),(0,H0+.26*HS,0))}; par={"hips":None,"chest":"hips","head":"chest"}
    for S_,q_ in (("R",1),("L",-1)):
        for n,a,c,pr in (("armU",(0,1.27,.175*q_),(0,.97,.272*q_),"chest"),("armL",(0,.97,.272*q_),(.045,.66,.306*q_),"armU"),("legU",(0,.85,.090*q_),(.004,.47,.095*q_),"hips"),("legL",(.004,.47,.095*q_),(-.008,.09,.100*q_),"legU"),("foot",(-.008,.09,.100*q_),(.14,.02,.105*q_),"legL")): bones[n+S_]=(tuple(np.array(a)*s),tuple(np.array(c)*s)); par[n+S_]=pr if pr in("hips","chest") else pr+S_
    RES=dict(koza=(.0066*s**.5,4200),glava=(.0044*HS,6500),usne=(.0022,420),kapci=(.0022,420),obrve=(.0024,260),hlace=(.0085*s,1300),obuca=(.0075*s,1700),haljetak=(.0085*s,2400),ogrtac=(.0095*s,1700),traka=(.0042,900),kosaM=(.0066,1500),kosaZ=(.0066,1500),kosaD=(.006,1500),brada=(.005,700)); M=[]
    nabor=lambda p,n:(.0035*np.sin(p[:,1]*60/s+p[:,0]*26+5*noise(p*12/s,2))*smooth(.1,.9,np.abs(noise(p*8/s,5))+.3))*s
    for n,cl in P.items():
        for mm in cl.meta: mm.setdefault("bones",["head"]); mm["soft"]=.004 if n=="traka" and len(mm["bones"])==1 else mm.get("soft",.03)*s
        cl.build(*RES[n],nabor if n in("hlace","haljetak","obuca") else ((lambda p,n_:.006*np.sin(np.arctan2(p[:,2],p[:,0]+.03)*22)) if n.startswith("kosa") else None)); v=cl.v; c=np.ones((len(v),3)); ro=.8
        if n in("koza","glava","kapci"): c=koza_boja(HL(v),n); ro=.55
        elif n=="usne": c=np.tile(hexc("#94513f"),(len(v),1)); ro=.5
        elif n=="obrve": c=np.tile(hexc("#3d2819"),(len(v),1)); ro=.9
        elif n in("hlace","haljetak"): c=mix(np.tile(hexc("#8e6a45"),(len(v),1)),hexc("#6b4c30"),smooth(-.2,.5,fbm(v*7/s,3,3))*.8); c=mix(c,hexc("#b08a5f"),smooth(.3,.7,fbm(v*[18,5,18],2,9))*.4); c=mix(c,hexc("#4d3521"),smooth(.05,.0,v[:,1]/s-.66+.02*noise(v*40,3))*.7 if n=="haljetak" else 0*v[:,0]); ro=.85
        elif n=="obuca": c=mix(np.tile(hexc("#6b4a2f"),(len(v),1)),hexc("#4b321f"),smooth(-.2,.5,fbm(v*9/s,3,6))*.9); ro=.85
        elif n=="traka": c=np.tile(hexc("#3f2c1c"),(len(v),1))
        elif n=="ogrtac": c=mix(np.tile(hexc("#5a3e28"),(len(v),1)),hexc("#7c5a3b"),smooth(-.2,.5,fbm(v*6,3,8))*.8); ro=.9
        elif n.startswith("kosa") or n=="brada": bo={"kosaM":"#4b3222","kosaZ":"#6d3f22","kosaD":"#7a4a28","brada":"#4b3222"}[n]; c=mix(np.tile(hexc(bo),(len(v),1)),hexc(bo)*.6,smooth(-.2,.5,fbm(v*[30,8,30],3,8))*.8); ro=.75
        j,w=skin(cl,bones); M.append(dict(name=n,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,np.full(len(c),ro)],j=j,w=w))
    TIJ=[q for q in M if not q["name"].startswith("kosa") and q["name"]!="brada"]; ao(TIJ,48,.5)
    for q in M:
        if "ao" not in q: L=[dict(q)]+[dict(x) for x in TIJ]; ao(L,40,.5); q["ao"]=L[0]["ao"]
    for q in M: q["c"][:,:3]*=(.42+.58*q["ao"])[:,None]; q.pop("ao")
    # pramenovi: krzno na ogrtaču, kosa, brada
    D={q["name"]:q for q in M}; N=[]
    def pr(n,cilj,kom,**kw): a=pramenovi({k_:D[n][k_] for k_ in("v","n","f","c","j","w")},kom,**kw); a["name"]=n; N.append((n,a))
    Y=lambda v:HL(v)[:,1]-.118
    pr("ogrtac",0,1100 if not dijete else 750,duljina=lambda v,n:np.full(len(v),.055*s**.6),sirina=lambda P_:np.full(len(P_),.021*s**.5),smjer=(0,-1,0),dize=.28,sj=3)
    lice=lambda v:smooth(.040,-.005,HL(v)[:,0])
    for n in VL: pr(n,0,950 if n!="kosaZ" else 1000,duljina=(lambda v,n_,q=n:gs*((.085 if q!="kosaZ" else .15)*lice(v)*smooth(.13,.02,Y(v))+.040)*(.75+.25*lice(v))),sirina=lambda P_:np.full(len(P_),.017*gs),smjer=(.10,-1.,0),dize=.10,sj=5,uv=4,ton=.35)
    if not dijete: pr("brada",0,620,duljina=lambda v,n_:.020+.045*smooth(.012,-.030,HL(v)[:,1]),sirina=lambda P_:np.full(len(P_),.011),smjer=(.10,-1.,0),dize=.08,sj=6,uv=3,ton=.35)
    for n,a in N: q=D[n]; i=M.index(q); M[i]=merge([q,a],n); D[n]=M[i]
    hd=list(bones).index("head")
    for sg in (1,-1): E0=oko(TH,sg,2); M.append(dict(name="oci"+("R" if sg>0 else "L"),**E0,j=np.tile(np.array([[hd,0,0,0]],np.uint8),(len(E0["v"]),1)),w=np.tile([[1.,0,0,0]],(len(E0["v"]),1))))
    print(ime,glb(f"../site/models/{ime}.glb",M,bones,par),sum(len(q["f"]) for q in M))
if __name__=="__main__": lik("neandertalac"); lik("neandijete",True)
