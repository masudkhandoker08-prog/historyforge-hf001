import bpy
import math
from mathutils import Vector

# Headless 3D pipeline smoke test: a real mesh-based scene, not SVG/2D.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

scene=bpy.context.scene
scene.render.engine="BLENDER_EEVEE_NEXT"
scene.render.resolution_x=720
scene.render.resolution_y=1280
scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.film_transparent=False
scene.world.color=(0.025,0.035,0.065)

def material(name, color, metallic=0.0, roughness=0.45):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    m.use_nodes=True
    bs=m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value=(*color,1)
    bs.inputs["Metallic"].default_value=metallic
    bs.inputs["Roughness"].default_value=roughness
    return m

navy=material("Deep navy fabric",(0.025,0.08,0.22))
skin=material("Warm skin",(0.68,0.36,0.22))
hair=material("Dark hair",(0.025,0.018,0.014))
floor_mat=material("Midnight floor",(0.025,0.04,0.075),0.15)
gold=material("Warm practical light",(1.0,0.42,0.12),0.2)

def uv(name, loc, scale, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=loc)
    o=bpy.context.object
    o.name=name
    o.scale=scale
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    return o

def cyl_between(name, a, b, radius, mat, vertices=24):
    mid=(Vector(a)+Vector(b))/2
    direction=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=direction.length, location=mid)
    o=bpy.context.object
    o.name=name
    o.rotation_mode="QUATERNION"
    o.rotation_quaternion=direction.to_track_quat("Z","Y")
    o.data.materials.append(mat)
    bevel=o.modifiers.new("Soft bevel","BEVEL")
    bevel.width=0.045
    bevel.segments=3
    o.modifiers.new("Weighted normals","WEIGHTED_NORMAL")
    return o

# Floor and simple room wall.
bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,0))
bpy.context.object.name="Room floor"
bpy.context.object.data.materials.append(floor_mat)

# A fully 3D human mannequin (temporary pipeline test asset).
uv("Torso",(0,0,2.15),(0.62,0.34,0.86),navy)
uv("Head",(0,0,3.35),(0.43,0.39,0.48),skin)
uv("Hair cap",(0,0.02,3.67),(0.45,0.4,0.25),hair)
uv("Left ear",(-0.43,0,3.35),(0.10,0.10,0.14),skin)
uv("Right ear",(0.43,0,3.35),(0.10,0.10,0.14),skin)
for x in (-0.16,0.16):
    uv("Eye",(x,-0.355,3.40),(0.055,0.035,0.07),hair)
cyl_between("Left upper arm",(-0.48,0,2.72),(-0.78,-0.03,2.15),0.15,navy)
cyl_between("Right upper arm",(0.48,0,2.72),(0.78,-0.03,2.15),0.15,navy)
uv("Left hand",(-0.78,-0.03,2.10),(0.14,0.13,0.16),skin)
uv("Right hand",(0.78,-0.03,2.10),(0.14,0.13,0.16),skin)
cyl_between("Left leg",(-0.25,0,1.48),(-0.28,-0.02,0.22),0.19,navy)
cyl_between("Right leg",(0.25,0,1.48),(0.28,-0.02,0.22),0.19,navy)
uv("Left shoe",(-0.28,-0.15,0.12),(0.25,0.42,0.14),hair)
uv("Right shoe",(0.28,-0.15,0.12),(0.25,0.42,0.14),hair)

# Warm key and cool fill lights.
bpy.ops.object.light_add(type="AREA", location=(-4,-5,7))
key=bpy.context.object
key.name="Warm cinematic key"
key.data.energy=950
key.data.shape="DISK"
key.data.size=5
key.data.color=(1.0,0.68,0.43)
key.rotation_euler=(math.radians(25),0,math.radians(-25))
bpy.ops.object.light_add(type="AREA", location=(4,1,5))
fill=bpy.context.object
fill.name="Cool rim"
fill.data.energy=700
fill.data.size=4
fill.data.color=(0.28,0.48,1.0)
fill.rotation_euler=(math.radians(20),0,math.radians(145))

# Portrait camera with real perspective and depth.
bpy.ops.object.camera_add(location=(4.2,-9.5,4.4))
camera=bpy.context.object
camera.name="Portrait cinematic camera"
target=Vector((0,0,1.9))
camera.rotation_euler=(target- camera.location).to_track_quat("-Z","Y").to_euler()
camera.data.lens=52
scene.camera=camera
scene.view_settings.view_transform="AgX"
scene.render.filepath="/tmp/historyforge_3d_smoke.png"
scene.camera.data.dof.use_dof=True
scene.camera.data.dof.focus_object=bpy.data.objects.get("Head")
scene.camera.data.dof.aperture_fstop=5.6

bpy.ops.wm.save_as_mainfile(filepath="/tmp/historyforge_3d_smoke.blend")
bpy.ops.render.render(write_still=True)
print("HISTORYFORGE_3D_SMOKE_TEST_OK")
