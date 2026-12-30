import sys, bpy; from preview import *
out,path,w,az,el=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]); names=sys.argv[6:]
setup(1300,420,8); ms=load(path,0); ms=[m for m in ms if not names or any(m.name.split('.')[0]==n for n in names)]; keep=set(ms)
for o in list(bpy.data.objects):
    if o.type=="MESH" and o not in keep: bpy.data.objects.remove(o)
x=0
for m in ms:
    lo,hi=bounds([m]); m.location.x+=x-lo.x; m.location.z-=lo.z; x+=(hi.x-lo.x)+w
    if m.data.materials: m.data.materials[0].use_backface_culling=False
lo,hi=bounds(ms); sun(); ground(lo.z); c=(lo+hi)/2; cam(c,max((hi-lo).x*1.02,(hi-lo).z*3.3)*70/36*1.0,az,el); bpy.context.scene.render.filepath=out; bpy.ops.render.render(write_still=True)
