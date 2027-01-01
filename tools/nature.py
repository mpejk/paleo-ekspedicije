"""Plants, rocks, fossils, camp props. Vertex colour alpha = wind sway for plants, roughness for the rest."""
from sculpt import *
import sys
R=np.random.RandomState
class Leafy:
    def __init__(s,seed=1): s.V=[];s.N=[];s.C=[];s.F=[];s.k=0;s.r=R(seed)
    def add(s,v,n,c,f): v=np.asarray(v,float); s.V.append(v);s.N.append(np.broadcast_to(n,v.shape));s.C.append(np.broadcast_to(c,(len(v),4)));s.F.append(np.asarray(f)+s.k);s.k+=len(v)
    def strip(s,P,W,side,n,c0,c1,sway=(0,1)):
        """ribbon along P with half-widths W; side: lateral dirs"""
        P=np.asarray(P,float);m=len(P);side=np.broadcast_to(side,P.shape); v=np.empty((2*m,3)); v[0::2]=P-side*np.asarray(W)[:,None]; v[1::2]=P+side*np.asarray(W)[:,None]; t=np.repeat(np.linspace(0,1,m),2)[:,None]; c=np.c_[c0*(1-t)+c1*t,sway[0]*(1-t)+sway[1]*t]; f=[]
        for i in range(m-1): a=2*i; f+=[[a,a+1,a+2],[a+1,a+3,a+2]]
        s.add(v,np.repeat(np.broadcast_to(n,P.shape),2,0),c,f)
    def frond(s,o,az,l,rise,droop,w,cols,pin=12,tilt=.25,sway=1.):
        u=np.linspace(0,1,7); d=np.array([np.cos(az),0,np.sin(az)]); o=np.array(o,float); P=o+d*(l*u)[:,None]*1.0; P[:,1]+=rise*u-droop*u**2; T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); S=np.cross(T,[0,1.,0]); S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9; N=np.cross(S,T); a,b=[hexc(x) for x in cols]; s.strip(P,.012*l*(1-u*.7),S,N,a*.6,a,(0,sway))
        for q in np.linspace(.1,.99,pin):
            p=np.array([np.interp(q,u,P[:,i]) for i in range(3)]); t=np.array([np.interp(q,u,T[:,i]) for i in range(3)]); si=np.array([np.interp(q,u,S[:,i]) for i in range(3)]); n=np.cross(si,t); wl=w*np.sin(np.pi*(q*.86+.10))**.7
            for sg in (1,-1):
                dr=si*sg+t*.45+n*tilt*.4-np.array([0,.12,0]); dr/=np.linalg.norm(dr); e=p+dr*wl; bw=l/pin*.34; m=(p+e)/2+n*wl*.05; c=a*(1-q)+b*q; c=c*(.85+.3*s.r.rand()); g=n*.8+np.array([0,.5,0]); g/=np.linalg.norm(g); s.add([p-t*bw*.6,m-t*bw,e,m+t*bw,p+t*bw*.6],g,np.c_[np.array([c*.7,c,c*1.15,c,c*.7]),np.array([q,q,q*1.1,q,q])*sway*.8],[[0,1,4],[1,3,4],[1,2,3]])
    def trunk(s,P,rad,col,sides=7,rough=0.,seed=1):
        P=np.asarray(P,float); m=len(P); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); A=np.cross(T,[.31,.1,.94]); A/=np.linalg.norm(A,axis=1,keepdims=True); B=np.cross(T,A); a=np.linspace(0,2*np.pi,sides,endpoint=False); v=[];n=[]
        for i in range(m): d=np.cos(a)[:,None]*A[i]+np.sin(a)[:,None]*B[i]; v.append(P[i]+d*rad[i]);n.append(d)
        v=np.concatenate(v);n=np.concatenate(n); c=hexc(col)*(1+.35*fbm(v*[7,2.2,7]/max(rad[0]*4,.2),3,seed))[:,None]; f=[]
        for i in range(m-1):
            for j in range(sides): k=(j+1)%sides; f+=[[i*sides+j,(i+1)*sides+j,i*sides+k],[i*sides+k,(i+1)*sides+j,(i+1)*sides+k]]
        s.add(v,n,np.c_[c,np.repeat(np.linspace(0,.18,m),sides)],f)
    def tuft(s,c,rad,n,size,cols,squash=.7,shape="leaf",sway=.7,lit=.5):
        c=np.array(c,float); rad=np.broadcast_to(rad,3); a,b=[hexc(x) for x in cols]
        if lit>0 and min(rad)>.16:   # dark inner volume so crowns read as solid
            I=trimesh.creation.icosphere(1 if max(rad)>.5 else 0,1.); q=I.vertices*(1+.32*noise(I.vertices*2.1+c*3,3))[:,None]; q[:,1]=np.maximum(q[:,1],-.45); hh=smooth(-.5,1,I.vertices[:,1]); s.add(c+q*rad*.86,I.vertices*.9+A([0,.3,0]),np.c_[(a[None]*.55*(1-hh)[:,None]+(a*.45+b*.45)[None]*hh[:,None]),np.full(len(q),sway*.6)],I.faces)
        d=s.r.normal(size=(n,3)); d/=np.linalg.norm(d,axis=1,keepdims=True); d[:,1]=np.where(d[:,1]<-.35,-d[:,1],d[:,1]); rr=(.72+.28*s.r.rand(n))[:,None]; p=c+d*rad*rr
        for i in range(n):
            u=s.r.normal(size=3); u-=d[i]*(u@d[i])*.8; u/=np.linalg.norm(u); w=np.cross(d[i],u); w/=np.linalg.norm(w)+1e-9; z=size*(.7+.6*s.r.rand()); h=.5+.5*d[i][1]; col=(a*(1-h)+b*h)*(.8+.4*s.r.rand())
            if shape=="leaf": v=[p[i]-u*z*.5,p[i]+w*z*.32,p[i]+u*z*.6,p[i]-w*z*.32]; f=[[0,1,2],[0,2,3]]
            else: 
                g=d[i]*.7+u*.5+np.array([0,.25,0]); g/=np.linalg.norm(g); w=np.cross(g,s.r.normal(size=3)); w/=np.linalg.norm(w)+1e-9; v=[p[i]-w*z*.10,p[i]+w*z*.10,p[i]+g*z]; f=[[0,1,2]]
            nn=d[i]*1.+np.array([0,.35,0]); s.add(v,nn/np.linalg.norm(nn),np.c_[np.array([col*.62]+[col]*(len(v)-1)),np.full(len(v),sway)],f)
    def mesh(s,name): return dict(name=name,v=np.concatenate(s.V),n=np.concatenate(s.N).copy(),c=np.concatenate(s.C),f=np.concatenate(s.F).astype(int))
