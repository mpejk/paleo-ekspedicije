"""Kralješci za usporedbu (poziv Joan Wiffen): python kraljesci.py -> ../site/models/kraljesci.glb
x je os tijela (naprijed = +x), najdulja strana oko 1. Svaki ima značajku po kojoj ga stručnjak prepozna."""
from kosti_krajeva import *
SIVA,SMED=("#8d8478","#5b534a","#c3b9a6"),("#8a6238","#4f351f","#c4a070")
def kutija(C,c,d,h,k=.008):
    d=np.array(d,float); d/=np.linalg.norm(d); a=np.cross(d,[0,1.,0]); a/=np.linalg.norm(a); m=np.array(c,float)+d*h[0]; C.tube([(*(m-a*h[1]),h[2],h[0],h[0]),(*(m+a*h[1]),h[2],h[0],h[0])],k=k,n=12,seg=2,up=d,cut=True)
def udub(C,x,d,ry,rz,k=.02):
    """plitka zdjelica u plohi: središte na x, dubina d, polumjeri gore i u stranu"""
    C.tube([(x,0,z*rz,max(.004,d*np.sqrt(1-z*z)),max(.01,ry*np.sqrt(1-z*z)),max(.01,ry*np.sqrt(1-z*z))) for z in (-.98,-.85,-.6,-.3,0,.3,.6,.85,.98)],k=k,cut=True)
def rep_teropoda(nm,c,slom=0):
    """dugačak i tanak u struku, ravnih ploha; prednji nastavci strše daleko naprijed"""
    C=Clay(); C.tube([(-.52,0,0,.215,.225,.225),(-.42,0,0,.21,.22,.22),(-.22,.01,0,.150,.160,.155),(0,.015,0,.128,.138,.132),(.22,.01,0,.150,.160,.155),(.42,0,0,.21,.22,.22),(.52,0,0,.215,.225,.225)],k=.012,n=2.2,seg=40)
    for q in (1,-1): kutija(C,(q*.53,-.05,0),(q,0,0),(.4,.24,.6),.012); udub(C,q*.53,.035,.175,.165)
    C.tube([(-.30,.20,0,.07,.09,.07),(0,.19,0,.075,.09,.08),(.30,.20,0,.075,.09,.07)],k=.05)
    C.tube([(.20,.24,.075,.045,.06,.06),(.48,.30,.095,.036,.046,.05),(.78,.36,.100,.026,.034,.036),(.90 if not slom else .84,.385,.098,.016,.018,.018)],k=.04,mirror=True)
    C.tube([(-.18,.26,0,.035,.09,.07),(-.38,.36,0,.028,.085,.05),(-.58,.42,0,.020,.05,.03)],k=.05); C.tube([(-.34,.27,.05,.03,.035,.035),(-.56,.27,.055,.022,.03,.03)],k=.03,mirror=True)
    C.tube([(.50,.155,0,.050,.045,.045),(0,.145,0,.045,.04,.04),(-.50,.155,0,.050,.045,.045)],k=.02,cut=True); C.tube([(-.35,-.02,.16,.03,.018,.018),(.35,-.02,.16,.03,.018,.018)],k=.04,mirror=True)
    return fin(nm,C,.0098,9000,c,disp=lambda p,n:.004*fbm(p*15,3,5)-.010*smooth(.35,.75,fbm(p*3.2,2,9)))
def riba():
    """kratak kao pješčani sat: s obje strane dubok lijevak"""
    C=Clay(); C.tube([(-.20,0,0,.46,.46,.46),(-.12,0,0,.44,.44,.44),(0,0,0,.385,.385,.385),(.12,0,0,.44,.44,.44),(.20,0,0,.46,.46,.46)],k=.012,seg=56)
    for q in (1,-1):
        kutija(C,(q*.19,0,0),(q,0,0),(.4,.7,.7),.012); udub(C,q*.20,.145,.40,.40,.012)
    for a in np.radians([20,62,118,160,200,242,298,340]): C.tube([(-.10,.455*np.sin(a),.455*np.cos(a),.05,.045,.045),(.10,.455*np.sin(a),.455*np.cos(a),.05,.045,.045)],k=.02,up=(0,np.sin(a),np.cos(a)),cut=True)
    return fin("riba",C,.0105,9000,SMED,disp=lambda p,n:.005*np.cos(np.hypot(p[:,1],p[:,2])*95)*smooth(.55,.85,np.abs(n[:,0]))+.004*fbm(p*15,3,5))
