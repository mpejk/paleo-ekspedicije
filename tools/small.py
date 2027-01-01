"""Sitni nalazi: dvanaest predmeta koje pronalazi terenski pas i ronilac. Oblik prema opisima u literaturi, veličina prirodna (upisana u podaci.js)."""
from sculpt import *
from nature import solid
import shapely.geometry as sg, shapely.ops as so
A=np.array; M=[]
def F(n,cl,h,t,col,r=.8,d=None): m=solid(n,cl,h,t,col,r,d); M.append(m); print(n,len(m["f"])); return m
def ploca(W,D,H): C=Clay(); C.tube([(-W/2,0,0,D/2,H,H),(W/2,0,0,D/2,H,H)],k=.01,n=7,seg=2); return C
def kutija(C,c,d,h,k=.008):
    """izreži kutijom: c središte plohe, d smjer prema van, h poluširine (duž d, okomito 1, okomito 2)"""
    d=A(d,float); d/=np.linalg.norm(d); a=np.cross(d,[0,1.,0]) if abs(d[1])<.9 else A([1.,0,0]); a/=np.linalg.norm(a); m=A(c,float)+d*h[0]; b=np.cross(a,d); C.tube([(*(m-a*h[1]),h[2],h[0],h[0]),(*(m+a*h[1]),h[2],h[0],h[0])],k=k,n=12,seg=2,up=d,cut=True)
def rub(p,n,s): return smooth(.75,.35,np.abs(n[:,1]))*(.045*fbm(p*[3.2,2,3.2],3,s)-.012*np.clip(np.cos(p[:,1]*70+3*fbm(p*2,2,s)),0,1))
# --- stromatolit: tanki, valoviti slojevi koje su gradile cijanobakterije
def lam(v): return v[:,1]-.055*np.cos(v[:,0]*8.5+.6)*np.cos(v[:,2]*7)*smooth(-.35,.15,v[:,1])-.03*fbm(v*[4,1,4],3,2)
C=Clay(); C.tube([(-.42,-.02,0,.25,.27,.24),(-.05,.0,.02,.28,.32,.26),(.40,-.02,-.01,.23,.25,.24)],k=.05,n=4.5,seg=8)
F("stromatolit",C,.0095,11000,lambda c:mix(mix(np.tile(hexc("#d2c6a8"),(len(c.v),1)),hexc("#7c6a4c"),smooth(.1,.8,np.sin(lam(c.v)*118))),hexc("#a9855a"),smooth(.2,.8,fbm(c.v*3,3,5))*.35),.88,lambda p,n:.0085*np.sin(lam(p)*118)*smooth(.95,.6,np.abs(n[:,1]))+.018*fbm(p*4,3,7))
# --- pukotine od sušenja
r=np.random.RandomState(4); S=np.c_[r.uniform(-.62,.62,46),r.uniform(-.48,.48,46)]
for _ in range(3):
    g=np.c_[r.uniform(-.62,.62,4000),r.uniform(-.48,.48,4000)]; i=((g[:,None]-S[None])**2).sum(2).argmin(1); S=A([g[i==k].mean(0) if (i==k).any() else S[k] for k in range(len(S))])
S=np.r_[S,A([[x,z] for x in (-.9,.9) for z in (-.5,-.17,.17,.5)])]
def puk(p):
    q=p[:,[0,2]]+.022*np.c_[fbm(p*9,2,3),fbm(p*9,2,4)]; d=np.sqrt(((q[:,None]-S[None])**2).sum(2)); s=np.sort(d,1); return s[:,1]-s[:,0]
