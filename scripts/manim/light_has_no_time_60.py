from manim import *
import numpy as np

# HistoryForge | Light Has No Time — competitor-inspired scientific motion design.
# 9:16 / 1080x1920 / 30fps. No captions, subtitle panels, countdown or progress bar.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30
config.background_color = "#02040B"

class LightHasNoTime60(Scene):
    def construct(self):
        rng = np.random.default_rng(2026)
        self.camera.background_color = "#02040B"

        # Persistent layered particle universe.
        stars = VGroup()
        for count, radius, opacity in [(170,.010,.30),(85,.018,.48),(24,.030,.70)]:
            layer = VGroup()
            for _ in range(count):
                x, y = rng.uniform(-4.35,4.35), rng.uniform(-7.65,7.65)
                layer.add(Dot([x,y,0],radius=radius,color="#A8DFFF").set_opacity(opacity))
            stars.add(layer)
        nebula = VGroup(
            Circle(radius=2.6,color="#174B9B",stroke_width=34).set_opacity(.07).move_to([-2.5,3.2,0]),
            Circle(radius=2.1,color="#087A9A",stroke_width=30).set_opacity(.06).move_to([2.8,-3.0,0])
        )
        self.add(nebula, stars)

        # 00–10 | Mystery hook: question mark formed from glowing particles, then a light pulse.
        q = Text("?",font_size=190,color="#D7F7FF",weight=BOLD).set_stroke("#8A39FF",width=10,opacity=.45)
        q_glow = q.copy().set_stroke("#8A39FF",width=34,opacity=.13)
        rings = VGroup(*[Circle(radius=r,color=c,stroke_width=3).set_opacity(.45) for r,c in [(1.0,"#A04DFF"),(1.45,"#4C8DFF"),(1.9,"#24D8FF")]])
        self.play(FadeIn(rings),FadeIn(q_glow),FadeIn(q),run_time=1)
        source=np.array([-2.8,-.15,0]); target=np.array([2.8,-.15,0])
        pulse=Dot(source,radius=.14,color=WHITE)
        aura=VGroup(Circle(radius=.35,color="#C7F8FF",stroke_width=7).set_opacity(.55),
                    Circle(radius=.72,color="#1EAFFF",stroke_width=12).set_opacity(.18)).move_to(source)
        self.play(FadeOut(q),FadeOut(q_glow),rings.animate.scale(1.45).set_opacity(.08),run_time=1)
        self.play(FadeIn(pulse),FadeIn(aura),pulse.animate.move_to(target),aura.animate.move_to(target).scale(1.4),run_time=4,rate_func=linear)
        self.play(FadeOut(pulse),FadeOut(aura),FadeOut(rings),stars[0].animate.shift(LEFT*.16),stars[1].animate.shift(LEFT*.25),run_time=4)

        # 10–20 | Earth and the travelling light signal.
        earth=VGroup(
            Circle(radius=1.42,color="#4BCBFF",stroke_width=5),
            Circle(radius=1.32,color="#1679C9",stroke_width=2).set_opacity(.8),
            *[Ellipse(width=w,height=h,color="#58D7FF",stroke_width=2).set_opacity(.55) for w,h in [(2.55,.68),(2.15,1.25),(1.55,2.55)]]
        ).move_to([0,1.65,0])
        earth_glow=Circle(radius=1.72,color="#168CFF",stroke_width=22).set_opacity(.12).move_to(earth)
        beam=Line([-3.7,-1.5,0],[3.7,-1.5,0],color="#FFE28A",stroke_width=5)
        beam_glow=beam.copy().set_stroke("#FFB52E",width=25,opacity=.13)
        traveller=Dot([-3.7,-1.5,0],radius=.13,color=WHITE)
        self.play(FadeIn(earth_glow),Create(earth),run_time=2)
        self.play(FadeIn(beam_glow),Create(beam),FadeIn(traveller),run_time=2)
        self.play(traveller.animate.move_to([3.7,-1.5,0]),earth.animate.rotate(.28,axis=UP),run_time=4,rate_func=linear)
        self.play(FadeOut(earth_glow),FadeOut(earth),FadeOut(beam_glow),FadeOut(beam),FadeOut(traveller),run_time=2)

        # 20–30 | Electromagnetic wave: electric and magnetic field components.
        axis=Line([-3.6,0,0],[3.6,0,0],color="#456A91",stroke_width=2)
        electric=ParametricFunction(lambda t: np.array([t,.85*np.sin(2.4*t),0]),t_range=[-3.5,3.5],color="#5FE8FF",stroke_width=6)
        magnetic=ParametricFunction(lambda t: np.array([t,.58*np.cos(2.4*t)-1.15,0]),t_range=[-3.5,3.5],color="#668DFF",stroke_width=5)
        eg=electric.copy().set_stroke("#16BFFF",width=22,opacity=.13)
        mg=magnetic.copy().set_stroke("#315DFF",width=18,opacity=.14)
        dot=Dot([-3.5,0,0],radius=.13,color=WHITE)
        self.play(Create(axis),FadeIn(eg),FadeIn(mg),Create(electric),Create(magnetic),FadeIn(dot),run_time=2)
        self.play(MoveAlongPath(dot,Line([-3.5,0,0],[3.5,0,0])),run_time=4,rate_func=linear)
        self.play(electric.animate.shift(UP*.20),magnetic.animate.shift(DOWN*.18),run_time=2,rate_func=there_and_back)
        self.play(FadeOut(axis),FadeOut(eg),FadeOut(mg),FadeOut(electric),FadeOut(magnetic),FadeOut(dot),run_time=2)

        # 30–40 | Spacetime grid, light cone and a moving pulse.
        grid=NumberPlane(x_range=[-4,4,1],y_range=[-5,5,1],
            background_line_style={"stroke_color":"#245078","stroke_opacity":.42,"stroke_width":1},
            axis_config={"stroke_color":"#6CA5CE","stroke_opacity":.55,"stroke_width":2}).scale(.84)
        cone=Polygon(ORIGIN,[-3.0,3.3,0],[3.0,3.3,0],color="#168BFF",fill_opacity=.10,stroke_opacity=0)
        left=Line(ORIGIN,[-3,3.3,0],color="#57E4FF",stroke_width=6)
        right=Line(ORIGIN,[3,3.3,0],color="#57E4FF",stroke_width=6)
        pulse=Dot(ORIGIN,radius=.14,color=WHITE)
        halo=Circle(radius=.42,color="#4BDFFF",stroke_width=8).set_opacity(.32)
        self.play(FadeIn(grid),FadeIn(cone),Create(left),Create(right),run_time=2)
        self.play(FadeIn(pulse),FadeIn(halo),run_time=1)
        self.play(MoveAlongPath(pulse,Line(ORIGIN,[2.65,2.92,0])),halo.animate.move_to([2.65,2.92,0]),run_time=4,rate_func=linear)
        observers=VGroup(*[Dot([x,y,0],radius=.07,color="#B7DFFF") for x in [-2.8,0,2.8] for y in [-1.7,0,1.7]])
        self.play(FadeIn(observers),run_time=1)
        self.play(FadeOut(grid),FadeOut(cone),FadeOut(left),FadeOut(right),FadeOut(pulse),FadeOut(halo),FadeOut(observers),run_time=2)

        # 40–50 | Clock dissolves into the precise mathematical result.
        clock_center=UP*.45
        face=Circle(radius=1.34,color="#65CFFF",stroke_width=5).move_to(clock_center)
        face_glow=Circle(radius=1.58,color="#188BFF",stroke_width=20).set_opacity(.13).move_to(clock_center)
        ticks=VGroup(*[Line(clock_center+UP*1.05,clock_center+UP*1.22,color="#D4F5FF",stroke_width=3).rotate(k*TAU/12,about_point=clock_center) for k in range(12)])
        h1=Line(clock_center,clock_center+UP*.82,color=WHITE,stroke_width=6)
        h2=Line(clock_center,clock_center+RIGHT*.68,color="#70E9FF",stroke_width=5)
        clock=VGroup(face_glow,face,ticks,h1,h2)
        orbit=Ellipse(width=4.4,height=1.1,color="#318AC2",stroke_width=2).set_opacity(.42)
        self.play(Create(orbit),FadeIn(clock),run_time=2)
        self.play(Rotate(h1,-TAU,about_point=clock_center),Rotate(h2,-TAU*1.5,about_point=clock_center),run_time=3,rate_func=linear)
        self.play(clock.animate.scale(.78).set_opacity(.10),orbit.animate.set_opacity(.08),run_time=1)
        equation=Text("Δτ = 0",font_size=108,color="#E0FBFF",weight=BOLD).set_stroke("#168DFF",width=7,opacity=.30)
        self.play(FadeIn(equation,shift=UP*.25),run_time=2)
        self.play(FadeOut(clock),FadeOut(orbit),equation.animate.scale(1.08),run_time=2)

        # 50–60 | No photon rest frame, then a cosmic light-cone payoff.
        rails=VGroup(*[Line([-3.5,y,0],[3.5,y,0],color="#245C88",stroke_width=2).set_opacity(.28) for y in np.linspace(-2.4,2.4,11)])
        observer_nodes=VGroup(*[Dot([x,y,0],radius=.075,color="#8CC7F0") for x in [-2.7,0,2.7] for y in [-1.7,0,1.7]])
        photon=Dot([-3,0,0],radius=.16,color=WHITE)
        photon_glow=Circle(radius=.52,color="#49DFFF",stroke_width=9).set_opacity(.24).move_to(photon)
        self.play(FadeOut(equation),FadeIn(rails),FadeIn(observer_nodes),FadeIn(photon_glow),FadeIn(photon),run_time=2)
        self.play(photon.animate.move_to([3,0,0]),photon_glow.animate.move_to([3,0,0]).scale(1.2),rails.animate.shift(LEFT*.3),run_time=3,rate_func=linear)
        self.play(FadeOut(rails),FadeOut(observer_nodes),FadeOut(photon),FadeOut(photon_glow),run_time=1)
        galaxy=VGroup()
        for i in range(6):
            arc=Arc(radius=.35+i*.24,start_angle=.25+i*.24,angle=PI*1.35,color=["#A4F1FF","#55BFFF","#3478E8"][i%3],stroke_width=3-i*.25)
            arc.rotate(i*.42).move_to([0,3.1,0]); galaxy.add(arc)
        cone_l=Line([0,-2.2,0],[-3.1,2.9,0],color="#5DE6FF",stroke_width=6)
        cone_r=Line([0,-2.2,0],[3.1,2.9,0],color="#5DE6FF",stroke_width=6)
        final=Dot([0,-2.2,0],radius=.14,color=WHITE)
        final_glow=Circle(radius=.4,color="#62E9FF",stroke_width=9).set_opacity(.3).move_to(final)
        self.play(FadeIn(galaxy),Create(cone_l),Create(cone_r),FadeIn(final),FadeIn(final_glow),run_time=2)
        self.play(final.animate.move_to([0,2.6,0]),final_glow.animate.move_to([0,2.6,0]).scale(1.6),galaxy.animate.rotate(.16,about_point=[0,3.1,0]),run_time=2,rate_func=smooth)
