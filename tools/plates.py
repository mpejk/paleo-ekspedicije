import pygplates, json, numpy as np, trimesh, mapbox_earcut as earcut
from shapely.geometry import Polygon
D="/tmp/paleo/probe/gws/django/GWS/data/deprecated/MODELS/MERDITH2021/"
rot=pygplates.RotationModel(D+"1000_0_rotfile_Merdith_et_al.rot")
coast=pygplates.FeatureCollection(D+"shapes_coastlines_Merdith_et_al_v2.gpmlz")
stat=pygplates.FeatureCollection(D+"shapes_static_polygons_Merdith_et_al.gpmlz")
times=list(range(0,545,5))
xyz=lambda la,lo: np.stack([np.cos(np.radians(la))*np.cos(np.radians(lo)),np.cos(np.radians(la))*np.sin(np.radians(lo)),np.sin(np.radians(la))],-1)
def mesh(ring):
    P=xyz(ring[:,0],ring[:,1]); c=P.mean(0); c/=np.linalg.norm(c)
    a=np.cross(c,[0,0,1.]) if abs(c[2])<.95 else np.cross(c,[1.,0,0]); a/=np.linalg.norm(a); b=np.cross(c,a)
    k=np.sqrt(2/np.clip(1+P@c,1e-3,None)); q=np.stack([k*(P@a),k*(P@b)],-1)
    pg=Polygon(q).buffer(0)
    pg=pg.simplify(.0028)
    if pg.is_empty: return None
    if pg.geom_type!="Polygon": pg=max(pg.geoms,key=lambda g:g.area)
    q=np.array(pg.exterior.coords)[:-1]
    if len(q)<4: return None
    t=earcut.triangulate_float64(q,np.array([len(q)],dtype=np.uint32)).reshape(-1,3)
    v,f=trimesh.remesh.subdivide_to_size(np.c_[q,np.zeros(len(q))],t,.1,max_iter=9)
    v,inv=np.unique(np.round(v[:,:2],6),axis=0,return_inverse=True); f=inv.reshape(-1)[f]
    r2=(v**2).sum(1); s=np.sqrt(np.clip(1-r2/4,0,None)); p=c*(1-r2/2)[:,None]+a*(s*v[:,0])[:,None]+b*(s*v[:,1])[:,None]
    n=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]); fl=(n*p[f[:,0]]).sum(1)<0; f[fl]=f[fl][:,::-1]
    return p,f,pg.area
plates={}
for ft in coast:
    b,e=ft.get_valid_time(); b=min(b,9999)
    for g in ft.get_geometries():
        if not isinstance(g,pygplates.PolygonOnSphere): continue
        if g.get_area()*6371**2<18000: continue
        m=mesh(np.array(g.to_lat_lon_list()))
        if m is None: continue
        key=(ft.get_reconstruction_plate_id(),round(b/5)*5)
        plates.setdefault(key,[]).append(m)
def quat(pid,t):
    r=rot.get_rotation(float(t),pid,anchor_plate_id=0)
    p,a=r.get_euler_pole_and_angle(); x=p.to_xyz(); s=np.sin(a/2); return [round(float(v),4) for v in (x[0]*s,x[1]*s,x[2]*s,np.cos(a/2))]
out=[];tri=0
for (pid,b),ms in plates.items():
    V=[];F=[];o=0
    for p,f,_ in ms: V.append(p);F.append(f+o);o+=len(p)
    V=np.concatenate(V);F=np.concatenate(F);tri+=len(F)
    out.append(dict(id=int(pid),from_=int(b),v=[int(x) for x in np.round(V*2000).ravel()],f=[int(x) for x in F.ravel()],q=[quat(pid,t) for t in times]))
# where the rocks of today's Istria were
pt=pygplates.PointOnSphere(45.04,13.78)
part=pygplates.PlatePartitioner(stat,rot); pl=part.partition_point(pt); pid=pl.get_feature().get_reconstruction_plate_id()
tr=[]
for t in times:
    la,lo=(rot.get_rotation(float(t),pid,anchor_plate_id=0)*pt).to_lat_lon(); tr.append([round(la,2),round(lo,2)])
json.dump(dict(source="Merdith et al. 2021 (CC BY 4.0), GPlates",times=times,plates=out,istra=dict(plate=int(pid),path=tr)),open("../site/data/ploce.json","w"),separators=(",",":"))
import os; print("plates",len(out),"tris",tri,"KB",os.path.getsize("../site/data/ploce.json")//1024,"istra plate",pid)
print({t:tr[times.index(t)] for t in (0,20,65,100,125,150,200,250,300,400,500,540)})
