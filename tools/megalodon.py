"""Otodus megalodon, built here at 16 m on a lamnid-like plan (slender 2025 view is discussed in the text)."""
from sculpt import *
B=Clay(); L=16.
sp=["s0","s1","s2","s3","s4","s5","s6"]
# snout x=0 .. tail base -14
B.tube([(-.02,.16,0,.12,.10,.10),(-.35,.16,0,.42,.34,.30),(-.9,.12,0,.80,.62,.60),(-1.8,.05,0,1.12,.92,.95),(-3.2,.0,0,1.42,1.22,1.32),(-5.0,.0,0,1.55,1.42,1.52),(-7.0,.06,0,1.42,1.32,1.40),(-9.0,.16,0,1.08,1.02,1.06),(-11.0,.27,0,.66,.66,.66),(-12.6,.36,0,.40,.34,.36),(-13.6,.42,0,.30,.22,.23)],k=.2,seg=70,part="trunk",bones=["head"]+sp,soft=.12,n=2.1)
# caudal keel
B.tube([(-12.0,.33,0,.62,.10,.10),(-13.2,.4,0,.68,.08,.08),(-14.0,.45,0,.3,.06,.06)],k=.12,part="trunk",bones=sp,soft=.1)
def fin(P,k=.12,mir=False,bones=None,up=(1,0,0),part="fin"): B.tube(P,k=k,mirror=mir,part=part,bones=bones,soft=.08,up=up,n=2.)
# rows: centre, thickness(half), chord forward, chord back
fin([(-6.4,1.15,0,.16,1.05,1.0),(-6.95,2.0,0,.10,.72,.62),(-7.55,2.85,0,.05,.40,.34),(-7.95,3.35,0,.02,.10,.12)],bones=["s2","s3"])          # dorsal
fin([(-11.2,.78,0,.05,.26,.24),(-11.5,1.12,0,.03,.12,.12)],k=.08,bones=["s5"]); fin([(-11.5,-.28,0,.05,.26,.24),(-11.85,-.62,0,.03,.12,.12)],k=.08,bones=["s5"])
fin([(-13.55,.55,0,.17,.62,.55),(-14.4,1.6,0,.11,.62,.46),(-15.25,2.75,0,.06,.36,.28),(-15.85,3.6,0,.02,.09,.10)],bones=["s6","tail"],k=.16)     # upper lobe
fin([(-13.55,.3,0,.17,.60,.52),(-14.25,-.65,0,.10,.52,.38),(-14.9,-1.65,0,.05,.26,.2),(-15.25,-2.2,0,.02,.07,.08)],bones=["s6","tail"],k=.16)    # lower lobe
fin([(-4.0,-.75,1.1,.20,.85,.80),(-4.6,-1.15,2.05,.13,.74,.58),(-5.5,-1.65,3.2,.07,.42,.32),(-6.2,-1.98,3.95,.02,.10,.10)],mir=True,bones=["s1","fin#"],k=.16)  # pectoral
fin([(-8.6,-.95,.62,.08,.40,.36),(-9.1,-1.22,1.05,.04,.18,.18)],mir=True,bones=["s3"],k=.1)
# gill slits
for i in range(5):
    x=-2.75-i*.23; w=np.interp(-x,[2.7,3.7],[1.33,1.46]); B.tube([(x-.02,.55,w*.90,.03,.022,.022),(x,.05,w*1.005,.04,.028,.028),(x+.03,-.5,w*.90,.03,.02,.02)],k=.035,cut=True,mirror=True,up=(1,0,0))
# mouth cavity, eye socket, nostril
B.tube([(-.76,-.38,0,.36,.12,.30),(-1.15,-.42,0,.60,.14,.36),(-1.7,-.46,0,.64,.12,.40),(-2.05,-.5,0,.45,.09,.3)],k=.06,cut=True,n=2.4)
B.ball((-1.12,.36,.86),(.09,.09,.06),k=.04,cut=True,mirror=True); B.ball((-.42,-.02,.36),(.06,.03,.05),k=.02,cut=True,mirror=True)
B.build(.034,17000,lambda p,n:.006*fbm(p*1.6,2,3))
J=Clay(); J.tube([(-2.3,-.58,0,1.0,.14,.36),(-1.75,-.56,0,.90,.12,.33),(-1.2,-.53,0,.72,.10,.27),(-.84,-.50,0,.48,.09,.19),(-.70,-.48,0,.26,.06,.12)],k=.08,n=2.4,part="jaw",bones=["jaw"]); J.tube([(-2.0,-.40,0,.62,.08,.14),(-1.4,-.40,0,.48,.08,.13),(-1.02,-.41,0,.27,.06,.09)],k=.04,cut=True); J.build(.026,2600)
T=Clay(); rs=np.random.RandomState(3)
def tooth(x,y,z,l,ang,dn,b):
    c,s=np.cos(ang),np.sin(ang); w=l*.44; T.tube([(x,y,z,.16*l,w,w),(x+.02*c,y+dn*l*.5,z+.02*s,.10*l,w*.62,w*.62),(x-.05*c,y+dn*l,z-.05*s,.008,.01,.01)],k=.004,up=(-s,0,c),seg=5,n=1.7,part="t",bones=[b])
