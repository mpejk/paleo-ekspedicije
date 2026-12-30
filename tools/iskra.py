"""Iskra Kremen: odrasla paleontologinja, vlastiti model (ne koristi ništa od lika igrača). python iskra.py <izlaz.png> [mir|smijeh|cudi] [velicina] [uzoraka]"""
import sys
from sculpt import *
OUT=sys.argv[1]; IZR=sys.argv[2] if len(sys.argv)>2 else "mir"; VEL=int(sys.argv[3]) if len(sys.argv)>3 else 384; UZ=int(sys.argv[4]) if len(sys.argv)>4 else 40
P={}
def z(n): return P.setdefault(n,Clay())
up=(1,0,0)
# glava: dulja i uža od dječje, naglašene jagodice, brada i nos
k=z("koza")
k.tube([(.014,1.474,0,.040,.040,.05),(.016,1.500,0,.066,.068,.068),(.008,1.545,0,.083,.086,.086),(.0,1.605,0,.088,.088,.096),(-.006,1.665,0,.078,.076,.086)],k=.03,up=up)
k.ball((.064,1.473,0),(.016,.013,.020),k=.025); k.ball((.064,1.533,.047),(.026,.021,.026),k=.025,mirror=True)
k.tube([(.086,1.585,0,.008,.009,.009),(.098,1.564,0,.010,.011,.011)],k=.02); k.ball((.107,1.553,0),(.0125,.0115,.0135),k=.012); k.ball((.099,1.5495,.0125),(.0075,.0070,.0070),k=.008,mirror=True)
k.tube([(-.006,1.475,0,.048,.05,.052),(-.016,1.40,0,.048,.048,.05),(-.02,1.33,0,.062,.055,.055)],k=.03,up=up)
k.ball((-.004,1.562,.084),(.016,.027,.010),k=.01,mirror=True)
pass          # čeoni luk
k.ball((.094,1.583,.0365),(.022,.0195,.0225),k=.006,cut=True,mirror=True)   # očne duplje
ot={"mir":0,"smijeh":1,"cudi":.75}[IZR]
if IZR=="smijeh": k.tube([(.082,1.5165,-.037,.010,.0035,.0035),(.094,1.507,-.020,.012,.0075,.0105),(.098,1.5045,0,.012,.0080,.0125),(.094,1.507,.020,.012,.0075,.0105),(.082,1.5165,.037,.010,.0035,.0035)],k=.004,cut=True)
elif IZR=="cudi": k.ball((.099,1.503,0),(.014,.0120,.0110),k=.004,cut=True)
else: k.tube([(.0800,1.5205,-.040,.008,.0019,.0019),(.0935,1.5095,-.024,.008,.0021,.0021),(.0985,1.5055,0,.008,.0022,.0022),(.0935,1.5095,.024,.008,.0021,.0021),(.0800,1.5205,.040,.008,.0019,.0019)],k=.003,cut=True)
u=z("usne"); d=.0095 if IZR=="smijeh" else 0
if IZR=="mir":
    u.tube([(.0865,1.5165,-.031,.0030,.0018,.0018),(.0945,1.5120,-.014,.0050,.0030,.0030),(.0968,1.5112,0,.0055,.0030,.0030),(.0945,1.5120,.014,.0050,.0030,.0030),(.0865,1.5165,.031,.0030,.0018,.0018)],k=.004)
    u.tube([(.0870,1.5110,-.028,.0030,.0020,.0020),(.0940,1.5032,-.014,.0055,.0036,.0036),(.0960,1.5005,0,.0060,.0040,.0040),(.0940,1.5032,.014,.0055,.0036,.0036),(.0870,1.5110,.028,.0030,.0020,.0020)],k=.004)
elif IZR=="smijeh":
    u.tube([(.0800,1.5195,-.038,.0026,.0020,.0020),(.0925,1.5148,-.020,.0042,.0028,.0028),(.0965,1.5130,0,.0045,.0028,.0028),(.0925,1.5148,.020,.0042,.0028,.0028),(.0800,1.5195,.038,.0026,.0020,.0020)],k=.004)
    u.tube([(.0800,1.5180,-.038,.0026,.0020,.0020),(.0925,1.4985,-.021,.0048,.0032,.0032),(.0960,1.4915,0,.0052,.0036,.0036),(.0925,1.4985,.021,.0048,.0032,.0032),(.0800,1.5180,.038,.0026,.0020,.0020)],k=.004)
