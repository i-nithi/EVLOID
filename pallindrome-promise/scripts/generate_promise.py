import bpy, bmesh, math, sys
from mathutils import Matrix, Vector
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
SOURCE=ROOT/'source-assets/hands-rigged/Hands + armature.blend'
# Run Blender with SOURCE as its input file before this script.
if bpy.context.object and bpy.context.object.mode != 'OBJECT': bpy.ops.object.mode_set(mode='OBJECT')
scene=bpy.context.scene
for obj in list(bpy.data.objects):
 if obj.type in {'CAMERA','LIGHT'}: bpy.data.objects.remove(obj,do_unlink=True)
scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=True;scene.render.image_settings.file_format='PNG';scene.render.film_transparent=True;scene.view_settings.view_transform='AgX'
world=bpy.data.worlds.new('Neutral Studio') if not bpy.data.worlds else bpy.data.worlds[0];scene.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs['Color'].default_value=(.17,.17,.17,1);world.node_tree.nodes['Background'].inputs['Strength'].default_value=.5
mat=bpy.data.materials.new('Dark titanium');mat.use_nodes=True;bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(.035,.038,.043,1);bs.inputs['Metallic'].default_value=1;bs.inputs['Roughness'].default_value=.28
root=bpy.data.objects.new('Pallindrome_Promise',None);scene.collection.objects.link(root)
# Apply the artist's multires sculpt at a web-appropriate level, then continue
# the existing open forearm boundary as connected, weighted topology.
def prepare(mesh,rig,label):
 bpy.ops.object.select_all(action='DESELECT');mesh.select_set(True);bpy.context.view_layer.objects.active=mesh
 mult=next(m for m in mesh.modifiers if m.type=='MULTIRES');mult.levels=2;mult.render_levels=2;mult.sculpt_levels=2
 bpy.ops.object.modifier_apply(modifier=mult.name)
 bm=bmesh.new();bm.from_mesh(mesh.data);bm.verts.ensure_lookup_table();edges=[e for e in bm.edges if e.is_boundary]
 deform=bm.verts.layers.deform.verify();group=mesh.vertex_groups.get('Bone.020')
 seam_y=sum(v.co.y for e in edges for v in e.verts)/(2*len(edges))
 for step in range(4):
  ret=bmesh.ops.extrude_edge_only(bm,edges=edges);verts=[x for x in ret['geom'] if isinstance(x,bmesh.types.BMVert)];newedges=[x for x in ret['geom'] if isinstance(x,bmesh.types.BMEdge) and x.is_boundary]
  center=sum((v.co for v in verts),Vector()) / len(verts)
  for v in verts:
   v.co.x = center.x + (v.co.x-center.x)*1.025
   v.co.z = center.z + (v.co.z-center.z)*1.025
   v.co.y+=.16
   v[deform].clear();v[deform][group.index]=1.0
  edges=newedges
 seam=[v for v in bm.verts if abs(v.co.y-seam_y)<.075]
 for _ in range(4):bmesh.ops.smooth_vert(bm,verts=seam,factor=.3,use_axis_x=True,use_axis_y=True,use_axis_z=True)
 bm.normal_update();bm.to_mesh(mesh.data);bm.free();mesh.data.update()
 for poly in mesh.data.polygons:poly.use_smooth=True
 mesh.data.materials.clear();mesh.data.materials.append(mat);mesh.name=label+'_Hand_Mesh';rig.name=label+'_Hand_Rig'
 holder=bpy.data.objects.new(label+'_Arm',None);scene.collection.objects.link(holder);holder.parent=root
 wrist=rig.matrix_world @ rig.pose.bones['Bone.020'].head
 rig.parent=holder
 return holder,wrist
lower,wrist_lower=prepare(bpy.data.objects['Hand.L'],bpy.data.objects['Hand_Left'],'Left')
upper,wrist_upper=prepare(bpy.data.objects['Hand.R'],bpy.data.objects['Hand_Right'],'Right')
# Align the source wrist-to-palm axes horizontally and turn the upper palm down.
def orient(holder,wrist,angle,flip,at):
 rot=Matrix.Rotation(math.radians(angle),4,'Z')
 if flip:rot=Matrix.Rotation(math.pi,4,'X') @ rot
 holder.matrix_world=Matrix.Translation(Vector(at)) @ rot @ Matrix.Translation(-wrist)
