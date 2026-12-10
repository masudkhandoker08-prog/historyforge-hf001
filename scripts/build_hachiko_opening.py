import bpy, math, os
from mathutils import Vector
# HistoryForge | Hachiko opening-scene 3D animation proof
# Real Blender meshes, materials, lights, camera and keyframed movement.
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
s=bpy.context.scene
s.render.engine="BLENDER_EEVEE_NEXT" if hasattr(bpy.app, "version") and bpy.app.version >= (4,2,0) else "BLENDER_EEVEE"
s.render.resolution_x=540; s.render.resolution_y=960; s.render.resolution_percentage=100
s.render.fps=30; s.frame_start=1; s.frame_end=180
s.render.image_settings.file_format="PNG"
s.render.image_settings.color_mode="RGBA"
s.view_settings.view_transform="AgX"
s.world.color=(0.018,0.026,0.045)
def mat(n,c,rough=.55,metal=0):
 m=bpy.data.materials.new(n); m.diffuse_color=(*c,1); m.use_nodes=True
 p=m.node_tree.nodes.get("Principled BSDF"); p.inputs["Base Color"].default_value=(*c,1); p.inputs["Roughness"].default_value=rough; p.inputs["Metallic"].default_value=metal
 return m
coat=mat("Hachiko warm Akita coat",(.48,.19,.065)); cream=mat("Cream markings",(.83,.68,.48)); dark=mat("Nose and paws",(.055,.035,.028),.35); eye=mat("Expressive dark eyes",(.018,.012,.01),.18); inner=mat("Ear inner fur",(.23,.07,.045)); ground=mat("Wet stone pavement",(.075,.09,.12),.28); wall=mat("Station facade",(.12,.16,.2)); wood=mat("Warm station timber",(.24,.12,.065)); brass=mat("Station lamp glow",(1,.55,.19),.25)
def uv(n,loc,scale,ma,seg=24,rings=16):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=loc); o=bpy.context.object; o.name=n; o.scale=scale; o.data.materials.append(ma)
 for f in o.data.polygons:f.use_smooth=True
 return o
def cube(n,loc,scale,ma,bevel=.04):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=n; o.dimensions=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(ma)
 if bevel:
  b=o.modifiers.new("Soft edges","BEVEL"); b.width=bevel; b.segments=3; o.modifiers.new("Weighted normals","WEIGHTED_NORMAL")
 return o
def rod(n,a,b,r,ma):
 a,b=Vector(a),Vector(b); d=b-a
 bpy.ops.mesh.primitive_cylinder_add(vertices=20,radius=r,depth=d.length,location=(a+b)/2); o=bpy.context.object; o.name=n; o.rotation_euler=d.to_track_quat("Z","Y").to_euler(); o.data.materials.append(ma)
 for f in o.data.polygons:f.use_smooth=True
 bevel=o.modifiers.new("Rounded joints","BEVEL"); bevel.width=min(r*.35,.035); bevel.segments=3
 return o
def key(obj,frame,loc=None,rot=None):
 s.frame_set(frame)
 if loc is not None: obj.location=loc; obj.keyframe_insert(data_path="location",frame=frame)
 if rot is not None: obj.rotation_euler=rot; obj.keyframe_insert(data_path="rotation_euler",frame=frame)
# Dog root, so all anatomy moves together through the scene.
root=bpy.data.objects.new("HACHIKO_ROOT",None); s.collection.objects.link(root)
parts=[]
def add(o): parts.append(o); return o
# Body and shoulders
add(uv("Akita body",(0,0,1.05),(.92,.34,.48),coat))
add(uv("Chest ruff",(.58,-.015,1.08),(.38,.36,.48),cream))
add(uv("Neck",(.68,0,1.32),(.36,.32,.43),coat))
# Head points toward camera (-Y)
head=add(uv("Hachiko head",(.83,-.015,1.58),(.39,.34,.39),coat))
add(uv("Cream muzzle",(.91,-.315,1.43),(.25,.16,.17),cream))
add(uv("Nose",(.91,-.46,1.48),(.095,.075,.075),dark))
for x in (.65,1.0):
 add(uv("Eye socket",(x,-.306,1.68),(.085,.045,.095),cream))
 add(uv("Eye",(x,-.35,1.69),(.043,.025,.052),eye))
