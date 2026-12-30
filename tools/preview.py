"""Quick Cycles/Eevee-free preview: python preview.py out.png model.glb [az,el[,zoom]] ..."""
import bpy, sys, math, mathutils
from mathutils import Vector
def setup(w=900,h=560,samples=24,sky=(.55,.68,.8),strength=.9):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine="CYCLES"; s.cycles.samples=samples; s.cycles.use_denoising=True; s.render.resolution_x=w; s.render.resolution_y=h; s.render.threads_mode="FIXED"; s.render.threads=2
    wd=bpy.data.worlds.new("w"); s.world=wd; wd.use_nodes=True; b=wd.node_tree.nodes.get("Background") or wd.node_tree.nodes.new("ShaderNodeBackground"); b.inputs[0].default_value=(*sky,1); b.inputs[1].default_value=strength
    s.view_settings.view_transform="AgX"; return s
def mat(name="m",bump=.0,scale=30):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; p=t.nodes["Principled BSDF"]; a=t.nodes.new("ShaderNodeVertexColor"); a.layer_name="Color" 
    t.links.new(a.outputs[0],p.inputs["Base Color"]); t.links.new(a.outputs[1],p.inputs["Roughness"])
    if bump:
        v=t.nodes.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value=scale; c=t.nodes.new("ShaderNodeTexCoord"); t.links.new(c.outputs["Object"],v.inputs["Vector"]); b=t.nodes.new("ShaderNodeBump"); b.inputs["Strength"].default_value=bump; b.inputs["Distance"].default_value=.02; b.invert=True; t.links.new(v.outputs["Distance"],b.inputs["Height"]); t.links.new(b.outputs["Normal"],p.inputs["Normal"])
    return m
def load(path,bump=0,scale=30):
    o0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=path); new=[o for o in bpy.data.objects if o not in o0]; ms=[o for o in new if o.type=="MESH" and not o.name.startswith("Icosphere")]
    for o in ms:
        l=o.data.color_attributes; o.data.materials.clear()
        if l: l[0].name="Color"
        o.data.materials.append(mat(o.name,bump,scale))
    return ms
def bounds(ms):
    bpy.context.view_layer.update(); P=[o.matrix_world@Vector(c) for o in ms for c in o.bound_box]; return Vector([min(p[i] for p in P) for i in range(3)]),Vector([max(p[i] for p in P) for i in range(3)])
def cam(c,r,az,el,lens=70):
    d=bpy.data.cameras.new("c"); d.lens=lens; o=bpy.data.objects.new("c",d); bpy.context.collection.objects.link(o); a,e=math.radians(az),math.radians(el)
    v=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e))); o.location=c+v*r; o.rotation_euler=(-v).to_track_quat("-Z","Y").to_euler(); bpy.context.scene.camera=o; return o
def sun(az=40,el=48,e=3.2,ang=4):
    l=bpy.data.lights.new("s","SUN"); l.energy=e; l.angle=math.radians(ang); o=bpy.data.objects.new("s",l); bpy.context.collection.objects.link(o); a,q=math.radians(az),math.radians(el); v=Vector((math.sin(a)*math.cos(q),-math.cos(a)*math.cos(q),math.sin(q))); o.rotation_euler=(-v).to_track_quat("-Z","Y").to_euler()
def ground(z=0,col=(.42,.4,.36)):
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,z)); o=bpy.context.object; m=bpy.data.materials.new("g"); m.use_nodes=True; m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(*col,1); m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value=1; o.data.materials.append(m)
if __name__=="__main__":
    out,path,*views=sys.argv[1:]; from PIL import Image
    setup(760,470,10); ms=load(path,.35,24); lo,hi=bounds(ms); sun(); ground(lo.z); c=(lo+hi)/2; R=(hi-lo).length; ims=[]
    for i,v in enumerate(views or ["0,6","90,5","35,18"]):
        q=[float(x) for x in v.split(",")]; zoom=q[2] if len(q)>2 else 1; tgt=c if len(q)<6 else Vector((q[3],-q[5],q[4])); cam(tgt,R*1.95/zoom,q[0],q[1]); bpy.context.scene.render.filepath=f"{out}.{i}.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(f"{out}.{i}.png").convert("RGB"))
    n=len(ims); k=2 if n>1 else 1; W=Image.new("RGB",(760*k,470*((n+k-1)//k)))
    for i,m in enumerate(ims): W.paste(m,(760*(i%k),470*(i//k)))
    W.save(out)