F("pukotine",ploca(1.0,.74,.055),.0085,12000,lambda c:mix(mix(np.tile(hexc("#d8ccb0"),(len(c.v),1)),hexc("#b9a98a"),smooth(-.2,.6,fbm(c.v*5,3,3))),hexc("#6f5b41"),smooth(.040,.014,puk(c.v))*smooth(.3,.8,c.n[:,1]+.35)),.92,lambda p,n:rub(p,n,3)+smooth(.7,.95,n[:,1])*(-.030*smooth(.045,.008,puk(p))-.010*smooth(.02,.16,puk(p))+.006*fbm(p*12,2,1)))
# --- riplovi: strmija strana pokazuje kamo je tekla voda
def rip(p): u=(p[:,0]+.035*np.sin(p[:,2]*7+1)+.02*fbm(p*3,2,6))/.125; f=u%1; return np.where(f<.70,f/.70,(1-f)/.30)
F("riplovi",ploca(1.0,.72,.055),.0085,9000,lambda c:mix(mix(np.tile(hexc("#cbb98f"),(len(c.v),1)),hexc("#8f7b57"),smooth(.55,.0,rip(c.v))*.75),hexc("#e2d6b6"),smooth(.7,1,rip(c.v))*.6),.93,lambda p,n:rub(p,n,9)+smooth(.7,.95,n[:,1])*.034*(smooth(0,1,rip(p))-.4))
# --- sjajna ljuska ribe Lepisosteus: debeo romb s klinom na jednom kraju
C=Clay(); C.tube([(-.46,0,-.06,.03,.05,.05),(-.18,0,-.03,.20,.062,.055),(.04,0,.02,.235,.066,.055),(.28,0,.05,.12,.058,.05),(.45,0,.07,.02,.04,.04)],k=.02,n=3.2,seg=26); C.tube([(-.34,-.01,-.13,.06,.045,.045),(-.52,-.015,-.19,.025,.03,.03)],k=.03)
F("riblja_ljuska",C,.0095,3600,lambda c:mix(mix(np.tile(hexc("#3b2a1c"),(len(c.v),1)),hexc("#8a5f33"),smooth(-.2,.7,fbm(c.v*4,3,3))),hexc("#b89a70"),smooth(.1,-.4,c.n[:,1])),lambda c:np.where(c.n[:,1]>.35,.12,.75),lambda p,n:smooth(.5,.9,n[:,1])*.004*np.sin(np.hypot(p[:,0],p[:,2])*55))
# --- zub raže Myledaphus: šesterokutna kruna s borama, korijen podijeljen žlijebom
C=Clay(); C.tube([(0,.02,0,.31,.31,.31),(0,.17,0,.36,.36,.36),(0,.30,0,.36,.36,.36)],k=.02,n=2,up=(1,0,0)); C.tube([(-.02,-.30,.13,.085,.20,.20),(-.01,.02,.12,.10,.22,.22)],k=.02,up=(1,0,0),mirror=True)
for i in range(6): a=i*np.pi/3; kutija(C,(np.cos(a)*.285,.2,np.sin(a)*.285),(np.cos(a),-.10,np.sin(a)),(.3,.5,.32),.012)
kutija(C,(0,.215,0),(0,1,0),(.4,.8,.8),.05)
F("zub_raze",C,.0095,5600,lambda c:mix(mix(np.tile(hexc("#4a3524"),(len(c.v),1)),hexc("#20160f"),smooth(-.1,.7,fbm(c.v*5,3,4))),hexc("#a78a62"),smooth(.04,-.06,c.v[:,1])),lambda c:np.where(c.v[:,1]>.03,.18,.8),lambda p,n:.009*np.cos(p[:,0]*58+1.6*np.sin(p[:,2]*7))*smooth(.6,.95,n[:,1])+smooth(.03,.08,p[:,1])*.008*np.cos(np.arctan2(p[:,2],p[:,0])*54)*smooth(.6,.2,np.abs(n[:,1])))
# --- kralježak champsosaura: valjak ravnih ploha, na vrhu udubljenje za živčani luk u obliku pješčanog sata
C=Clay(); C.tube([(-.50,0,0,.27,.27,.26),(-.30,0,0,.262,.262,.252),(-.15,0,0,.215,.215,.205),(0,0,0,.20,.20,.19),(.15,0,0,.215,.215,.205),(.30,0,0,.262,.262,.252),(.50,0,0,.27,.27,.26)],k=.01,n=2.2,seg=30); C.tube([(-.08,-.02,.20,.075,.06,.07),(-.08,.0,.30,.055,.05,.055)],k=.03,mirror=True)
for q in (1,-1): kutija(C,(q*.31,0,0),(q,0,0),(.4,.5,.5),.012)
C.tube([(-.36,.265,0,.125,.06,.06),(-.12,.232,0,.050,.045,.045),(0,.225,0,.030,.040,.040),(.12,.232,0,.050,.045,.045),(.36,.265,0,.125,.06,.06)],k=.012,cut=True,n=2.6)
F("kraljezak_champsosaura",C,.0095,5600,lambda c:mix(mix(np.tile(hexc("#8a6238"),(len(c.v),1)),hexc("#4f351f"),smooth(-.3,.6,fbm(c.v*4,3,3))),hexc("#c4a070"),smooth(.88,.98,np.abs(c.n[:,0]))*.5),.6,lambda p,n:-.014*smooth(.9,.98,np.abs(n[:,0]))*smooth(.20,.03,np.hypot(p[:,1],p[:,2]))+.004*np.cos(np.hypot(p[:,1],p[:,2])*120)*smooth(.9,.98,np.abs(n[:,0]))*.5+.004*fbm(p*18,2,5))
# --- listovi na glinenjaku: ploča + list iz pravih obrisa
def ravno(poly,y0,h,col,ro,tex=.0):
    """tanka prizma iz shapely obrisa (rupe ostaju rupe)"""
    ps=list(poly.geoms) if poly.geom_type!="Polygon" else [poly]; V=[];N=[];C=[];Fc=[];o=0
    for q in ps:
        if q.area<1e-5: continue
        t=trimesh.creation.extrude_polygon(q.simplify(.0012),h); v,n,f=t.triangles.reshape(-1,3),np.repeat(t.face_normals,3,0),np.arange(len(t.faces)*3).reshape(-1,3)
        k=n[:,2]>-.5; g=k.reshape(-1,3).all(1); f=f[g]; v2=np.c_[v[:,0],v[:,2]+y0,-v[:,1]]; n2=np.c_[n[:,0],n[:,2],-n[:,1]]; c=np.tile(hexc(col),(len(v),1))*(1+.30*fbm(v2*9,3,4)+tex*fbm(v2*40,2,8))[:,None]
        V.append(v2);N.append(n2);C.append(np.c_[np.clip(c,0,1),np.full(len(v),ro)]);Fc.append(f+o);o+=len(v)
    return np.concatenate(V),np.concatenate(N),np.concatenate(C),np.concatenate(Fc)
