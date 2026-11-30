"""Generate the Royal Gambit bishop assets with Blender 5.x.

Run: blender --background --python mfalmion-bishops/scripts/generate_bishops.py
Optional quick proof: MFALMION_PREVIEW=1 blender --background --python ...
"""
from __future__ import annotations

import math
import os
from pathlib import Path

import bpy
import numpy as np
from PIL import Image
from mathutils import Vector


ROOT = Path(__file__).resolve().parents[1]
BLENDER = ROOT / "blender"
MODELS = ROOT / "models"
RENDERS = ROOT / "renders"
TEXTURES = ROOT / "textures"
for directory in (BLENDER, MODELS, RENDERS, TEXTURES):
    directory.mkdir(parents=True, exist_ok=True)

QUICK = os.environ.get("MFALMION_PREVIEW") == "1"

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.materials, bpy.data.collections, bpy.data.images):
    for block in list(datablocks):
        if block.users == 0:
            datablocks.remove(block)

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 20 if QUICK else 72
scene.cycles.use_denoising = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.film_transparent = True
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "Medium High Contrast"
scene.view_settings.exposure = 0
scene.view_settings.gamma = 1
scene.render.resolution_percentage = 100
scene.world.color = (0, 0, 0)


def hex_linear(value: str) -> tuple[float, float, float]:
    rgb = [int(value[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb)


def collection(name: str) -> bpy.types.Collection:
    item = bpy.data.collections.new(name)
    scene.collection.children.link(item)
    return item


high_collection = collection("01 | Studio geometry — high resolution")
web_collection = collection("02 | Web geometry — optimized")
light_collection = collection("03 | Studio lighting")


def smooth_noise(rng: np.random.Generator, size: int, coarse: int) -> np.ndarray:
    """Tileable bilinear value noise, used only to precompute restrained mineral maps."""
    grid = rng.random((coarse + 1, coarse + 1)).astype(np.float32)
    grid[-1, :] = grid[0, :]
    grid[:, -1] = grid[:, 0]
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    x = xx / size * coarse
    y = yy / size * coarse
    x0 = np.floor(x).astype(np.int32)
    y0 = np.floor(y).astype(np.int32)
    fx = x - x0
    fy = y - y0
    fx = fx * fx * (3 - 2 * fx)
    fy = fy * fy * (3 - 2 * fy)
    return ((1 - fx) * (1 - fy) * grid[y0, x0]
            + fx * (1 - fy) * grid[y0, x0 + 1]
            + (1 - fx) * fy * grid[y0 + 1, x0]
            + fx * fy * grid[y0 + 1, x0 + 1])


def mineral_texture(name: str, ivory: bool, size: int = 1024) -> bpy.types.Image:
    rng = np.random.default_rng(707 if ivory else 1441)
    fine = smooth_noise(rng, size, 21)
    medium = smooth_noise(rng, size, 7)
    broad = smooth_noise(rng, size, 3)
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    u, v = xx / size, yy / size
    warp = (medium - .5) * .14 + (fine - .5) * .023
    filament = np.sin((u * 1.5 + v * .64 + warp) * math.tau * 3.2)
    veins = np.exp(-((np.abs(filament) / .038) ** 2)) * np.clip((broad - .37) * 2, 0, 1)
    speckle = (fine - .5) * (.013 if ivory else .007)
    if ivory:
        base = np.array([242, 229, 213], dtype=np.float32) / 255
        colour = base[None, None, :] + (medium[:, :, None] - .5) * .045
        colour -= veins[:, :, None] * np.array([.13, .115, .095], dtype=np.float32)
    else:
        base = np.array([22, 19, 19], dtype=np.float32) / 255
        colour = base[None, None, :] + (medium[:, :, None] - .5) * .027
        colour += veins[:, :, None] * np.array([.018, .015, .013], dtype=np.float32)
    colour = np.clip(colour + speckle[:, :, None], 0, 1)
    pixels = np.empty((size, size, 4), dtype=np.float32)
    pixels[:, :, :3] = colour
    pixels[:, :, 3] = 1
    image = bpy.data.images.new(name, width=size, height=size, alpha=True)
    image.pixels.foreach_set(pixels.ravel())
    image.filepath_raw = str(TEXTURES / ("ivory_marble.png" if ivory else "obsidian_mineral.png"))
    image.file_format = "PNG"
    image.save()
    image.pack()
    return image


ivory_image = mineral_texture("Ivory | restrained marble mineral map", True)
obsidian_image = mineral_texture("Obsidian | restrained mineral map", False)


def stone_material(name: str, image: bpy.types.Image, ivory: bool) -> bpy.types.Material:
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*hex_linear("#F2E5D5" if ivory else "#161313"), 1)
    material.use_nodes = True
    nodes = material.node_tree.nodes
    nodes.clear()
    out = nodes.new("ShaderNodeOutputMaterial")
    bsdf = nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Metallic"].default_value = 0
    bsdf.inputs["Roughness"].default_value = .27 if ivory else .22
    bsdf.inputs["Coat Weight"].default_value = .24 if ivory else .3
    bsdf.inputs["Coat Roughness"].default_value = .12
    tex = nodes.new("ShaderNodeTexImage")
    tex.image = image
    material.node_tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    material.node_tree.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return material


ivory_stone = stone_material("Royal ivory | polished marble", ivory_image, True)
obsidian_stone = stone_material("Royal obsidian | polished mineral glass", obsidian_image, False)
gold = bpy.data.materials.new("Champagne gold | #C6A477")
gold.diffuse_color = (*hex_linear("#C6A477"), 1)
gold.use_nodes = True
gold_bsdf = gold.node_tree.nodes.get("Principled BSDF")
gold_bsdf.inputs["Base Color"].default_value = (*hex_linear("#C6A477"), 1)
gold_bsdf.inputs["Metallic"].default_value = .88
gold_bsdf.inputs["Roughness"].default_value = .29
gold_bsdf.inputs["Coat Weight"].default_value = .14


BODY_CONTROL = [
    # Thin support, thick metal-band seat, swollen sculptural pedestal.
    (.00, .76), (.025, .86), (.075, .90), (.12, .91),
    (.16, .92), (.27, .92), (.31, .91), (.36, .86),
    (.40, .77), (.46, .71), (.55, .72), (.66, .79),
    (.76, .82), (.87, .78), (.98, .67), (1.08, .59),
    (1.16, .57), (1.22, .61),
    # Pronounced concave waist, turning into a broad shoulder.
    (1.34, .56), (1.54, .47), (1.78, .39), (2.05, .37),
    (2.32, .39), (2.52, .45), (2.70, .53),
    # Wide rounded collar and two close rings beneath the mitre.
    (2.75, .64), (2.80, .69), (2.85, .68), (2.90, .60),
    (2.94, .50), (2.99, .48), (3.04, .54), (3.085, .53),
    (3.13, .46), (3.17, .43),
]


def smooth_profile(points: list[tuple[float, float]], steps: int) -> list[tuple[float, float]]:
    """Cubic Hermite interpolation of the measured axial silhouette."""
    result = []
    for i in range(len(points) - 1):
        z0, r0 = points[i]
        z1, r1 = points[i + 1]
        before = points[max(0, i - 1)]
        after = points[min(len(points) - 1, i + 2)]
        m0 = (r1 - before[1]) / max(z1 - before[0], 1e-6) * (z1 - z0)
        m1 = (after[1] - r0) / max(after[0] - z0, 1e-6) * (z1 - z0)
        for j in range(steps):
            t = j / steps
            h00 = 2*t**3 - 3*t**2 + 1
            h10 = t**3 - 2*t**2 + t
            h01 = -2*t**3 + 3*t**2
            h11 = t**3 - t**2
            result.append((z0 + (z1-z0)*t, h00*r0+h10*m0+h01*r1+h11*m1))
    result.append(points[-1])
    return result


PROFILE = smooth_profile(BODY_CONTROL, 3)


def lathe(name: str, segments: int, target: bpy.types.Collection, material: bpy.types.Material) -> bpy.types.Object:
    vertices = []
    faces = []
    for z, radius in PROFILE:
        for j in range(segments):
            theta = j * math.tau / segments
            vertices.append((radius * math.cos(theta), radius * math.sin(theta), z))
    for k in range(len(PROFILE) - 1):
        for j in range(segments):
            n = (j + 1) % segments
            faces.append((k * segments + j, k * segments + n,
                          (k + 1) * segments + n, (k + 1) * segments + j))
    faces.append(tuple(reversed(range(segments))))
    top = (len(PROFILE) - 1) * segments
    faces.append(tuple(top + j for j in range(segments)))
    mesh = bpy.data.meshes.new(name + " mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    target.objects.link(obj)
    obj.data.materials.append(material)
    obj.data.materials.append(gold)
    uv = mesh.uv_layers.new(name="Bishop UV")
    for polygon in mesh.polygons:
        polygon.use_smooth = len(polygon.vertices) == 4
        if polygon.index < (len(PROFILE)-1)*segments:
            ring_index = polygon.index // segments
            if .12 <= PROFILE[ring_index][0] < .31:
                polygon.material_index = 1
        for loop_index in polygon.loop_indices:
            vertex_index = mesh.loops[loop_index].vertex_index
            ring = vertex_index // segments
            step = vertex_index % segments
            uv.data[loop_index].uv = (step / segments, ring / (len(PROFILE) - 1))
    bevel = obj.modifiers.new("Softly rounded turned edges", "BEVEL")
    bevel.width = .012 if segments > 150 else .008
    bevel.segments = 4 if segments > 150 else 2
    bevel.limit_method = "ANGLE"
    bevel.angle_limit = math.radians(34)
    normal = obj.modifiers.new("Weighted studio normals", "WEIGHTED_NORMAL")
    normal.keep_sharp = True
    return obj


def move_to_collection(obj: bpy.types.Object, target: bpy.types.Collection) -> None:
    for old in tuple(obj.users_collection):
        old.objects.unlink(obj)
    target.objects.link(obj)


def uv_sphere(name: str, location: tuple[float, float, float], scale: tuple[float, float, float],
              segments: int, rings: int, target: bpy.types.Collection,
              material: bpy.types.Material) -> bpy.types.Object:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings, location=location)
    obj = bpy.context.object
    obj.name = name
    move_to_collection(obj, target)
    obj.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material)
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    return obj