A=np.array
def fern(seed=1,l=.75,n=9): L=Leafy(seed); [L.frond((0,.03,0),k*2*np.pi/n+L.r.rand()*.5,l*(.8+.4*L.r.rand()),l*(.75+.3*L.r.rand()),l*(.75+.3*L.r.rand()),l*.24,("#2f5a24","#7fae45"),11) for k in range(n)]; return L.mesh("paprat")
def cycad(seed=2):
    L=Leafy(seed); L.trunk([(0,0,0),(.02,.3,0),(.0,.62,.02)],[.2,.19,.15],"#5a4630",9); 
    for k in range(17): L.frond((0,.6,0),k*2.399,1.25*(.8+.3*L.r.rand()),1.0-.045*k+.2*L.r.rand(),.9+.03*k,.19,("#2c5128","#6f9a48"),17,.5)
    return L.mesh("cikas")
def treefern(seed=3):
    L=Leafy(seed); L.trunk([(0,0,0),(.08,1.3,.03),(.05,2.6,.08),(.12,3.7,.05)],[.17,.12,.10,.11],"#3f2f20",8)
    for k in range(15): L.frond((.12,3.68,.05),k*2.399,1.75*(.8+.3*L.r.rand()),.85-.05*k+.2*L.r.rand(),1.05+.05*k,.40,("#2a5a2a","#7db04c"),14)
    return L.mesh("drvolika_paprat")
def araucaria(seed=4):
    L=Leafy(seed); H=13; L.trunk([(0,0,0),(.05,4,.05),(0,9,.1),(0,H,.1)],[.42,.30,.17,.04],"#5b4c3e",9)
    for i,y in enumerate(np.linspace(5.6,H-.2,11)):
        q=(H-y)/(H-5.4); rl=.5+2.9*q**.75; m=6 if q>.25 else 4
        for k in range(m):
            a=k*2*np.pi/m+i*.55+L.r.rand()*.3; e=A([np.cos(a)*rl,y-.25*rl*.35+.35,np.sin(a)*rl+.1]); L.trunk([(0,y,.1),((e[0])*.5,y-.05,e[2]*.5),e],[.06,.045,.02],"#4a3d31",4); 
            for t in (.45,.72,.98): L.tuft([e[0]*t,y+(e[1]-y)*t+.08,e[2]*t+.1*(1-t)],[.34*(.6+q*.6)+.14,.24,.34*(.6+q*.6)+.14],15,.42,("#23452a","#5f8a48"),shape="needle",sway=.35)
    L.tuft([0,H,.1],[.3,.4,.3],22,.4,("#23452a","#6a9450"),shape="needle",sway=.4); return L.mesh("araukarija")
def scrub_conifer(seed=5):
    L=Leafy(seed)
    for k in range(5):
        a=k*1.256+L.r.rand()*.4; h=1.6+1.3*L.r.rand(); e=A([np.cos(a)*.75,h,np.sin(a)*.75]); L.trunk([(0,0,0),e*[.45,.5,.45],e],[.09,.06,.025],"#6a5644",5); L.tuft(e,[.5,.55,.5],64,.36,("#3d5a3a","#90a765"),shape="needle",sway=.4); L.tuft(e*[.6,.68,.6],[.45,.4,.45],40,.34,("#35502f","#7d975a"),shape="needle",sway=.3)
    return L.mesh("grm_cetinjas")
def pine(seed=6):
    L=Leafy(seed); L.trunk([(0,0,0),(.35,1.8,.1),(.45,3.6,.0),(.9,5.6,.15)],[.24,.19,.14,.07],"#7a5a44",8)
    for x,y,z,r in ((.9,6.2,.1,1.3),(2.1,5.7,.7,1.05),(-.3,5.5,-.8,1.1),(.4,5.3,1.4,1.0),(1.6,5.2,-1.1,1.05),(-.7,4.7,.6,.85),(1.1,6.9,-.2,.9)): L.trunk([(.55,4.2,.05),((x+.55)/2,(y+4.0)/2,z/2),(x,y-.25,z)],[.075,.055,.03],"#6e523f",4); L.tuft([x,y,z],[r,r*.52,r],int(125*r),.52,("#2f5535","#7da35a"),shape="needle",sway=.4)
    return L.mesh("bor")
