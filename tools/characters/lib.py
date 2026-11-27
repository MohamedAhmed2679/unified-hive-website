import bpy, bmesh, math
from mathutils import Vector, Matrix
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
MATS={}
def mat(name,col,rough=.4,metal=0.,emit=None,estr=3.,alpha=1.,clear=.0):
    if name in MATS: return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True
    b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    try: b.inputs['Coat Weight'].default_value=clear
    except: pass
    if emit: b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=estr
    if alpha<1:
        b.inputs['Alpha'].default_value=alpha
        try: m.surface_render_method='BLENDED'
        except: m.blend_method='BLEND'
    MATS[name]=m;return m
def finish(o,m,smooth=True,mats=None):
    for mm in ([m] if m else [])+(mats or []): o.data.materials.append(mm)
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
    return o
def sphere(name,loc,scale,m,seg=32,ring=24,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=ring,location=loc,rotation=rot)
    o=bpy.context.object;o.name=name;o.scale=scale;return finish(o,m)
def cyl(name,a,b,r,m,verts=24,r2=None):
    a,b=Vector(a),Vector(b);d=b-a
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(a+b)/2)
    else: bpy.ops.mesh.primitive_cone_add(vertices=verts,radius1=r,radius2=r2,depth=d.length,location=(a+b)/2)
    o=bpy.context.object;o.name=name;o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')
    finish(o,m);return o
def capsule(name,a,b,r,m):
    o=cyl(name,a,b,r,m);j1=sphere(name+'_j1',a,(r,r,r),m,24,16);j2=sphere(name+'_j2',b,(r,r,r),m,24,16)
    o=join([o,j1,j2],name)
    while len(o.data.materials)>1: o.data.materials.pop()
    for p in o.data.polygons: p.material_index=0
    return o
def torus(name,loc,R,r,m,rot=(0,0,0),arc=None,seg=48):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=seg,minor_segments=12,location=loc,rotation=rot)
    o=bpy.context.object;o.name=name
    if arc:  # keep only verts whose local angle within arc (deg range)
        bm=bmesh.new();bm.from_mesh(o.data)
        kill=[v for v in bm.verts if not (arc[0]<=math.degrees(math.atan2(v.co.y,v.co.x))<=arc[1])]
        bmesh.ops.delete(bm,geom=kill,context='VERTS');bm.to_mesh(o.data);bm.free()
    return finish(o,m)
def band_materials(o,rule):
    """rule(local_center)->material index"""
    for p in o.data.polygons: p.material_index=rule(p.center)
def join(objs,name):
    bpy.ops.object.select_all(action='DESELECT')
    for x in objs: x.select_set(True)
    bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();o=bpy.context.object;o.name=name;return o
def hexprism(name,loc,r,depth,m,rot=(math.pi/2,0,0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=r,depth=depth,location=loc,rotation=rot)
    o=bpy.context.object;o.name=name;return finish(o,m,smooth=False)
def wing(name,root,size,yaw,pitch,m,parent):
    e=bpy.data.objects.new(name+'_pivot',None);bpy.context.collection.objects.link(e);e.location=root;e.parent=parent
    e.rotation_euler=(pitch,0,yaw)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,location=(size[0],0,0))
    w=bpy.context.object;w.name=name;w.scale=(size[0],0.012,size[1]);finish(w,m)
    # vein edges: wireframe copy
    w.parent=e;return e,w
def lights_and_cam(target_z=1.3,dist=6.2):
    bpy.ops.object.light_add(type='AREA',location=(-3,-4,5));k=bpy.context.object;k.data.energy=900;k.data.size=4;k.rotation_euler=(math.radians(50),0,math.radians(-35))
    bpy.ops.object.light_add(type='AREA',location=(4,-2,3));f=bpy.context.object;f.data.energy=350;f.data.size=4;f.rotation_euler=(math.radians(60),0,math.radians(60))
    bpy.ops.object.light_add(type='AREA',location=(0,4,4));r=bpy.context.object;r.data.energy=600;r.data.color=(0.4,0.9,1);r.rotation_euler=(math.radians(-50),0,0)
    bpy.ops.object.camera_add(location=(1.2,-dist,target_z+0.6));c=bpy.context.object
    d=Vector((0,0,target_z))-c.location;c.rotation_euler=d.to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=c
    w=bpy.data.worlds.new('W');bpy.context.scene.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0.6
def render(path,res=700,samples=48):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=samples;s.cycles.device='CPU'
    s.render.resolution_x=s.render.resolution_y=res;s.render.film_transparent=True;s.render.filepath=path
    s.view_settings.view_transform='Standard'
    bpy.ops.render.render(write_still=True)
def export(path):
    bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',use_selection=False,export_animations=True,export_apply=True,export_lights=False,export_cameras=False)
