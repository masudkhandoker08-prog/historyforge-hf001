import bpy, math, random
from mathutils import Vector
# HistoryForge: reference-led full 3D CGI character design validation.
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
s=bpy.context.scene; s.render.engine="BLENDER_EEVEE"; s.eevee.taa_render_samples=8
s.render.resolution_x=270; s.render.resolution_y=480; s.render.resolution_percentage=100
s.render.image_settings.file_format="PNG"; s.world.color=(.008,.014,.032); s.view_settings.view_transform="AgX"
def mat(n,c,r=.5,metal=0):
 m=bpy.data.materials.new(n); m.diffuse_color=(*c,1); m.use_nodes=True
 p=m.node_tree.nodes.get("Principled BSDF"); p.inputs["Base Color"].default_value=(*c,1); p.inputs["Roughness"].default_value=r; p.inputs["Metallic"].default_value=metal; return m
skin=mat("Warm peach skin",(.72,.43,.31)); hi=mat("Skin highlights",(.9,.64,.49))
hair=mat("Espresso hair",(.035,.02,.016),.34); hair2=mat("Hair strands",(.12,.065,.04))
white=mat("Eye ivory",(.97,.94,.86),.22); iris=mat("Brown iris",(.22,.09,.035),.22); pupil=mat("Pupils",(.005,.004,.004),.1)
black=mat("Glasses black",(.008,.01,.016),.2,.1); blue=mat("Father blue shirt",(.035,.19,.52))
blue2=mat("Shirt seams",(.13,.36,.7)); red=mat("Son red hoodie",(.68,.035,.065)); red2=mat("Hoodie shadow",(.3,.018,.035))
pants=mat("Charcoal trousers",(.035,.045,.07)); shoe=mat("Sneakers",(.025,.03,.045)); sole=mat("Sneaker soles",(.85,.86,.83))
wall=mat("Night teal wall",(.018,.045,.075)); wood=mat("Walnut wood",(.16,.075,.04)); book=mat("Books",(.09,.2,.34))
window=mat("Night window",(.01,.03,.08)); rug=mat("Muted blue rug",(.035,.09,.14)); paper=mat("Letter paper",(.92,.86,.69)); gold=mat("Lamp glow",(1,.5,.16))
def uv(n,p,sc,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=28,location=p); o=bpy.context.object; o.name=n; o.scale=sc; o.data.materials.append(m)
 for f in o.data.polygons:f.use_smooth=True
 return o
def box(n,p,d,m,b=.08):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p); o=bpy.context.object; o.name=n; o.dimensions=d; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m)
 if b: q=o.modifiers.new("Soft rounded edges","BEVEL"); q.width=b; q.segments=5; o.modifiers.new("Weighted normals","WEIGHTED_NORMAL")
 return o
def rod(n,a,b,r,m):
 a,b=Vector(a),Vector(b); d=b-a; bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=r,depth=d.length,location=(a+b)/2); o=bpy.context.object; o.name=n; o.rotation_euler=d.to_track_quat("Z","Y").to_euler(); o.data.materials.append(m)
 for f in o.data.polygons:f.use_smooth=True
 q=o.modifiers.new("Rounded ends","BEVEL"); q.width=min(r*.4,.04); q.segments=3; return o