def bush(seed=7,cols=("#34522f","#86a05a"),nm="makija"):
    L=Leafy(seed)
    for k in range(5): a=k*1.3; c=A([np.cos(a)*.42,.38+.22*L.r.rand(),np.sin(a)*.42])*(1 if k else [0,1.5,0]); L.tuft(c,[.48,.40,.48],74,.17,cols,sway=.35)
    m=L.mesh(nm); m["v"][:,1]-=m["v"][:,1].min()+.15; return m   # grm stoji na tlu
def grass(seed=8,cols=("#8b8a4a","#cfc27a"),h=.42,nm="trava",n=26):
    L=Leafy(seed); a,b=[hexc(x) for x in cols]
    for i in range(n): t=L.r.rand()*6.28; r=.16*np.sqrt(L.r.rand()); d=A([np.cos(t),0,np.sin(t)]); hh=h*(.6+.6*L.r.rand()); o=d*r; P=[o,o+d*hh*.12+[0,hh*.55,0],o+d*hh*.42+[0,hh*.95,0]]; L.strip(P,[.009,.007,.001],np.cross(d,[0,1.,0]),A([0,1.,0]),a,b*(.8+.4*L.r.rand()),(0,1))
    return L.mesh(nm)
def palm(seed=9):
    L=Leafy(seed); L.trunk([(0,0,0),(.25,2.2,.1),(.35,4.6,.0),(.3,6.6,-.1)],[.2,.15,.13,.12],"#6a5a45",8)
    for k in range(16): L.frond((.3,6.55,-.1),k*2.399,2.5*(.85+.3*L.r.rand()),1.35-.11*k+.3*L.r.rand(),1.6+.06*k,.52,("#2f6a2c","#8fbb4e"),19,-.6)
    return L.mesh("palma")
def jungle_tree(seed=10):
    L=Leafy(seed); H=13
    L.trunk([(0,0,0),(.1,.9,.0),(.15,4,.1),(0,8.5,.2),(.2,H-2.4,.2)],[.75,.5,.4,.33,.2],"#6d5d49",10)
    for k in range(5): a=k*1.256+.3; d=A([np.cos(a),0,np.sin(a)]); L.strip([d*1.7+[0,.02,0],d*1.1+[0,.55,0],d*.55+[0,1.6,0],d*.3+[0,2.8,0]],[.09,.08,.07,.03],np.cross(d,[0,1.,0]),d*.2+A([0,.6,0])+np.cross(d,[0,1.,0])*.7,hexc("#4d4133"),hexc("#6d5d49"),(0,0))
    for x,y,z,r in ((0,H,0,2.3),(2.3,H-1.2,.9,1.8),(-2.2,H-1.0,.6,1.9),(.4,H-1.5,-2.2,1.8),(-.9,H-1.8,2.3,1.7),(1.7,H-.4,-1.5,1.5)): L.trunk([(.1,H-4.6,.2),((x)/2,H-3.0,z/2),(x,y-.6,z)],[.16,.11,.05],"#6d5d49",5); L.tuft([x,y,z],[r,r*.6,r],int(74*r),.62,("#1f4a22","#6fa03c"),sway=.3)
    for k in range(6): a=L.r.rand()*6.28; x,z=np.cos(a)*1.9,np.sin(a)*1.9; L.strip([(x,H-1.6,z),(x*.95,H-5,z*.95),(x*1.1,H-8-2*L.r.rand(),z*1.1)],[.025,.02,.012],A([1.,0,0]),A([0,.3,1.]),hexc("#3f4a24"),hexc("#5f7a34"),(.1,.9))
    return L.mesh("prasumsko_stablo")
def bigleaf(seed=11):
    L=Leafy(seed)
    for k in range(9):
        a=k*2.399; d=A([np.cos(a),0,np.sin(a)]); h=.55+.6*L.r.rand(); o=d*.06; e=d*(.3+.25*L.r.rand())+A([0,h,0]); L.strip([o,(o+e)/2+A([0,.08,0]),e],[.014,.012,.01],np.cross(d,[0,1.,0]),d,hexc("#3b5a26"),hexc("#5c8a36"),(0,.7)); l=.55+.2*L.r.rand(); u=np.linspace(0,1,6); P=e+d*(l*u)[:,None]+A([0,1.,0])*(.10*u-.42*u**2)[:,None]*l*1.4; sd=np.cross(d,[0,1.,0]); W=l*.36*np.sin(np.pi*(u*.80+.2))**.75; 
        for sg in (1,-1): L.strip(P+sd*sg*(W*.5)[:,None]+A([0,1.,0])*(W*.18)[:,None],W*.5,sd*sg*.96+A([0,.28,0]),A([0,1.,0])-sd*sg*.3,hexc("#2a6326"),hexc("#86b84a"),(.7,1.1))
    return L.mesh("velelist")
def cypress(seed=12):
    L=Leafy(seed); H=15; L.trunk([(0,0,0),(0,1.2,0),(.05,6,.05),(0,11,0),(0,H,0)],[.85,.48,.33,.18,.04],"#6b4f3a",10)
    for i,y in enumerate(np.linspace(4.5,H-.3,15)):
        q=(H-y)/(H-4); rl=.35+2.2*q**.8
        for k in range(5): a=k*1.256+i*1.1; e=A([np.cos(a)*rl,y+.35,np.sin(a)*rl]); L.trunk([(0,y,0),e],[.05,.015],"#5a4433",4); [L.tuft([e[0]*t,y+.35*t-.05,e[2]*t],[.42*(.5+q*.6),.2,.42*(.5+q*.6)],13,.40,("#2d5a2f","#7fae52"),shape="needle",sway=.35) for t in (.5,.95)]
    return L.mesh("mocvarni_cempres")
