import bpy, math
from mathutils import Vector, Matrix
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene; scene.render.engine='CYCLES'; scene.cycles.samples=32; scene.cycles.use_denoising=True; scene.render.film_transparent=True; scene.render.image_settings.file_format='PNG'; scene.view_settings.view_transform='AgX'
def color(h):
 def lin(v):
  x=int(v,16)/255; return x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4
 return tuple(lin(h[i:i+2]) for i in (0,2,4))+(1,)
def mat(name,h,rough=.5,metal=0,emission=0):
 m=bpy.data.materials.new(name);m.diffuse_color=color(h);m.use_nodes=True; p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=color(h);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 if emission:p.inputs['Emission Color'].default_value=color(h);p.inputs['Emission Strength'].default_value=emission
 return m
bone=mat('Bone matte polymer #F2EDE2','F2EDE2',.48);orange=mat('Burnt orange #E86826','E86826',.43);dark=mat('Charcoal #292925','292925',.52);alum=mat('Aluminium #D2CEC2','D2CEC2',.38,.5);lcd=mat('Amber LCD','C18C40',.4,0,.12); ink=mat('LCD ink','493A21',.6); glass=mat('Display glass','E4B767',.25,0,.1)
glass.node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.18
glass.node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.16
glass.surface_render_method='DITHERED'
root=bpy.data.objects.new('Morena_MK01',None);scene.collection.objects.link(root)
def assign(o,name,material,parent=root):o.name=name;o.parent=parent;o.data.materials.append(material);return o
def box(name,loc,scale,material,bevel=.06,parent=root):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);assign(o,name,material,parent)
 mod=o.modifiers.new('Machined edges','BEVEL');mod.width=bevel;mod.segments=3
 o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
def cyl(name,loc,radius,depth,material,parent=root):
 bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=radius,depth=depth,location=loc);o=bpy.context.object;assign(o,name,material,parent);mod=o.modifiers.new('Soft edges','BEVEL');mod.width=.025;mod.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
def text(name,body,loc,size,material,parent=root):
 cu=bpy.data.curves.new(name,'FONT');cu.body=body;cu.size=size;cu.extrude=.0005;o=bpy.data.objects.new(name,cu);scene.collection.objects.link(o);o.location=loc;assign(o,name,material,parent);return o
def line(name,coords,width,material,parent):
 cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=width;cu.bevel_resolution=2;sp=cu.splines.new('POLY');sp.points.add(len(coords)-1)
 for p,c in zip(sp.points,coords):p.co=(*c,1)
 o=bpy.data.objects.new(name,cu);scene.collection.objects.link(o);assign(o,name,material,parent);return o