orient(lower,wrist_lower,76,False,(-.72,0,0))
orient(upper,wrist_upper,-73,True,(.72,.03,.19))
bpy.context.view_layer.update()
def aim(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def light(name,pos,energy,size,target=(0,0,0)):
 d=bpy.data.lights.new(name,'AREA');d.energy=energy;d.shape='RECTANGLE';d.size=size;d.size_y=size*.55;o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=pos;aim(o,target)
light('Large key',(-2,-3,4),650,5);light('Soft fill',(2,-2,3),350,4);light('Rim right',(2,3,3),950,4);light('Rim left',(-3,2,2),700,3)
d=bpy.data.cameras.new('Camera');camera=bpy.data.objects.new('Camera',d);scene.collection.objects.link(camera);scene.camera=camera;d.type='ORTHO';d.ortho_scale=4.2
camera.location=(0,-4,4.3);aim(camera,(0,0,.1));scene.render.resolution_x=1400;scene.render.resolution_y=850;scene.render.resolution_percentage=100
# Frames 1 and 70 keep the two independently controlled poses editable.
final_lower=lower.location.copy(); final_upper=upper.location.copy()
scene.frame_start=1; scene.frame_end=70
lower.location=final_lower+Vector((-.28,0,0));upper.location=final_upper+Vector((.28,0,.25))
for obj in (lower,upper):obj.keyframe_insert(data_path='location',frame=1)
lower.location=final_lower;upper.location=final_upper+Vector((0,0,.25))
for obj in (lower,upper):obj.keyframe_insert(data_path='location',frame=45)
lower.location=final_lower;upper.location=final_upper
for obj in (lower,upper):obj.keyframe_insert(data_path='location',frame=70)
scene.frame_set(70);bpy.context.view_layer.update()
from mathutils.bvhtree import BVHTree
deps=bpy.context.evaluated_depsgraph_get()
def tree(name):
 o=bpy.data.objects[name].evaluated_get(deps);m=o.to_mesh();return BVHTree.FromPolygons([o.matrix_world@v.co for v in m.vertices],[p.vertices[:] for p in m.polygons])
for frame in range(1,71,3):
 scene.frame_set(frame);bpy.context.view_layer.update();deps.update()
 collisions=len(tree('Left_Hand_Mesh').overlap(tree('Right_Hand_Mesh')))
 if collisions: raise RuntimeError(f'Hands intersect on frame {frame}: {collisions} triangle pairs')
print('INTERSECTION_CHECK: 24 sampled frames clear')
scene.frame_set(70);bpy.context.view_layer.update()
# Keep the selected hierarchy and rigs in each glTF export.
def export(name, items):
 bpy.ops.object.select_all(action='DESELECT')
 for obj in items:obj.select_set(True)
 bpy.ops.export_scene.gltf(filepath=str(ROOT/'models'/name),export_format='GLB',use_selection=True,export_animations=True,export_current_frame=True)
export('promise_complete.glb',[root,lower,upper]+list(lower.children_recursive)+list(upper.children_recursive))
for group,name in [(lower,'left_hand.glb'),(upper,'right_hand.glb')]:export(name,[root,group]+list(group.children_recursive))
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender/the_promise.blend'))
# The preview images retain alpha; a separate script composites the specified
# exactly uniform near-black backdrop without adding a floor or gradients.
def render(name,location,target,scale,width,height,frame=70):
 scene.frame_set(frame);camera.location=location;aim(camera,target);d.ortho_scale=scale
 scene.render.resolution_x=width;scene.render.resolution_y=height;scene.render.resolution_percentage=100
 scene.render.filepath=str(ROOT/'renders'/name);bpy.ops.render.render(write_still=True)
render('promise_front.png',(0,-5,1.6),(0,0,.1),3.75,1800,1000)
render('promise_perspective.png',(0,-4,4.3),(0,0,.1),3.75,1800,1000)
render('promise_transparent.png',(0,-4,4.3),(0,0,.1),3.75,1800,1000)
render('promise_detail.png',(0,-4,4.3),(0,0,.1),2.0,1800,1000)
render('initial_pose.png',(0,-4,4.3),(0,0,.1),4.2,1800,1000,1)
render('final_pose.png',(0,-4,4.3),(0,0,.1),3.75,1800,1000)
render('promise_4k.png',(0,-4,4.3),(0,0,.1),3.75,3840,2160)