def spoji(ime,m,L):
    V=[m["v"]];N=[m["n"]];C=[m["c"]];Fc=[m["f"]];o=len(m["v"])
    for v,n,c,f in L: V.append(v);N.append(n);C.append(c);Fc.append(f+o);o+=len(v)
    m.update(v=np.concatenate(V),n=np.concatenate(N),c=np.concatenate(C),f=np.concatenate(Fc)); print(ime,len(m["f"])); return m
def obris(l,w,vrh=.18,p=.85):
    t=np.linspace(0,1,60); q=w*np.sin(np.pi*np.clip(t/(1-vrh*.35),0,1)**p)**.85+.004; q=np.where(t>1-vrh,np.minimum(q,w*.42*(1-t)/vrh+.004),q); return sg.Polygon(np.r_[np.c_[t*l,q],np.c_[t[::-1]*l,-q[::-1]]]).buffer(0)
def crta(P,w0,w1):
    P=A(P,float); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); S=np.c_[-T[:,1],T[:,0]]; w=np.linspace(w0,w1,len(P))[:,None]; return sg.Polygon(np.r_[P+S*w,(P-S*w)[::-1]]).buffer(0)
def zile(l,w,n=9,k=.45):
    L=[crta(np.c_[np.linspace(-.10,l*.985,12),np.zeros(12)],.0105,.0025)]
    for i in range(n):
        x0=l*(.07+.80*i/n)
        for s in (1,-1): u=np.linspace(0,1,9); L.append(crta(np.c_[x0+s*.006+u*w*k*2.2,s*(w*1.25*u**.92)+0*u],.0052,.0018))
    return so.unary_union(L)
glina=lambda c:mix(np.tile(hexc("#a79c88"),(len(c.v),1)),hexc("#7d7364"),smooth(-.2,.6,fbm(c.v*4,3,3)))
P0=F("list_grickan",ploca(1.18,.78,.05),.014,3600,glina,.93,lambda p,n:rub(p,n,5)+.003*fbm(p*10,2,2)*smooth(.7,.95,n[:,1]))
rr=np.random.RandomState(8); L=obris(.98,.25); Bt=[sg.Point(x,y).buffer(q,16) for x,y,q in ((.22,.235,.055),(.27,.255,.05),(.62,-.225,.06),(.67,-.20,.045),(.74,.16,.042),(.40,-.10,.030),(.47,.105,.024),(.44,.13,.022),(.56,.05,.017),(.30,-.045,.016),(.63,-.07,.020),(.18,.075,.018),(.36,.06,.013))]; Z=so.unary_union(Bt); L0=L.difference(Z); ring=L0.intersection(Z.buffer(.011)); ob=lambda g:__import__("shapely.affinity",fromlist=["x"]).translate(__import__("shapely.affinity",fromlist=["x"]).rotate(g,8,origin=(0,0)),-.47,-.05)
yT=.052
spoji("list_grickan",P0,[ravno(ob(L0),yT,.004,"#4a3521",.62,.25),ravno(ob(zile(.98,.25).intersection(L0.union(sg.box(-.2,-.02,.02,.02)))),yT,.009,"#2a1b10",.55),ravno(ob(ring),yT,.0075,"#1c120b",.5)])
# mahunarka: neparno perasti list
P1=F("list_mahunarke",ploca(1.22,.86,.05),.014,3600,glina,.93,lambda p,n:rub(p,n,13)+.003*fbm(p*10,2,6)*smooth(.7,.95,n[:,1]))
af=__import__("shapely.affinity",fromlist=["x"]); G=[];Zl=[]
for i in range(5):
    x=-.38+.17*i
    for s in (1,-1): sc=.30+.03*np.sin(i*1.1+1); q=obris(sc,.066,.12,.95); zz=zile(sc,.066,6,.5).intersection(q.union(sg.box(-.05,-.006,.02,.006))); f=lambda g:af.translate(af.rotate(g,s*(62-i*4),origin=(0,0)),x+.02*s,s*.022); G.append(f(q)); Zl.append(f(zz))
