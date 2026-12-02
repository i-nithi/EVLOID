"""Build 40 shared-mesh plates from traced EVLOID outlines, as in DSA."""
import bpy, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene

def material(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name); mat.diffuse_color = (*color, 1); mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    return mat
white = material('Ceramic white', (.93,.93,.93), .08, .32)
graphite = material('Graphite silver edges', (.22,.22,.22), .7, .28)
curve = bpy.data.curves.new('EVLOID exact traced outlines', 'CURVE')
curve.dimensions='2D'; curve.fill_mode='BOTH'; curve.resolution_u=12
curve.extrude=.006; curve.bevel_depth=.0005; curve.bevel_resolution=1
for points in json.loads((ROOT/'artwork/evloid-footer/outlines.json').read_text()):
    spline=curve.splines.new('POLY'); spline.points.add(len(points)-1)
    for vertex,(x,y) in zip(spline.points,points): vertex.co=(x,y,0,1)
    spline.use_cyclic_u=True
obj=bpy.data.objects.new('EVLOID prototype',curve); scene.collection.objects.link(obj)
bpy.context.view_layer.objects.active=obj; obj.select_set(True); bpy.ops.object.convert(target='MESH'); obj=bpy.context.object
obj.data.materials.clear(); obj.data.materials.append(white); obj.data.materials.append(graphite)
# DSA's copied slabs share one mesh. Assign dark metal only to side faces.
for polygon in obj.data.polygons:
    polygon.material_index = 1 if abs(polygon.normal.z) < .8 else 0
root=bpy.data.objects.new('EVLOID_Sculpture',None); scene.collection.objects.link(root)
slabs=[]
for i in range(40):
    slab=obj if i==0 else obj.copy()
    if i: scene.collection.objects.link(slab)
    slab.name=f'EVLOID_Layer_{i+1:02d}'; slab.parent=root; slab.location.z=-i*.022
    slab.select_set(False); slabs.append(slab)
bpy.ops.object.select_all(action='DESELECT')
for item in [root]+slabs: item.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'static/models/evloid/footer-wordmark.glb'),export_format='GLB',use_selection=True,export_apply=True)
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'artwork/evloid-footer/evloid-footer.blend'))