# The split shell gives the enclosure a visible, precise parting line.
box('Rear_Enclosure',(0,0,-.27),(4.06,2.22,.45),bone,.18)
box('Parting_Seam',(0,0,-.055),(4.08,2.24,.045),dark,.16)
box('Main_Enclosure',(0,0,.055),(4.12,2.28,.34),bone,.18)
# Fine moulded surface variation for the studio render; the PBR base remains glTF compatible.
nodes=bone.node_tree.nodes; links=bone.node_tree.links
noise=nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=260;noise.inputs['Detail'].default_value=2
bump=nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.13;bump.inputs['Distance'].default_value=.002
links.new(noise.outputs['Fac'],bump.inputs['Height']);links.new(bump.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
box('Display_Recess',(-.78,.05,.237),(2.43,1.62,.075),alum,.10)
box('Display_Bezel',(-.78,.05,.26),(2.35,1.54,.10),dark,.10)
box('Display_Surface',(-.78,.05,.316),(2.12,1.32,.035),lcd,.045)
# Thin transparent-looking edge surround; kept separate from the active LCD graphics.
box('Display_Glass',(-.78,.05,.338),(2.08,1.28,.008),glass,.035)
details=bpy.data.objects.new('Decorative_Details',None);scene.collection.objects.link(details);details.parent=root
screen=bpy.data.objects.new('Screen_Graphics',None);scene.collection.objects.link(screen);screen.parent=details
z=.347; cx=-1.18;cy=.05
for i,r in enumerate([.13,.26,.39]):
 pts=[(cx+r*math.cos(t*2*math.pi/64),cy+r*math.sin(t*2*math.pi/64),z) for t in range(65)];line('Radar_Ring_'+str(i),pts,.006,ink,screen)
line('Radar_Sweep',[(cx,cy,z),(cx+.28,cy+.24,z)],.009,ink,screen)
for i,(x,y) in enumerate([(-1.04,.27),(-1.38,.03),(-1.12,-.22),(-.54,.25),(-.40,-.2)]):cyl('Signal_Point_'+str(i),(x,y,z),.022,.006,ink,screen)
line('Waveform',[(-.72+i*.055,-.30+math.sin(i*1.7)*.06,z) for i in range(16)],.008,ink,screen)
text('Screen_Data','0A 7F 2C',(-.70,.36,z),.09,ink,screen)
text('Screen_Status','SCAN / 04',(-.70,.16,z),.085,ink,screen)
for i in range(5):box('Screen_Progress_'+str(i),(-.67+i*.12,-.07,z),(.08,.045,.008),ink,.005,screen)
cyl('Pad_Shadow_Ring',(1.13,.15,.235),.515,.035,dark,details)
cyl('Pad_Metal_Rim',(1.13,.15,.255),.493,.035,alum,details)
pad=cyl('Directional_Pad',(1.13,.15,.315),.46,.15,orange)
cyl('Directional_Center',(1.13,.15,.401),.16,.03,orange,details)
# Raised triangular mould marks make the pad readable without printed icons.
for i,angle in enumerate((0,math.pi/2,math.pi,3*math.pi/2)):
 cxp=1.13+.295*math.cos(angle);cyp=.15+.295*math.sin(angle)
 verts=[]
 for r,a in ((.06,0),(.035,2.3),(.035,-2.3)):
  verts.append((cxp+r*math.cos(angle+a),cyp+r*math.sin(angle+a),.399))
 mesh=bpy.data.meshes.new('Embossed_Arrow_Mesh');mesh.from_pydata(verts,[],[(0,1,2)]);mesh.update()
 arrow=bpy.data.objects.new('Embossed_Direction_'+str(i+1),mesh);scene.collection.objects.link(arrow);assign(arrow,arrow.name,orange,details)
 solid=arrow.modifiers.new('Raised moulding','SOLIDIFY');solid.thickness=.008
 bevel=arrow.modifiers.new('Soft symbol edges','BEVEL');bevel.width=.004;bevel.segments=2
cyl('Action_Recess',(1.72,-.54,.245),.245,.04,dark,details)
cyl('Action_Rim',(1.72,-.54,.265),.225,.04,alum,details)
cyl('Action_Button',(1.72,-.54,.33),.19,.17,orange)
cyl('Status_Indicator',(1.67,.72,.241),.055,.035,orange)
text('Brand_Label','MORENA',(-1.77,-.99,.229),.13,dark,details)
text('Serial_Engraving','S/N 0047  -  INDUSTRIAL EDITION',(-.68,-.99,.229),.055,dark,details)
text('Model_Label','MK-01',(1.18,-.99,.229),.105,dark,details)
# Small aluminium fasteners reinforce the product's manufactured construction.
for x in [-1.88,1.88]:
 for y in [-.94,.94]:
  cyl('Fastener',(x,y,.229),.045,.012,dark,details)
  cyl('Screw_Head',(x,y,.237),.031,.01,alum,details)
  box('Screw_Slot',(x,y,.244),(.041,.007,.003),dark,.002,details)
# Recessed ventilation marks on the lower shell and a fine border around the display.
for i in range(7):
 box('Vent_Recess_%02d'%i,(.32+i*.105,-.91,.231),(.067,.013,.004),dark,.005,details)
for i in range(10):
 box('LCD_Pixel_%02d'%i,(-.72+i*.07,.50,z),(.035,.016,.004),ink,.002,screen)
line('Screen_Grid',[(-.70,-.16,z),(-.57,-.11,z),(-.46,-.17,z),(-.34,-.10,z)],.004,ink,screen)
# Render setup.
def aim(o,target):o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
def light(name,loc,power,size):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size;o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=loc;aim(o,Vector((0,0,0)))
light('Softbox key',(-4,4,7),750,5);light('Fill',(5,2,6),400,4);light('Rim',(1,-5,3),420,3)
camd=bpy.data.cameras.new('Camera');cam=bpy.data.objects.new('Camera',camd);scene.collection.objects.link(cam);scene.camera=cam;camd.type='ORTHO'
def camera(pos):
 cam.location=pos;f=(Vector((0,0,0))-cam.location).normalized();right=f.cross(Vector((0,1,0))).normalized();up=right.cross(f);cam.rotation_euler=Matrix((right,up,-f)).transposed().to_euler();cam.rotation_euler.rotate_axis('Z',math.radians(-10))
# Convert text/curves to meshes for clean portable glTF.
for o in list(scene.objects):
 if o.type in {'CURVE','FONT'}:
  bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH')
bpy.ops.object.select_all(action='DESELECT')
for o in [root]+list(root.children_recursive):o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'models/morena_complete.glb'),export_format='GLB',use_selection=True,export_apply=True)
camera((3.6,1.8,8));camd.ortho_scale=5.4
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender/morena_mk01.blend'))
def render(name,pos,w,h,scale):
 camera(pos);camd.ortho_scale=scale;scene.render.resolution_x=w;scene.render.resolution_y=h;scene.render.resolution_percentage=100;scene.render.filepath=str(ROOT/'renders'/name);bpy.ops.render.render(write_still=True)
render('morena_front.png',(0,0,8),1600,1200,5.3)
render('morena_transparent.png',(3.6,1.8,8),1600,1200,5.4)
render('morena_4k.png',(3.6,1.8,8),3840,2160,5.8)
