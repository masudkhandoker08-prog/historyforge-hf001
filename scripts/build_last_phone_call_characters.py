import bpy, math
from mathutils import Vector

# HistoryForge: procedural full-3D father/son character design validation.
# This stage creates consistent 3D character assets and a cinematic preview.
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine="BLENDER_EEVEE"
scene.render.resolution_x=720; scene.render.resolution_y=1280; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.film_transparent=False
scene.world.color=(0.012,0.018,0.035)

def mat(name, color, rough=.55, metallic=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF"); p.inputs["Base Color"].default_value=(*color,1)
    p.inputs["Roughness"].default_value=rough; p.inputs["Metallic"].default_value=metallic
    return m
skin=mat("Skin | warm natural",(.62,.34,.23))
skin_light=mat("Skin highlights",(.78,.49,.35))
hair=mat("Hair | deep brown",(.035,.022,.018))
white=mat("Eye whites",(.92,.9,.82),.28)
iris=mat("Iris | dark brown",(.12,.055,.025),.25)
black=mat("Pupils",(.008,.006,.005),.18)
blue=mat("Father | blue shirt",(.035,.16,.42))
red=mat("Son | red hoodie",(.62,.045,.065))
pants=mat("Dark trousers",(.055,.075,.12))
shoe=mat("Shoes",(.018,.022,.03))
floor=mat("Studio floor",(.018,.028,.052),.8)
gold=mat("Warm accent",(.95,.42,.14),.3,.1)

def uv(name, loc, scale, material, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=24, location=loc)
    o=bpy.context.object; o.name=name; o.scale=scale; o.data.materials.append(material)
    bpy.ops.object.shade_smooth(); return o
def cube(name, loc, scale, material, bevel=.12):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o=bpy.context.object
    o.name=name; o.dimensions=scale; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material)
    if bevel:
        b=o.modifiers.new("Rounded tailored edges","BEVEL"); b.width=bevel; b.segments=4
        o.modifiers.new("Weighted corner normals","WEIGHTED_NORMAL")
    return o
def limb(name, a, b, radius, material):
    mid=(Vector(a)+Vector(b))/2; d=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=radius, depth=d.length, location=mid)
    o=bpy.context.object; o.name=name; o.rotation_euler=d.to_track_quat("Z","Y").to_euler()
    o.data.materials.append(material); bpy.ops.object.shade_smooth()
    bevel=o.modifiers.new("Soft limb edges","BEVEL"); bevel.width=.07; bevel.segments=3
    return o