def aim(o,p): o.rotation_euler=(Vector(p)-o.location).to_track_quat("-Z","Y").to_euler()
def character(tag,x,k,cloth,child=False):
 def P(v):return (x+v[0]*k,v[1]*k,v[2]*k)
 hz=2.68 if child else 2.82
 # legs, shoes and torso
 for side in (-1,1):
  xx=side*.22
  rod(tag+" thigh",P((xx,0,1.25)),P((xx,-.01,.68)),.15*k,pants); rod(tag+" shin",P((xx,-.01,.68)),P((xx,-.01,.2)),.125*k,pants)
  box(tag+" sneaker",P((xx,-.15,.12)),(.32*k,.47*k,.18*k),shoe,.07*k); box(tag+" sole",P((xx,-.16,.045)),(.33*k,.48*k,.06*k),sole,.02*k)
 uv(tag+" torso",P((0,0,1.83)),(.49*k,.31*k,.66*k),cloth)
 uv(tag+" shoulders",P((0,0,2.18)),(.56*k,.30*k,.25*k),cloth)
 if child: box(tag+" hoodie chest panel",P((0,-.294,2.04)),(.55*k,.025*k,.42*k),red,.10*k)
 else: box(tag+" shirt chest panel",P((0,-.294,2.03)),(.58*k,.025*k,.48*k),blue,.10*k)
 uv(tag+" neck",P((0,0,2.43)),(.18*k,.17*k,.2*k),skin)
 for a in (-1,1):
  uv(tag+" ear",P((a*.51,-.015,hz-.02)),(.105*k,.105*k,.16*k),skin)
  uv(tag+" inner ear",P((a*.565,-.095,hz-.02)),(.045*k,.025*k,.085*k),hi)
 if child:
  uv(tag+" hood",P((0,.18,2.65)),(.49*k,.25*k,.47*k),red2)
  uv(tag+" hood rim",P((0,-.25,2.61)),(.4*k,.06*k,.31*k),red)
  box(tag+" hoodie pocket",P((0,-.3,1.63)),(.47*k,.05*k,.25*k),red2,.07*k)
  for a in (-1,1): rod(tag+" pocket seam",P((a*.22,-.333,1.56)),P((a*.22,-.333,1.70)),.009*k,red)
  for a in (-1,1):rod(tag+" drawstring",P((a*.07,-.32,2.27)),P((a*.08,-.32,1.98)),.012*k,sole)
 else:
  box(tag+" shirt placket",P((0,-.30,1.9)),(.045*k,.025*k,.64*k),blue2,.01)
  for z in (1.72,1.94,2.16): uv(tag+" shirt button",P((0,-.322,z)),(.025*k,.012*k,.025*k),sole)
  for a in (-1,1):uv(tag+" collar",P((a*.1,-.29,2.35)),(.13*k,.045*k,.1*k),blue2)
 for a in (-1,1):
  sh=P((a*.43,0,2.2)); el=P((a*.6,-.07,1.82)); wr=P((a*.57,-.16,1.48))
  uv(tag+" sleeve",sh,(.22*k,.23*k,.25*k),cloth); rod(tag+" upper arm",sh,el,.145*k,cloth); uv(tag+" elbow",el,(.14*k,.13*k,.14*k),cloth); rod(tag+" forearm",el,wr,.11*k,cloth); uv(tag+" wrist",wr,(.105*k,.10*k,.11*k),skin); uv(tag+" hand",P((a*.57,-.17,1.39)),(.13*k,.12*k,.16*k),skin)
 # large head, cheeks, expressive eyes
 uv(tag+" head",P((0,-.02,hz)),((.52 if child else .55)*k,.43*k,.55*k),skin)
 for a in (-1,1):
  uv(tag+" cheek",P((a*.29,-.335,hz-.16)),(.135*k,.075*k,.105*k),hi)
  ex=a*.19
  uv(tag+" eye socket",P((ex,-.40,hz+.075)),(.125*k,.045*k,.145*k),hi)
  uv(tag+" eye white",P((ex,-.45,hz+.075)),(.105*k,.04*k,.12*k),white)
  uv(tag+" iris",P((ex+.01,-.495,hz+.065)),(.06*k,.027*k,.078*k),iris)
  uv(tag+" pupil",P((ex+.015,-.516,hz+.065)),(.032*k,.015*k,.05*k),pupil)
  uv(tag+" eye glint",P((ex-.008,-.533,hz+.105)),(.018*k,.008*k,.022*k),white)
  rod(tag+" eyebrow",P((ex-.1,-.45,hz+.27)),P((ex+.09,-.45,hz+.30)),.03*k,hair)
 uv(tag+" nose",P((0,-.49,hz-.1)),(.08*k,.08*k,.1*k),hi)
 uv(tag+" lower lip",P((0,-.475,hz-.285)),(.09*k,.025*k,.025*k),hi)
 # smile curve
 c=bpy.data.curves.new(tag+" smile","CURVE"); c.dimensions="3D"; c.bevel_depth=.013*k; c.bevel_resolution=4; sp=c.splines.new("BEZIER"); sp.bezier_points.add(2)
 for bp,co in zip(sp.bezier_points,[P((-.12,-.47,hz-.26)),P((0,-.49,hz-.29)),P((.12,-.47,hz-.26))]):bp.co=co;bp.handle_left_type="AUTO";bp.handle_right_type="AUTO"
 o=bpy.data.objects.new(tag+" smile",c); bpy.context.collection.objects.link(o); o.data.materials.append(hair)
 # sculpted hair cap and distinct locks
 uv(tag+" hair cap",P((0,.005,hz+.38)),(.55*k,.44*k,.27*k),hair)
 for i in range(9):
  random.seed(i+(20 if child else 40)); xx=random.uniform(-.42,.42); yy=random.uniform(-.2,.2)
  t=uv(tag+" hair lock",P((xx,yy,hz+.49+random.uniform(-.02,.08))),(random.uniform(.085,.13)*k,.105*k,random.uniform(.075,.12)*k),hair if i%3 else hair2); t.rotation_euler[1]=random.uniform(-.5,.5)
 if not child:
  # chunky rectangular glasses frames + lenses and bridge
  for a in (-1,1):
   xx=a*.19; box(tag+" glasses frame",P((xx,-.51,hz+.08)),(.31*k,.055*k,.26*k),black,.045*k)
   box(tag+" glasses lens",P((xx,-.545,hz+.08)),(.235*k,.018*k,.19*k),white,.03*k)
   uv(tag+" visible eye",P((xx,-.56,hz+.075)),(.09*k,.02*k,.115*k),white)
   uv(tag+" visible iris",P((xx+.01,-.58,hz+.065)),(.045*k,.012*k,.06*k),iris)
   uv(tag+" visible pupil",P((xx+.014,-.594,hz+.065)),(.023*k,.008*k,.04*k),pupil)
  box(tag+" glasses bridge",P((0,-.565,hz+.08)),(.1*k,.035*k,.045*k),black,.015*k)
