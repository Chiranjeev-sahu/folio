import sys,os,json; sys.path.insert(0,os.environ['D'])
from common import *
import bmesh
from mathutils import Matrix,Quaternion
W=int(os.environ.get('W',900)); SPP=int(os.environ.get('SPP',48)); OUT=os.environ['OUT']; os.makedirs(OUT,exist_ok=True)
s=reset(W,int(W*float(os.environ.get('ASP','1'))),SPP); world('#ffffff',.8); wt=bpy.context.scene.world.node_tree; wc=wt.nodes.new('ShaderNodeTexCoord'); ws=wt.nodes.new('ShaderNodeSeparateXYZ'); wr=wt.nodes.new('ShaderNodeValToRGB'); wt.links.new(wc.outputs['Generated'],ws.inputs[0]); wt.links.new(ws.outputs[2],wr.inputs[0]); e=wr.color_ramp.elements; e[0].position=.0; e[0].color=(.16,.16,.17,1); e[1].position=.75; e[1].color=(1,1,1,1); q=e.new(.28); q.color=(.55,.55,.56,1); wt.links.new(wr.outputs[0],wt.nodes['Background'].inputs[0]); s.cycles.seed=3
FIG=json.load(open(os.environ['D']+'/fig.json'))
P={'V':[(0,0,0),(1,0,0),(0,1,0)],'L':[(0,0,0),(1,0,0),(2,0,0),(0,1,0)],'T':[(0,0,0),(1,0,0),(2,0,0),(1,1,0)],'Z':[(0,0,0),(1,0,0),(1,1,0),(2,1,0)],'A':[(0,0,0),(1,0,0),(1,1,0),(1,1,1)],'B':[(0,0,0),(1,0,0),(1,1,0),(0,0,1)],'Y':[(0,0,0),(1,0,0),(0,1,0),(0,0,1)]}
def nodes(m): t=m.node_tree; return t,t.nodes['Principled BSDF'],t.nodes.new,t.links.new
def ramp(n,stops):
    r=n('ShaderNodeValToRGB'); e=r.color_ramp.elements
    while len(e)<len(stops): e.new(.5)
    for q,(p,c) in zip(e,stops): q.position=p; q.color=lin(c)
    return r
def walnut():
    m=mat('walnut','#6b4630',.42,coat=.25); t,b,n,l=nodes(m); co=n('ShaderNodeTexCoord'); mp=n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,3.2,3.2); l(co.outputs['Object'],mp.inputs[0])
    w=n('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=2.1; w.inputs['Detail'].default_value=7; w.inputs['Distortion'].default_value=1.1; l(mp.outputs[0],w.inputs['Vector'])
    r=ramp(n,[(.3,'#3a2114'),(.48,'#6a4328'),(.56,'#4b2c1a'),(.72,'#7d5434')]); l(w.outputs[0],r.inputs[0]); l(r.outputs[0],b.inputs['Base Color']); return m
def marble():
    m=mat('marble','#f1efec',.16,coat=.3); t,b,n,l=nodes(m); co=n('ShaderNodeTexCoord'); w=n('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=.42; w.inputs['Detail'].default_value=6; w.inputs['Roughness'].default_value=.5; w.inputs['Distortion'].default_value=1.9; l(co.outputs['Object'],w.inputs['Vector'])
    r=ramp(n,[(.44,'#f1efeb'),(.492,'#d9d5cf'),(.5,'#8d877f'),(.508,'#dedad4'),(.56,'#f3f1ed')]); l(w.outputs[0],r.inputs[0]); l(r.outputs[0],b.inputs['Base Color']); return m
M={'V':mat('steel','#c9c9cb',.13,metal=1),'L':mat('red','#e2331a',.2,coat=.6),'T':marble(),'Z':mat('green','#0a4a34',.2,coat=.7),'A':mat('yellow','#f6b91c',.5,coat=.1),'B':walnut(),'Y':mat('clay','#efc3ac',.62)}
D6=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]
O={}
for k,cells in P.items():
    bm=bmesh.new(); c=Vector([sum(v[i] for v in cells)/len(cells) for i in range(3)])
    for v in cells:
        for d in D6:
            if tuple(v[i]+d[i] for i in range(3)) in cells: continue
            d=Vector(d); u=Vector((d.y,d.z,d.x)); w=d.cross(u); m=Vector(v)+d*.5-c
            bm.faces.new([bm.verts.new(m+(u*a+w*b_)*.5) for a,b_ in((-1,-1),(1,-1),(1,1),(-1,1))])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.001); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bmesh.ops.dissolve_limit(bm,angle_limit=.01,verts=bm.verts,edges=bm.edges)
    me=bpy.data.meshes.new(k); bm.to_mesh(me); o=bpy.data.objects.new(k,me); bpy.context.collection.objects.link(o); me.materials.append(M[k]); o['c']=c
    x=o.modifiers.new('d','DISPLACE'); x.strength=-.016; x.mid_level=0
    x=o.modifiers.new('b','BEVEL'); x.width=.075; x.segments=6; x.limit_method='ANGLE'; x.angle_limit=.6; x.harden_normals=False
    for p in me.polygons: p.use_smooth=True
    x=o.modifiers.new('w','WEIGHTED_NORMAL'); x.keep_sharp=False
    o.rotation_mode='QUATERNION'; O[k]=o