def krokodil():
    """sprijeda čašica, straga kugla; postrani nastavci dugi i plosnati, gore visok trn"""
    C=Clay(); C.tube([(-.34,0,0,.19,.19,.19),(-.20,0,0,.185,.185,.185),(0,0,0,.165,.165,.165),(.20,0,0,.20,.20,.20),(.34,0,0,.215,.215,.215)],k=.015,seg=44); C.ball((-.36,0,0),(.15,.165,.165),k=.02); C.ball((.44,0,0),(.19,.165,.165),k=.02,cut=True)
    C.tube([(-.20,.19,0,.11,.08,.07),(.18,.19,0,.12,.08,.07)],k=.05); C.tube([(-.13,.27,0,.030,.16,.06),(-.14,.45,0,.026,.15,.10),(-.15,.66,0,.024,.14,.05)],k=.04,up=(1,0,0))
    C.tube([(0,.13,.14,.16,.035,.035),(-.02,.12,.34,.13,.026,.026),(-.05,.10,.56,.07,.018,.018)],k=.05,up=(1,0,0),mirror=True) if 0 else C.tube([(0,.13,.12,.05,.15,.05),(-.02,.12,.34,.034,.12,.04),(-.06,.10,.58,.022,.07,.03)],k=.05,up=(1,0,0),mirror=True)
    C.tube([(.16,.27,.10,.045,.05,.05),(.34,.33,.13,.035,.045,.045)],k=.04,mirror=True); C.tube([(-.18,.26,.09,.045,.05,.05),(-.36,.28,.11,.035,.045,.045)],k=.04,mirror=True); C.tube([(.5,.165,0,.05,.045,.045),(-.5,.165,0,.05,.045,.045)],k=.02,cut=True)
    return fin("krokodil",C,.0100,9000,("#a08a66","#6d583a","#d8c7a2"),disp=lambda p,n:.004*fbm(p*15,3,5))
def pleziosaur():
    """širok i kratak, plohe gotovo ravne, a odozdo dvije rupice"""
    C=Clay(); C.tube([(-.19,0,0,.42,.33,.33),(-.12,0,0,.415,.325,.325),(0,0,0,.375,.295,.295),(.12,0,0,.415,.325,.325),(.19,0,0,.42,.33,.33)],k=.014,n=2.3,seg=56)
    for q in (1,-1): kutija(C,(q*.19,0,0),(q,0,0),(.4,.7,.7),.03); udub(C,q*.19,.03,.25,.33,.04)
    for z in (.085,-.085): C.tube([(0,-.36,z,.03,.045,.045),(0,-.24,z,.024,.036,.036)],k=.012,up=(1,0,0),cut=True)
    C.ball((0,-.05,.39),(.10,.085,.05),k=.03,cut=True,mirror=True); C.tube([(-.10,.33,.10,.05,.05,.05),(.10,.33,.10,.05,.05,.05)],k=.04,mirror=True); C.tube([(0,.38,.06,.05,.10,.10),(-.03,.52,0,.045,.11,.11),(-.08,.72,0,.022,.09,.05)],k=.05,up=(1,0,0),mirror=True); C.tube([(.3,.36,0,.055,.05,.05),(-.3,.36,0,.055,.05,.05)],k=.02,cut=True)
    return fin("pleziosaur",C,.0105,9000,("#6f6a66","#47433f","#9d968c"),disp=lambda p,n:.004*fbm(p*15,3,5))
if __name__=="__main__":
    M=[rep_teropoda("zagonetka",("#9a6a45","#5f3d28","#c79c6c"),1),rep_teropoda("teropod",SIVA),riba(),krokodil(),pleziosaur()]
    x=0
    for m in M: m["at"]=[round(x,3),0,0]; x+=1.4
    ao1(M,24)
    for m in M: m["c"][:,:3]*=(.40+.60*m["ao"])[:,None]
    print(glb("../site/models/kraljesci.glb",M),[(m["name"],len(m["f"])) for m in M])
