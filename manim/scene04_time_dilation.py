from manim import *
import numpy as np

# HistoryForge Scene 04 — Time Dilation
# Portrait 9:16 canvas; scientific illustration arranged horizontally, left-to-right.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.background_color = "#020812"

BG = "#020812"
CYAN = "#54EFFF"
BLUE = "#238DFF"
PALE = "#C8F8FF"

class TimeDilationStatic(Scene):
    def construct(self):
        self.camera.background_color = BG
        np.random.seed(24)

        # Subtle star field and full-screen technical grid.
        stars = VGroup()
        for _ in range(100):
            x = np.random.uniform(-4.15, 4.15)
            y = np.random.uniform(-7.35, 7.35)
            stars.add(Dot([x, y, 0], radius=0.012,
                          color=BLUE, fill_opacity=np.random.uniform(0.12, 0.32)))
        self.add(stars)

        for x in np.arange(-3.8, 3.81, 0.38):
            self.add(Line([x, -7.35, 0], [x, 7.35, 0],
                          color=BLUE, stroke_width=0.95, stroke_opacity=0.30))
        for y in np.arange(-7.3, 7.31, 0.38):
            self.add(Line([-3.95, y, 0], [3.95, y, 0],
                          color=BLUE, stroke_width=0.55, stroke_opacity=0.13))

        title = Text("TIME DILATION", font="DejaVu Sans", weight=BOLD,
                     font_size=28, color=PALE)
        title.move_to([0, 5.9, 0])
        self.add(title, Line([-3.0, 5.42, 0], [3.0, 5.42, 0],
                             color=CYAN, stroke_width=1, stroke_opacity=0.55))

        # A horizontal spacetime distortion band connects the two clocks.
        # The central depression represents the black hole's gravitational well.
        def warped(x, y):
            r2 = x*x + (y*0.85)*(y*0.85)
            dip = 0.82 * np.exp(-r2 / 1.05)
            return np.array([x, y - dip, 0])

        mesh = VGroup()
        for y0 in np.linspace(-2.1, 2.1, 17):
            mesh.add(ParametricFunction(
                lambda t, y0=y0: warped(t, y0),
                t_range=[-3.72, 3.72], color=CYAN if abs(y0) > 0.7 else BLUE,
                stroke_width=1.35, stroke_opacity=0.68))
        for x0 in np.linspace(-3.72, 3.72, 25):
            mesh.add(ParametricFunction(
                lambda t, x0=x0: warped(x0, t),
                t_range=[-2.1, 2.1], color=BLUE,
                stroke_width=1.15, stroke_opacity=0.58))
        self.add(mesh)

        # Two matching clocks, arranged side-by-side across the central band.
        def make_clock(center, near=False):
            cx, cy = center[0], center[1]
            outer = Circle(radius=0.72, color=CYAN if not near else PALE,
                           stroke_width=2.4).move_to([cx, cy, 0])
            glow = outer.copy().set_stroke(BLUE, width=12, opacity=0.16)
            inner = Circle(radius=0.61, color=BLUE, stroke_width=0.8,
                           stroke_opacity=0.75).move_to([cx, cy, 0])
            ticks = VGroup()
            for i in range(12):
                a = i * TAU / 12
                p1 = np.array([cx + 0.52*np.sin(a), cy + 0.52*np.cos(a), 0])
                p2 = np.array([cx + 0.60*np.sin(a), cy + 0.60*np.cos(a), 0])
                ticks.add(Line(p1, p2, color=PALE, stroke_width=1.5))
            # Different hand positions make the comparison immediately legible.
            minute_angle = -0.65 if not near else -0.22
            hour_angle = 1.0 if not near else 0.42
            minute = Line([cx, cy, 0],
                          [cx + 0.43*np.sin(minute_angle), cy + 0.43*np.cos(minute_angle), 0],
                          color=PALE, stroke_width=2.4)
            hour = Line([cx, cy, 0],
                        [cx + 0.29*np.sin(hour_angle), cy + 0.29*np.cos(hour_angle), 0],
                        color=CYAN, stroke_width=3.0)
            pin = Dot([cx, cy, 0], radius=0.055, color=PALE)
            return VGroup(glow, outer, inner, ticks, minute, hour, pin)

        self.left_clock = make_clock([-2.45, 0.72], near=False)
        self.right_clock = make_clock([2.45, 0.72], near=True)
        self.add(self.left_clock, self.right_clock)

        # Central black-hole marker and subtle gravitational lensing rings.
        center_glow = Circle(radius=0.55, color=BLUE, stroke_width=10,
                             stroke_opacity=0.16).move_to([0, 0.2, 0])
        lens1 = Ellipse(width=1.8, height=0.55, color=CYAN,
                        stroke_width=1.8, stroke_opacity=0.82).move_to([0, 0.2, 0])
        lens2 = Ellipse(width=1.35, height=0.38, color=PALE,
                        stroke_width=1, stroke_opacity=0.65).move_to([0, 0.2, 0])
        shadow = Circle(radius=0.27, color="#000000", fill_opacity=1,
                        stroke_width=0).move_to([0, 0.2, 0])
        self.add(center_glow, lens1, lens2, shadow)

        # Connecting signal lines and directional cues.
        self.add(
            CurvedArrow([-1.55, 0.78, 0], [-0.55, 0.78, 0],
                        angle=0.18, color=PALE, stroke_width=1.7),
            CurvedArrow([0.55, 0.78, 0], [1.55, 0.78, 0],
                        angle=-0.18, color=BLUE, stroke_width=1.7)
        )

        # Labels remain restrained and readable.
        left_label = Text("DISTANT OBSERVER", font="DejaVu Sans",
                          font_size=15, color=PALE)
        left_label.move_to([-2.45, -0.78, 0])
        right_label = Text("NEAR BLACK HOLE", font="DejaVu Sans",
                           font_size=15, color=PALE)
        right_label.move_to([2.45, -0.78, 0])
        self.add(left_label, right_label)

        # Lower explanatory line and small HUD scale.
        divider = Line([-2.8, -2.25, 0], [2.8, -2.25, 0],
                       color=CYAN, stroke_width=0.9, stroke_opacity=0.48)
        caption = Text("GRAVITY CHANGES THE FLOW OF TIME",
                       font="DejaVu Sans", font_size=16, color=PALE)
        caption.move_to([0, -2.72, 0])
        self.add(divider, caption)

        ticks = VGroup()
        for i in range(25):
            x = -3.0 + i*0.25
            ticks.add(Line([x, -6.85, 0], [x, -6.68, 0],
                           color=CYAN, stroke_width=1, stroke_opacity=0.48))
        self.add(ticks)
        self.wait(1)