else:
    a=np.linspace(0,2*np.pi,13); u.tube([(.0985-.004*abs(np.sin(t)),1.503+.0130*np.cos(t),.0118*np.sin(t),.0032,.0032,.0032) for t in a],k=.003)
if IZR=="smijeh": z("zubi").tube([(.0790,1.5140,-.031,.004,.0028,.0028),(.0890,1.5095,-.015,.005,.0046,.0046),(.0915,1.5080,0,.005,.0050,.0050),(.0890,1.5095,.015,.005,.0046,.0046),(.0790,1.5140,.031,.004,.0028,.0028)],k=.003)
if IZR!="mir": z("usta").ball((.0885,1.5030,0) if IZR=="cudi" else (.0835,1.5030,0),(.0075,.0120,.0110) if IZR=="cudi" else (.0065,.0120,.0300),k=.002)
# kapci
OC=np.array([.0775,1.5825,.0365]); STAR=np.array([.0795,1.5805,.0338]); OK_=1.30
def oko(L): return [tuple(np.r_[(np.array(q[:3])-STAR)*OK_+OC,np.array(q[3:])]) for q in L]
g=.0045 if IZR=="cudi" else 0
z("kapci").tube(oko([(.083,1.5835+g*.3,.0155,.0032,.0030,.0030),(.0945,1.5915+g,.0270,.0042,.0036,.0036),(.0945,1.5920+g,.0385,.0042,.0036,.0036),(.080,1.5845+g*.4,.0530,.0036,.0030,.0030)]),k=.004,mirror=True)
z("kapci").tube(oko([(.083,1.5790,.0165,.003,.0024,.0024),(.0940,1.5700-(0 if IZR!="smijeh" else -.0026),.0330,.0036,.0026,.0026),(.081,1.5765,.0520,.003,.0024,.0024)]),k=.004,mirror=True)
b=.010 if IZR=="cudi" else (.003 if IZR=="smijeh" else 0)
z("obrve").tube([(.0920,1.6262+b*.8,.0185,.0024,.0024,.0024),(.0930,1.6312+b,.0350,.0034,.0034,.0034),(.0850,1.6282+b,.0530,.0028,.0027,.0027),(.0750,1.6195+b*.8,.0655,.0016,.0016,.0016)],k=.004,mirror=True)
# kosa: gusta, tamna, valovita, s bijelim pramenom i velikom punđom u kojoj stoji kist
def pramen(n,Q,r,m=9,**kw):
    q=cr(Q,m); L=[]
    for i,(x,y,w) in enumerate(q): t=i/(m-1); L.append((x,y,w,r*(1-.55*t**2.2)*(1+.16*np.sin(i*2.1)),r*(1-.55*t**2.2),r*(1-.55*t**2.2)))
    z(n).tube(L,**{"k":.010,**kw})
h=z("kosa"); h.tube([(-.034,1.545,0,.086,.05,.075),(-.030,1.605,0,.097,.075,.090),(-.024,1.665,0,.093,.082,.090),(-.020,1.705,0,.066,.060,.066)],k=.03,up=up)
h.tube([(.16,1.45,0,.12,.10,.10),(.158,1.60,0,.115,.079,.079)],k=.02,up=up,n=2.4,cut=True); h.ball((.004,1.562,.094),(.020,.032,.022),k=.008,cut=True,mirror=True)
for q in (1,-1):
    pramen("kosa",[(.055,1.668,.018*q),(.066,1.652,.052*q),(.040,1.622,.083*q),(-.010,1.600,.098*q),(-.055,1.590,.092*q)],.020)
    pramen("kosa",[(.030,1.700,.020*q),(.034,1.688,.056*q),(.004,1.660,.090*q),(-.050,1.640,.096*q)],.022)
    pramen("kosa",[(-.010,1.715,.025*q),(-.018,1.700,.065*q),(-.050,1.680,.088*q)],.022)
    pramen("kosa",[(.034,1.618,.081*q),(.024,1.575,.092*q),(.030,1.535,.091*q),(.020,1.500,.088*q),(.032,1.470,.086*q)],.0085,11,k=.006)
    pramen("kosa",[(-.060,1.560,.070*q),(-.066,1.520,.066*q),(-.050,1.480,.072*q),(-.062,1.445,.070*q)],.011,11,k=.006)
