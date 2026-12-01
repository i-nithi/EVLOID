"""Thicken the editable Promise sculpture and export the hero GLB.

Run from the repository root with Blender in background mode, opening
pallindrome-promise/blender/the_promise_architectural.blend first.
"""
import bpy
from mathutils import Vector
from pathlib import Path

root = Path.cwd()

def smooth(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3.0 - 2.0 * t)

for name, wrist_y, center_x, center_z in (
    ('Left_Hand_Mesh', .12, .02, .00),
    ('Right_Hand_Mesh', -.378, .372, .076),
):
    obj = bpy.data.objects[name]
    mesh = obj.data
    # Cached pre-deformation normals add volume to the fingers without moving
    # their joints or changing their longitudinal pose.
    normals = [v.normal.copy() for v in mesh.vertices]
    for v, normal in zip(mesh.vertices, normals):
        y = v.co.y
        # Both meshes share the same authored shape, offset along local Y.
        d = y - wrist_y
        forearm = smooth((d - .05) / .55)
        palm = 1.0 - smooth((d + .42) / .30)
        # 30% at the wrist, rising to 45% along the forearm. The palm is
        # enlarged more gently so the existing contacting pose stays intact.
        scale = 1.30 + .15 * forearm - .16 * palm
        cx = center_x + .04 * d
        cz = center_z + .04 * d
        v.co.x = cx + (v.co.x - cx) * scale
        v.co.z = cz + (v.co.z - cz) * scale
        # The normal displacement rounds finger sections without lengthening
        # them. Blend smoothly away before the wrist and keep Y unchanged.
        finger = 1.0 - smooth((d + .53) / .26)
        v.co.x += normal.x * .009 * finger
        v.co.z += normal.z * .009 * finger
    mesh.update()
    for polygon in mesh.polygons:
        polygon.use_smooth = True

scene = bpy.context.scene
scene.frame_set(70)
bpy.context.view_layer.update()
bpy.ops.object.select_all(action='DESELECT')
sculpture = bpy.data.objects['Pallindrome_Promise']
for obj in [sculpture] + list(sculpture.children_recursive):
    obj.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(root / 'static/models/promise/promise_architectural.glb'), export_format='GLB', use_selection=True, export_animations=True, export_current_frame=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root / 'pallindrome-promise/blender/the_promise_thickened.blend'))