class TimeDilationAnimation(TimeDilationStatic):
    """Reveal the exact approved static composition in animated layers."""
    def construct(self):
        super().construct()
        layers = list(self.mobjects)
        self.remove(*layers)
        # Reveal the approved grid and scientific elements progressively.
        self.play(FadeIn(Group(*layers[:3]), lag_ratio=0.035), run_time=1.4)
        self.play(FadeIn(Group(*layers[3:]), lag_ratio=0.045), run_time=5.0)
        # Brief emphasis on the warped spacetime field and clock comparison.
        self.play(Indicate(Group(*layers[3:]), color=PALE, scale_factor=1.015), run_time=0.7)
        # Both clocks now tick continuously, but at visibly different rates.
        # The distant observer's clock advances faster than the clock near the black hole.
        left_center = self.left_clock.get_center()
        right_center = self.right_clock.get_center()
        self.play(
            Rotate(self.left_clock[4], angle=TAU * 0.55, about_point=left_center),
            Rotate(self.left_clock[5], angle=TAU * (0.55 / 12), about_point=left_center),
            Rotate(self.right_clock[4], angle=TAU * 0.08, about_point=right_center),
            Rotate(self.right_clock[5], angle=TAU * (0.08 / 12), about_point=right_center),
            run_time=4.0,
            rate_func=linear,
        )
        self.wait(0.6)