def bishop_head(name: str, target: bpy.types.Collection, material: bpy.types.Material,
                segments: int, rings: int) -> bpy.types.Object:
    # A broad drop, gently pinched under the small finial, with a full lower cheek.
    head_profile = smooth_profile([
        (3.14, .43), (3.20, .48), (3.31, .53), (3.43, .56),
        (3.57, .55), (3.71, .50), (3.84, .42), (3.96, .32),
        (4.07, .21), (4.15, .12), (4.19, .075),
    ], max(2, rings // 14))
    vertices, faces = [], []
    for z, radius in head_profile:
        for j in range(segments):
            a = j * math.tau / segments
            vertices.append((radius*math.cos(a), radius*math.sin(a), z))
    for k in range(len(head_profile)-1):
        for j in range(segments):
            n = (j+1) % segments
            faces.append((k*segments+j, k*segments+n, (k+1)*segments+n, (k+1)*segments+j))
    faces.extend((tuple(reversed(range(segments))),
                  tuple((len(head_profile)-1)*segments+j for j in range(segments))))
    mesh = bpy.data.meshes.new(name + " sculpted drop mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    head = bpy.data.objects.new(name, mesh)
    target.objects.link(head)
    head.data.materials.append(material)
    for polygon in mesh.polygons:
        polygon.use_smooth = len(polygon.vertices) == 4
    # Rounded capsule cutter in the X/Z plane, extruded through the mitre.
    # Its smooth terminals avoid the previous rectangular punched-through look.
    angle = math.radians(35)
    ux, uz = math.sin(angle), math.cos(angle)
    vx, vz = uz, -ux
    length, radius, center_z = .57, .105, 3.65
    outline = []
    for k in range(13):
        a = -math.pi/2 + math.pi*k/12
        along = length/2 + radius*math.cos(a)
        across = radius*math.sin(a)
        outline.append((along*ux+across*vx, center_z+along*uz+across*vz))
    for k in range(13):
        a = math.pi/2 + math.pi*k/12
        along = -length/2 + radius*math.cos(a)
        across = radius*math.sin(a)
        outline.append((along*ux+across*vx, center_z+along*uz+across*vz))
    cutter_vertices = [(x,y,z) for y in (-.85,.05) for x,z in outline]
    count = len(outline)
    cutter_faces = [tuple(reversed(range(count))), tuple(range(count,2*count))]
    cutter_faces += [(j,(j+1)%count,(j+1)%count+count,j+count) for j in range(count)]
    cutter_mesh = bpy.data.meshes.new("Smooth bishop channel cutter")
    cutter_mesh.from_pydata(cutter_vertices, [], cutter_faces)
    cutter_mesh.update()
    cutter = bpy.data.objects.new("Temporary rounded bishop incision", cutter_mesh)
    target.objects.link(cutter)
    boolean = head.modifiers.new("Real diagonal incision", "BOOLEAN")
    boolean.operation = "DIFFERENCE"
    boolean.solver = "EXACT"
    boolean.object = cutter
    bpy.ops.object.select_all(action="DESELECT")
    head.select_set(True)
    bpy.context.view_layer.objects.active = head
    bpy.ops.object.modifier_apply(modifier=boolean.name)
    bpy.data.objects.remove(cutter, do_unlink=True)
    bevel = head.modifiers.new("Polished incision bevel", "BEVEL")
    bevel.width = .018
    bevel.segments = 3
    bevel.limit_method = "ANGLE"
    bevel.angle_limit = math.radians(28)
    triangles = head.modifiers.new("Clean incision surface tessellation", "TRIANGULATE")
    triangles.quad_method = "BEAUTY"
    triangles.ngon_method = "BEAUTY"
    normal = head.modifiers.new("Weighted head normals", "WEIGHTED_NORMAL")
    normal.keep_sharp = True
    return head


def torus(name: str, z: float, radius: float, thickness: float,
          target: bpy.types.Collection, major_segments: int) -> bpy.types.Object:
    bpy.ops.mesh.primitive_torus_add(major_radius=radius, minor_radius=thickness,
                                    major_segments=major_segments, minor_segments=10,
                                    location=(0, 0, z))
    obj = bpy.context.object
    obj.name = name
    move_to_collection(obj, target)
    obj.data.materials.append(gold)
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    return obj


def build_bishop(name: str, material: bpy.types.Material, target: bpy.types.Collection,
                 segments: int, head_segments: int, head_rings: int) -> bpy.types.Object:
    root = bpy.data.objects.new(name, None)
    root.empty_display_type = "PLAIN_AXES"
    root.empty_display_size = .24
    target.objects.link(root)
    parts = [
        lathe(name + " | turned stone body", segments, target, material),
        bishop_head(name + " | incised mitre", target, material, head_segments, head_rings),
        uv_sphere(name + " | finial", (0, 0, 4.25), (.105, .105, .105),
                  max(24, head_segments // 2), max(16, head_rings // 2), target, gold),
    ]
    for label, z, radius, thickness in (
        ("lower base inlay", .12, .925, .012),
        ("base crown inlay", 1.14, .584, .010),
        ("upper collar inlay", 2.82, .692, .012),
        ("mitre collar inlay", 3.055, .535, .009),
    ):
        parts.append(torus(name + " | " + label, z, radius, thickness, target,
                           max(48, segments // 2)))
    for part in parts:
        part.parent = root
    return root


ivory_high = build_bishop("Mfalmion_Bishop_Ivory | studio", ivory_stone, high_collection, 256, 96, 64)
obsidian_high = build_bishop("Mfalmion_Bishop_Obsidian | studio", obsidian_stone, high_collection, 256, 96, 64)
ivory_web = build_bishop("Mfalmion_Bishop_Ivory", ivory_stone, web_collection, 88, 40, 28)
obsidian_web = build_bishop("Mfalmion_Bishop_Obsidian", obsidian_stone, web_collection, 88, 40, 28)


def pair_pose(white: bpy.types.Object, black: bpy.types.Object) -> None:
    white.location = (-.78, 0, 0)
    white.rotation_euler[1] = math.radians(-28)
    black.location = (.78, 0, 0)
    black.rotation_euler[1] = math.radians(28)


pair_pose(ivory_high, obsidian_high)
pair_pose(ivory_web, obsidian_web)


def point(obj: bpy.types.Object, at: tuple[float, float, float]) -> None:
    obj.rotation_euler = (Vector(at) - obj.location).to_track_quat("-Z", "Y").to_euler()


bpy.ops.object.camera_add(location=(0, -13.5, 2.25))
camera = bpy.context.object
camera.name = "Royal Gambit | orthographic product camera"
move_to_collection(camera, light_collection)
point(camera, (0, 0, 2.02))
camera.data.type = "ORTHO"
camera.data.ortho_scale = 8.4
scene.camera = camera


def area(name: str, location: tuple[float, float, float], target: tuple[float, float, float],
         power: float, colour: tuple[float, float, float], size: float, size_y: float) -> None:
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = colour
    data.shape = "RECTANGLE"
    data.size = size
    data.size_y = size_y
    obj = bpy.data.objects.new(name, data)
    light_collection.objects.link(obj)
    obj.location = location
    point(obj, target)


area("Large softbox | front key", (0, -5.2, 7.0), (0, 0, 2.1), 330, (1.0, .94, .88), 5.6, 3.5)
area("Ivory side softbox", (-4.8, -2.3, 4.9), (-1.8, 0, 2.1), 180, (1.0, .96, .9), 2.5, 4.0)
area("Obsidian broad fill", (4.7, -2.5, 4.4), (1.8, 0, 2.2), 380, (1.0, .97, .91), 3.2, 4.2)
area("Champagne upper rim", (0, 3.0, 6.2), (0, 0, 2.4), 470, (1.0, .79, .56), 4.4, 1.2)
area("Obsidian edge strip", (4.0, 1.4, 2.5), (1.8, 0, 2.0), 310, (1.0, .90, .76), 1.0, 4.5)


def show_collection(target: bpy.types.Collection, visible: bool) -> None:
    for obj in target.objects:
        obj.hide_render = not visible


def show_bishop(root: bpy.types.Object, visible: bool) -> None:
    root.hide_render = not visible
    for child in root.children:
        child.hide_render = not visible


def render(path: Path, width: int, height: int, transparent: bool = True) -> None:
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.film_transparent = transparent
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)


def flat_burgundy(path: Path) -> None:
    """Composite after lighting, so the backdrop remains exactly #210D14."""
    with Image.open(path) as source:
        foreground = source.convert("RGBA")
        background = Image.new("RGBA", foreground.size, (33, 13, 20, 255))
        background.alpha_composite(foreground)
        background.convert("RGB").save(path)


show_collection(high_collection, True)
show_collection(web_collection, False)
bpy.ops.wm.save_as_mainfile(filepath=str(BLENDER / "royal_gambit.blend"))


def export_roots(filepath: Path, roots: list[bpy.types.Object]) -> None:
    bpy.ops.object.select_all(action="DESELECT")
    for root in roots:
        root.select_set(True)
        for child in root.children:
            child.select_set(True)
    bpy.context.view_layer.objects.active = roots[0]
    bpy.ops.export_scene.gltf(filepath=str(filepath), export_format="GLB",
                              use_selection=True, export_yup=True,
                              export_apply=True, export_materials="EXPORT",
                              export_texcoords=True, export_normals=True)


for root, filename in ((ivory_web, "bishop_ivory.glb"), (obsidian_web, "bishop_obsidian.glb")):
    original_location = root.location.copy()
    original_rotation = root.rotation_euler.copy()
    root.location = (0, 0, 0)
    root.rotation_euler = (0, 0, 0)
    bpy.context.view_layer.update()
    export_roots(MODELS / filename, [root])
    root.location = original_location
    root.rotation_euler = original_rotation
bpy.context.view_layer.update()
export_roots(MODELS / "royal_gambit_pair.glb", [ivory_web, obsidian_web])

if QUICK:
    render(RENDERS / "composition_preview.png", 1000, 650)
    flat_burgundy(RENDERS / "composition_preview.png")
else:
    render(RENDERS / "composition_transparent.png", 1920, 1080)
    render(RENDERS / "composition_4k.png", 3840, 2160)
    flat_burgundy(RENDERS / "composition_4k.png")
    show_bishop(obsidian_high, False)
    ivory_high.location = (0, 0, 0)
    ivory_high.rotation_euler = (0, 0, 0)
    camera.data.ortho_scale = 5.1
    render(RENDERS / "ivory_bishop.png", 1400, 1400)
    flat_burgundy(RENDERS / "ivory_bishop.png")
    show_bishop(ivory_high, False)
    show_bishop(obsidian_high, True)
    obsidian_high.location = (0, 0, 0)
    obsidian_high.rotation_euler = (0, 0, 0)
    render(RENDERS / "obsidian_bishop.png", 1400, 1400)
    flat_burgundy(RENDERS / "obsidian_bishop.png")

print("Royal Gambit assets created in", ROOT)