for row,(rx,rz,yy,dn,b,cx,sc) in enumerate(((1.16,.62,-.40,-1,"head",-1.86,1.),(1.02,.56,-.50,1,"jaw",-1.86,.82))):
    for i,a in enumerate(np.linspace(-1.25,1.25,17)):
        x=cx+rx*np.cos(a); z=rz*np.sin(a)*1.05; l=sc*.21*(1-.42*(abs(a)/1.25)**2); tooth(x,yy+(-.05 if dn<0 else -.0)*(abs(a)),z,l,np.arctan2(z/rz**2,(x-cx)/rx**2),dn,b)
T.build(.0125,5200)
bones={"root":((-5,0,0),(-5.01,0,0)),"head":((-2.6,0,0),(0,.1,0)),"jaw":((-2.2,-.5,0),(-.75,-.55,0))}; par={"root":None,"head":"s0","jaw":"head"}
xs=[-2.6,-4.4,-6.2,-7.9,-9.5,-11.0,-12.4,-13.5]
for i in range(7): bones[f"s{i}"]=((xs[i],.0+.05*i,0),(xs[i+1],.05*(i+1),0)); par[f"s{i}"]="root" if i==0 else f"s{i-1}"
bones["tail"]=((-13.5,.42,0),(-15.6,.6,0)); par["tail"]="s6"
for s,q in (("R",1),("L",-1)): bones["fin"+s]=((-4.2,-.85,1.2*q),(-6.0,-1.9,3.8*q)); par["fin"+s]="s1"
bones={k:bones[k] for k in ["root","s0","head","jaw","s1","s2","s3","s4","s5","s6","tail","finR","finL"]}
def f(cl,name):
    p,n=cl.v,cl.n; gr=hexc("#4a5a63");dk=hexc("#27343c");wh=hexc("#d5dcd8")
    line=-.42-.05*p[:,0]*0+.20*fbm(p*[.9,.5,.9],3,4)+np.interp(-p[:,0],[0,1.5,4,9,13,16],[.28,.12,.0,.06,.35,.5])
    body=smooth(line-.07,line+.07,p[:,1]); fins=cl.tagw("part","fin",.05) if name=="koza" else 0
    c=mix(np.tile(wh,(len(p),1)),gr,body); c=mix(c,dk,smooth(.2,1,n[:,1])*body*.75)
    if name=="koza":
        side=np.abs(p[:,2])>1.2; under=smooth(.1,.6,-n[:,1])*fins*side; c=mix(c,gr,fins*(1-under)*.9*(p[:,1]>-2.6)); c=mix(c,wh,under); c=mix(c,dk,fins*smooth(3.3,3.8,np.abs(p[:,2]))*.8)
        mo=smooth(.03,.0,np.abs(p[:,1]+.45)-.13)*(p[:,0]>-2.1)*(p[:,0]<-.7)*(np.abs(p[:,2])<.72)*(smooth(.0,.35,-n[:,1])+(p[:,1]<-.33)*smooth(.2,.5,p[:,1]*0+np.clip(-(n[:,2]*np.sign(p[:,2])),0,1))); c=mix(c,hexc("#8e3f42"),np.clip(mo,0,1))
        sc=fbm(p*[.5,3,3],3,11); c=mix(c,wh,smooth(.62,.72,sc)*body*.35)
    if name=="celjust": c=mix(np.tile(wh,(len(p),1)),hexc("#8e3f42"),smooth(.25,.6,n[:,1]))
    if name=="zubi": c=np.tile(hexc("#ece7d8"),(len(p),1))
    c=c*(1+.10*fbm(p*2.2,3,6))[:,None]; j,w=skin(cl,bones); return dict(name=name,v=p,n=n,f=cl.f,c=np.c_[c,np.full(len(p),.45 if name!="zubi" else .25)],j=j,w=w)
M=[f(B,"koza"),f(J,"celjust"),f(T,"zubi")]; E=trimesh.creation.icosphere(2,.085)
for i,sg in enumerate((1,-1)): M.append(dict(name="oko"+"RL"[i],v=E.vertices+[-1.12,.36,.835*sg],n=E.vertices/.085,f=E.faces,c=np.tile([.006,.006,.008,.05],(len(E.vertices),1)),j=np.tile(np.array([[2,0,0,0]],np.uint8),(len(E.vertices),1)),w=np.tile([[1.,0,0,0]],(len(E.vertices),1))))
ao(M[:3])
for m in M[:3]: m["c"][:,:3]*=(.4+.6*m["ao"])[:,None]
print("meg tris",glb("../site/models/megalodon.glb",M,bones,par,True))