# cozy room with night window, bookshelf, books, lamp, plant, poster
box("Back wall",(0,2,4),(12,.25,8),wall,.04); box("Floor",(0,0,-.12),(12,8,.24),wood,.04)
box("Window frame",(-2.8,1.82,3.45),(2.7,.12,2.2),wood,.07); box("Night glass",(-2.8,1.74,3.45),(2.48,.05,1.98),window,.02)
for xx in (-3.6,-2.8,-2.0):box("Window mullion",(xx,1.68,3.45),(.035,.06,1.95),blue2,.01)
box("Window bar",(-2.8,1.67,3.45),(2.45,.06,.035),blue2,.01)
box("Bookshelf",(2.95,1.55,2),(2.1,.48,3.8),wood,.06)
for z in (.55,1.45,2.35,3.25):
 box("Shelf",(2.95,1.22,z),(2,.55,.1),wood,.02)
 for j in range(6):box("Book",(2.2+j*.29,1.17,z+.27),(.2,.25,.48+(j%3)*.08),book if j%2 else red2,.015)
box("Rocket poster frame",(.2,1.78,3.35),(1.15,.1,1.25),wood,.03); box("Rocket poster",(.2,1.71,3.35),(1.02,.035,1.12),book,.02)
uv("Poster moon",(.45,1.66,3.65),(.12,.025,.12),gold)
rod("Rocket body",(.05,1.64,3.1),(.05,1.64,3.48),.07,sole); uv("Rocket tip",(.05,1.64,3.51),(.07,.04,.09),red)
box("Side table",(-4.1,.55,.55),(1.25,.85,.14),wood,.05); uv("Lamp base",(-4.1,.48,.68),(.22,.2,.07),black); rod("Lamp stem",(-4.1,.48,.7),(-4.1,.48,1.35),.035,black); uv("Lamp shade",(-4.1,.48,1.42),(.32,.28,.22),gold)
box("Plant pot",(4.35,.8,.48),(.48,.48,.55),red2,.07)
leaf=mat("Leaf green",(.08,.24,.15),.8)
for i in range(7):
 a=i*math.tau/7; p=(4.35+math.cos(a)*.34,.8,1.25+math.sin(a)*.12); rod("Plant stem",(4.35,.8,.7),p,.025,leaf); uv("Plant leaf",p,(.1,.18,.23),leaf)