import random; R=random.Random(7)
c0=np.array([-.045,1.772,.0])
for i in range(40):
    f=i*2.399963; y=1-2*(i+.5)/40; r=np.sqrt(1-y*y); p=c0+np.array([r*np.cos(f)*.052,y*.040,r*np.sin(f)*.060]); z("kosa").ball(tuple(p),(.020+R.random()*.006,.017,.021),k=.007)
z("kosa").ball(tuple(c0),(.052,.042,.060),k=.02)
z("traka").tube([(-.045+.040*np.cos(t),1.728,.043*np.sin(t),.011,.011,.011) for t in np.linspace(0,2*np.pi,15)],k=.004)
h.ball((.052,1.692,-.012),(.022,.020,.026),k=.02); h.tube([(.052,1.684,-.030,.020,.018,.018),(.058,1.688,0,.022,.018,.018),(.052,1.684,.030,.020,.018,.018)],k=.02)
pramen("bijeli",[(.000,1.742,.012),(.040,1.722,.012),(.066,1.694,.016),(.082,1.666,.038),(.070,1.640,.070),(.034,1.616,.099),(-.010,1.603,.109),(-.050,1.590,.099),(-.080,1.576,.070)],.0135,17,k=.010)
# kist u punđi
z("drska").tube([(.030,1.846,.105,.0052,.0052,.0052),(-.045,1.775,0,.0062,.0062,.0062),(-.085,1.728,-.092,.0044,.0044,.0044)],k=.002); z("kovina").tube([(.031,1.847,.106,.0072,.0072,.0072),(.043,1.860,.124,.0080,.0080,.0080)],k=.002); z("dlaka").tube([(.043,1.860,.124,.0078,.0078,.0078),(.056,1.874,.144,.0112,.0112,.0112),(.069,1.889,.165,.0028,.0028,.0028)],k=.002)
# tijelo: terenska jakna s ovratnikom, žuta marama, naušnice amoniti
z("jakna").tube([(-.02,1.03,0,.150,.105,.10),(-.02,1.15,0,.158,.108,.10),(-.022,1.265,0,.150,.085,.085),(-.02,1.325,0,.085,.066,.066)],k=.04,up=up,n=2.2); z("jakna").tube([(-.02,1.285,.105,.062,.060,.060),(-.022,1.235,.182,.060,.062,.062),(-.02,1.12,.215,.054,.056,.056),(-.01,1.00,.228,.050,.052,.052)],k=.04,up=up,mirror=True)
z("ovratnik").tube([(-.078,1.352,.0,.014,.026,.022),(-.052,1.352,.064,.014,.026,.022),(.010,1.330,.082,.013,.026,.022),(.066,1.286,.062,.011,.024,.020),(.092,1.240,.034,.006,.014,.010)],k=.012,mirror=True)
z("majica").tube([(.058,1.30,0,.040,.030,.02),(.074,1.22,0,.030,.022,.02),(.086,1.10,0,.020,.018,.02)],k=.02,up=up)
z("marama").tube([(-.020+.066*np.cos(t),1.366-.026*np.cos(t)+.004*np.sin(3*t),.064*np.sin(t),.017,.018+.003*np.sin(5*t),.017) for t in np.linspace(0,2*np.pi,19)],k=.012); z("marama").ball((.060,1.338,.004),(.017,.016,.018),k=.008); z("marama").tube([(.064,1.332,.006,.012,.010,.008),(.090,1.292,.026,.020,.007,.007),(.100,1.252,.036,.010,.004,.004)],k=.006,up=up); z("marama").tube([(.064,1.332,-.002,.012,.010,.008),(.092,1.296,-.016,.019,.007,.007),(.103,1.262,-.028,.010,.004,.004)],k=.006,up=up)
for t in range(26):
    f=t/25; a=f*2*np.pi*2.2; r=.0125*(1-f*.80); z("nausnica").ball((.010+r*np.cos(a),1.512+r*np.sin(a),.0935),(.0036*(1-.5*f),.0036*(1-.5*f),.0040),k=.0015,mirror=True)