def seagrass(seed=13): return grass(seed,("#2d5a35","#7fa35a"),.8,"morska_trava",20)
def kelp(seed=14):
    L=Leafy(seed)
    for k in range(5): a=k*1.3; d=A([np.cos(a),0,np.sin(a)]); u=np.linspace(0,1,9); P=d*(.12+.25*u)[:,None]+A([0,1.,0])*(2.2*(.7+.5*L.r.rand())*u)[:,None]+np.cross(d,[0,1.,0])*(.13*np.sin(u*7+k))[:,None]; L.strip(P,.075*np.sin(np.pi*(u*.85+.1)),np.cross(d,[0,1.,0]),d*.5+A([0,.5,0]),hexc("#5a5a22"),hexc("#a59a3c"),(0,1.2))
    return L.mesh("alge")
def solid(name,cl,h,tr,col,rough=.9,disp=None):
    cl.build(h,tr,disp); c=col(cl) if callable(col) else np.tile(hexc(col),(len(cl.v),1)); return dict(name=name,v=cl.v,n=cl.n,f=cl.f,c=np.c_[c,np.broadcast_to(rough(cl) if callable(rough) else rough,(len(c),))])
def chisel(p,n,q,i):
    r=R(i*7+1); u=p/q; out=np.zeros(len(p)); L=np.linalg.norm(p,axis=1)
    for _ in range(11):
        d=r.normal(size=3); d/=np.linalg.norm(d); s=.62+.16*r.rand(); ov=np.clip(u@d-s,0,None); out=np.maximum(out,ov/np.clip(np.abs(n@d),.45,1)*q.min()*1.15)
    b=np.floor(p[:,1]/.13); return -out-.018*np.clip(1-np.abs(((p[:,1]/.13)%1)-.5)*7,0,1)*(np.abs(n[:,1])<.75)+.022*fbm(p*6,3,i)
def rocks():
    M=[]
    def lime(cl): v,n=cl.v,cl.n; c=mix(np.tile(hexc("#cfcbbd"),(len(v),1)),hexc("#8f8b7e"),smooth(-.1,.7,fbm(v*2.6,4,3))); c=mix(c,hexc("#efece2"),smooth(.4,.95,n[:,1])*.6); c=mix(c,hexc("#4c4a42"),smooth(.35,.75,fbm(v*5+3,3,9))*.45); return mix(c,hexc("#b07a42"),smooth(.45,.8,fbm(v*3+7,3,4))*.35)
    for i,(rx,ry,rz) in enumerate(((.62,.42,.5),(.5,.55,.45),(.95,.22,.7),(.35,.25,.32))):
        C=Clay(); r=R(i+3); C.ball((0,0,0),(rx,ry,rz),k=.1)
        for _ in range(5): d=r.normal(size=3); d/=np.linalg.norm(d); C.ball(d*[rx,ry,rz]*.7,(rx*.45,ry*.45,rz*.45),k=.08)
        M.append(solid(f"kamen{i}",C,.03,700 if i<3 else 260,lime,.92,lambda p,n,i=i,q=A((rx,ry,rz)):chisel(p,n,q,i)))
    ao(M,32); 
    for m in M: m["c"][:,:3]*=(.5+.5*m["ao"])[:,None]
    return M
def trilo(x,z,e):
    a=np.abs(z); W=np.interp(x,[-.46,-.38,-.28,-.14,.02,.16,.24],[.02,.045,.062,.080,.094,.10,.105]); h=.055*np.sqrt(np.clip(e/.16,0,1))
    ax=smooth(W*1.12,W*.55,a)*.052; th=smooth(-.27,-.24,x)*smooth(.195,.165,x); py=smooth(-.22,-.26,x)
    fur=-.018*smooth(.012,.0,np.abs(a-W*1.08))*(x<.2)
    rib=.013*np.clip(np.cos((x+a*.16*(a>W))*2*np.pi/.041),-.55,1)*th+.007*np.cos((x+a*.55)*2*np.pi/.034)*py*smooth(.0,.03,e)
    gl=.060*np.clip(1-((x-.315)/.125)**2-(a/.098)**2,0,1)**.5*(x>.16); eye=.048*np.clip(1-((x-.285)/.055)**2-((a-.155)/.034)**2,0,1)**.5
    return h+ax*(x<.20)+fur+rib+gl+eye-.016*smooth(.018,.0,np.abs(x-.185))
