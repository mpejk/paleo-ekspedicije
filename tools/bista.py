"""Bista Iskre Kremen za projektor na stolu u kampu. Glava je ista kao na portretu (iskra.py). Dijelovi: glava (okreće se), poprsje, projektor. python bista.py <izlaz.glb>"""
import sys, os, re
IZL=sys.argv[1]; T=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"iskra.py")).read()
sys.argv=["x","x.png","mir"]; exec(T[:T.index("# tijelo:")])
for red in T.splitlines():
    if red.startswith('z("trep")') or red.startswith('BO=dict'): exec(red)
def zapis(n,S=36,Q=18):  # kugla
    a=np.linspace(0,2*np.pi,S+1); b=np.linspace(0,np.pi,Q+1); A,B=np.meshgrid(a,b); p=np.stack([np.cos(B),np.sin(B)*np.cos(A),np.sin(B)*np.sin(A)],-1).reshape(-1,3); i=np.arange(Q)[:,None]*(S+1)+np.arange(S)[None]; i=i.ravel()
    return p,np.r_[np.c_[i,i+1,i+S+1],np.c_[i+1,i+S+2,i+S+1]]
def kugla(c,r,S=28,Q=14): p,f=zapis(0,S,Q); return np.asarray(c)+p*r,p,f
def cijev(P,r,S=8,zatv=False):
    P=np.asarray(P,float); n=len(P); t=np.roll(P,-1,0)-np.roll(P,1,0) if zatv else np.gradient(P,axis=0); t/=np.linalg.norm(t,axis=1)[:,None]; u=np.cross(t,[.13,1,.21]); u/=np.linalg.norm(u,axis=1)[:,None]; w=np.cross(t,u); a=np.linspace(0,2*np.pi,S,endpoint=False)
    N=(u[:,None]*np.cos(a)[None,:,None]+w[:,None]*np.sin(a)[None,:,None]); V=P[:,None]+N*r; m=n if zatv else n-1; f=[]
    for i in range(m):
        j=(i+1)%n
        for k in range(S): l=(k+1)%S; f+=[[i*S+k,j*S+k,i*S+l],[i*S+l,j*S+k,j*S+l]]
    return V.reshape(-1,3),N.reshape(-1,3),np.array(f)
# ---- poprsje: jakna do ispod ramena, ovratnik, marama, džepovi. Dno se u igri rasplinjuje u svjetlu projektora.
z("jakna").tube([(-.02,1.17,0,.140,.100,.098),(-.022,1.265,0,.148,.085,.085),(-.02,1.325,0,.085,.066,.066)],k=.04,up=up,n=2.2); z("jakna").tube([(-.02,1.285,.105,.062,.060,.060),(-.022,1.235,.170,.058,.060,.060),(-.02,1.165,.190,.048,.050,.050)],k=.04,up=up,mirror=True)
z("jakna").tube([(-.4,1.075,0,.5,.045,.10),(.4,1.075,0,.5,.045,.10)],k=.006,cut=True,n=6)
z("ovratnik").tube([(-.078,1.352,.0,.014,.026,.022),(-.052,1.352,.064,.014,.026,.022),(.010,1.330,.082,.013,.026,.022),(.066,1.286,.062,.011,.024,.020),(.092,1.240,.034,.006,.014,.010)],k=.012,mirror=True)
z("majica").tube([(.058,1.30,0,.040,.030,.02),(.074,1.22,0,.030,.022,.02),(.082,1.165,0,.022,.018,.02)],k=.02,up=up)
z("marama").tube([(-.020+.066*np.cos(t),1.366-.026*np.cos(t)+.004*np.sin(3*t),.064*np.sin(t),.017,.018+.003*np.sin(5*t),.017) for t in np.linspace(0,2*np.pi,19)],k=.012); z("marama").ball((.060,1.338,.004),(.017,.016,.018),k=.008); z("marama").tube([(.064,1.332,.006,.012,.010,.008),(.092,1.292,.026,.020,.007,.007),(.104,1.246,.036,.010,.004,.004)],k=.006,up=up)
RES=dict(usta=(.0024,300),trep=(.0014,700),koza=(.0036,9500),usne=(.0014,1300),kapci=(.0014,1600),obrve=(.0018,600),kosa=(.0046,12000),bijeli=(.0036,1900),traka=(.004,500),drska=(.0030,300),kovina=(.0030,200),dlaka=(.0030,300),nausnica=(.0020,800),jakna=(.0055,3200),ovratnik=(.0045,1300),majica=(.005,500),marama=(.0045,2000))
G=dict(poprsje="jakna ovratnik majica marama".split()); DI={"poprsje":[],"glava":[]}
for n,cl in P.items():
    disp=None
    if n in("kosa","bijeli"): disp=lambda p,nn:.0014*np.sin(np.arctan2(p[:,2],p[:,0]+.04)*30+p[:,1]*110+2.5*noise(p*26,3))
    if n=="jakna": disp=lambda p,nn:.0032*np.sin(p[:,1]*52+p[:,2]*24+4*noise(p*11,2))*smooth(.15,.8,np.abs(noise(p*8,5))+.25)
    cl.build(*RES[n],disp); v=cl.v; c=np.tile(hexc(BO[n]),(len(v),1)); m=np.c_[v[:,0],v[:,1],np.abs(v[:,2])]
    if n=="koza": c=mix(c,hexc("#c9674f"),.42*np.exp(-(((m-[.075,1.536,.048])/[.03,.018,.020])**2).sum(1))+.30*np.exp(-(((m-[.112,1.553,0])/[.02,.012,.016])**2).sum(1)))
    if n in G["poprsje"]: v=v+np.array([0,.036,0])
    if n in("kosa","bijeli"): c=c*(1+.22*noise(v*np.array([60,60,160]),4))[:,None]
    if n=="jakna": c=c*(1+.10*noise(v*26,6))[:,None]
    ro=dict(koza=.55,usne=.42,kosa=.46,bijeli=.5,kovina=.3,nausnica=.35).get(n,.86)
    d=next((k for k,L in G.items() if n in L),"glava"); DI[d].append((v,cl.n,cl.f,np.c_[np.clip(c,0,1),np.full(len(v),ro)]))
