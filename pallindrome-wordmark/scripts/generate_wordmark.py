"""Build the separately addressable Instrument Serif architectural wordmark."""
import bpy, math
from pathlib import Path
from mathutils import Vector, Matrix
ROOT=Path(__file__).resolve().parent.parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
scene.render.image_settings.file_format='PNG';scene.render.film_transparent=True
scene.view_settings.view_transform='AgX'
scene.world.color=(.24,.24,.24)
def rgba(h):
 def l(v):
  v=int(v,16)/255
  return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
 return tuple(l(h[i:i+2]) for i in (0,2,4))+(1,)
def material(name,color,metal,rough):
 m=bpy.data.materials.new(name);m.diffuse_color=rgba(color);m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=rgba(color);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
 return m
graphite=material('Matte graphite #252525','252525',.05,.52)
gold=material('Champagne #B59A70','B59A70',.72,.38)
font=bpy.data.fonts.load(str(ROOT/'fonts/InstrumentSerif-Regular.ttf'))
root=bpy.data.objects.new('Pallindrome_Wordmark',None);scene.collection.objects.link(root)
cursor=0; letters=[]; plates=[]
for index,char in enumerate('PALLINDROME'):
 group=bpy.data.objects.new(f'Letter_{index+1:02d}_{char}',None);scene.collection.objects.link(group);group.parent=root;letters.append(group)
 c=bpy.data.curves.new(f'{char}_outline_{index:02}',type='FONT');c.body=char;c.font=font;c.size=1;c.resolution_u=12;c.extrude=.0025;c.bevel_depth=.00045;c.bevel_resolution=2
 o=bpy.data.objects.new('prototype',c);scene.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o=bpy.context.object
 xs=[v.co.x for v in o.data.vertices];width=max(xs)-min(xs);o.data.materials.append(graphite)
 for layer in range(11):
  p=o if layer==0 else o.copy()
  if layer:scene.collection.objects.link(p)
  p.name=f'Plate_{index+1:02d}_{char}_{layer+1:02d}';p.parent=group;p.location=(cursor-min(xs),0,-layer*.009)
  p.material_slots[0].link='OBJECT';p.material_slots[0].material=gold if layer in (3,8) else graphite
  p.select_set(False);plates.append(p)
 cursor+=width+.032
root.location.x=-(cursor-.032)/2
bpy.context.view_layer.update()
points=[o.matrix_world@v.co for o in plates for v in o.data.vertices]
lo=Vector(tuple(min(p[i] for p in points) for i in range(3)));hi=Vector(tuple(max(p[i] for p in points) for i in range(3)));center=(lo+hi)/2

def aim(o,target):o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
def aim_camera():
 f=(center-cam.location).normalized();right=f.cross(Vector((0,1,0))).normalized();up=right.cross(f).normalized()
 cam.rotation_euler=Matrix((right,up,-f)).transposed().to_euler()
def light(name,pos,power,size):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size;o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=pos;aim(o,center)
light('Broad key',center+Vector((-2,3,5)),400,6);light('Soft fill',center+Vector((3,1,4)),180,5);light('Warm edge',center+Vector((1,2,-3)),250,4)
d=bpy.data.cameras.new('Camera');cam=bpy.data.objects.new('Camera',d);scene.collection.objects.link(cam);scene.camera=cam;d.type='ORTHO';d.ortho_scale=(hi.x-lo.x)*1.07
cam.location=center+Vector((.8,.35,12));aim_camera()
bpy.ops.object.select_all(action='DESELECT')
for obj in [root]+letters+plates:obj.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'models/pallindrome_layered.glb'),export_format='GLB',use_selection=True)
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender/architectural_wordmark.blend'))
scene.render.resolution_x=1800;scene.render.resolution_y=480;scene.render.resolution_percentage=100
for name,pos in [('wordmark_front.png',(0,0,12)),('wordmark_perspective.png',(.8,.35,12)),('wordmark_transparent.png',(.8,.35,12))]:
 cam.location=center+Vector(pos);aim_camera();scene.render.filepath=str(ROOT/'renders'/name);bpy.ops.render.render(write_still=True)
