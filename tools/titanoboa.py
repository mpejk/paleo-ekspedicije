"""Titanoboa cerrejonensis: ~12.8 m boid. Straight rest pose along -x; bones bend it."""
from sculpt import *
L=12.8; N=44
B=Clay(); X=lambda t:-t*L
def R(t): return np.interp(t,[0,.03,.06,.12,.25,.45,.62,.78,.9,.97,1],[.115,.115,.13,.19,.285,.335,.31,.225,.12,.05,.012])
rows=[(X(t),0,0,R(t)*1.04,R(t)*.98,R(t)*.86) for t in np.linspace(.02,1,60)]
bn=[f"s{i}" for i in range(N)]
B.tube(rows,k=.05,seg=240,part="body",bones=bn,soft=.03,n=2.25)
# head: flat, broad behind the eyes, squared snout
B.tube([(-.42,.0,0,.13,.115,.10),(-.18,.012,0,.165,.105,.055),(.02,.012,0,.185,.10,.05),(.2,.008,0,.15,.085,.045),(.36,.0,0,.115,.07,.04),(.45,-.008,0,.08,.045,.03)],k=.07,n=2.5,part="head",bones=["head"],soft=.03)
B.tube([(.06,.085,.115,.03,.028,.04),(.17,.09,.10,.032,.026,.04),(.28,.066,.075,.02,.018,.03)],k=.035,mirror=True,part="head",bones=["head"])
B.ball((.165,.07,.125),(.024,.022,.02),k=.01,cut=True,mirror=True); B.ball((.40,.03,.062),(.012,.01,.01),k=.006,cut=True,mirror=True)
B.build(.0135,15000,lambda p,n:.004*fbm(p*[6,9,9],2,3))
J=Clay(); J.tube([(-.16,-.05,0,.165,.03,.05),(.02,-.055,0,.172,.028,.05),(.2,-.052,0,.135,.024,.042),(.36,-.048,0,.10,.02,.034),(.435,-.044,0,.065,.014,.022)],k=.02,n=2.5,part="jaw",bones=["jaw"]); J.build(.007,1500)
T=Clay()
for i,x in enumerate(np.linspace(.02,.42,11)):
    w=np.interp(x,[0,.2,.36,.44],[.155,.12,.09,.05]); l=.034 if x>.25 else .024
    T.tube([(x,-.03,w,.006,.006,.006),(x-.004,-.03-l*.6,w,.0045,.005,.005),(x-.018,-.03-l,w*.97,.001,.001,.001)],k=.001,up=(1,0,0),seg=4,mirror=True,bones=["head"],part="t"); T.tube([(x-.01,-.045,w*.9,.005,.005,.005),(x-.028,-.045+l*.7,w*.88,.001,.001,.001)],k=.001,up=(1,0,0),seg=3,mirror=True,bones=["jaw"],part="t")
T.build(.0032,1800)
bones={"root":((0,0,0),(-.01,0,0))}; par={"root":None}
bones["head"]=((-.25,0,0),(.42,0,0)); par["head"]="root"; bones["jaw"]=((-.17,-.04,0),(.42,-.045,0)); par["jaw"]="head"
for i in range(N): bones[f"s{i}"]=((X(.02+i*.98/N),0,0),(X(.02+(i+1)*.98/N),0,0)); par[f"s{i}"]="root"
def paint(p,n,jaw=False):
    ol=hexc("#5d5326");dk=hexc("#17150e");be=hexc("#cdb877");tn=hexc("#94742f")
    a=np.arctan2(np.abs(p[:,2]),p[:,1])          # 0 = back, pi = belly
    c=np.tile(ol,(len(p),1)); c=mix(c,tn,smooth(.7,1.6,a)); c=mix(c,be,smooth(2.0,2.55,a))
    if not jaw:
        s=-p[:,0]; per=.62; ph=(s/per)%1-.5; idx=np.floor(s/per); j=.12*noise(np.c_[idx*3.1,idx*0,idx*0],2)
        blot=((ph+j)*per/.21)**2+(a/.95)**2; b=smooth(1.25,.9,blot)*(s>.5); c=mix(c,dk,b); c=mix(c,ol*1.25,smooth(.32,.2,blot)*(s>.5)*.55)
        ph2=((s/per+.5)%1-.5); eye=np.sqrt((ph2*per/.17)**2+((a-1.72)/.36)**2); c=mix(c,dk,smooth(1.15,.95,eye)*(s>.5)); c=mix(c,be,smooth(.62,.48,eye)*(s>.5)*.9)
        h=smooth(-.3,-.1,p[:,0]); st=smooth(.035,.02,np.abs(p[:,1]-(.055-.02*np.abs(p[:,0]-.17))))*smooth(.09,.13,np.abs(p[:,2])+.03*(p[:,0]>.2))*h*(p[:,0]<.17); c=mix(c,dk,st*.85); c=mix(c,tn,h*.35)
    return c*(1+.12*fbm(p*9,2,4))[:,None]
def fin(cl,name):
    p,n=cl.v,cl.n; c=paint(p,n,name!="koza") if name!="zubi" else np.tile(hexc("#e6dcc0"),(len(p),1)); r=np.full(len(p),.42 if name!="zubi" else .25)
    if name=="koza": m=smooth(.35,.8,-n[:,1])*(p[:,0]>-.14)*(np.abs(p[:,2])<.15); c=mix(c,hexc("#c98f86"),m)
    if name=="celjust": m=smooth(.4,.8,n[:,1]); c=mix(np.tile(hexc("#cdb877"),(len(p),1)),hexc("#c98f86"),m)
    j,w=skin(cl,bones); return dict(name=name,v=p,n=n,f=cl.f,c=np.c_[c,r],j=j,w=w)
M=[fin(B,"koza"),fin(J,"celjust"),fin(T,"zubi")]; E=trimesh.creation.icosphere(2,.021)
for i,sg in enumerate((1,-1)):
    v=E.vertices+[.165,.071,.115*sg]; d=E.vertices/.021; q=np.array([.35,.15,.92*sg]);q/=np.linalg.norm(q); l=d@q; c=mix(np.tile(hexc("#a9741c"),(len(v),1)),hexc("#050505"),smooth(.13,.08,np.abs(d[:,0]-.35*l))*(l>.5)); M.append(dict(name="oko"+"RL"[i],v=v,n=d,f=E.faces,c=np.c_[c,np.full(len(v),.06)],j=np.tile(np.array([[1,0,0,0]],np.uint8),(len(v),1)),w=np.tile([[1.,0,0,0]],(len(v),1))))
ao(M[:3])
for m in M[:3]: m["c"][:,:3]*=(.45+.55*m["ao"])[:,None]
print("boa tris",glb("../site/models/titanoboa.glb",M,bones,par,True))
