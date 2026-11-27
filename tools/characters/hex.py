import sys;sys.path.insert(0,'/home/claude/bee3d')
from lib import *
reset()
GOLD=mat('Gold',(0.98,0.62,0.03),.32,0.,clear=.4);NAVY=mat('Navy',(0.025,0.04,0.09),.38,.25,clear=.5)
TEAL=mat('TealGlow',(0.1,0.9,0.95),.3,0,emit=(0.15,0.95,1),estr=4);WING=mat('Wing',(0.45,0.9,0.95),.08,0,emit=(0.2,0.7,0.8),estr=0.4,alpha=0.5)
WHITE=mat('White',(0.95,0.96,0.97),.2);PUPIL=mat('Pupil',(0.02,0.06,0.1),.15,clear=1);IRIS=mat('Iris',(0.05,0.35,0.42),.2)
GREY=mat('Steel',(0.35,0.38,0.42),.3,.8)
root=bpy.data.objects.new('Hex',None);bpy.context.collection.objects.link(root)
P=[]
# abdomen with stripes
ab=sphere('Abdomen',(0,0.08,0.78),(0.44,0.4,0.5),GOLD,64,48);ab.data.materials.append(NAVY)
band_materials(ab,lambda c:1 if (abs(c.z+0.2)<0.13 or abs(c.z-0.35)<0.14 or c.z<-0.8) else 0);P.append(ab)
P.append(cyl('Stinger',(0,0.35,0.42),(0,0.62,0.18),0.09,GOLD,r2=0.0))
# thorax + chest armour + shield
P.append(sphere('Thorax',(0,0,1.28),(0.4,0.33,0.34),NAVY))
P.append(sphere('ChestPlate',(0,-0.1,1.27),(0.34,0.25,0.3),NAVY))
P.append(hexprism('ChestRim',(0,-0.33,1.28),0.17,0.04,GOLD))
P.append(hexprism('Shield',(0,-0.35,1.28),0.13,0.04,TEAL))
bpy.ops.mesh.primitive_cube_add(location=(0,-0.38,1.25));lk=bpy.context.object;lk.scale=(0.05,0.012,0.04);finish(lk,NAVY,False);P.append(lk)
P.append(torus('Shackle',(0,-0.38,1.3),0.032,0.01,NAVY,rot=(math.pi/2,0,0),arc=(0,180),seg=24))
for sx in (-1,1): P.append(sphere(f'Pad{sx}',(0.38*sx,-0.02,1.42),(0.16,0.16,0.13),GOLD))
# head
hd=sphere('Head',(0,-0.02,1.98),(0.5,0.46,0.46),GOLD,64,48);hd.data.materials.append(NAVY)
band_materials(hd,lambda c:1 if c.z>0.22+0.18*abs(c.x) else 0);P.append(hd)
for sx in (-1,1):
    x=0.17*sx
    P.append(sphere(f'Eye{sx}',(x,-0.38,2.02),(0.13,0.07,0.16),WHITE))
    P.append(sphere(f'Iris{sx}',(x+0.01*sx,-0.44,2.0),(0.085,0.03,0.11),IRIS))
    P.append(sphere(f'Pupil{sx}',(x+0.01*sx,-0.465,2.0),(0.055,0.02,0.075),PUPIL))
    P.append(sphere(f'Glint{sx}',(x-0.03,-0.48,2.05),(0.022,0.01,0.022),WHITE))
    P.append(cyl(f'Brow{sx}',(0.08*sx,-0.42,2.17),(0.26*sx,-0.37,2.21),0.025,NAVY))
P.append(torus('Smile',(0,-0.42,1.86),0.12,0.018,NAVY,rot=(math.pi/2,0,0),arc=(-160,-20)))
# antennae
for sx in (-1,1):
    P.append(cyl(f'Ant{sx}',(0.12*sx,0,2.38),(0.32*sx,-0.05,2.85),0.025,NAVY))
    P.append(sphere(f'AntTip{sx}',(0.36*sx,-0.06,2.9),(0.13,0.07,0.08),GOLD,rot=(0,0.5*sx,0)))
