"""Digital clay: anatomical forms from smooth-blended tubes -> skinned, painted GLB.
Axes: x forward, y up, z right. Units: metres."""
import numpy as np, json, struct, trimesh
from numba import njit, prange
from skimage import measure
import fast_simplification

def cr(P, n):
    """Catmull-Rom resample of control rows to n rows."""
    P=np.asarray(P,float); m=len(P)
    if m<3: t=np.linspace(0,1,n)[:,None]; return P[0]*(1-t)+P[-1]*t
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); u=np.linspace(0,m-1,n); i=np.minimum(u.astype(int),m-2); f=(u-i)[:,None]
    a,b,c,d=Q[i],Q[i+1],Q[i+2],Q[i+3]
    return .5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f**2+(-a+3*b-3*c+d)*f**3)

@njit(fastmath=True)
def _tube(p0,p1,p2,S,s,e,n,best):
    d=best
    for i in range(s,e):
        ax,ay,az,bx,by,bz=S[i,0],S[i,1],S[i,2],S[i,3],S[i,4],S[i,5]
        dx,dy,dz=bx-ax,by-ay,bz-az; L=dx*dx+dy*dy+dz*dz+1e-12
        t=((p0-ax)*dx+(p1-ay)*dy+(p2-az)*dz)/L; t=0. if t<0 else (1. if t>1 else t)
        vx,vy,vz=p0-ax-t*dx,p1-ay-t*dy,p2-az-t*dz
        l=np.sqrt(vx*vx+vy*vy+vz*vz)
        if l-S[i,18]>d: continue
        rw=S[i,6]+t*(S[i,7]-S[i,6]); rt=S[i,8]+t*(S[i,9]-S[i,8]); rb=S[i,10]+t*(S[i,11]-S[i,10])
        la=abs(vx*S[i,12]+vy*S[i,13]+vz*S[i,14]); u=vx*S[i,15]+vy*S[i,16]+vz*S[i,17]
        q2=l*l-la*la-u*u; q=np.sqrt(q2) if q2>0 else 0.
        r=rt if u>0 else rb; m=min(rw,r)
        if n==2.: k=np.sqrt((la/rw)**2+(u/r)**2+(q/m)**2)
        else: k=((la/rw)**n+(abs(u)/r)**n+(q/m)**n)**(1/n)
        c=-m if k<1e-4 else l*(1-1/k)
        if c<d: d=c
    return d

@njit(fastmath=True)
def _field(x,y,z,S,rng,box,par,far):
    D=far
    for j in range(rng.shape[0]):
        b=box[j]; k=par[j,0]
        ex=max(b[0]-x,0,x-b[3]); ey=max(b[1]-y,0,y-b[4]); ez=max(b[2]-z,0,z-b[5]); o=np.sqrt(ex*ex+ey*ey+ez*ez)
        if par[j,2]>0:
            if o>k+.02: continue
            d=-_tube(x,y,z,S,rng[j,0],rng[j,1],par[j,1],far); h=max(k-abs(D-d),0)/max(k,1e-6); D=max(D,d)+h*h*k*.25
        else:
            if o>D+k: continue
            d=_tube(x,y,z,S,rng[j,0],rng[j,1],par[j,1],far); h=max(k-abs(D-d),0)/max(k,1e-6); D=min(D,d)-h*h*k*.25
    return D

@njit(parallel=True,fastmath=True)
def _eval(P,S,rng,box,par,far):
    o=np.empty(len(P),np.float32)
    for i in prange(len(P)): o[i]=_field(P[i,0],P[i,1],P[i,2],S,rng,box,par,far)
    return o

