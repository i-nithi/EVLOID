import bpy, math, os
from mathutils import Vector, Matrix
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for block in bpy.data.materials: bpy.data.materials.remove(block)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.use_denoising = True
scene.render.image_settings.file_format = 'PNG'
scene.render.film_transparent = True
scene.view_settings.view_transform = 'AgX'
scene.world.color = (0.22, 0.22, 0.22)

def rgba(hexstr):
    def linear(c):
        c=int(c,16)/255
        return c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4
    return tuple(linear(hexstr[i:i+2]) for i in (0,2,4)) + (1,)
def material(name, color, metallic, roughness):
    m=bpy.data.materials.new(name); m.diffuse_color=rgba(color); m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=rgba(color); bs.inputs['Metallic'].default_value=metallic; bs.inputs['Roughness'].default_value=roughness
    return m
espresso=material('Espresso ceramic #352C25','352C25',.05,.48)
copper=material('Copper #A66B48','A66B48',.68,.34)
font=bpy.data.fonts.load(str(ROOT/'fonts/BebasNeue-Regular.ttf'))
root=bpy.data.objects.new('DSA_Sculpture',None); scene.collection.objects.link(root)
groups=[]; cursor=0
for letter in 'DSA':
    group=bpy.data.objects.new(letter+'_Group',None); scene.collection.objects.link(group); group.parent=root; groups.append(group)
    curve=bpy.data.curves.new(letter+'_outline','FONT'); curve.body=letter; curve.font=font; curve.size=2; curve.resolution_u=12; curve.extrude=.018; curve.bevel_depth=.002; curve.bevel_resolution=2; curve.resolution_u=8
    obj=bpy.data.objects.new(letter+'_prototype',curve); scene.collection.objects.link(obj); bpy.context.view_layer.objects.active=obj; obj.select_set(True); bpy.ops.object.convert(target='MESH'); obj=bpy.context.object
    # Shared mesh per letter: each slab is independently addressable and editable.
    xs=[v.co.x for v in obj.data.vertices]; width=max(xs)-min(xs)
    obj.data.materials.append(espresso); obj.data.materials.append(copper)
    for i in range(14):
        slab=obj if i==0 else obj.copy()
        if i: scene.collection.objects.link(slab)
        slab.name=f'{letter}_Layer_{i+1:02d}'; slab.parent=group
        slab.location=(cursor-min(xs),0,-i*.048)
        for slot in slab.material_slots: slot.link='OBJECT'
        slab.material_slots[0].material=copper if i==13 else espresso
        slab.select_set(False)
    cursor+=width+.13
root.location.x=-cursor/2+.065
# Bounds from evaluated world-space vertices.
bpy.context.view_layer.update()
points=[o.matrix_world @ v.co for o in scene.objects if o.type=='MESH' for v in o.data.vertices]
lo=Vector(tuple(min(p[i] for p in points) for i in range(3))); hi=Vector(tuple(max(p[i] for p in points) for i in range(3))); center=(lo+hi)/2

def aim(obj,target): obj.rotation_euler=(target-obj.location).to_track_quat('-Z','Y').to_euler()
def light(name,location,power,size,target):
    data=bpy.data.lights.new(name,'AREA'); data.energy=power; data.shape='DISK'; data.size=size
    o=bpy.data.objects.new(name,data); scene.collection.objects.link(o); o.location=location; aim(o,target)
light('Large soft key',center+Vector((-4,5,7)),700,5,center)
light('Soft fill',center+Vector((5,1,6)),300,5,center)
light('Layer rim',center+Vector((1,3,-4)),500,4,center)
camdata=bpy.data.cameras.new('Camera'); cam=bpy.data.objects.new('Camera',camdata); scene.collection.objects.link(cam); scene.camera=cam; camdata.type='ORTHO'
scene.render.resolution_percentage=100

def aim_camera():
    forward=(center-cam.location).normalized()
    right=forward.cross(Vector((0,1,0))).normalized()
    up=right.cross(forward).normalized()
    cam.rotation_euler=Matrix((right,up,-forward)).transposed().to_euler()
def render(name,position,scale,w,h):
    cam.location=center+Vector(position); aim_camera(); camdata.ortho_scale=scale
    scene.render.resolution_x=w; scene.render.resolution_y=h; scene.render.filepath=str(ROOT/'renders'/name); bpy.ops.render.render(write_still=True)
# Assets include only sculpture objects and hierarchy.
def export(name, objects):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects: obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(ROOT/'models'/name),export_format='GLB',use_selection=True,export_apply=True)
allslabs=[o for o in scene.objects if o.type=='MESH']
export('dsa_complete.glb',[root]+groups+allslabs)
for group in groups: export('letter_'+group.name[0].lower()+'.glb',[root,group]+list(group.children))
# Save editable scene with the camera in its final perspective position.
cam.location=center+Vector((3.2,1.2,8)); aim_camera(); camdata.ortho_scale=4.2
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender/dsa_architecture.blend'))
render('dsa_front.png',(0,0,10),4.7,1600,1200)
render('dsa_transparent.png',(3.2,1.2,8),4.2,1600,1200)
render('dsa_4k.png',(3.2,1.2,8),4.2,3840,2160)
render('dsa_detail.png',(4,2.1,7),2.6,1600,1200)