# Upright triangular ears as tapered cones
for x,tilt in ((.57,-.17),(1.08,.18)):
 bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=.16,radius2=.025,depth=.43,location=(x,0,1.98))
 ear=bpy.context.object; ear.name="Pointed Akita ear"; ear.rotation_euler[1]=tilt; ear.data.materials.append(coat); add(ear)
 uv("Ear inner",(x,-.105,2.0),(.075,.025,.17),inner)
# Four articulated legs: upper/lower bones and paws
legs=[]
for side,x in (("near",.53),("far",-.52)):
 for front,z in (("front",.78),("rear",.78)):
  xx=x + (0 if front=="front" else -.92)
  hip=(xx, -.22 if side=="near" else .20, z)
  knee=(xx+(.05 if front=="front" else -.05),hip[1],.43)
  ankle=(xx+.02,hip[1]-.015,.17)
  upper=add(rod(side+" "+front+" upper leg",hip,knee,.115,coat))
  lower=add(rod(side+" "+front+" lower leg",knee,ankle,.085,coat))
  paw=add(uv(side+" "+front+" paw",(xx+.08,hip[1]-.07,.105),(.19,.13,.105),cream))
  legs.append((upper,lower,paw,xx,hip[1],front,side))
# Curled fluffy tail at rear
tail=add(uv("Tail base",(-.84,.02,1.37),(.28,.23,.25),coat))
tailtip=add(uv("Curled tail tip",(-1.05,-.015,1.56),(.24,.21,.24),cream))
# Parent parts to root preserving world transforms
for o in parts:
 mw=o.matrix_world.copy(); o.parent=root; o.matrix_world=mw
# Station platform, tracks and period-inspired architecture
cube("Platform",(0,1.0,-.13),(16,8,.25),ground,.03)
cube("Station wall",(0,3.2,2.2),(16,.35,4.5),wall,.04)
for x in (-5,-2,1,4):
 cube("Station timber post",(x,2.85,1.9),(.16,.35,3.8),wood,.025)
cube("Station canopy",(0,2.7,4.15),(16,1.5,.22),wood,.04)
for x in (-6,-3,0,3,6):
 cube("Platform edge marker",(x,-.05,.015),(.75,.08,.025),brass,.005)
# Station sign as geometry only (no rendered typography)
cube("Station sign backing",(0,2.92,3.35),(2.7,.13,.62),wood,.06)
# Benches and warm lamps
cube("Bench seat",(-3,1.65,.62),(2.2,.42,.12),wood,.04)
for x in (-3.8,-2.2): cube("Bench leg",(x,1.65,.3),(.12,.15,.6),wood,.02)
for x in (-5,5):
 rod("Lamp post",(x,2.0,.1),(x,2.0,3.3),.055,dark)
 uv("Glowing lamp",(x,2,3.45),(.18,.18,.22),brass)
# Tracks in foreground
for y in (-2.5,-1.7):
 cube("Rail",(0,y,.02),(16,.07,.09),dark,.02)
for x in range(-7,8):
 cube("Rail sleeper",(x,-2.1,-.02),(.13,1.15,.12),wood,.02)
# Hachiko walks into frame, pauses, then sits: staged as opening animation proof.
for fr,loc in [(1,(-2.4,0,0)),(48,(-.9,0,0)),(78,(-.25,0,0)),(180,(-.25,0,0))]:
 key(root,fr,loc=loc)