@njit(parallel=True,fastmath=True)
def _grid(o,h,nx,ny,nz,S,rng,box,par,B):
    G=np.empty((nx,ny,nz),np.float32); far=1e3; R=h*B*.9
    for bi in prange((nx+B-1)//B):
        for bj in range((ny+B-1)//B):
            for bk in range((nz+B-1)//B):
                i0,j0,k0=bi*B,bj*B,bk*B; i1,j1,k1=min(i0+B,nx),min(j0+B,ny),min(k0+B,nz)
                c=_field(o[0]+(i0+i1-1)*.5*h,o[1]+(j0+j1-1)*.5*h,o[2]+(k0+k1-1)*.5*h,S,rng,box,par,far)
                if abs(c)>R*1.9: G[i0:i1,j0:j1,k0:k1]=c; continue
                for i in range(i0,i1):
                    for j in range(j0,j1):
                        for k in range(k0,k1): G[i,j,k]=_field(o[0]+i*h,o[1]+j*h,o[2]+k*h,S,rng,box,par,far)
    return G

@njit(parallel=True,fastmath=True)
def _each(P,S,rng,par):
    o=np.empty((len(P),len(rng)),np.float32)
    for i in prange(len(P)):
        for j in range(len(rng)): o[i,j]=_tube(P[i,0],P[i,1],P[i,2],S,rng[j,0],rng[j,1],par[j,1],1e3)
    return o

def noise(p,seed=0):
    """Cheap smooth 3D value noise in [-1,1]."""
    p=np.asarray(p,float)+seed*17.31; i=np.floor(p).astype(np.int64); f=p-i; f=f*f*(3-2*f); r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1):
                q=i+[a,b,c]; n=(q[:,0]*73856093)^(q[:,1]*19349663)^(q[:,2]*83492791)^(seed*2654435761)
                n=((n^(n>>13))*1274126177)&0x7fffffff; v=(n%100003)/50001.5-1
                r=r+v*(f[:,0] if a else 1-f[:,0])*(f[:,1] if b else 1-f[:,1])*(f[:,2] if c else 1-f[:,2])
    return r
def fbm(p,o=4,seed=0): return sum(noise(np.asarray(p)*2**i,seed+i)/2**i for i in range(o))/1.9

class Clay:
    """One mesh part. add tubes, then build()."""
    def __init__(s): s.seg=[];s.rng=[];s.box=[];s.par=[];s.meta=[]
    def tube(s,pts,k=.1,up=(0,1,0),n=2.,seg=None,cut=False,mirror=False,**meta):
        """pts rows: x,y,z,half_width,r_up,r_down (r_down/r_up default to half_width)."""
        rows=[]
        for r in pts:
            r=list(r); r+= [r[3]]*(6-len(r)) if len(r)<6 and len(r)!=5 else ([r[4]] if len(r)==5 else []); rows.append(r[:6])
        for sg in ((1,-1) if mirror else (1,)):
            R=np.array(rows,float); R[:,2]*=sg; m=seg or max(2,(len(R)-1)*5+1); Q=cr(R,m) if len(R)>1 else np.vstack([R,R+[1e-4,0,0,0,0,0]]); Q[:,3:]=np.maximum(Q[:,3:],.002)
            a=len(s.seg)
            for A,B in zip(Q[:-1],Q[1:]):
                T=B[:3]-A[:3]; T/=np.linalg.norm(T)+1e-12; U=np.array(up,float)
                if abs(T@U)>.985: U=np.array([1.,0,0]) if abs(T[0])<.9 else np.array([0,1.,0])
                W=np.cross(T,U); W/=np.linalg.norm(W); V=np.cross(W,T)
                s.seg.append([*A[:3],*B[:3],A[3],B[3],A[4],B[4],A[5],B[5],*W,*V,max(A[3:].max(),B[3:].max())])
            s.rng.append((a,len(s.seg))); r=Q[:,3:].max(1)[:,None]
            s.box.append([*(Q[:,:3]-r).min(0),*(Q[:,:3]+r).max(0)]); s.par.append([k,n,1. if cut else 0.])
            mt=dict(meta); mt["side"]="L" if sg<0 else "R"
            if mirror and "bones" in mt: mt["bones"]=[b.replace("#",mt["side"]) for b in mt["bones"]]
            s.meta.append(mt)
        return s
    def ball(s,c,r,**kw):
        r=np.atleast_1d(r).astype(float); r=np.repeat(r,3) if len(r)==1 else r   # half-length x, up y, width z
        c=np.array(c,float); m=min(r); e=max(r[0]-m,1e-4)
        return s.tube([(c[0]-e,c[1],c[2],r[2],r[1],r[1]),(c[0]+e,c[1],c[2],r[2],r[1],r[1])],seg=2,**kw)
    def _a(s): return np.array(s.seg,np.float64),np.array(s.rng,np.int64),np.array(s.box,np.float64),np.array(s.par,np.float64)
    def build(s,h,tris,disp=None):
        S,rng,box,par=s._a(); add=par[:,2]==0; lo=box[add,:3].min(0)-3*h; hi=box[add,3:].max(0)+3*h; n=np.ceil((hi-lo)/h).astype(int)+1
        G=_grid(lo,h,*n,S,rng,box,par,8)
        v,f,_,_=measure.marching_cubes(G,0); v=v*h+lo; f=f[:,::-1]
        m=trimesh.Trimesh(v,f,process=False); c=m.split(only_watertight=False)
        if len(c)>1: m=trimesh.util.concatenate([x for x in c if len(x.faces)>60])
        if disp is not None:
            g=s.normals(m.vertices,h); m.vertices=m.vertices+g*disp(m.vertices,g)[:,None]
        trimesh.smoothing.filter_taubin(m,iterations=6)
        v,f=np.asarray(m.vertices,np.float32),np.asarray(m.faces)
        if len(f)>tris: v,f=fast_simplification.simplify(v,f,target_count=tris,agg=4)
        m=trimesh.Trimesh(v,f,process=False)
        if m.volume<0: f=f[:,::-1]; m=trimesh.Trimesh(v,f,process=False)
        nr=s.normals(m.vertices,h*1.5); vn=m.vertex_normals; bad=(nr*vn).sum(1)<.2; nr[bad]=vn[bad]
        s.v,s.f,s.n=np.asarray(m.vertices),np.asarray(m.faces),nr; s.d=_each(s.v,S,rng,par); s.d[:,par[:,2]>0]=9; return s
    def normals(s,v,e):
        A=s._a(); g=np.stack([_eval(v+np.eye(3)[i]*e,*A,1e3)-_eval(v-np.eye(3)[i]*e,*A,1e3) for i in range(3)],1); return g/(np.linalg.norm(g,axis=1,keepdims=True)+1e-9)
    def tagw(s,key,val,k=.03):
        """0..1 mask of how strongly a vertex belongs to tubes whose meta[key]==val."""
        a=np.array([m.get(key)==val for m in s.meta]); 
        if not a.any(): return np.zeros(len(s.v))
        A=s.d[:,a].min(1); B=s.d[:,~a].min(1) if (~a).any() else np.full(len(s.v),9.); return 1/(1+np.exp(np.clip((A-B)/k,-40,40)))

def ao(meshes,rays=48,dist=1.5):
    V=np.concatenate([m["v"] for m in meshes]);N=np.concatenate([m["n"] for m in meshes]);o=0;F=[]
    for m in meshes: F.append(m["f"]+o);o+=len(m["v"])
    T=trimesh.Trimesh(V,np.concatenate(F),process=False); I=trimesh.ray.ray_pyembree.RayMeshIntersector(T) if hasattr(trimesh.ray,"ray_pyembree") else T.ray
    rs=np.random.RandomState(1); u=rs.normal(size=(rays,3)); u/=np.linalg.norm(u,axis=1,keepdims=True); occ=np.zeros(len(V)); w=0
    for d in u:
        D=d+N*1.02; D/=np.linalg.norm(D,axis=1,keepdims=True); hit=I.intersects_first(V+N*.012,D); lo=hit>=0; occ+=lo
    a=1-occ/rays; o=0
    for m in meshes: m["ao"]=a[o:o+len(m["v"])];o+=len(m["v"])

def ao1(meshes,rays=48):
    """za odvojene predmete koji svi stoje u ishodištu: svaki dobije samo svoje udubine, a ne i sjenu susjeda"""
    for m in meshes: ao([m],rays)
def skin(part,bones,power=4):
    """bones: name->(head,tail). uses each tube's meta bones list."""
    names=list(bones); H=np.array([bones[n][0] for n in names],float); T=np.array([bones[n][1] for n in names],float)
    AB=T-H; L=(AB**2).sum(1)+1e-9; v=part.v
    t=np.clip(((v[:,None]-H[None])*AB[None]).sum(2)/L,0,1); D=np.linalg.norm(v[:,None]-(H[None]+t[...,None]*AB[None]),axis=2)
    base=1/(D+.02)**power; W=np.zeros((len(v),len(names))); dm=part.d.min(1)
    for j,m in enumerate(part.meta):
        if "bones" not in m: continue
        ix=[names.index(b) for b in m["bones"]]; w=base[:,ix]; w/=w.sum(1,keepdims=True); W[:,ix]+=w*np.exp(-np.clip((part.d[:,j]-dm)/m.get("soft",.05),0,40))[:,None]
    top=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,top,1); w[w<w.max(1,keepdims=True)*.02]=0; w/=w.sum(1,keepdims=True)
    return top.astype(np.uint8),w

def merge(ms,name="tijelo"):
    o=0;F=[]
    for m in ms: F.append(m["f"]+o);o+=len(m["v"])
    r=dict(name=name,f=np.concatenate(F)); 
    for k in ("v","n","c","j","w"):
        if k in ms[0]: r[k]=np.concatenate([m[k] for m in ms])
    return r
def wind(m):
    """make triangle winding agree with vertex normals"""
    f=m["f"]; v=m["v"]; g=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); b=(g*m["n"][f].sum(1)).sum(1)<0; m["f"]=np.where(b[:,None],f[:,::-1],f); return m