def relief(name,half,f,cols,ro,n=150):
    """top relief over a symmetric outline (half: x,z>=0 points), flat-ish belly"""
    from scipy.spatial import cKDTree; import mapbox_earcut
    H=A(half,float); H=H[np.argsort(-H[:,0])]; xs=np.linspace(H[-1,0],H[0,0],n); zs=np.interp(xs[::-1],H[::-1][np.argsort(H[::-1][:,0]),0],H[::-1][np.argsort(H[::-1][:,0]),1])[::-1]
    zs=np.interp(xs,np.sort(H[:,0]),H[np.argsort(H[:,0]),1]); zs=np.maximum(zs,1e-3); m=int(n*.62); u=np.linspace(-1,1,m); X=np.repeat(xs[:,None],m,1); Z=zs[:,None]*u[None]
    B=np.r_[np.c_[xs,zs],np.c_[xs,-zs]]; e=cKDTree(B).query(np.c_[X.ravel(),Z.ravel()])[0].reshape(X.shape); Y=f(X,Z,e); V=np.stack([X,Y,Z],-1).reshape(-1,3); V2=np.stack([X,-.018*np.sqrt(np.clip(e/.05,0,1)),Z],-1).reshape(-1,3); I=np.arange(n*m).reshape(n,m); q=np.stack([I[:-1,:-1],I[:-1,1:],I[1:,:-1],I[1:,1:]],-1).reshape(-1,4); F=np.r_[q[:,[0,1,2]],q[:,[1,3,2]]]; k=n*m; V=np.r_[V,V2]; F=np.r_[F,F[:,::-1]+k]
    import fast_simplification as fs; t=trimesh.Trimesh(V,F,process=True); vv,ff=fs.simplify(t.vertices.astype(np.float32),t.faces,target_reduction=1-min(1,9000/len(t.faces))); t=trimesh.Trimesh(vv,ff,process=False); nn=t.vertex_normals.copy(); up=nn[:,1]*np.sign(vv[:,1]+1e-9); 
    if np.mean((nn[:,1]*(vv[:,1]>.01)))<0: ff=ff[:,::-1]; nn=-nn
    c=mix(np.tile(hexc(cols[0]),(len(vv),1)),hexc(cols[1]),smooth(-.3,.6,fbm(vv*6,4,3))); return dict(name=name,v=vv,n=nn,f=ff,c=np.c_[c,np.full(len(vv),ro)])
def kolut(name,rr,kut,f,ro,dno):
    """okrugao fosil: mreža prstena i zraka koja prati uzorak. rr: polumjeri, kut(r)->kutevi, f(r,a)->(visina,boja); dno(r)->donja strana"""
    V=[];C=[];F=[];n=None
    for r in rr:
        a=kut(r); n=len(a); h,c=f(r,a); V+=list(np.c_[np.cos(a)*r,h,-np.sin(a)*r]); C+=list(c)
    k=len(rr)
    for i in range(k-1):
        for j in range(n): a=i*n+j; b=i*n+(j+1)%n; F+=[[a,a+n,b],[b,a+n,b+n]]
    o=len(V); rb=np.linspace(rr[-1],0,7)
    for r in rb[1:-1]: a=kut(rr[-1]); V+=list(np.c_[np.cos(a)*r,np.full(n,dno(r)),-np.sin(a)*r]); C+=[C[(k-1)*n]*.8]*n
    ok=[(k-1)*n]+[o+i*n for i in range(5)]
    for p,q in zip(ok[:-1],ok[1:]):
        for j in range(n): a=p+j; b=p+(j+1)%n; c=q+j; d=q+(j+1)%n; F+=[[a,c,b],[b,c,d]]
    h0,c0=f(rr[0],kut(rr[0])); V.append([0,float(np.mean(h0)),0]); C.append(c0[0]); F+=[[len(V)-1,j,(j+1)%n] for j in range(n)]
    V.append([0,dno(0),0]); C.append(C[(k-1)*n]*.8)
    for j in range(n): F.append([ok[-1]+j,len(V)-1,ok[-1]+(j+1)%n])
    t=trimesh.Trimesh(A(V,float),F,process=False); c=A(C); return dict(name=name,v=A(V,float),n=t.vertex_normals.copy(),f=A(F),c=np.c_[np.clip(c,0,1),np.full(len(c),ro)])
