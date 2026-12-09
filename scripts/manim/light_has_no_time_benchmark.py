from manim import *
import numpy as np

# 10-second vertical visual benchmark for "Light Has No Time".
# Original visual language: deep-space particle field, luminous wavefront,
# precise vector motion. No copied footage, logos, captions, or progress bars.

config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30
config.background_color = "#030711"

class LightHasNoTimeBenchmark(Scene):
    def construct(self):
        rng = np.random.default_rng(17)
        self.camera.background_color = "#030711"

        # Layered distant star/particle field.
        stars = VGroup()
        for _ in range(150):
            x = rng.uniform(-4.15, 4.15)
            y = rng.uniform(-7.4, 7.4)
            r = rng.uniform(0.008, 0.026)
            dot = Dot([x, y, 0], radius=r, color="#8BCBFF")
            dot.set_opacity(rng.uniform(0.12, 0.62))
            stars.add(dot)
        self.add(stars)

        # A subtle nebula-like cloud made from translucent vector dots.
        cloud = VGroup()
        for _ in range(115):
            angle = rng.uniform(0, TAU)
            radius = rng.uniform(0.45, 2.5)
            p = np.array([np.cos(angle)*radius*1.1,
                          np.sin(angle)*radius*0.58 + 1.2, 0])
            d = Dot(p, radius=rng.uniform(0.012, 0.045), color="#167CFF")
            d.set_opacity(rng.uniform(0.05, 0.22))
            cloud.add(d)
        self.add(cloud)

        # Establish the luminous source as layered soft rings + crisp core.
        center = np.array([0, 1.25, 0])
        halo1 = Circle(radius=1.18, color="#087DFF", stroke_width=2.2).move_to(center).set_opacity(0.22)
        halo2 = Circle(radius=0.82, color="#37C8FF", stroke_width=3.0).move_to(center).set_opacity(0.42)
        halo3 = Circle(radius=0.48, color="#B9F4FF", stroke_width=2.0).move_to(center).set_opacity(0.72)
        core = Dot(center, radius=0.22, color="#F4FDFF")
        core_glow = Circle(radius=0.34, color="#58D7FF", stroke_width=9).move_to(center).set_opacity(0.28)
        self.play(FadeIn(halo1), FadeIn(halo2), FadeIn(halo3), FadeIn(core_glow), FadeIn(core), run_time=1.2)

        # Expanding wavefronts: smooth, continuous, cinematic.
        wave_a = Circle(radius=0.55, color="#73DFFF", stroke_width=4).move_to(center).set_opacity(0.8)
        wave_b = Circle(radius=0.55, color="#278EFF", stroke_width=2.5).move_to(center).set_opacity(0.55)
        self.add(wave_a, wave_b)
        self.play(
            wave_a.animate.scale(3.8).set_opacity(0),
            wave_b.animate.scale(4.8).set_opacity(0),
            cloud.animate.shift(UP*0.18),
            run_time=2.8,
            rate_func=linear
        )
        self.remove(wave_a, wave_b)

        # A sharply defined photon pulse travels through a field of fine streaks.
        start = np.array([-3.5, -2.4, 0])
        end = np.array([3.5, -2.4, 0])
        track = Line(start, end, color="#1C4C7C", stroke_width=2).set_opacity(0.35)
        self.add(track)
        streaks = VGroup()
        for i in range(18):
            y = -2.4 + (i-8.5)*0.105
            x0 = rng.uniform(-3.7, -1.2)
            x1 = x0 + rng.uniform(0.25, 0.9)
            streaks.add(Line([x0,y,0],[x1,y,0], color="#56BFFF", stroke_width=rng.uniform(1,2.5)).set_opacity(0.22))
        self.add(streaks)
        pulse_glow = Dot(start, radius=0.20, color="#35BFFF").set_opacity(0.28)
        pulse = Dot(start, radius=0.075, color="#FFFFFF")
        pulse_ring = Circle(radius=0.18, color="#8DEBFF", stroke_width=3).move_to(start).set_opacity(0.8)
        self.add(pulse_glow, pulse_ring, pulse)
        self.play(
            pulse_glow.animate.move_to(end),
            pulse.animate.move_to(end),
            pulse_ring.animate.move_to(end),
            streaks.animate.shift(RIGHT*1.1).set_opacity(0.42),
            run_time=3.2,
            rate_func=linear
        )

        # Finish on a controlled, elegant light pulse; no text overlays.
        self.play(
            pulse.animate.scale(1.6),
            pulse_ring.animate.scale(1.9).set_opacity(0.18),
            FadeOut(streaks, shift=RIGHT*0.35),
            FadeOut(track),
            run_time=1.0
        )
        self.wait(1.0)