def glb(path,meshes,bones=None,parents=None,join=False):
    if join: meshes=[merge(meshes)]
    meshes=[wind(m) for m in meshes]
    """meshes: dicts v,f,n,c(rgba 0..1; a=roughness),[j,w],name. bones: name->(head,tail)."""
    bin_=bytearray();views=[];acc=[]
    def put(a,ct,ty,tgt=None,norm=False,mm=False):
        a=np.ascontiguousarray(a); 
        while len(bin_)%4: bin_.append(0)
        views.append({"buffer":0,"byteOffset":len(bin_),"byteLength":a.nbytes,**({"target":tgt} if tgt else {}),**({"byteStride":a.strides[0]} if tgt==34962 else {})}); bin_.extend(a.tobytes())
        x={"bufferView":len(views)-1,"componentType":ct,"count":len(a) if ty!="SCALAR" else a.size,"type":ty}
        if norm: x["normalized"]=True
        if mm: x["min"]=[float(q) for q in a.min(0)];x["max"]=[float(q) for q in a.max(0)]
        acc.append(x); return len(acc)-1
    nodes=[];gm=[];names=list(bones or {}); 
    for i,n in enumerate(names):
        p=(parents or {}).get(n); o=np.array(bones[n][0],float)-(np.array(bones[p][0],float) if p else 0); nodes.append({"name":n,"translation":[round(float(x),5) for x in o]})
    for i,n in enumerate(names):
        k=[j for j,q in enumerate(names) if (parents or {}).get(q)==n]
        if k: nodes[i]["children"]=k
    sk=None
    if names:
        M=np.tile(np.eye(4,dtype=np.float32),(len(names),1,1)); 
        for i,n in enumerate(names): M[i,3,:3]=-np.array(bones[n][0])
        sk=[{"joints":list(range(len(names))),"inverseBindMatrices":put(M.reshape(-1,16),5126,"MAT4")}]
    root=[i for i,n in enumerate(names) if not (parents or {}).get(n)]
    for m in meshes:
        a={"POSITION":put(m["v"].astype(np.float32),5126,"VEC3",34962,mm=True)}
        n=np.zeros((len(m["v"]),4),np.int8); n[:,:3]=np.clip(np.round(m["n"]*127),-127,127); a["NORMAL"]=put(n,5120,"VEC3",34962,True); acc[-1]["type"]="VEC3"
        a["COLOR_0"]=put(np.clip(np.round(m["c"]*255),0,255).astype(np.uint8),5121,"VEC4",34962,True)
        if "j" in m and names:
            q=np.floor(m["w"]*255).astype(int); q[:,0]+=255-q.sum(1); a["JOINTS_0"]=put(m["j"],5121,"VEC4",34962); a["WEIGHTS_0"]=put(q.astype(np.uint8),5121,"VEC4",34962,True)
        ix=m["f"].astype(np.uint16 if len(m["v"])<65535 else np.uint32).ravel()
        gm.append({"name":m["name"],"primitives":[{"attributes":a,"indices":put(ix,5123 if ix.dtype==np.uint16 else 5125,"SCALAR",34963)}]})
        nodes.append({"name":m["name"],"mesh":len(gm)-1,**({"skin":0} if "j" in m and names else {}),**({"translation":m["at"]} if "at" in m else {})}); root.append(len(nodes)-1)
    g={"asset":{"version":"2.0","generator":"paleo sculpt"},"extensionsUsed":["KHR_mesh_quantization"],"extensionsRequired":["KHR_mesh_quantization"],"scene":0,"scenes":[{"nodes":root}],"nodes":nodes,"meshes":gm,"accessors":acc,"bufferViews":views,"buffers":[{"byteLength":len(bin_)}]}
    if sk: g["skins"]=sk
    j=json.dumps(g,separators=(",",":")).encode(); j+=b" "*(-len(j)%4); bin_.extend(b"\0"*(-len(bin_)%4))
    open(path,"wb").write(struct.pack("<4sII",b"glTF",2,28+len(j)+len(bin_))+struct.pack("<II",len(j),0x4E4F534A)+j+struct.pack("<II",len(bin_),0x004E4942)+bytes(bin_))
    return sum(len(m["f"]) for m in meshes)

def hexc(h): 
    c=np.array([int(h[i:i+2],16) for i in (1,3,5)])/255; return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def mix(a,b,t): t=np.clip(t,0,1)[:,None]; return a*(1-t)+b*t
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