box("Area rug",(0,-.3,.015),(5.4,3.2,.04),rug,.18); box("Unsent letter",(0,-1.25,.12),(.72,.55,.025),paper,.015)
character("FATHER",-.78,1.12,blue,False); character("SON",.85,.86,red,True)
def area(n,loc,target,power,color,size):
 bpy.ops.object.light_add(type="AREA",location=loc); o=bpy.context.object; o.name=n; o.data.energy=power; o.data.color=color; o.data.shape="DISK"; o.data.size=size; aim(o,target)
area("Warm key",(-4.5,-5.5,7),(0,0,2),1450,(1,.69,.48),5); area("Cool moon fill",(-2,1,5),(0,0,2),1100,(.28,.48,1),4); area("Soft front fill",(4,-4,4),(0,0,2),650,(.75,.84,1),4); area("Warm rim",(3,2,5),(0,0,2),900,(1,.43,.2),3)
bpy.ops.object.light_add(type="POINT",location=(-4.1,.15,1.55)); bpy.context.object.data.energy=95; bpy.context.object.data.color=(1,.48,.18); bpy.context.object.data.shadow_soft_size=.7
bpy.ops.object.camera_add(location=(4.1,-11.4,4.25)); cam=bpy.context.object; aim(cam,(0,.25,2.25)); cam.data.lens=54; s.camera=cam

# --- First motion test: parent each character's geometry to an animated root.
# This is a motion proof, not yet the final story animation.
father_root=bpy.data.objects.new("FATHER_ANIMATION_ROOT",None); bpy.context.collection.objects.link(father_root)
son_root=bpy.data.objects.new("SON_ANIMATION_ROOT",None); bpy.context.collection.objects.link(son_root)
for obj in list(bpy.context.scene.objects):
 if obj.name.startswith("FATHER") and obj != father_root:
  mw=obj.matrix_world.copy(); obj.parent=father_root; obj.matrix_world=mw
 elif obj.name.startswith("SON") and obj != son_root:
  mw=obj.matrix_world.copy(); obj.parent=son_root; obj.matrix_world=mw
s.render.fps=30; s.frame_start=1; s.frame_end=30
s.render.resolution_x=270; s.render.resolution_y=480; s.eevee.taa_render_samples=8
# restrained breathing, head/body sway and a gentle emotional lean toward one another
for frame,fb,fr,sb,sr in [
 (1,0.0,0.0,0.0,0.0),(8,.018,.012,.012,-.01),
 (15,0.0,0.0,.025,-.025),(23,-.012,-.01,.01,-.012),(30,0.0,0.0,0.0,0.0)]:
 s.frame_set(frame)
 father_root.location.z=fb; father_root.rotation_euler[1]=fr
 son_root.location.z=sb; son_root.rotation_euler[1]=sr
 father_root.keyframe_insert(data_path="location",frame=frame); father_root.keyframe_insert(data_path="rotation_euler",frame=frame)
 son_root.keyframe_insert(data_path="location",frame=frame); son_root.keyframe_insert(data_path="rotation_euler",frame=frame)
# Blender 4/5 compatible interpolation: access legacy F-curves when available.
for obj in (father_root,son_root):
 if obj.animation_data and obj.animation_data.action:
  action=obj.animation_data.action
  if hasattr(action,"fcurves"):
   for fc in action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation="BEZIER"
  else:
   # Blender 5 layered actions already interpolate inserted keyframes smoothly by default.
   pass
# Save the editable animated Blender scene and render a short MP4 motion test.
s.render.image_settings.file_format="PNG"
s.render.filepath="/tmp/historyforge_father_son_motion_"
s.render.image_settings.color_mode="RGBA"
s.render.ffmpeg.format="MPEG4"; s.render.ffmpeg.codec="H264"; s.render.ffmpeg.constant_rate_factor="MEDIUM"; s.render.ffmpeg.ffmpeg_preset="GOOD"
s.render.filepath="/tmp/historyforge_last_phone_call_motion_test.mp4"
s.render.image_settings.file_format="FFMPEG"
s.render.image_settings.color_mode="RGB"
bpy.ops.wm.save_as_mainfile(filepath="/tmp/historyforge_last_phone_call_motion_test.blend")
bpy.ops.render.render(animation=True)
print("HISTORYFORGE_3D_MOTION_TEST_OK")