def make_character(prefix, x, height, shirt, is_child=False):
    s=height/3.25
    def P(v): return (x+v[0]*s, v[1]*s, v[2]*s)
    # Torso, neck and head
    uv(prefix+" | torso",P((0,0,1.78)),(.48*s,.30*s,.68*s),shirt)
    uv(prefix+" | neck",P((0,-.005,2.42)),(.17*s,.17*s,.20*s),skin)
    uv(prefix+" | head",P((0,-.015,2.83)),(.39*s,.34*s,.47*s),skin)
    # Hair cap and swept fringe
    uv(prefix+" | hair cap",P((0,.005,3.12)),(.405*s,.35*s,.25*s),hair)
    uv(prefix+" | fringe",P((-.12,-.285,3.08)),(.25*s,.075*s,.12*s),hair)
    # Ears
    for side in (-1,1): uv(prefix+" | ear",P((side*.39,-.005,2.83)),(.085*s,.09*s,.13*s),skin)
    # Eyes, pupils, eyebrows, nose and smile line on front (-Y)
    for side in (-1,1):
        uv(prefix+" | eye white",P((side*.145,-.323,2.91)),(.09*s,.045*s,.105*s),white)
        uv(prefix+" | iris",P((side*.145,-.365,2.91)),(.043*s,.023*s,.057*s),iris)
        uv(prefix+" | pupil",P((side*.145,-.384,2.91)),(.022*s,.014*s,.032*s),black)
        brow=limb(prefix+" | eyebrow",P((side*.07,-.34,3.045)),P((side*.22,-.33,3.055)),.025*s,hair)
    uv(prefix+" | nose",P((0,-.365,2.79)),(.065*s,.075*s,.09*s),skin_light)
    # Mouth as a curved tube
    cu=bpy.data.curves.new(prefix+" | mouth curve","CURVE"); cu.dimensions="3D"; cu.bevel_depth=.012*s; cu.bevel_resolution=4
    sp=cu.splines.new("BEZIER"); sp.bezier_points.add(2)
    for bp,co in zip(sp.bezier_points,[P((-.095,-.345,2.68)),P((0,-.37,2.655)),P((.095,-.345,2.68))]):
        bp.co=co; bp.handle_left_type="AUTO"; bp.handle_right_type="AUTO"
    mo=bpy.data.objects.new(prefix+" | mouth",cu); bpy.context.collection.objects.link(mo); mo.data.materials.append(hair)
    # Arms and hands
    for side in (-1,1):
        shoulder=P((side*.43,0,2.18)); elbow=P((side*.62,-.015,1.72)); wrist=P((side*.67,-.06,1.35))
        limb(prefix+" | upper arm",shoulder,elbow,.13*s,shirt)
        uv(prefix+" | elbow",elbow,(.13*s,.13*s,.13*s),shirt)
        limb(prefix+" | forearm",elbow,wrist,.105*s,shirt)
        uv(prefix+" | hand",P((side*.68,-.07,1.27)),(.12*s,.12*s,.16*s),skin)
    # Legs and shoes
    for side in (-1,1):
        hip=P((side*.22,.015,1.25)); ankle=P((side*.23,.02,.22))
        limb(prefix+" | trouser leg",hip,ankle,.16*s,pants)
        uv(prefix+" | shoe",P((side*.23,-.14,.12)),(.19*s,.34*s,.12*s),shoe)
    # Hood volume / drawstrings for child
    if is_child:
        uv(prefix+" | hood",P((0,.22,2.78)),(.43*s,.20*s,.40*s),red)
        for side in (-1,1):
            limb(prefix+" | hoodie cord",P((side*.07,-.305,2.23)),P((side*.07,-.31,1.98)),.012*s,white)
    # Neckline collar accent
    uv(prefix+" | collar",P((0,-.285,2.30)),(.20*s,.035*s,.09*s),shirt)
    return

# Ground and studio backdrop
bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,0))
bpy.context.object.name="Studio ground"; bpy.context.object.data.materials.append(floor)
make_character("FATHER",-.72,3.35,blue,False)
make_character("SON",.72,2.35,red,True)

def aim(obj, point): obj.rotation_euler=(Vector(point)-obj.location).to_track_quat("-Z","Y").to_euler()
bpy.ops.object.light_add(type="AREA",location=(-4,-5,7)); key=bpy.context.object
key.data.energy=1200; key.data.shape="DISK"; key.data.size=5; key.data.color=(1,.72,.52); aim(key,(0,0,1.7))
bpy.ops.object.light_add(type="AREA",location=(4,1,5)); rim=bpy.context.object
rim.data.energy=950; rim.data.size=4; rim.data.color=(.28,.48,1); aim(rim,(0,0,1.8))
bpy.ops.object.light_add(type="AREA",location=(0,-4,2.2)); fill=bpy.context.object
fill.data.energy=220; fill.data.size=3; fill.data.color=(1,.85,.72); aim(fill,(0,0,2))
bpy.ops.object.camera_add(location=(4.6,-10.8,4.0)); cam=bpy.context.object
aim(cam,(0,0,1.75)); cam.data.lens=55; scene.camera=cam
scene.view_settings.view_transform="AgX"
scene.render.filepath="/tmp/historyforge_father_son_preview.png"
bpy.ops.wm.save_as_mainfile(filepath="/tmp/historyforge_father_son_characters.blend")
bpy.ops.render.render(write_still=True)
print("HISTORYFORGE_FATHER_SON_CHARACTER_PREVIEW_OK")