# džepovi i značka
z("dzep").tube([(.080,1.150,.082,.036,.012,.012),(.083,1.085,.086,.036,.012,.012)],k=.006,up=up,n=4,mirror=True)
z("trep").tube(oko([(.0840,1.5850+g*.3,.0165,.0022,.0018,.0018),(.0985,1.5925+g,.0270,.0030,.0024,.0024),(.0985,1.5930+g,.0395,.0032,.0026,.0026),(.0835,1.5870+g*.4,.0545,.0030,.0024,.0024),(.0800,1.5915+g*.4,.0610,.0014,.0012,.0012)]),k=.002,mirror=True)
BO=dict(usta="#4a1613",trep="#160e0b",koza="#d9a57e",usne="#c4685a",zubi="#f6f1e6",kapci="#c08a64",obrve="#231713",kosa="#2a1c18",bijeli="#f1e9da",traka="#d9502b",drska="#1673d6",kovina="#c9ced0",dlaka="#e0b36a",jakna="#2e4a63",ovratnik="#26405a",majica="#efe6d2",marama="#eba52b",nausnica="#e6b84a",dzep="#385872")
RES=dict(usta=(.0014,2500),trep=(.0010,6000),koza=(.0026,60000),usne=(.0012,9000),zubi=(.0014,3000),kapci=(.0011,9000),obrve=(.0013,4000),kosa=(.0030,70000),bijeli=(.0024,16000),traka=(.002,4000),drska=(.0016,4000),kovina=(.0016,2000),dlaka=(.0016,4000),jakna=(.005,16000),ovratnik=(.0034,10000),majica=(.004,5000),marama=(.0030,14000),nausnica=(.0008,9000),dzep=(.003,6000))
M=[]
def crta(p,a,f): return np.sin(a*f+3*noise(p*22,5))
for n,cl in P.items():
    disp=None
    if n in("kosa","bijeli"): disp=lambda p,nn:.0011*np.sin(np.arctan2(p[:,2],p[:,0]+.04)*42+p[:,1]*150+2.5*noise(p*26,3))
    if n in("jakna",): disp=lambda p,nn:.0035*np.sin(p[:,1]*62+p[:,2]*30+4*noise(p*12,2))*smooth(.15,.8,np.abs(noise(p*8,5))+.25)
    if n=="marama": disp=lambda p,nn:.0014*np.sin(p[:,1]*150+np.arctan2(p[:,2],p[:,0])*9)
    cl.build(*RES[n],disp); c=np.tile(hexc(BO[n]),(len(cl.v),1)); v=cl.v; m=np.c_[v[:,0],v[:,1],np.abs(v[:,2])]
    if n=="koza":
        gs=lambda q,s:np.exp(-(((m-q)/s)**2).sum(1)); c=mix(c,hexc("#c9674f"),.42*gs([.075,1.536,.048],[.03,.018,.020])+.30*gs([.112,1.553,0],[.02,.012,.016])); c=mix(c,hexc("#8a5636"),.30*smooth(.40,.62,noise(v*300,9))*gs([.085,1.553,.046],[.03,.011,.018]))
        c=mix(c,hexc("#5a1f1c"),(v[:,0]>.082)*(np.abs(v[:,2])<.034)*smooth(.012,.004,np.abs(v[:,1]-1.500))*(0 if IZR=="mir" else 1)*(cl.n[:,0]<.55)) if IZR!="mir" else c
    if n in("jakna","ovratnik","majica","marama","dzep"): v=cl.v=cl.v+np.array([0,.036,0])
    if n in("kosa","bijeli"): c=c*(1+.22*noise(v*np.array([60,60,160]),4))[:,None]
    ro=dict(koza=.52,usne=.38,zubi=.25,kosa=.42,bijeli=.45,kovina=.25,nausnica=.3,drska=.3).get(n,.8); M.append(dict(name=n,v=v,n=cl.n,f=cl.f,c=np.c_[np.clip(c,0,1),np.full(len(v),ro)]))
glb(OUT.replace(".png",".glb"),M)
# ---- Cycles
from preview import *
s=setup(VEL,VEL,UZ,(.98,.86,.70),.42); s.render.film_transparent=True; ms=load(OUT.replace(".png",".glb"))
for o in ms:
    for p in o.data.polygons: p.use_smooth=True
    if o.name.startswith("koza"): q=o.data.materials[0].node_tree.nodes["Principled BSDF"]; q.inputs["Subsurface Weight"].default_value=.12; q.inputs["Subsurface Radius"].default_value=(.02,.008,.005)
def tvar(n,c,r=.4,m=0,tr=0):
    a=bpy.data.materials.new(n); a.use_nodes=True; q=a.node_tree.nodes["Principled BSDF"]; q.inputs["Base Color"].default_value=(*hexc(c),1); q.inputs["Roughness"].default_value=r; q.inputs["Metallic"].default_value=m; q.inputs["Transmission Weight"].default_value=tr; return a