def pose(f,yaw=0):
    a=FIG[f]; cells=[]; r={}
    for n,R,t in a:
        R=Matrix(R); t=Vector(t); cells+=[R@Vector(v)+t for v in P[n]]
        r[n]=[R.to_quaternion(),R@Vector([sum(v[i] for v in P[n])/len(P[n]) for i in range(3)])+t]
    lo=[min(c[i] for c in cells) for i in range(3)]; hi=[max(c[i] for c in cells) for i in range(3)]
    o=Vector(((lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]-.5)); q=Quaternion((0,0,1),math.radians(yaw))
    return {n:(q@a,q@(b-o)) for n,(a,b) in r.items()}
YAW=json.loads(os.environ.get('YAWS','{}')); poses={f:pose(f,YAW.get(f,0)) for f in FIG}
def smooth(t): return t*t*t*(t*(6*t-15)+10)
def put(a,b,t):
    # Pieces leave from the top down and land from the bottom up; each one lifts, turns and drops.
    A,B=poses[a],poses[b]; up=sorted(P,key=lambda n:-A[n][1].z); 
    for n in P:
        i=up.index(n)/6; st=i*.34; u=smooth(max(0,min(1,(t-st)/.66))); (qa,pa),(qb,pb)=A[n],B[n]
        if qa.dot(qb)<0: qb=-qb
        o=O[n]; mid=pa.lerp(pb,u); out=Vector((mid.x,mid.y,0)); out=out.normalized() if out.length>.05 else Vector((math.cos(i*6),math.sin(i*6),0))
        k=math.sin(math.pi*u); o.location=mid+out*k*1.55+Vector((0,0,k*(1.2+.5*(1-i)))); o.rotation_quaternion=qa.slerp(qb,u)
def drop(b,t):
    B=poses[b]; up=sorted(P,key=lambda n:B[n][1].z)
    for n in P:
        i=up.index(n)/6; u=max(0,min(1,(t-i*.42)/.58)); e=1-(1-u)**3; q,p=B[n]; o=O[n]
        o.location=p+Vector((math.cos(i*9)*1.6,math.sin(i*9)*1.6,6.5))*(1-e); o.rotation_quaternion=Quaternion(Vector((math.sin(i*5),math.cos(i*3),.4)).normalized(),(1-e)*2.4)@q
catcher(0,120)
area((-7,-9,13),(0,0,1),4,1250,'#fff8ef'); area((11,-6,6),(0,0,1.5),9,240,'#ffffff'); area((2,10,9),(0,0,2),8,260,'#ffffff')
v=Vector((-1,-1.5,1.02)).normalized(); TZ=float(os.environ.get('TZ',2)); cam(v*40+Vector((0,0,TZ)),(0,0,TZ),float(os.environ.get('ORTHO',9)))
import time
for job in os.environ['JOBS'].split(','):   # still:name | move:a:b:N:i | drop:b:N:i
    k,*r=job.split(':')
    if k=='still': put(r[0],r[0],0); fn=r[0]
    elif k=='move': put(r[0],r[1],int(r[3])/int(r[2])); fn=f'{r[1]}-{r[3]}'
    elif k=='lift':   # lift:figure:piece:dx:dy:dz:turn:name
        put(r[0],r[0],0); O[r[1]].location+=Vector([float(x) for x in r[2:5]]); O[r[1]].rotation_quaternion=Quaternion(Vector((.3,.5,1)).normalized(),math.radians(float(r[5])))@O[r[1]].rotation_quaternion; fn=r[6]
    else: drop(r[0],int(r[2])/int(r[1])); fn=f'drop-{r[2]}'
    if os.path.exists(f'{OUT}/{fn}.png') and not os.environ.get('FORCE'): continue
    s.render.filepath=f'{OUT}/{fn}.png'; T=time.time(); bpy.ops.render.render(write_still=True); print('TOOK',fn,round(time.time()-T,1),flush=True)
