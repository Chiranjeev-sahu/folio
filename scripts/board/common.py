import bpy, math, sys
from mathutils import Vector
def reset(w,h,spp,alpha=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles
    c.device='CPU'; c.samples=spp; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=10; c.transmission_bounces=10; c.transparent_max_bounces=12; c.caustics_refractive=True; c.blur_glossy=.6; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.sample_clamp_indirect=4
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.render.film_transparent=alpha; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    s.view_settings.view_transform='AgX' if False else 'Standard'; s.render.use_persistent_data=True
    return s
def lin(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v)+(1,)
def mat(name,col,rough=.5,metal=0,trans=0,ior=1.45,coat=0,sss=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; i=b.inputs
    i['Base Color'].default_value=lin(col); i['Roughness'].default_value=rough; i['Metallic'].default_value=metal; i['IOR'].default_value=ior
    i['Transmission Weight'].default_value=trans; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.08
    if sss: i['Subsurface Weight'].default_value=sss; i['Subsurface Radius'].default_value=(.3,.3,.35)
    return m
def world(col,strength=1):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes['Background']; n.inputs[0].default_value=lin(col); n.inputs[1].default_value=strength
def area(loc,target,size,energy,col='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=energy; l.size=size; l.color=lin(col)[:3]
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def cam(loc,target,ortho=None,lens=85):
    d=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if ortho: d.type='ORTHO'; d.ortho_scale=ortho
    else: d.lens=lens
    d.clip_end=500; bpy.context.scene.camera=o; return o
def box(size,loc,m,bevel=.08,seg=5,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=size; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='NONE'
    bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o
def ball(r,loc,m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=r,location=loc); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(m); return o
def tube(pts,r,m,cyc=False,kind='NURBS',res=24):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.resolution_u=res; c.use_fill_caps=True
    sp=c.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    sp.use_cyclic_u=cyc; o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); o.data.materials.append(m); return o
def catcher(z,size=60):
    bpy.ops.mesh.primitive_plane_add(size=size,location=(0,0,z)); o=bpy.context.object; o.is_shadow_catcher=True; return o
