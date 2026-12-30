import sys,os,json; D=os.environ['D']; sys.path.insert(0,D)
from common import *
import random
from bpy_extras.object_utils import world_to_camera_view as wv
W,H,SPP=int(os.environ.get('W',1200)),int(os.environ.get('H',900)),int(os.environ.get('SPP',40)); OUT=os.environ.get('OUT',D+'/p.png')
s=reset(W,H,SPP); world('#ffffff',.75)
panel=mat('panel','#e9e8e4',.42); lip=mat('lip','#f7f6f3',.35,coat=.2); hole=mat('hole','#141414',.6); ring=mat('ring','#d9d9d6',.2,metal=1); sleeve=mat('sl','#1b1b1c',.32,coat=.3)
col={k:'#2468ff' for k in ('red','yellow','green','sky','pink')}
cm={k:mat(k,v,.38,coat=.25) for k,v in col.items()}
names=[['Tally','Apollo','Clay','ZeroBounce','HubSpot'],['Public sources','n8n','AI','Smartlead','Slack'],['Deal notes','Reviewer','Python','SQLite','Your stack']]
CX,CZ,GAP=3.35,2.75,.62
font=bpy.data.fonts.load(D+'/mona.ttf'); inkm=mat('inkm','#26262a',.6); dim=mat('dim','#9b9a96',.6)
box((5*CX+.7,.7,3*CZ+.55),(0,.35,0),panel,.34,12)
J={}; LAB={}
def text(t,x,z,size,m,al='CENTER'):
    c=bpy.data.curves.new('x','FONT'); c.body=t; c.font=font; c.size=size; c.align_x=al; c.extrude=.004; o=bpy.data.objects.new('x',c); bpy.context.collection.objects.link(o); o.location=(x,-.006,z); o.rotation_euler=(math.pi/2,0,0); o.data.materials.append(m)
grv=mat('grv','#d3d2cd',.6)
for i in range(1,5): box((.03,.02,3*CZ-.5),((i-2.5)*CX,0,0),grv,.004,1)
for i in range(1,3): box((5*CX-.4,.02,.03),(0,0,(1.5-i)*CZ),grv,.004,1)
for r in range(3):
    for c in range(5):
        n=names[r][c]; X,Z=(c-2)*CX,(1-r)*CZ; text(n,X,Z+.66,.4,dim if n=='Your stack' else inkm)
        for side,dx in (('in',-GAP),('out',GAP)):
            x,z=X+dx,Z-.12; J[n,side]=(x,z)
            bpy.ops.mesh.primitive_torus_add(major_radius=.36,minor_radius=.09,major_segments=64,minor_segments=20,location=(x,-.02,z),rotation=(math.pi/2,0,0)); o=bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(ring)
            bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.33,depth=.04,location=(x,-.01,z),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(hole)
