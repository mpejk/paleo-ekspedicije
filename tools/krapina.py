"""Nalazi za prizor u Krapini: python krapina.py -> ../site/models/krapina.glb (životinjske kosti i kameno oruđe)"""
from kosti_krajeva import *
import trimesh
def zub_nosoroga():
    """kutnjak nosoroga: široka kruna s naborima cakline i kratko korijenje"""
    C=Clay(); C.tube([(0,-.16,0,.28,.30,.30),(0,-.02,0,.34,.36,.36),(0,.10,0,.345,.365,.365),(0,.16,0,.33,.35,.35)],k=.03,n=4.2,up=(1,0,0),seg=24)
    a=np.array([1.,0,0]); C.tube([(-.6,.15+.5,0,.6,.5,.5),(.6,.15+.5,0,.6,.5,.5)],k=.02,n=12,seg=2,up=(0,1,0),cut=True)
    L=lambda P,r=.075: C.tube([(x,y,z,r,.16,.16) for x,y,z in P],k=.045,n=2.6)
    L([(-.33,.22,.20),(-.16,.27,.25),(.02,.24,.22),(.18,.27,.25),(.33,.22,.20)]); L([(.24,.24,.22),(.20,.25,.0),(.26,.22,-.26)]); L([(-.10,.24,.22),(-.14,.25,.0),(-.10,.22,-.26)])
    for x,z in ((.17,.18),(-.18,.18),(.17,-.18),(-.18,-.18)): C.tube([(x,-.10,z,.13,.13,.13),(x*1.1,-.34,z*1.1,.10,.10,.10),(x*1.15,-.56,z*1.1,.045,.045,.045)],k=.06,up=(1,0,0))
    def c(cl): v=cl.v; e=smooth(-.10,.0,v[:,1]); t=smooth(.355,.395,v[:,1])*.75; return mix(mix(col("#9a7a52","#6b4f33","#c0a378")(cl),col("#d9cbb0","#b59f7c","#efe6d2")(cl),e),hexc("#8a6a45"),t*smooth(-.2,.4,fbm(v*6,3,4)))
    return fin("zub_nosoroga",C,.0115,6000,c,.45,disp=lambda p,n:.004*fbm(p*13,3,3))
def zub_dabra():
    """sjekutić dabra: savijen, sprijeda narančasta caklina, na vrhu oštar kao dlijeto"""
    C=Clay(); A=np.radians(np.linspace(-20,118,15)); C.tube([(.60*np.cos(a),.60*np.sin(a),0,.085,.085,.085) for a in A],k=.01,n=3.2,up=(0,0,1),seg=40)
    a=A[-1]; p=np.array([.60*np.cos(a),.60*np.sin(a),0]); C.tube([(p[0]-.02,p[1]-.20,-.2,.10,.16,.16),(p[0]-.02,p[1]-.20,.2,.10,.16,.16)],k=.01,n=8,up=(.5,.86,0),cut=True)
    def c(cl): v=cl.v; r=np.hypot(v[:,0],v[:,1]); return mix(col("#d8c7a4","#b39a72","#efe3c8")(cl),mix(np.tile(hexc("#c9702c"),(len(v),1)),hexc("#8f4a1c"),smooth(-.2,.6,fbm(v*7,3,2))),smooth(.625,.645,r))
    return fin("zub_dabra",C,.0085,3600,c,.35)
def kost():
    """komad duge kosti slomljen na jednom kraju, s rupom za moždinu"""
    C=Clay(); C.tube([(-.60,.02,0,.10,.10,.10),(-.30,.0,0,.10,.095,.095),(.10,.0,0,.115,.105,.105),(.36,.02,0,.17,.14,.14),(.50,.03,0,.20,.16,.15)],k=.03,n=2.2); C.ball((.54,.03,.11),(.11,.13,.11),k=.05,mirror=True); C.tube([(.66,.05,0,.05,.05,.05),(.44,.10,0,.04,.05,.05)],k=.04,cut=True)
    C.tube([(-.72,.10,0,.055,.055,.055),(-.30,.0,0,.045,.045,.045)],k=.01,cut=True); C.tube([(-.70,.16,-.2,.06,.05,.05),(-.52,.13,.0,.06,.045,.045),(-.60,.06,.2,.06,.05,.05)],k=.01,cut=True)
    return fin("kost",C,.0095,5600,("#c0a071","#8a6a44","#e0cba2"),.6,disp=lambda p,n:.004*fbm(p*[6,16,16],3,3))
def kremen(nm,obris,deb,c,s):
    """odbojak: oštar rub, plohe od udaraca; svaki trokut ljuske ima svoju plohu"""
    rs=np.random.RandomState(s); P=[]
    for i,(x,z) in enumerate(obris):
        P.append((x,0,z)); P.append((x*.62+rs.randn()*.02,deb*(.8+.3*rs.rand()),z*.66+rs.randn()*.02)); P.append((x*.80,-deb*.35,z*.80))
    P.append((.02,deb*1.15,.0)); h=trimesh.Trimesh(*(lambda q:(q.vertices,q.faces))(trimesh.convex.convex_hull(np.array(P,float))),process=False)
    for _ in range(3): h=h.subdivide()
    v=h.triangles.reshape(-1,3); n=np.repeat(h.face_normals,3,0); f=np.arange(len(v)).reshape(-1,3); e=smooth(.10,.0,np.abs(v[:,1]))*.25
    q=np.round(n*3.3).astype(int); t=(np.sin(q[:,0]*12.9+q[:,1]*78.2+q[:,2]*37.7)*.5+.5); C=mix(np.tile(hexc(c[0]),(len(v),1)),hexc(c[1]),t*.75+.15*fbm(v*5,3,s)); C=mix(C,hexc(c[2]),e); o=(v.min(0)+v.max(0))/2; k=1/max(v.max(0)-v.min(0))
    return dict(name=nm,v=(v-o)*k,n=n,f=f,c=np.c_[C,np.full(len(v),.35)])
def strugalo(): return kremen("strugalo",[(-.48,-.10),(-.34,-.30),(0,-.36),(.34,-.28),(.50,-.04),(.40,.16),(.10,.26),(-.24,.24),(-.44,.10)],.13,("#7b7268","#4f4943","#b7ada0"),3)
def siljak(): return kremen("siljak",[(.58,.0),(.30,-.16),(-.02,-.25),(-.34,-.24),(-.46,-.06),(-.42,.16),(-.12,.25),(.24,.17)],.12,("#8a5f47","#5d3d2e","#c79f80"),5)
if __name__=="__main__":
    M=[zub_nosoroga(),zub_dabra(),kost(),strugalo(),siljak()]; x=0
    for m in M: m["at"]=[round(x,3),0,0]; x+=1.4
    ao1(M,24)
    for m in M: m["c"][:,:3]*=(.45+.55*m["ao"])[:,None]
    print(glb("../site/models/krapina.glb",M),[(m["name"],len(m["f"])) for m in M])