def jezinac():
    """nepravilni ježinac: pet ambulakralnih latica s po dva reda pora, vršni štitić, ploče između latica"""
    S=2*np.pi/5; R0=.345; L0,L1=.036,.262
    w=lambda r:.040*np.sin(np.pi*np.clip((r-.012)/(.300-.012),0,1)**.80)**.75+.004   # poluširina latice
    por,dno_,sv,tam,sred=[hexc(q) for q in("#3c2a17","#b99d6c","#ecdfbd","#8d7246","#dcc795")]
    def zrake(r):
        h=np.arcsin(min(.95,w(r)/max(r,.012))); h=min(h,S*.40); d=min(h*.30,.0115/max(r,.02)); g=S/2
        q=[-h-d,-h-d*.5,-h,-h+d*.55,-h*.45,0,h*.45,h-d*.55,h,h+d*.5,h+d]; m=g-h-d; e=[h+d+m*t for t in(.26,.52,.78,1.0,1.22,1.48,1.74)]
        return np.concatenate([np.pi/2+k*S+A(q+e) for k in range(5)])
    V=18; rr=np.r_[.004,.011,.018,.024,.030,np.arange(L0,L1+.001,.0052),np.linspace(L1+.010,R0*.985,9),R0]
    def f(r,a):
        n=len(a); u=np.arange(n)%V; i=int(round((r-L0)/.0052)); pet=L0-.001<=r<=L1+.001; H=.172*np.sqrt(max(0,1-(r/R0)**2.3))**.86; h=np.full(n,H); c=np.tile(sred,(n,1)).astype(float)
        if pet:
            k=smooth(L0-.01,L0+.02,r)*smooth(L1+.012,L1-.03,r); red=(u==1)|(u==2)|(u==7)|(u==8)|(u==9); red=np.isin(u,(1,2,8,9)); un=np.isin(u,(4,5,6))
            h+=np.where(red,-.0085*k*(1.0 if i%2==0 else .35),0)+np.where(un,.0060*k,0)+np.where(np.isin(u,(3,7)),.0026*k,0)
            c[red]=por if i%2==0 else mix(tam[None],por[None],A([.45]))[0]; c[un]=sv; c[np.isin(u,(3,7))]=sv*.96; c[u==5]=sv*.90
            if k<.35: c[red]=c[red]*(.35+k)+sred*(.65-k)
        if r>.05:                                             # ploče: šav svakih nekoliko prstena, krivudavi šav po sredini
            sav=(i%7==0) if pet else False; iz=np.isin(u,(11,12,13,14,15,16,17)); 
            if sav: h[iz]-=.0042; c[iz]=tam*1.05
            m=u==14; h[m]-=.0036; c[m]=mix(tam[None],sred[None],A([.25]))[0]
            if not sav and i%7==3 and pet: t=np.isin(u,(12,16)); h[t]+=.0042; c[t]=sv
        if r<.031:                                            # vršni štitić s četiri rupice
            h+=.0050*smooth(.033,.018,r); c[:]=sv*.93
            if .017<r<.025: g=np.isin(np.arange(n)//V,(0,1,3,4))&(u==14); c[g]=por; h[g]-=.006
        x=np.c_[np.cos(a)*r,h,np.sin(a)*r]; c=c*(1+.10*fbm(x*9,3,4))[:,None]; rub=smooth(.27,.345,r); return h,c*(1-.16*rub)
    return kolut("jezinac",rr,zrake,f,.72,lambda r:-.016*np.sqrt(max(0,1-(r/R0)**4))+.012*max(0,1-r/.06))
def numulit():
    """numulit: izbočen novčić; valovite pruge pregrada vide se kroz vapnenac, po rubu teče zavojnica"""
    R0=.275; N=130; tam,sred,sv=[hexc(q) for q in("#6b5130","#cdb588","#eadcb9")]; G=30
    rr=np.r_[.004,np.linspace(.012,.262,40),.270,R0]
    kut=lambda r:np.linspace(0,2*np.pi,N,endpoint=False)+1.05*(r/R0)**1.2+.10*np.sin(r*46)*smooth(.03,.10,r)
    def f(r,a):
        j=np.arange(N)%5; H=.056*np.sqrt(max(0,1-(r/R0)**2))**1.1+.008*np.exp(-(r/.045)**2); h=np.full(N,H); c=np.tile(sred,(N,1)).astype(float); k=smooth(.03,.07,r)*smooth(R0,.255,r)
        g=np.ones(N,bool) if r>.13 else (np.arange(N)//5)%2==0                        # prema sredini pola pregrada nestane
        h+=np.where((j==0)&g,-.0042*k,0)+np.where(((j==2)|(j==3))&g,.0016*k,0); c=np.where(((j==0)&g)[:,None],tam*k+sred*(1-k),c); c=np.where(((j==2)|(j==3))[:,None],mix(c,np.tile(sv,(N,1)),np.full(N,.6*k)),c)
        if r<.03: c[:]=sv
        if r>.262: c[:]=tam*1.5
        x=np.c_[np.cos(a)*r,h,np.sin(a)*r]; return h,c*(1+.10*fbm(x*11,3,7))[:,None]
    return kolut("numulit",rr,kut,f,.7,lambda r:-.046*np.sqrt(max(0,1-(r/R0)**2)))
def fossils():
    M=[]; F=lambda n,cl,h,t,col,r=.7,d=None: M.append(solid(n,cl,h,t,col,r,d))
    st=lambda a,b,f=6:(lambda cl:mix(np.tile(hexc(a),(len(cl.v),1)),hexc(b),smooth(-.3,.7,fbm(cl.v*f,4,3))))
    C=Clay(); th=np.linspace(.3,8.2*np.pi/1.6,120); rr=.045*np.exp(.135*th); rows=[(np.cos(t)*r,np.sin(t)*r,0,r*.36,r*.42,r*.42) for t,r in zip(th,rr)]; sc=1/rr[-1]*.36; C.tube([[q*sc for q in x] for x in rows],k=.012,up=(0,0,1),seg=240); F("amonit",C,.011,6500,st("#9a7f56","#5c4427"),.55,lambda p,n:.012*np.cos(np.arctan2(p[:,1],p[:,0])*34)*smooth(.06,.3,np.hypot(p[:,0],p[:,1])))
    C=Clay(); C.tube([(0,-.5,0,.05,.05,.05),(0,-.2,0,.13,.13,.13),(.02,.15,0,.19,.19,.19),(.02,.34,0,.21,.21,.21)],k=.03,up=(1,0,0)); C.tube([(.02,.36,0,.2,.2,.2),(.02,.43,0,.16,.16,.16),(.05,.46,0,.06,.06,.06)],k=.02,up=(1,0,0)); F("rudist",C,.011,4200,st("#c9b896","#8d7550"),.8,lambda p,n:(.012*np.cos(np.arctan2(p[:,2],p[:,0]-.01)*22)+.005*np.cos(p[:,1]*90))*(p[:,1]<.35))
    C=Clay(); t=np.linspace(0,9*2*np.pi,190); y=np.linspace(.42,-.42,190); q=.02+.13*(np.linspace(0,1,190)); C.tube([(np.cos(a)*r*.55,b,np.sin(a)*r*.55,r*.62,r*.36,r*.36) for a,b,r in zip(t,y,q)],k=.006,up=(0,1,0),seg=230); C.tube([(0,.42,0,.012,.012,.012),(0,-.42,0,.10,.10,.10)],k=.02,up=(1,0,0)); F("nerinea",C,.0085,4600,st("#d3c3a0","#97805a"),.75)
    M.append(jezinac())
    M.append(relief("trilobit",[(.47,.0),(.44,.13),(.36,.225),(.24,.275),(.16,.285),(.02,.262),(-.14,.225),(-.28,.18),(-.38,.125),(-.445,.06),(-.46,.0)],trilo,("#8a6d47","#5a4329"),.55))
    M.append(numulit())
    C=Clay(); C.ball((0,0,0),(.3,.2,.24),k=.05); F("obican_kamen",C,.016,700,st("#a9a598","#77736a",3),.95,lambda p,n:.03*fbm(p*4,3,5)); C=Clay(); C.ball((0,0,0),(.26,.16,.3),k=.05); F("konkrecija",C,.016,900,st("#b08a5a","#7d5a34",3),.9,lambda p,n:.018*fbm(p*3,3,8))
    ao1(M,32)
    for m in M: m["c"][:,:3]*=(.35+.65*m["ao"])[:,None]
    return M
def box(C,c,h,k=.004,n=9.,up=(0,1,0),axis=0):
    c=A(c,float); a=np.zeros(3); a[axis]=h[axis]; o=[0,1,2]; 
    if axis==0: C.tube([(*(c-a+A([min(h)*.02,0,0])),h[2],h[1],h[1]),(*(c+a),h[2],h[1],h[1])],k=k,n=n,seg=2,up=(0,1,0))
    elif axis==2: C.tube([(*(c-a),h[0],h[1],h[1]),(*(c+a),h[0],h[1],h[1])],k=k,n=n,seg=2,up=(0,1,0))
    else: C.tube([(*(c-a),h[2],h[0],h[0]),(*(c+a),h[2],h[0],h[0])],k=k,n=n,seg=2,up=(1,0,0))
def flat(m):   # hard-edged mesh from trimesh primitives
    v=m.triangles.reshape(-1,3); n=np.repeat(m.face_normals,3,0); return v,n,np.arange(len(v)).reshape(-1,3)
def prop(name,items):
    V=[];N=[];C=[];F=[];o=0
    for m,col,ro in items:
        if isinstance(m,trimesh.Trimesh): v,n,f=flat(m)
        else: v,n,f=m
        c=hexc(col)*(1+.10*fbm(v*3.1,3,4))[:,None]; V.append(v);N.append(n);C.append(np.c_[np.clip(c,0,1),np.full(len(v),ro)]);F.append(f+o);o+=len(v)
    return dict(name=name,v=np.concatenate(V),n=np.concatenate(N),c=np.concatenate(C),f=np.concatenate(F))
def bx(e,p,rot=None):
    m=trimesh.creation.box(e)
    if rot: m.apply_transform(trimesh.transformations.euler_matrix(*rot))
    m.apply_translation(p); return m
def cyl(r,h,p,ax="y",s=16,r2=None):
    m=trimesh.creation.cylinder(r,h,sections=s) if r2 is None else trimesh.creation.cone(r,h,sections=s)
    if ax=="y": m.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0]))
    if ax=="x": m.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[0,1,0]))
    m.apply_translation(p); return m
