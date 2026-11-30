"""Refine and extend the existing Promise GLB without altering its rig or clips.

Cross-sectional changes taper smoothly from the hands into the forearms.
The original Blender export remains untouched. Run from the repository root.
"""
import json
import math
import struct
from pathlib import Path

source = Path('pallindrome-promise/models/promise_complete.glb').read_bytes()
json_length, json_type = struct.unpack_from('<II', source, 12)
document = json.loads(source[20:20 + json_length])
bin_header = 20 + json_length
bin_length, bin_type = struct.unpack_from('<II', source, bin_header)
binary = bytearray(source[bin_header + 8:bin_header + 8 + bin_length])

def amount(distance):
    # The effect fades across the palm and increases smoothly toward the wrist.
    stops = [(-.12, 0), (.12, .035), (.38, .08), (.65, .13), (.9, .15)]
    if distance <= stops[0][0]:
        return 0.0
    for (x0, y0), (x1, y1) in zip(stops, stops[1:]):
        if distance < x1:
            t = (distance - x0) / (x1 - x0)
            t = t * t * (3 - 2 * t)
            return y0 + (y1 - y0) * t
    return stops[-1][1]


for mesh in document['meshes']:
    if mesh['name'] not in ('Hand.L', 'Hand.R'):
        continue
    left = mesh['name'] == 'Hand.L'
    accessor = document['accessors'][mesh['primitives'][0]['attributes']['POSITION']]
    view = document['bufferViews'][accessor['bufferView']]
    assert accessor['componentType'] == 5126 and accessor['type'] == 'VEC3'
    threshold = -1.05 if left else 1.05
    end = accessor['min'][0] if left else accessor['max'][0]
    target = -16.0 if left else 16.0
    factor = (target - threshold) / (end - threshold)
    offset = view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
    stride = view.get('byteStride', 12)
    normal = document['accessors'][mesh['primitives'][0]['attributes']['NORMAL']]
    normal_view = document['bufferViews'][normal['bufferView']]
    normal_offset = normal_view.get('byteOffset', 0) + normal.get('byteOffset', 0)
    normal_stride = normal_view.get('byteStride', 12)
    bounds_min = [math.inf] * 3
    bounds_max = [-math.inf] * 3
    for i in range(accessor['count']):
        position = offset + i * stride
        x, y, z = struct.unpack_from('<fff', binary, position)
        strength = amount(-x if left else x)
        # The two axes follow the original forearms, rather than an arbitrary
        # global origin, so the wrist retains its natural taper.
        center_y = (.01 - .10 * (x + .7)) if left else (.10 - .05 * (x - .7))
        center_z = (-.02 - .10 * (x + .7)) if left else (.35 - .10 * (x - .7))
        scale_y, scale_z = 1 + strength * .65, 1 + strength
        y = center_y + (y - center_y) * scale_y
        z = center_z + (z - center_z) * scale_z
        # Widen the hands by 15% in the camera's vertical plane, without
        # lengthening the fingers or changing the hand-to-hand placement.
        # Blend the adjustment back into the existing forearm refinement.
        distance = -x if left else x
        blend = max(0.0, min(1.0, (.9 - distance) / .3))
        blend = blend * blend * (3 - 2 * blend)
        widen = .15 * blend
        camera_up_y, camera_up_z = .681, -.732
        across = (y - center_y) * camera_up_y + (z - center_z) * camera_up_z
        y += across * widen * camera_up_y
        z += across * widen * camera_up_z
        if (left and x < threshold) or (not left and x > threshold):
            x = threshold + (x - threshold) * factor
        struct.pack_into('<fff', binary, position, x, y, z)
        for axis, value in enumerate((x, y, z)):
            bounds_min[axis] = min(bounds_min[axis], value)
            bounds_max[axis] = max(bounds_max[axis], value)
        # Keep reflections aligned with the refined cross-section.
        npos = normal_offset + i * normal_stride
        nx, ny, nz = struct.unpack_from('<fff', binary, npos)
        ny /= scale_y
        nz /= scale_z
        normal_across = ny * camera_up_y + nz * camera_up_z
        normal_adjustment = normal_across * widen / (1 + widen)
        ny -= normal_adjustment * camera_up_y
        nz -= normal_adjustment * camera_up_z
        length = math.sqrt(nx * nx + ny * ny + nz * nz) or 1
        struct.pack_into('<fff', binary, npos, nx / length, ny / length, nz / length)
    accessor['min'], accessor['max'] = bounds_min, bounds_max

encoded = json.dumps(document, separators=(',', ':')).encode()
encoded += b' ' * (-len(encoded) % 4)
binary += b'\0' * (-len(binary) % 4)
size = 12 + 8 + len(encoded) + 8 + len(binary)
output = struct.pack('<4sII', b'glTF', 2, size)
output += struct.pack('<II', len(encoded), json_type) + encoded
output += struct.pack('<II', len(binary), bin_type) + binary
Path('static/models/promise/promise_complete.glb').write_bytes(output)
