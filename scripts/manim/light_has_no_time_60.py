from manim import *
import numpy as np

# Original 60-second vertical science explainer. No captions, subtitle box, or progress bar.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30
config.background_color = "#030711"

class LightHasNoTime60(Scene):
    def construct(self):
        rng = np.random.default_rng(2026)
        self.camera.background_color = "#030711"

        stars = VGroup()
        for _ in range(230):
            x, y = rng.uniform(-4.2,4.2), rng.uniform(-7.5,7.5)
            d = Dot([x,y,0], radius=rng.uniform(.008,.024), color="#8BCBFF")
            d.set_opacity(rng.uniform(.12,.58))
            stars.add(d)
        self.add(stars)

        # 0-10s: cinematic hook — light pulse crosses a deep-space field.
        source = np.array([-3.25,1.25,0])
        target = np.array([3.25,1.25,0])
        core = Dot(source, radius=.22, color="#F5FDFF")
        glow = Circle(radius=.43, color="#42CFFF", stroke_width=9).move_to(source).set_opacity(.42)
        self.play(FadeIn(glow), FadeIn(core), run_time=.7)
        rays = VGroup(*[Line(source, source+np.array([3.6, (i-5)*.19,0]), color="#278EFF", stroke_width=1.2).set_opacity(.24) for i in range(11)])
        self.add(rays)
        ring = Circle(radius=.28, color="#A7F2FF", stroke_width=4).move_to(source)
        self.add(ring)
        self.play(core.animate.move_to(target), glow.animate.move_to(target), ring.animate.move_to(target), rays.animate.shift(RIGHT*1.0), run_time=4.3, rate_func=linear)
        self.play(ring.animate.scale(2.2).set_opacity(.1), run_time=.8)
        self.play(FadeOut(rays), FadeOut(ring), run_time=.5)
        self.wait(3.7)

        # 10-20s: light as an electromagnetic wave.
        axis = Line(LEFT*3.5, RIGHT*3.5, color="#214D78", stroke_width=2)
        wave = ParametricFunction(lambda t: np.array([t, .72*np.sin(t*2.5),0]), t_range=[-3.5,3.5], color="#65DFFF", stroke_width=5)
        wave2 = ParametricFunction(lambda t: np.array([t, .48*np.cos(t*2.5),0]), t_range=[-3.5,3.5], color="#367EFF", stroke_width=3)
        label_glow = Circle(radius=.18, color="#9AF2FF", stroke_width=4).move_to([-3.5,0,0]).set_opacity(.6)
        self.play(Create(axis), Create(wave), Create(wave2), FadeIn(label_glow), run_time=3.4)
        self.play(wave.animate.shift(UP*.28), wave2.animate.shift(DOWN*.28), run_time=2.0, rate_func=there_and_back)
        self.play(FadeOut(axis), FadeOut(wave), FadeOut(wave2), FadeOut(label_glow), run_time=1.0)
        self.wait(3.6)

        # 20-30s: spacetime diagram, a lightlike path at 45 degrees.
        grid = NumberPlane(x_range=[-4,4,1], y_range=[-5,5,1], background_line_style={"stroke_color":"#18304B","stroke_opacity":.42,"stroke_width":1}, axis_config={"stroke_color":"#42617E","stroke_opacity":.6})
        grid.scale(.78)
        origin = Dot(ORIGIN, radius=.11, color="#F5FDFF")
        light_path = Line(ORIGIN, [3.1,3.1,0], color="#75E7FF", stroke_width=7)
        glow_path = Line(ORIGIN, [3.1,3.1,0], color="#218DFF", stroke_width=18).set_opacity(.25)
        moving = Dot(ORIGIN, radius=.13, color="#FFFFFF")
        self.play(FadeIn(grid), FadeIn(origin), Create(glow_path), Create(light_path), run_time=2.8)
        self.play(MoveAlongPath(moving, light_path), run_time=3.2, rate_func=linear)
        self.play(FadeOut(grid), FadeOut(origin), FadeOut(light_path), FadeOut(glow_path), FadeOut(moving), run_time=1.0)
        self.wait(3.0)

        # 30-40s: proper time along a lightlike path is zero.
        clock = VGroup(*[Circle(radius=.95, color="#397FB7", stroke_width=4), Circle(radius=.82, color="#173B5D", stroke_width=2)])
        ticks = VGroup(*[Line([.0,.78,0],[0,.91,0], color="#9BDFFF", stroke_width=3).rotate(k*TAU/12, about_point=ORIGIN) for k in range(12)])
        hand1 = Line(ORIGIN,[0,.58,0], color="#FFFFFF", stroke_width=5)
        hand2 = Line(ORIGIN,[.42,-.18,0], color="#6ADFFF", stroke_width=4)
        clock_group = VGroup(clock,ticks,hand1,hand2)
        self.play(FadeIn(clock_group), run_time=1.2)
        self.play(Rotate(hand1, angle=-TAU*1.5, about_point=ORIGIN), Rotate(hand2, angle=-TAU*2.2, about_point=ORIGIN), run_time=3.4, rate_func=linear)
        self.play(clock_group.animate.set_opacity(.22).scale(.8), run_time=1.0)
        zero = MathTex(r"\Delta\tau = 0", color="#B8F5FF").scale(1.3)
        zero.set_stroke("#087DFF", width=3, opacity=.35)
        self.play(FadeIn(zero, shift=UP*.2), run_time=1.0)
        self.play(FadeOut(clock_group), FadeOut(zero), run_time=1.0)
        self.wait(2.4)

        # 40-50s: no photon rest frame; avoid depicting a literal photon POV.
        photon = Dot([-2.9,0,0], radius=.17, color="#FFFFFF")
        aura = Circle(radius=.42, color="#58D9FF", stroke_width=8).move_to(photon).set_opacity(.32)
        field = VGroup(*[Line([-3.5,y,0],[3.5,y,0],color="#1D5B91",stroke_width=1).set_opacity(.23) for y in np.linspace(-2.2,2.2,15)])
        self.add(field, aura, photon)
        self.play(photon.animate.move_to([2.9,0,0]), aura.animate.move_to([2.9,0,0]), field.animate.shift(LEFT*.35), run_time=4.2, rate_func=linear)
        self.play(FadeOut(field), FadeOut(aura), FadeOut(photon), run_time=.8)
        self.wait(5.0)

        # 50-60s: elegant visual payoff — light cone and expanding universe.
        cone_left = Line(ORIGIN,[-3.1,3.2,0],color="#45CFFF",stroke_width=5)
        cone_right = Line(ORIGIN,[3.1,3.2,0],color="#45CFFF",stroke_width=5)
        cone_base = Line([-3.1,3.2,0],[3.1,3.2,0],color="#2267A7",stroke_width=2).set_opacity(.55)
        pulse = Dot(ORIGIN,radius=.16,color="#FFFFFF")
        final_glow = Circle(radius=.38,color="#65E6FF",stroke_width=8).set_opacity(.3)
        self.play(Create(cone_left),Create(cone_right),Create(cone_base),FadeIn(final_glow),FadeIn(pulse),run_time=2.0)
        self.play(pulse.animate.move_to([0,2.8,0]), final_glow.animate.move_to([0,2.8,0]).scale(1.7), run_time=2.4, rate_func=linear)
        self.play(FadeOut(cone_base), cone_left.animate.set_opacity(.45), cone_right.animate.set_opacity(.45), run_time=1.0)
        self.wait(4.6)