q=obris(.27,.07,.12,.95); G.append(af.translate(q,.36,0)); Zl.append(af.translate(zile(.27,.07,6,.5).intersection(q),.36,0)); Zl.append(crta(np.c_[np.linspace(-.56,.40,14),.008*np.sin(np.linspace(0,5,14))],.011,.006)); okv=sg.box(-.58,-.40,.62,.40)
spoji("list_mahunarke",P1,[ravno(so.unary_union(G).intersection(okv),yT,.004,"#54402a",.62,.25),ravno(so.unary_union(Zl).intersection(okv),yT,.009,"#2c1d11",.55)])
# --- ugljen: sjajne i mutne pruge
C=Clay(); C.tube([(-.40,0,0,.29,.25,.23),(.40,0,0,.29,.25,.23)],k=.02,n=8,seg=2)
for c,d,h in (((.30,.10,.12),(1,.18,.45),(.4,.6,.6)),((-.34,0,-.1),(-1,.1,-.3),(.4,.6,.6)),((-.28,.05,.22),(-.55,.1,1),(.4,.6,.6)),((.2,.05,-.24),(.45,.05,-1),(.4,.6,.6)),((.05,.175,0),(.10,1,.08),(.4,.8,.8)),((.40,.03,.0),(.8,1,.1),(.3,.6,.6)),((-.30,.10,.2),(-.7,1,.5),(.3,.4,.4)),((0,-.2,0),(.05,-1,.1),(.4,.8,.8))): kutija(C,c,d,h,.006)
br=lambda y:smooth(.15,.45,np.sin(y*46+2*np.sin(y*17)))
F("ugljen",C,.0105,5600,lambda c:mix(np.tile(hexc("#0d0d10"),(len(c.v),1)),hexc("#2b2a2b"),1-br(c.v[:,1]+.02*fbm(c.v*3,2,2))),lambda c:np.where(br(c.v[:,1]+.02*fbm(c.v*3,2,2))>.5,.16,.8),lambda p,n:.010*fbm(p*7,3,4)-.004*(1-br(p[:,1]+.02*fbm(p*3,2,2)))*smooth(.8,.4,np.abs(n[:,1])))
# --- bubnjište kita (tympanic bulla): kao velika puževa kućica s prorezom
C=Clay(); C.tube([(-.37,-.02,-.03,.10,.11,.10),(-.25,.0,-.05,.19,.18,.17),(.0,.02,-.06,.225,.215,.19),(.22,.02,-.05,.20,.20,.17),(.36,.0,-.02,.11,.12,.10)],k=.03,n=2.1,seg=22)
C.tube([(-.33,.02,.10,.055,.13,.10),(-.16,.05,.20,.050,.20,.15),(.04,.07,.225,.048,.225,.17),(.20,.08,.20,.050,.22,.15),(.33,.03,.11,.06,.14,.10)],k=.05,up=(0,1,-.35),n=2.3,seg=20); C.tube([(.10,.27,.19,.035,.04,.05),(.145,.325,.13,.03,.03,.04)],k=.03)
C.tube([(-.31,.17,.045,.030,.11,.11),(-.12,.22,.075,.055,.17,.17),(.08,.24,.08,.060,.18,.18),(.28,.19,.05,.035,.12,.12)],k=.03,cut=True)
for x in (-.17,-.04,.09,.21): C.tube([(x,.27,-.12,.012,.045,.045),(x+.02,.20,-.27,.010,.035,.035)],k=.03,cut=True)
F("usna_kost",C,.0105,6200,lambda c:mix(mix(np.tile(hexc("#6a5d4e"),(len(c.v),1)),hexc("#352e28"),smooth(-.3,.5,fbm(c.v*3,4,3))),hexc("#a8967a"),smooth(.3,.9,fbm(c.v*7,3,6))*.6),.42,lambda p,n:.010*fbm(p*5,3,3)+.004*fbm(p*20,2,5))
# --- zub megalodonova pretka: isti trokut, ali s malim bočnim šiljcima
T=Clay(); T.tube([(0,-.90,0,.02,.02,.02),(0,-.55,0,.09,.16,.16),(0,-.2,0,.14,.30,.30),(0,.08,0,.17,.41,.41),(0,.24,0,.165,.45,.45)],k=.04,up=(1,0,0),n=1.6,seg=34); T.tube([(-.46,.36,0,.15,.17,.18),(-.2,.42,0,.19,.17,.19),(0,.36,0,.19,.13,.19),(.2,.42,0,.19,.17,.19),(.46,.36,0,.15,.17,.18)],k=.06)
for q in (1,-1): T.tube([(q*.53,.40,0,.11,.15,.18),(q*.48,.60,0,.085,.09,.09)],k=.07,up=(1,0,0)); T.tube([(q*.545,-.035,0,.014,.016,.016),(q*.530,.075,0,.050,.050,.050),(q*.515,.20,0,.085,.095,.095)],k=.03,up=(1,0,0),n=1.7,seg=12)
for i in range(30):
    y=-.86+i*.034; w=np.interp(y,[-.90,-.55,-.2,.08,.24],[.02,.16,.30,.41,.45])
    for q in (1,-1): T.tube([(q*(w-.010),y,0,.018,.015,.015),(q*(w+.006),y,0,.011,.010,.010)],k=.006,seg=2)
