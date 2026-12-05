from manim import *
import numpy as np

# HistoryForge Scene 05 — Spaghettification
# 9:16 portrait canvas; horizontal scientific illustration.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.background_color = "#020812"

BG = "#020812"
CYAN = "#54EFFF"
BLUE = "#238DFF"
PALE = "#C8F8FF"

class SpaghettificationStatic(Scene):
    def construct(self):
        self.camera.background_color = BG
        np.random.seed(35)

        # Subtle stars and a clear full-screen technical grid, matching Scene 04.
        stars = VGroup()
        for _ in range(105):
            x = np.random.uniform(-4.15, 4.15)
            y = np.random.uniform(-7.35, 7.35)
            stars.add(Dot([x, y, 0], radius=0.012, color=BLUE,
                          fill_opacity=np.random.uniform(0.12, 0.30)))
        self.add(stars)
        self.full_grid = VGroup()
        for x in np.arange(-3.8, 3.81, 0.38):
            self.full_grid.add(Line([x, -7.35, 0], [x, 7.35, 0],
                                    color=BLUE, stroke_width=0.95, stroke_opacity=0.30))
        for y in np.arange(-7.3, 7.31, 0.38):
            self.full_grid.add(Line([-3.95, y, 0], [3.95, y, 0],
                                    color=BLUE, stroke_width=0.55, stroke_opacity=0.13))
        self.add(self.full_grid)

        title = Text("SPAGHETTIFICATION", font="DejaVu Sans", weight=BOLD,
                     font_size=25, color=PALE)
        title.move_to([0, 5.9, 0])
        self.add(title, Line([-3.0, 5.42, 0], [3.0, 5.42, 0],
                             color=CYAN, stroke_width=1, stroke_opacity=0.55))

        # Curved spacetime grid band bends toward the black hole at right.
        def warped(x, y):
            dx = x - 2.55
            r2 = dx*dx + (y*0.9)*(y*0.9)
            dip = 0.78 * np.exp(-r2 / 1.0)
            return np.array([x, y - dip, 0])

        mesh = VGroup()
        for y0 in np.linspace(-1.75, 1.75, 15):
            mesh.add(ParametricFunction(
                lambda t, y0=y0: warped(t, y0),
                t_range=[-3.75, 3.75], color=CYAN if abs(y0) > 0.7 else BLUE,
                stroke_width=1.15, stroke_opacity=0.52))
        for x0 in np.linspace(-3.75, 3.75, 27):
            mesh.add(ParametricFunction(
                lambda t, x0=x0: warped(x0, t),
                t_range=[-1.75, 1.75], color=BLUE,
                stroke_width=0.95, stroke_opacity=0.42))
        self.mesh = mesh
        self.add(self.mesh)

        # Astronaut vector figure: head is farther away; feet are nearer the black hole.
        # The elongated horizontal silhouette communicates tidal stretching.
        astronaut = VGroup()
        helmet_glow = Circle(radius=0.43, color=BLUE, stroke_width=10,
                             stroke_opacity=0.16).move_to([-2.10, 0.18, 0])
        helmet = Circle(radius=0.39, color=CYAN, stroke_width=2.8).move_to([-2.10, 0.18, 0])
        visor = Arc(radius=0.27, start_angle=-1.05, angle=2.1,
                    color=PALE, stroke_width=2.0).move_to([-2.10, 0.18, 0])
        torso = RoundedRectangle(width=1.55, height=0.42, corner_radius=0.16,
                                 stroke_color=CYAN, stroke_width=2.6,
                                 fill_color=BLUE, fill_opacity=0.12).move_to([-0.55, 0.18, 0])
        chest = Line([-0.65, 0.18, 0], [-0.20, 0.18, 0],
                     color=PALE, stroke_width=1.5)
        left_arm = Line([-0.95, 0.34, 0], [-0.55, 0.88, 0],
                        color=CYAN, stroke_width=3.0)
        left_hand = Circle(radius=0.10, color=PALE, stroke_width=1.5).move_to([-0.55, 0.88, 0])
        right_arm = Line([-0.95, 0.02, 0], [-0.55, -0.53, 0],
                         color=CYAN, stroke_width=3.0)
        right_hand = Circle(radius=0.10, color=PALE, stroke_width=1.5).move_to([-0.55, -0.53, 0])
        near_leg = Line([0.20, 0.28, 0], [1.05, 0.50, 0],
                        color=CYAN, stroke_width=3.2)
        near_boot = Line([1.05, 0.50, 0], [1.34, 0.50, 0],
                         color=PALE, stroke_width=4.0)
        far_leg = Line([0.20, 0.08, 0], [1.02, -0.18, 0],
                       color=CYAN, stroke_width=3.2)
        far_boot = Line([1.02, -0.18, 0], [1.30, -0.18, 0],
                        color=PALE, stroke_width=4.0)
        astronaut.add(helmet_glow, helmet, visor, torso, chest, left_arm,
                      left_hand, right_arm, right_hand, near_leg, near_boot,
                      far_leg, far_boot)
        astronaut.scale(0.76)
        self.astronaut = astronaut
        self.add(self.astronaut)

        # Tidal-force arrows point away from the astronaut's center:
        # weaker pull at the distant head, stronger pull at the near end.
        head_force = Arrow([-2.55, 1.05, 0], [-3.55, 1.05, 0],
                           buff=0, color=PALE, stroke_width=3,
                           max_tip_length_to_length_ratio=0.18)
        feet_force = Arrow([1.20, -1.05, 0], [2.30, -1.05, 0],
                           buff=0, color=CYAN, stroke_width=4,
                           max_tip_length_to_length_ratio=0.18)
        self.add(head_force, feet_force)

        weak = Text("WEAKER PULL", font="DejaVu Sans", font_size=13, color=PALE)
        weak.move_to([-2.65, 1.48, 0])
        strong = Text("STRONGER PULL", font="DejaVu Sans", font_size=13, color=CYAN)
        strong.move_to([1.55, -1.48, 0])
        self.add(weak, strong)

        # Black-hole shadow and lensing rings to the right of the astronaut.
        bh_center = [2.85, 0.05, 0]
        ring_glow = Ellipse(width=2.35, height=0.92, color=BLUE,
                            stroke_width=17, stroke_opacity=0.20).move_to(bh_center)
        ring = Ellipse(width=2.35, height=0.92, color=CYAN,
                       stroke_width=3.2).move_to(bh_center)
        ring2 = Ellipse(width=1.78, height=0.66, color=PALE,
                        stroke_width=1.8, stroke_opacity=0.82).move_to(bh_center)
        shadow = Circle(radius=0.46, color="#000000",
                        fill_opacity=1, stroke_width=0).move_to(bh_center)
        self.add(ring_glow, ring, ring2, shadow)
        bh_label = Text("BLACK HOLE", font="DejaVu Sans", font_size=13, color=PALE)
        bh_label.move_to([2.85, -0.82, 0])
        self.add(bh_label)

        # Explanation and restrained footer, keeping the illustration dominant.
        divider = Line([-2.9, -2.25, 0], [2.9, -2.25, 0],
                       color=CYAN, stroke_width=0.9, stroke_opacity=0.48)
        caption = Text("GRAVITY PULLS DIFFERENT PARTS AT DIFFERENT STRENGTHS",
                       font="DejaVu Sans", font_size=12.5, color=PALE)
        caption.move_to([0, -2.72, 0])
        self.add(divider, caption)
        footer = Text("TIDAL FORCES STRETCH THE BODY", font="DejaVu Sans",
                      font_size=14, color=CYAN)
        footer.move_to([0, -3.35, 0])
        self.add(footer)

        ticks = VGroup()
        for i in range(25):
            x = -3.0 + i*0.25
            ticks.add(Line([x, -6.85, 0], [x, -6.68, 0],
                           color=CYAN, stroke_width=1, stroke_opacity=0.48))
        self.add(ticks)
        self.wait(1)

class SpaghettificationAnimation(SpaghettificationStatic):
    """Animate the approved composition with forward-moving spacetime grid and tidal stretch."""
    def construct(self):
        super().construct()
        layers = list(self.mobjects)
        self.remove(*layers)
        self.play(FadeIn(Group(*layers), lag_ratio=0.018), run_time=2.0)
        # Grid expands toward the viewer, creating a clear forward-motion effect.
        self.play(
            self.full_grid.animate.scale(1.18, about_point=ORIGIN).shift(DOWN * 0.22),
            self.mesh.animate.scale(1.16, about_point=ORIGIN).shift(DOWN * 0.18),
            run_time=4.0, rate_func=linear,
        )
        # Tidal forces pull the astronaut's silhouette lengthwise toward opposite ends.
        self.play(
            self.astronaut.animate.stretch(1.42, dim=0),
            run_time=2.2,
        )
        self.play(
            self.full_grid.animate.scale(1.08, about_point=ORIGIN).shift(DOWN * 0.12),
            self.mesh.animate.scale(1.08, about_point=ORIGIN).shift(DOWN * 0.10),
            run_time=1.8, rate_func=linear,
        )
        self.wait(0.5)