# headset
P.append(torus('Band',(0,-0.02,2.0),0.54,0.03,NAVY,rot=(0,math.pi/2,0),arc=(-10,190)))
for sx in (-1,1):
    P.append(cyl(f'Cup{sx}',(0.48*sx,-0.02,1.98),(0.6*sx,-0.02,1.98),0.15,NAVY))
    P.append(torus(f'CupRing{sx}',(0.605*sx,-0.02,1.98),0.1,0.022,TEAL,rot=(0,math.pi/2,0)))
P.append(cyl('MicArm',(-0.52,-0.1,1.88),(-0.2,-0.45,1.74),0.02,NAVY));P.append(sphere('Mic',(-0.17,-0.47,1.73),(0.05,0.04,0.035),NAVY))
# arms: left hand on hip, right thumbs-up
P.append(capsule('ArmL1',(-0.42,0,1.38),(-0.62,-0.05,1.08),0.075,NAVY));P.append(capsule('ArmL2',(-0.62,-0.05,1.08),(-0.36,-0.12,0.92),0.07,NAVY))
P.append(torus('CuffL',(-0.62,-0.05,1.08),0.085,0.025,GOLD,rot=(0,0.6,0)));P.append(sphere('HandL',(-0.33,-0.13,0.9),(0.1,0.09,0.1),NAVY))
P.append(capsule('ArmR1',(0.42,0,1.38),(0.66,-0.05,1.22),0.075,NAVY));P.append(capsule('ArmR2',(0.66,-0.05,1.22),(0.72,-0.12,1.58),0.07,NAVY))
P.append(torus('CuffR',(0.72,-0.11,1.55),0.085,0.025,GOLD,rot=(0.2,0,0)));P.append(sphere('HandR',(0.74,-0.14,1.72),(0.13,0.05,0.15),NAVY,rot=(0,-0.25,0)))
for i,dx in enumerate((-0.07,-0.02,0.03,0.08)): P.append(capsule(f'Finger{i}',(0.74+dx,-0.14,1.8),(0.74+dx*1.5,-0.14,1.9+0.02*(i in (1,2))),0.028,NAVY))
P.append(capsule('ThumbR',(0.64,-0.14,1.7),(0.57,-0.15,1.8),0.03,NAVY))
# legs + boots
for sx in (-1,1):
    P.append(capsule(f'Leg{sx}',(0.17*sx,0.02,0.42),(0.22*sx,-0.02,0.2),0.085,NAVY))
    b=sphere(f'Boot{sx}',(0.23*sx,-0.08,0.11),(0.14,0.22,0.11),NAVY);P.append(b)
    P.append(sphere(f'Sole{sx}',(0.23*sx,-0.08,0.03),(0.15,0.23,0.04),GOLD))
    P.append(cyl(f'BootTop{sx}',(0.22*sx,-0.02,0.2),(0.22*sx,-0.02,0.27),0.12,GOLD))
    P.append(hexprism(f'Buckle{sx}',(0.23*sx,-0.27,0.13),0.04,0.02,GOLD))
for o in P: o.parent=root
# wings with flap animation
W=[]
for sx in (-1,1):
    for up,(sz,pitch) in enumerate([((0.55,0.3),0.35),((0.4,0.22),-0.25)]):
        e,w=wing(f'Wing{sx}{up}',(0.2*sx,0.3,1.42-0.1*up),sz,math.pi if sx<0 else 0,0,WING,root);W.append((e,sx))
        e.rotation_euler=(0.25, -(0.55 if up==0 else -0.15), math.pi+0.35 if sx<0 else -0.35)
scn=bpy.context.scene;scn.frame_start=1;scn.frame_end=24;scn.render.fps=24
for e,sx in W:
    base=e.rotation_euler.copy()
    for f,a in [(1,0),(3,0.45),(5,0),(7,0.45),(9,0),(11,0.45),(13,0),(15,0.45),(17,0),(19,0.45),(21,0),(23,0.45),(24,0.2)]:
        e.rotation_euler=(base.x+a*0.6,base.y,base.z);e.keyframe_insert('rotation_euler',frame=f)
for f,z in [(1,0),(12,0.06),(24,0)]:
    root.location=(0,0,z);root.keyframe_insert('location',frame=f)
lights_and_cam()
scn.frame_set(6)
render('/home/claude/bee3d/hex_render.png')
export('/home/claude/bee3d/hex.glb')
