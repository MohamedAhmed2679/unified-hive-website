import sys;sys.path.insert(0,'/home/claude/bee3d')
from lib import *
reset()
GOLD=mat('Gold',(0.98,0.62,0.03),.3,0.,clear=.5);NAVY=mat('Navy',(0.025,0.04,0.09),.35,.3,clear=.5)
VISOR=mat('Visor',(0.01,0.015,0.03),.05,0.2,clear=1);TEAL=mat('TealGlow',(0.1,0.9,0.95),.3,0,emit=(0.15,0.95,1),estr=6)
HOLO=mat('Holo',(0.1,0.9,0.9),.2,0,emit=(0.15,0.95,1),estr=2.5,alpha=0.55);WING=mat('Wing',(0.35,0.88,0.85),.08,0,emit=(0.2,0.7,0.7),estr=0.4,alpha=0.5)
GREY=mat('Steel',(0.6,0.63,0.68),.25,.85)
root=bpy.data.objects.new('Buzz',None);bpy.context.collection.objects.link(root);P=[]
# body
ab=sphere('Abdomen',(0,0.06,0.62),(0.36,0.33,0.42),GOLD,48,32);ab.data.materials.append(NAVY)
band_materials(ab,lambda c:1 if (abs(c.z+0.15)<0.12 or abs(c.z-0.33)<0.13 or c.z<-0.75) else 0);P.append(ab)
P.append(sphere('Torso',(0,0,1.08),(0.36,0.3,0.3),NAVY));P.append(sphere('Collar',(0,-0.02,1.28),(0.3,0.26,0.1),GOLD))
P.append(hexprism('ChestRim',(0,-0.29,1.07),0.13,0.04,GOLD));P.append(hexprism('Core',(0,-0.31,1.07),0.09,0.04,TEAL))
for sx in (-1,1): P.append(sphere(f'Pad{sx}',(0.36*sx,0,1.2),(0.15,0.15,0.12),GOLD))
# head: gold helmet with big dark visor
hd=sphere('Helmet',(0,0,1.82),(0.6,0.52,0.5),GOLD,48,32);hd.data.materials.append(NAVY)
band_materials(hd,lambda c:1 if (c.z>0.62 and abs(c.x)<0.35) else 0);P.append(hd)
vz=sphere('Visor',(0,-0.18,1.76),(0.5,0.4,0.36),VISOR,48,32);P.append(vz)
# glowing happy eyes ^ ^ and smile
for sx in (-1,1): P.append(torus(f'Eye{sx}',(0.18*sx,-0.56,1.82),0.09,0.022,TEAL,rot=(math.pi/2,0,0),arc=(20,160),seg=32))
P.append(torus('Smile',(0,-0.565,1.7),0.08,0.02,TEAL,rot=(math.pi/2,0,0),arc=(-160,-20),seg=32))
# ear cups
for sx in (-1,1):
    P.append(cyl(f'Cup{sx}',(0.55*sx,0,1.8),(0.68*sx,0,1.8),0.18,GOLD));P.append(torus(f'Ring{sx}',(0.685*sx,0,1.8),0.11,0.025,TEAL,rot=(0,math.pi/2,0)))
    P.append(cyl(f'Ant{sx}',(0.18*sx,0,2.26),(0.38*sx,-0.05,2.7),0.025,NAVY));P.append(sphere(f'AntTip{sx}',(0.42*sx,-0.06,2.75),(0.14,0.07,0.09),GOLD,rot=(0,0.5*sx,0)))
    P.append(torus(f'AntGlow{sx}',(0.18*sx,0,2.27),0.04,0.012,TEAL,seg=24))
# arms out, palms up
for sx in (-1,1):
    P.append(capsule(f'Upper{sx}',(0.38*sx,0,1.12),(0.6*sx,-0.08,0.98),0.065,GREY))
    P.append(capsule(f'Fore{sx}',(0.6*sx,-0.08,0.98),(0.85*sx,-0.2,1.0),0.075,NAVY))
    P.append(torus(f'Cuff{sx}',(0.8*sx,-0.18,1.0),0.085,0.022,GOLD,rot=(0,math.pi/2,0)))
    P.append(sphere(f'Palm{sx}',(0.95*sx,-0.24,1.0),(0.13,0.11,0.05),NAVY))
# hologram hexes on the left hand, padlock on the right
for (dx,dz) in [(0,0.32),(-0.12,0.2),(0.12,0.2)]: P.append(hexprism('Holo',( -0.95+dx,-0.24,1.05+dz),0.075,0.012,HOLO))
P.append(torus('HoloBase',(-0.95,-0.24,1.06),0.1,0.008,TEAL,seg=32))
bpy.ops.mesh.primitive_cube_add(location=(0.95,-0.24,1.17));lk=bpy.context.object;lk.scale=(0.1,0.04,0.08);finish(lk,HOLO,False);P.append(lk)
P.append(torus('Shackle',(0.95,-0.24,1.26),0.065,0.016,TEAL,rot=(math.pi/2,0,0),arc=(0,180),seg=24))
# legs tucked, hovering
for sx,bend in ((-1,0),(1,1)):
    P.append(capsule(f'Thigh{sx}',(0.15*sx,0,0.32),(0.2*sx,-0.12-0.1*bend,0.1+0.1*bend),0.07,GREY))
    P.append(sphere(f'Foot{sx}',(0.21*sx,-0.18-0.1*bend,0.0+0.12*bend),(0.11,0.17,0.1),NAVY))
    P.append(sphere(f'Sole{sx}',(0.21*sx,-0.18-0.1*bend,-0.07+0.12*bend),(0.11,0.17,0.035),GOLD))
for i,(R,z) in enumerate([(0.32,-0.28),(0.22,-0.36)]): P.append(torus(f'Hover{i}',(0.1,-0.1,z),R,0.012,TEAL,seg=48))
for o in P: o.parent=root
W=[]
for sx in (-1,1):
    for up,sz in enumerate([(0.6,0.34),(0.42,0.24)]):
        e,w=wing(f'Wing{sx}{up}',(0.2*sx,0.3,1.25-0.1*up),sz,math.pi if sx<0 else 0,0,WING,root);W.append((e,sx))
        e.rotation_euler=(0.25,-(0.55 if up==0 else -0.15),math.pi+0.35 if sx<0 else -0.35)
scn=bpy.context.scene;scn.frame_start=1;scn.frame_end=24;scn.render.fps=24
for e,sx in W:
    b=e.rotation_euler.copy()
    for f in range(1,25,2):
        a=0.45 if (f//2)%2 else 0
        e.rotation_euler=(b.x+a*0.6,b.y,b.z);e.keyframe_insert('rotation_euler',frame=f)
for f,z in [(1,0.3),(12,0.38),(24,0.3)]:
    root.location=(0,0,z);root.keyframe_insert('location',frame=f)
lights_and_cam(1.5)
scn.frame_set(6);render('/home/claude/bee3d/buzz_render.png');export('/home/claude/bee3d/buzz.glb')