W=lambda x,y,zz: Vector((x,-zz,y))   # glTF -> Blender
def kugla(c,r,mt,sm=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=sm,ring_count=sm//2,radius=r,location=W(*c)); o=bpy.context.object; o.data.materials.append(mt); bpy.ops.object.shade_smooth(); return o
bj,sar,zj,sj=tvar("b","#fbf8f1",.12),tvar("s","#7d4f22",.2),tvar("z","#120c0a",.08),tvar("sj","#ffffff",.1)
smj=Vector((1,-.10,.03)).normalized()
for q in (1,-1):
    c=(.0775,1.5825,.0365*q); kugla(c,.0205,bj); C=W(*c); D=Vector((1,-(-.03*q+.215),.012)).normalized()
    for r,dd,mt in ((.0128,.0100,sar),(.0082,.0160,zj)): o=kugla((0,0,0),r,mt); o.location=C+D*dd; o.scale=(1,1,1)
    o=kugla((0,0,0),.0030,sj,16); o.location=C+D*.0238+Vector((0.0004,-.0036,.0046)); m=sj.node_tree.nodes["Principled BSDF"]; m.inputs["Emission Color"].default_value=(1,1,1,1); m.inputs["Emission Strength"].default_value=1.2
# velike naočale crvena okvira
ok=tvar("ok","#c8372a",.25)
def prsten(c,R,r,rx=0):
    bpy.ops.mesh.primitive_torus_add(major_segments=72,minor_segments=14,major_radius=R,minor_radius=r,location=W(*c),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.rotation_euler=(0,math.pi/2-.05,-rx); o.data.materials.append(ok); bpy.ops.object.shade_smooth(); return o
def zica(P,r):
    cu=bpy.data.curves.new("z","CURVE"); cu.dimensions="3D"; cu.bevel_depth=r; cu.bevel_resolution=4; sp=cu.splines.new("NURBS"); sp.points.add(len(P)-1); sp.use_endpoint_u=True; sp.order_u=3
    for a,b in zip(sp.points,P): a.co=(*W(*b),1)
    o=bpy.data.objects.new("z",cu); o.data.materials.append(ok); bpy.context.collection.objects.link(o)
for q in (1,-1): prsten((.1130,1.5800,.0400*q),.0345,.0024,.14*q); zica([(.1035,1.586,.0735*q),(.090,1.588,.0835*q),(.04,1.584,.092*q),(-.004,1.580,.095*q)],.0020)
zica([(.1160,1.588,-.0075),(.1190,1.5925,0),(.1160,1.588,.0075)],.0022)
def svj(loc,e,sz,col):
    l=bpy.data.lights.new("a","AREA"); l.energy=e; l.size=sz; l.color=col; o=bpy.data.objects.new("a",l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector((0,0,1.55))-Vector(loc)).to_track_quat("-Z","Y").to_euler()
svj((1.0,-.95,2.15),21,.45,(1,.93,.84)); svj((.9,1.1,1.6),4,.8,(.75,.88,1)); svj((-.75,.65,2.1),24,.35,(1,.80,.55)); svj((-.8,-.7,1.9),9,.4,(.7,.9,1))
d=bpy.data.cameras.new("c"); d.lens=78; o=bpy.data.objects.new("c",d); bpy.context.collection.objects.link(o); cilj=Vector((0,-.012,1.592)); v=Vector((1,-.27,.03)).normalized(); o.location=cilj+v*1.24; o.rotation_euler=(-v).to_track_quat("-Z","Y").to_euler(); s.camera=o
s.render.filepath=OUT; s.view_settings.exposure=.15; s.view_settings.look="AgX - Medium High Contrast"; bpy.ops.render.render(write_still=True); print("iskra",IZR)
# pozadina: toplo svjetlo radne sobe
from PIL import Image
a=Image.open(OUT).convert("RGBA"); y,x=np.mgrid[0:VEL,0:VEL]/VEL; t=np.clip(np.hypot(x-.42,y-.40)/.78,0,1)[...,None]; A,B,C=[np.array([int(q[i:i+2],16) for i in (1,3,5)],float) for q in ("#ffd98a","#f0a03c","#b4551f")]
g=np.where(t<.5,A*(1-t*2)+B*t*2,B*(2-t*2)+C*(t*2-1)); g=Image.fromarray(g.astype("uint8")).convert("RGBA"); g.alpha_composite(a); g.convert("RGB").save(OUT)