def plug(x,z,m,out=0):
    for rad,y0,y1,mm in ((.27,.1,-.2,ring),(.33,-.2,-.95,m),(.24,-.95,-1.25,m)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=rad,depth=abs(y1-y0),location=(x,(y0+y1)/2-out,z),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(mm); b=o.modifiers.new('b','BEVEL'); b.width=.06; b.segments=4; bpy.ops.object.shade_auto_smooth(); TMP.append(o)
TMP=[]; paths=[]
ease=lambda t: 1-(1-t)**3
def cable(a,b,m,sag,out,t):
    if t<=0: return
    (x0,z0),(x1,z1)=J[a,'out'],J[b,'in']; e=ease(min(1,t/.8)); lift0=max(0,1-t/.25)*1.0; lift1=math.sin(math.pi*min(1,t/.8))*1.5
    X,Z=x0+.75+(x1-x0-.75)*e,z0-.7+(z1-z0+.7)*e
    if t>=.8: X,Z=x1,z1
    k0=1+(.0 if t>=1 else .5*(1-e)+.16*math.sin((t-.7)*21)*(t>.7)); S=(sag+.12*abs(X-x0))*k0
    plug(x0,z0,m,lift0); plug(X,Z,m,lift1); lo=min(z0,Z)
    p=[Vector((x0,-1.15-lift0,z0)),Vector((x0,-out-.2-lift0,z0-.08)),Vector((x0+(X-x0)*.22,-out-.5,lo-S+(z0-lo)*.4)),Vector((x0+(X-x0)*.78,-out-.5-lift1*.5,lo-S+(Z-lo)*.4)),Vector((X,-out-.2-lift1,Z-.08)),Vector((X,-1.15-lift1,Z))]
    k=[p[0],p[0]]+p+[p[-1],p[-1]]; q=[]
    for i in range(len(k)-3):
        for s_ in range(20):
            u=s_/20; A,B,C,E=k[i:i+4]; q.append((A*(1-u)**3+B*(3*u**3-6*u*u+4)+C*(-3*u**3+3*u*u+3*u+1)+E*u**3)/6)
    TMP.append(tube(q,.135,m)); paths.append(q)
SETS={'outbound':('yellow',['Apollo','Clay','ZeroBounce','AI','HubSpot']),'engine':('red',['Public sources','AI','Python','SQLite']),'inbound':('green',['Tally','n8n','Slack','HubSpot']),'reverse':('sky',['Deal notes','AI','Reviewer']),'signals':('pink',['Public sources','Reviewer','Python'])}
def runs(n):
    if n=='all': return [r for r in runs('outbound') if r[1]!='HubSpot']+runs('inbound')+runs('signals')
    c,l=SETS[n]; return [(a,b,c) for a,b in zip(l,l[1:])]
SAG={('ZeroBounce','AI'):.45,('AI','HubSpot'):.9,('n8n','Slack'):.45}
bpy.ops.mesh.primitive_plane_add(size=80,location=(0,.75,0),rotation=(math.pi/2,0,0)); bpy.context.object.is_shadow_catcher=True
area((-9,-14,13),(0,0,0),7,2300,'#fffaf3'); area((12,-12,-2),(0,0,0),12,500,'#eaf3ff')
dr=Vector((float(os.environ.get('YAW',.2)),-1,.2)).normalized(); cam(dr*60+Vector((0,0,-.35)),(0,0,-.35),float(os.environ.get('ORTHO',20.2)))
sc=bpy.context.scene; pr=lambda v:[round(q,4) for q in (lambda c:(c.x,1-c.y))(wv(sc,sc.camera,Vector(v)))]
m=cm['red']; X,Z=J['Reviewer','out'][0]+1.0,J['Reviewer','out'][1]-.15; Y=-1.5
for rad,a,b_,mm in ((.27,0,.32,ring),(.33,.32,1.07,m),(.24,1.07,1.37,m)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=rad,depth=b_-a,location=(X,Y,Z+(a+b_)/2-.3)); o=bpy.context.object; o.data.materials.append(mm); bb=o.modifiers.new('b','BEVEL'); bb.width=.06; bb.segments=4; bpy.ops.object.shade_auto_smooth()
p=[Vector((X,Y,Z+1.0)),Vector((X,Y,Z+1.9)),Vector((X+.1,Y,Z+3.0)),Vector((X+.9,Y-.1,Z+4.6)),Vector((X+1.3,Y,Z+7)),Vector((X+1.2,Y,Z+10))]
k=[p[0],p[0]]+p+[p[-1],p[-1]]; q=[]
for i in range(len(k)-3):
    for s_ in range(24):
        u=s_/24; A,B,C,E=k[i:i+4]; q.append((A*(1-u)**3+B*(3*u**3-6*u*u+4)+C*(-3*u**3+3*u*u+3*u+1)+E*u**3)/6)
tube(q,.135,m)
t=Vector((X,0,Z+.35)); d2=Vector((.42,-1,.24)).normalized(); cam(t+d2*60,t,8.6)
s.render.filepath=OUT; bpy.ops.render.render(write_still=True)