# Body/head breathing and attentive head turn
for fr,rz in [(1,0),(48,0),(78,.04),(110,-.05),(145,0),(180,0)]:
 key(head,fr,rot=(0,0,rz))
# Alternating gait swing for visible walk phase, easing to stillness.
for upper,lower,paw,x,y,front,side in legs:
 phase=(0 if (front=="front")==(side=="near") else math.pi)
 for fr in (1,13,25,37,49,61,73,85):
  s.frame_set(fr); t=(fr-1)/12*math.pi*2+phase
  upper.rotation_euler[1]=.34*math.sin(t); upper.keyframe_insert(data_path="rotation_euler",frame=fr)
  lower.rotation_euler[1]=max(0,.20*math.sin(t+.7)); lower.keyframe_insert(data_path="rotation_euler",frame=fr)
 for fr in (100,180):
  s.frame_set(fr); upper.rotation_euler[1]=0; upper.keyframe_insert(data_path="rotation_euler",frame=fr)
  lower.rotation_euler[1]=0; lower.keyframe_insert(data_path="rotation_euler",frame=fr)
# Gentle tail motion
for fr,angle in [(1,-.1),(25,.22),(50,-.15),(75,.18),(100,0),(180,0)]:
 s.frame_set(fr); tail.rotation_euler[1]=angle; tail.keyframe_insert(data_path="rotation_euler",frame=fr)
# Smooth interpolation
for ob in [root,head,tail]+[v for leg in legs for v in leg[:2]]:
 if ob.animation_data and ob.animation_data.action:
  for fc in ob.animation_data.action.fcurves:
   for kp in fc.keyframe_points: kp.interpolation="BEZIER"
# Cinematic dawn lighting
def aim(o,p): o.rotation_euler=(Vector(p)-o.location).to_track_quat("-Z","Y").to_euler()
bpy.ops.object.light_add(type="AREA",location=(-4,-5,7)); keylight=bpy.context.object; keylight.data.energy=1500; keylight.data.shape="DISK"; keylight.data.size=5; keylight.data.color=(1,.62,.38); aim(keylight,(0,0,1))
bpy.ops.object.light_add(type="AREA",location=(4,1,5)); fill=bpy.context.object; fill.data.energy=900; fill.data.size=4; fill.data.color=(.38,.55,1); aim(fill,(0,0,1))
bpy.ops.object.light_add(type="AREA",location=(0,-3,3)); rim=bpy.context.object; rim.data.energy=500; rim.data.size=3; rim.data.color=(1,.8,.58); aim(rim,(0,0,1))
bpy.ops.object.camera_add(location=(3.6,-8.8,3.2)); cam=bpy.context.object; aim(cam,(-.2,.4,1.3)); cam.data.lens=48; s.camera=cam
# Slow camera push-in during dog approach
for fr,loc in [(1,(3.6,-8.8,3.2)),(180,(2.9,-7.7,2.8))]:
 s.frame_set(fr); cam.location=loc; cam.keyframe_insert(data_path="location",frame=fr)
s.render.filepath="/tmp/hachiko_opening.mp4"
s.render.image_settings.file_format="FFMPEG"
s.render.ffmpeg.format="MPEG4"; s.render.ffmpeg.codec="H264"; s.render.ffmpeg.constant_rate_factor="MEDIUM"; s.render.ffmpeg.ffmpeg_preset="GOOD"
s.render.image_settings.color_mode="RGB"
bpy.ops.wm.save_as_mainfile(filepath="/tmp/hachiko_opening.blend")
# Render a representative frame as proof thumbnail, then full 6-second animation.
s.frame_set(60); s.render.image_settings.file_format="PNG"; s.render.filepath="/tmp/hachiko_preview.png"; bpy.ops.render.render(write_still=True)
s.render.image_settings.file_format="FFMPEG"; s.render.filepath="/tmp/hachiko_opening.mp4"; bpy.ops.render.render(animation=True)
print("HACHIKO_OPENING_3D_RENDER_OK")
