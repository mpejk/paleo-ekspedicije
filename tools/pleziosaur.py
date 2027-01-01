"""Lubanja pleziosaura i jedan prst peraje za prizor Mary Anning: python pleziosaur.py -> ../site/models/pleziosaur.glb"""
from kosti_krajeva import *
def lubanja():
    """mala trokutasta lubanja odozgo: očne i sljepoočne duplje, zubi koji strše u stranu"""
    C=Clay(); C.tube([(-.46,0,0,.30,.13,.12),(-.22,.03,0,.33,.16,.13),(.06,.02,0,.27,.14,.12),(.30,-.01,0,.19,.10,.10),(.48,-.04,0,.12,.07,.08),(.56,-.05,0,.05,.04,.05)],k=.04,n=2.3)
    C.ball((.06,.14,.13),(.10,.12,.075),k=.03,cut=True,mirror=True); C.tube([(-.38,.12,.15,.075,.13,.13),(-.18,.14,.15,.065,.13,.13)],k=.03,cut=True,mirror=True); C.ball((.28,.10,.06),(.035,.06,.02),k=.01,cut=True,mirror=True); C.tube([(-.55,.02,0,.16,.10,.10),(-.48,.02,0,.10,.08,.08)],k=.03,cut=True)
    C.tube([(-.46,.14,0,.030,.05,.05),(-.20,.17,0,.030,.05,.05),(0,.14,0,.035,.04,.04)],k=.03); rs=np.random.RandomState(2)
    for x in np.linspace(-.02,.52,9): z=np.interp(x,[-.02,.3,.48,.56],[.27,.19,.12,.05]); C.tube([(x,-.05,z*.95,.020,.020,.020),(x+.01,-.06,z+.06,.014,.014,.014),(x+.03,-.05,z+.11+.03*rs.rand(),.004,.004,.004)],k=.006,up=(1,0,0),seg=5,mirror=True)
    return fin("lubanja_pleziosaura",C,.0098,8000,("#5f5348","#3a322b","#8d7d6a"),.55,disp=lambda p,n:.004*fbm(p*14,3,4))
if __name__=="__main__":
    M=[lubanja()]; M[0]["at"]=[0,0,0]; ao(M,24); M[0]["c"][:,:3]*=(.45+.55*M[0]["ao"])[:,None]; print(glb("../site/models/pleziosaur.glb",M))