def dodaj(d,m,b,ro): v,nn,f=m; DI[d].append((v,nn,f,np.c_[np.tile(hexc(b),(len(v),1)),np.full(len(v),ro)]))
for q in (1,-1):
    c=np.array([.0775,1.5825,.0365*q]); dodaj("glava",kugla(c,.0205),"#fbf8f1",.25); D=np.array([1,.0,.06*q]); D/=np.linalg.norm(D)
    dodaj("glava",kugla(c+D*.0100,.0128,24,12),"#7d4f22",.25); dodaj("glava",kugla(c+D*.0160,.0082,20,10),"#120c0a",.15); dodaj("glava",kugla(c+D*.0226+np.array([.001,.0046,.0030]),.0021,10,6),"#ffffff",.3)
    a=np.linspace(0,2*np.pi,44,endpoint=False); s=.14*q; o=np.array([.1130,1.5800,.0400*q]); R=.0345
    dodaj("glava",cijev([o+[ -R*np.cos(t)*np.sin(s)*1.0,R*np.sin(t),R*np.cos(t)*np.cos(s)] for t in a],.0026,8,True),"#c8372a",.35)
    dodaj("glava",cijev(cr([(.1035,1.586,.0735*q),(.090,1.588,.0835*q),(.04,1.584,.092*q),(-.004,1.580,.095*q)],10),.0021,6),"#c8372a",.35)
dodaj("glava",cijev(cr([(.1160,1.588,-.0075),(.1190,1.5925,0),(.1160,1.588,.0075)],6),.0023,6),"#c8372a",.35)
# projektor: niska metalna baza s narančastim prstenom i staklenom lećom (y=0 je ploha stola)
def tokar(P,S=40):
    P=np.asarray(P,float); a=np.linspace(0,2*np.pi,S,endpoint=False); V=np.stack([P[:,None,0]*np.cos(a),np.repeat(P[:,1:2],S,1),P[:,None,0]*np.sin(a)],-1).reshape(-1,3); f=[]
    for i in range(len(P)-1):
        for k in range(S): l=(k+1)%S; f+=[[i*S+k,(i+1)*S+k,i*S+l],[i*S+l,(i+1)*S+k,(i+1)*S+l]]
    m=trimesh.Trimesh(V,f,process=False); return V,np.array(m.vertex_normals),np.array(f)
DI["projektor"]=[]
for P2,b,ro in (([(.0,.0),(.135,.0),(.150,.008),(.150,.030),(.141,.040),(.118,.044)],"#3a4348",.45),([(.150,.012),(.1535,.013),(.1535,.025),(.150,.026)],"#f08a24",.4),([(.118,.044),(.112,.050),(.104,.050),(.100,.045)],"#c9ced0",.3)): dodaj("projektor",tokar(P2),b,ro)
dodaj("leca",tokar([(.100,.045),(.070,.049),(.035,.051),(.0005,.052)]),"#bff4ee",.2) if DI.setdefault("leca",[]) is not None else 0
M=[]
for d,L in DI.items():
    o=0; F=[]
    for v,n,f,c in L: F.append(f+o); o+=len(v)
    M.append(dict(name=d,v=np.vstack([x[0] for x in L]),n=np.vstack([x[1] for x in L]),f=np.vstack(F),c=np.vstack([x[3] for x in L])))
    print(d,len(M[-1]["v"]),len(M[-1]["f"]),M[-1]["v"].min(0).round(3),M[-1]["v"].max(0).round(3))
if len(sys.argv)>3 or os.environ.get("SLIKA"):
    for m in M:
        if m["name"] in("poprsje","glava"): m["v"]=(m["v"]-np.array([0,1.154,0]))*.8+np.array([0,.075,0])
glb(IZL,M); print(os.path.getsize(IZL)//1024,"KB")