def tp(c):
    v=c.v; en=mix(np.tile(hexc("#7a8078"),(len(v),1)),hexc("#3c4341"),smooth(-.2,.8,fbm(v*[9,1.6,9],3,3))*.6); en=mix(en,hexc("#b08e5a"),smooth(.2,.8,fbm(v*3,3,8))*.5); rt=mix(np.tile(hexc("#8a714e"),(len(v),1)),hexc("#4a3b26"),smooth(-.2,.7,fbm(v*7,4,4))); ln=.17-.20*np.exp(-(v[:,0]/.26)**2); return mix(mix(en,hexc("#211f1b"),smooth(ln-.08,ln-.04,v[:,1])),rt,smooth(ln,ln+.03,v[:,1]))
F("zub_chubutensis",T,.0115,8000,tp,lambda c:np.where(c.v[:,1]<.05,.18,.75))
# --- rebro kita s tri ožiljka u razmaku od 6 cm (cijeli je komad dug oko 24 cm)
C=Clay(); t=np.linspace(-.55,.55,12); y=-.32*(t/.55)**2*.55; C.tube([(a,b+.10,0,.082+.006*np.sin(a*5),.115,.105) for a,b in zip(t,y)],k=.01,n=2.3,seg=36)
O=A([(-.262,.075),(0,.150),(.262,.075)])
def oz(p): d=np.hypot((p[:,None,0]-O[None,:,0])/1.0,(p[:,None,1]-O[None,:,1])/.8); return d.min(1)*np.where(p[:,2]>0,1,9)+np.where(p[:,2]>0,0,1)
F("rebro_ugriz",C,.0095,7000,lambda c:mix(mix(mix(np.tile(hexc("#8b7a60"),(len(c.v),1)),hexc("#5a4c3a"),smooth(-.3,.6,fbm(c.v*[3,9,9],3,3))),hexc("#c9b68f"),smooth(.115,.075,oz(c.v))),hexc("#4a3b2b"),smooth(.030,.014,oz(c.v))*.8),.7,lambda p,n:.024*smooth(.110,.045,oz(p))-.026*smooth(.032,.010,oz(p))+(.010*np.abs(fbm(p*26,2,9)))*smooth(.30,.12,oz(p))+.004*np.cos(np.arctan2(p[:,2],p[:,1])*30+p[:,0]*3)+smooth(.50,.55,np.abs(p[:,0]))*.018*fbm(p*14,2,4))
ao1(M,32)
for m in M: m["c"][:,:3]*=(.42+.58*m["ao"])[:,None]
for i,e in enumerate(("istra","hellcreek","cerrejon","more")): print(e,glb(f"../site/models/sitno-{e}.glb",M[i*3:i*3+3]))