def props():
    M=[]
    # ridge tent, canvas with sag
    n=14; X=np.linspace(-1.5,1.5,n); items=[]
    for sg in (1,-1):
        u=np.linspace(0,1,8); g=[]; 
        for x in X:
            for t in u: sag=.10*np.sin(np.pi*t)*(.6+.4*np.cos(x*2.1))+.05*np.sin(np.pi*(x+1.5)/3); g.append([x*(1+.03*t),1.85*(1-t)-sag*.9-.06*np.sin(np.pi*(x+1.5)/3)*(1-t),sg*(1.45*t-.0*sag)])
        g=A(g); f=[]
        for i in range(n-1):
            for j in range(7): a=i*8+j; q=[[a,a+1,a+8],[a+1,a+9,a+8]]; f+=q if sg<0 else [x[::-1] for x in q]
        t=trimesh.Trimesh(g,f,process=False); nn=t.vertex_normals.copy(); nn[nn[:,1]<0]*=-1; items.append(((g,nn,A(f)),"#d8cba6",.95)); 
    t=trimesh.Trimesh([[-1.5,1.84,0],[-1.54,0,1.45],[-1.54,0,-1.45]],[[0,1,2],[0,2,1]],process=False); items.append((t,"#b9a980",.95)); f1=trimesh.Trimesh([[1.5,1.84,0],[1.54,0,1.45],[1.62,0,.55],[1.5,1.84,0],[1.54,0,-1.45],[1.62,0,-.62]],[[0,1,2],[0,2,1],[3,4,5],[3,5,4]],process=False); items.append((f1,"#b9a980",.95)); items+= [(cyl(.028,1.95,(1.53,.97,0)),"#7a5a38",.8),(cyl(.028,1.95,(-1.53,.97,0)),"#7a5a38",.8),(bx((2.8,.03,2.2),(0,.02,0)),"#5b4a36",.95),(bx((1.9,.14,.62),(-.2,.1,-.55)),"#38665f",.9),(bx((.34,.12,.5),(-.95,.21,-.55)),"#e8e2d0",.9)]; M.append(prop("sator",items))
    # field table with tools
    it=[(bx((1.7,.04,.8),(0,.76,0)),"#9a7448",.75)]+[(bx((.05,.76,.05),(x,.38,z)),"#6d5030",.8) for x in(-.78,.78) for z in(-.33,.33)]+[(bx((.46,.012,.32),(-.45,.79,.1),(0,.2,0)),"#f3efe2",.9),(bx((.22,.02,.3),(-.08,.795,-.12),(0,-.25,0)),"#2f5d5a",.7),(cyl(.05,.16,(.55,.86,-.2)),"#c94f2d",.6),(cyl(.012,.22,(.545,.98,-.19)),"#caa46a",.7),(cyl(.012,.24,(.565,.99,-.21)),"#3b3b3b",.5),(cyl(.09,.05,(.3,.805,.18)),"#e9e4d6",.6),(bx((.34,.03,.05),(.38,.795,-.02),(0,.5,0)),"#c9a56b",.7),(bx((.10,.05,.05),(.23,.80,.06),(0,.5,0)),"#5c6266",.4)]; M.append(prop("stol",it))
    it=[(bx((.9,.5,.6),(0,.27,0)),"#a27d4e",.85)]+[(bx((.94,.07,.03),(0,y,z)),"#7c5b36",.85) for y in(.08,.27,.46) for z in(-.31,.31)]+[(bx((.94,.05,.66),(0,.545,0)),"#8c6a40",.85),(bx((.3,.16,.01),(0,.3,.33)),"#efe6cf",.9)]; M.append(prop("sanduk",it))
    # survey flag
    fl=trimesh.Trimesh([[0,1.5,0],[0,1.08,0],[.58,1.3,.05]],[[0,1,2],[0,2,1]],process=False); M.append(prop("zastavica",[(cyl(.014,1.52,(0,.76,0),s=8),"#e9e6dc",.6),(fl,"#ff5a1f",.8)]))
    # plaster jacket
    # time gate: ring of segments + base
    it=[]; 
    for k in range(18):
        a=2*np.pi*k/18; m=bx((.30,.60,.34),(0,1.72,0)); m.apply_translation((0,0,0)); T=trimesh.transformations.rotation_matrix(a,[1,0,0]); m.apply_transform(T); m.apply_translation((0,1.85,0)); it.append((m,"#d7dbd8" if k%3 else "#ff5a1f",.35 if k%3 else .5))
        m=bx((.36,.10,.40),(0,1.72,0)); m.apply_transform(trimesh.transformations.rotation_matrix(a+np.pi/18,[1,0,0])); m.apply_translation((0,1.85,0)); it.append((m,"#2c3a3f",.4))
    it+= [(bx((1.5,.16,3.0),(0,.06,0)),"#2c3a3f",.55),(bx((1.9,.08,2.0),(0,.02,0)),"#8f9896",.6),(bx((.34,1.05,.36),(.75,.6,1.9)),"#2c3a3f",.5),(bx((.3,.04,.32),(.72,1.14,1.9),(0,0,.5)),"#d7dbd8",.4)]; M.append(prop("vremeplov",it))
    # small boat
    n=13; X=np.linspace(-1.9,2.1,n); g=[];f=[]
    for x in X:
        q=(x+1.9)/4; w=.82*np.sin(np.pi*min(1,.36+.64*(1-q)**.7*1.0))**.6 if q<.99 else .02; w=.82*(1-q**3.2); d=.52*(1-.55*q**4); top=.52+.22*q**2
        for t in np.linspace(-1,1,9): g.append([x+.18*q*(1-abs(t))*0,top-(top+d*.35)*(1-abs(t)**2.4),w*np.sign(t)*abs(t)**.8])
    for i in range(n-1):
        for j in range(8): a=i*9+j; f+=[[a,a+9,a+1],[a+1,a+9,a+10]]
    t=trimesh.Trimesh(g,f,process=False); nn=t.vertex_normals.copy(); hull=(A(g),nn,A(f)); inn=(A(g)*[.97,1,.94]+[0,.03,0],-nn,A([x[::-1] for x in f])); it=[(hull,"#f0efe8",.4),(inn,"#c9b48a",.8),(bx((.06,.62,1.6),(-1.88,.2,0)),"#e6e3d8",.5),(bx((.3,.04,1.45),(-.9,.36,0)),"#8c6a40",.7),(bx((.3,.04,1.3),(.4,.36,0)),"#8c6a40",.7),(bx((.25,.42,.24),(-2.05,.55,0)),"#25343a",.4),(bx((.1,.7,.1),(-2.03,.05,0)),"#25343a",.4)]; M.append(prop("camac",it))
    # dig tools
    M.append(prop("dlijeto",[(cyl(.012,.16,(0,.08,0),s=10),"#7c8488",.3),(cyl(.018,.09,(0,.2,0),s=10),"#c94f2d",.6)])); M.append(prop("kist",[(cyl(.016,.16,(0,.18,0),s=10),"#b8864b",.6),(cyl(.022,.04,(0,.09,0),s=10),"#c9c9c2",.3),(cyl(.024,.09,(0,.035,0),s=10),"#3a2a1c",.95)]))
    M.append(prop("mjerilo",[(bx((.1,.012,.05),(-.45+.1*i,.006,0)),"#111111" if i%2 else "#f5f3ea",.7) for i in range(10)]))
    return M
PL=dict(paprat=fern,cikas=cycad,drvolika=treefern,araukarija=araucaria,cetinjas=scrub_conifer,bor=pine,makija=bush,trava=grass,palma=palm,stablo=jungle_tree,velelist=bigleaf,cempres=cypress,morska=seagrass,alge=kelp)
if __name__=="__main__":
    w=sys.argv[1]
    if w=="bilje":
        M=[]; x=0
        for k,f in PL.items(): m=f(); m["name"]=k; m["at"]=[0,0,0]; M.append(m); print(k,len(m["f"]),end="; ")
        M+=[bush(21,("#6b6f4c","#b3ad83"),"kadulja"),grass(22,("#7d8a3a","#b9c46a"),.3,"zelenatrava")]; print("bilje",glb("../site/models/bilje.glb",M))
    if w=="stijene": print("stijene",glb("../site/models/stijene.glb",rocks()+fossils()))
    if w=="kamp": print("kamp",glb("../site/models/kamp.glb",props()))
