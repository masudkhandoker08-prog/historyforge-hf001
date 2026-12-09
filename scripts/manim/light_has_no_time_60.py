from manim import *
import numpy as np

# HistoryForge | Light Has No Time — cinematic 9:16 science short.
# Original vector animation; no captions, subtitle box, or progress bar.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30
config.background_color = "#020611"

class LightHasNoTime60(Scene):
    def construct(self):
        rng = np.random.default_rng(2026)
        self.camera.background_color = "#020611"

        # Three depth layers create a subtle parallax-like space field.
        far, mid, near = VGroup(), VGroup(), VGroup()
        for group, count, radius, opacity in [(far, 190, .009, .28), (mid, 90, .016, .48), (near, 28, .026, .68)]:
            for _ in range(count):
                x, y = rng.uniform(-4.4, 4.4), rng.uniform(-7.7, 7.7)
                dot = Dot([x, y, 0], radius=radius, color="#9CCEFF").set_opacity(opacity)
                group.add(dot)
        nebula = VGroup(
            Circle(radius=2.6, color="#073B70", stroke_width=28).set_opacity(.07).move_to([-2.5, 3.0, 0]),
            Circle(radius=2.0, color="#075C86", stroke_width=24).set_opacity(.06).move_to([2.8, -3.1, 0])
        )
        self.add(nebula, far, mid, near)

        # 0–10s | Hook: a pulse launches and a luminous wavefront expands.
        source = np.array([-2.8, .65, 0])
        target = np.array([2.9, .65, 0])
        halo = VGroup(*[
            Circle(radius=r, color=c, stroke_width=w).move_to(source).set_opacity(o)
            for r, c, w, o in [(.72, "#147DFF", 16, .12), (.43, "#39CFFF", 8, .28), (.20, "#C8F8FF", 3, .8)]
        ])
        core = Dot(source, radius=.105, color="#FFFFFF")
        streaks = VGroup(*[
            Line(source + UP*(i*.12), source + RIGHT*1.5 + UP*(i*.12), color="#55BFFF", stroke_width=1.4).set_opacity(.23)
            for i in range(-7, 8)
        ])
        self.play(FadeIn(halo), FadeIn(core), run_time=.55)
        self.play(FadeIn(streaks), run_time=.35)
        rings = VGroup(*[Circle(radius=.25 + i*.16, color="#55DFFF", stroke_width=2.2).move_to(source).set_opacity(.55-i*.055) for i in range(5)])
        self.add(rings)
        self.play(
            core.animate.move_to(target),
            halo.animate.move_to(target),
            rings.animate.shift(RIGHT*5.7).scale(1.18),
            streaks.animate.shift(RIGHT*1.0),
            run_time=4.1, rate_func=linear
        )
        self.play(rings.animate.set_opacity(.04), halo.animate.scale(1.35).set_opacity(.08), run_time=.8)
        self.play(FadeOut(streaks), FadeOut(rings), FadeOut(halo), FadeOut(core), run_time=.7)
        self.play(far.animate.shift(LEFT*.12), mid.animate.shift(LEFT*.22), near.animate.shift(LEFT*.34), run_time=1.0)

        # 10–20s | Electromagnetic wave: two oscillating field components.
        x_axis = Line([-3.6, 0, 0], [3.6, 0, 0], color="#426A91", stroke_width=2).set_opacity(.65)
        e_wave = ParametricFunction(lambda t: np.array([t, .78*np.sin(2.45*t), 0]), t_range=[-3.5, 3.5], color="#68E5FF", stroke_width=6)
        b_wave = ParametricFunction(lambda t: np.array([t, .53*np.cos(2.45*t)-1.05, 0]), t_range=[-3.5, 3.5], color="#568BFF", stroke_width=4)
        e_glow = e_wave.copy().set_stroke("#1BBEFF", width=18, opacity=.12)
        b_glow = b_wave.copy().set_stroke("#286BFF", width=14, opacity=.13)
        traveling = Dot([-3.5, 0, 0], radius=.11, color="#FFFFFF")
        wave_group = VGroup(e_glow, b_glow, x_axis, e_wave, b_wave)
        self.play(FadeIn(wave_group), FadeIn(traveling), run_time=1.4)
        self.play(MoveAlongPath(traveling, Line([-3.5,0,0],[3.5,0,0])), run_time=3.0, rate_func=linear)
        self.play(e_wave.animate.shift(UP*.22), b_wave.animate.shift(DOWN*.18), run_time=1.2, rate_func=there_and_back)
        self.play(FadeOut(wave_group), FadeOut(traveling), run_time=.8)
        self.play(mid.animate.shift(RIGHT*.18), near.animate.shift(RIGHT*.25), run_time=3.6)

        # 20–30s | Spacetime: the lightlike path through a restrained grid.
        grid = NumberPlane(
            x_range=[-4,4,1], y_range=[-5,5,1],
            background_line_style={"stroke_color":"#244665","stroke_opacity":.34,"stroke_width":1},
            axis_config={"stroke_color":"#6C91B5","stroke_opacity":.55,"stroke_width":2}
        ).scale(.82)
        cone_fill = Polygon(ORIGIN, [-3.0,3.0,0], [3.0,3.0,0], color="#168BFF", fill_opacity=.075, stroke_opacity=0)
        left = Line(ORIGIN, [-3.0,3.0,0], color="#48D8FF", stroke_width=5)
        right = Line(ORIGIN, [3.0,3.0,0], color="#48D8FF", stroke_width=5)
        observer = Line([0,-3.3,0], [0,2.8,0], color="#6E8DB0", stroke_width=2).set_opacity(.65)
        pulse = Dot(ORIGIN, radius=.13, color="#FFFFFF")
        pulse_halo = Circle(radius=.34, color="#59DFFF", stroke_width=7).set_opacity(.3)
        self.play(FadeIn(grid), FadeIn(cone_fill), Create(observer), Create(left), Create(right), run_time=2.4)
        self.play(FadeIn(pulse_halo), FadeIn(pulse), run_time=.4)
        self.play(MoveAlongPath(pulse, Line(ORIGIN,[2.65,2.65,0])), pulse_halo.animate.move_to([2.65,2.65,0]), run_time=3.0, rate_func=linear)
        self.play(FadeOut(grid), FadeOut(cone_fill), FadeOut(observer), FadeOut(left), FadeOut(right), FadeOut(pulse), FadeOut(pulse_halo), run_time=1.0)
        self.play(far.animate.shift(RIGHT*.1), mid.animate.shift(LEFT*.12), run_time=3.2)

        # 30–40s | Proper time: a clock fades as the zero interval is revealed.
        outer = Circle(radius=1.35, color="#4E9CD0", stroke_width=5)
        inner = Circle(radius=1.20, color="#1C4E77", stroke_width=2)
        ticks = VGroup(*[
            Line([0,1.03,0],[0,1.22,0], color="#B8E9FF", stroke_width=3).rotate(k*TAU/12, about_point=ORIGIN)
            for k in range(12)
        ])
        face_glow = Circle(radius=1.52, color="#258DFF", stroke_width=15).set_opacity(.12)
        hand_a = Line(ORIGIN,[0,.83,0], color="#FFFFFF", stroke_width=5)
        hand_b = Line(ORIGIN,[.62,-.24,0], color="#72E8FF", stroke_width=4)
        clock = VGroup(face_glow, outer, inner, ticks, hand_a, hand_b)
        orbit = Ellipse(width=4.1, height=1.25, color="#267BB5", stroke_width=2).set_opacity(.4)
        self.play(Create(orbit), FadeIn(clock), run_time=1.4)
        self.play(Rotate(hand_a, -TAU*1.5, about_point=ORIGIN), Rotate(hand_b, -TAU*2.0, about_point=ORIGIN), run_time=3.1, rate_func=linear)
        self.play(clock.animate.set_opacity(.18).scale(.82), orbit.animate.set_opacity(.12), run_time=.8)
        zero = Text("Δτ = 0", color="#D6FAFF", weight=BOLD).scale(1.5)
        zero.set_stroke("#138DFF", width=5, opacity=.28)
        self.play(FadeIn(zero, shift=UP*.24), run_time=.8)
        self.play(FadeOut(clock), FadeOut(orbit), zero.animate.scale(1.12), run_time=.8)
        self.play(FadeOut(zero), far.animate.shift(LEFT*.08), run_time=3.1)

        # 40–50s | No photon rest frame: contrast a moving pulse with distant observers.
        rails = VGroup(*[
            Line([-3.5,y,0],[3.5,y,0], color="#245C88", stroke_width=1.5).set_opacity(.25)
            for y in np.linspace(-2.2,2.2,13)
        ])
        observer_dots = VGroup(*[Dot([x,y,0], radius=.055, color="#76A9D4").set_opacity(.7) for x in [-2.8,0,2.8] for y in [-1.8,0,1.8]])
        pulse = Dot([-3.0,0,0], radius=.16, color="#FFFFFF")
        aura = VGroup(*[Circle(radius=r, color=c, stroke_width=w).set_opacity(o) for r,c,w,o in [(.27,"#A9F6FF",4,.65),(.55,"#28BFFF",8,.24),(.85,"#176EFF",10,.10)]])
        aura.move_to(pulse)
        self.play(FadeIn(rails), FadeIn(observer_dots), FadeIn(aura), FadeIn(pulse), run_time=1.1)
        self.play(pulse.animate.move_to([3.0,0,0]), aura.animate.move_to([3.0,0,0]).scale(1.15), rails.animate.shift(LEFT*.35), run_time=4.0, rate_func=linear)
        self.play(FadeOut(rails), FadeOut(observer_dots), FadeOut(aura), FadeOut(pulse), run_time=.8)
        self.play(far.animate.shift(RIGHT*.12), mid.animate.shift(RIGHT*.16), near.animate.shift(RIGHT*.2), run_time=4.1)

        # 50–60s | Payoff: light cone, distant starfield and a final travelling signal.
        horizon = Arc(radius=2.7, start_angle=PI*.08, angle=PI*.84, color="#245F94", stroke_width=2).shift(DOWN*2.0)
        galaxy = VGroup()
        for i in range(5):
            spiral = Arc(radius=.35+i*.25, start_angle=.3+i*.28, angle=PI*1.35, color=["#8BEAFF","#4D9CFF","#2869C9"][i%3], stroke_width=2.2-i*.22)
            spiral.rotate(i*.45).move_to([0,3.0,0])
            galaxy.add(spiral)
        cone_l = Line([0,-1.8,0],[-3.0,2.8,0],color="#55DFFF",stroke_width=5)
        cone_r = Line([0,-1.8,0],[3.0,2.8,0],color="#55DFFF",stroke_width=5)
        cone_glow_l = cone_l.copy().set_stroke("#168CFF",width=22,opacity=.12)
        cone_glow_r = cone_r.copy().set_stroke("#168CFF",width=22,opacity=.12)
        origin = Dot([0,-1.8,0],radius=.14,color="#FFFFFF")
        final_pulse = Dot([0,-1.8,0],radius=.12,color="#FFFFFF")
        final_halo = Circle(radius=.38,color="#67E9FF",stroke_width=8).set_opacity(.3).move_to(final_pulse)
        self.play(FadeIn(horizon), FadeIn(galaxy), Create(cone_glow_l), Create(cone_glow_r), Create(cone_l), Create(cone_r), FadeIn(origin), run_time=2.0)
        self.play(FadeIn(final_halo), FadeIn(final_pulse), run_time=.4)
        self.play(final_pulse.animate.move_to([0,2.55,0]), final_halo.animate.move_to([0,2.55,0]).scale(1.65), galaxy.animate.rotate(.18, about_point=[0,3.0,0]), run_time=3.0, rate_func=smooth)
        self.play(cone_l.animate.set_opacity(.55), cone_r.animate.set_opacity(.55), final_halo.animate.set_opacity(.08), run_time=1.0)
        self.play(FadeOut(final_pulse), FadeOut(final_halo), origin.animate.set_opacity(.25), run_time=.6)
        self.play(far.animate.set_opacity(.55), mid.animate.set_opacity(.4), near.animate.set_opacity(.25), run_time=3.0)
        self.wait(2.55)  # Hold the final cinematic frame to make the render exactly 60 seconds.
