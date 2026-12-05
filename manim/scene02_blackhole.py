from manim import *
import numpy as np

# HistoryForge Scene 02 — portrait canvas with a HORIZONTAL scientific illustration.
# The canvas remains 9:16. The graphic itself reads left-to-right, like the reference.

config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.background_color = "#020812"

BG = "#020812"
CYAN = "#54EFFF"
BLUE = "#238DFF"
PALE = "#B8F8FF"

class BlackHoleApproachStatic(Scene):
    def construct(self):
        self.camera.background_color = BG
        np.random.seed(12)

        # Subtle stars
        stars = VGroup()
        for _ in range(95):
            x = np.random.uniform(-4.1, 4.1)
            y = np.random.uniform(-7.2, 7.2)
            stars.add(Dot([x, y, 0], radius=np.random.uniform(0.007, 0.018),
                          color=BLUE, fill_opacity=np.random.uniform(0.12, 0.38)))
        self.add(stars)

        # Portrait HUD frame
        frame = RoundedRectangle(width=7.9, height=14.9, corner_radius=0.25,
            stroke_color=CYAN, stroke_width=1.5, fill_color="#031321", fill_opacity=0.08)
        self.add(frame.copy().set_stroke(CYAN, width=7, opacity=0.10), frame)

        # Heading and fine technical rules
        heading = Text("GRAVITATIONAL WELL", font="DejaVu Sans", weight=BOLD,
                       font_size=25, color=PALE)
        heading.move_to([0, 5.85, 0])
        self.add(heading)
        self.add(Line([-3.15, 5.42, 0], [3.15, 5.42, 0],
                      color=CYAN, stroke_width=1, stroke_opacity=0.55))

        # Wide left-to-right illustration band — deliberately horizontal.
        # A curved spacetime mesh occupies the left/center; the funnel sits on the right.
        bh = np.array([-1.35, 0.15])
        def warp(x, y):
            dx, dy = x - bh[0], y - bh[1]
            r = np.sqrt(dx*dx + dy*dy) + 0.12
            depression = 1.18 * np.exp(-(r*r) / 1.45)
            xx = x - 0.24 * dx * np.exp(-(r*r) / 1.9)
            yy = y - depression + 0.18 * np.sin(1.1*x) * np.exp(-(r*r) / 2.2)
            return np.array([xx, yy, 0])

        mesh = VGroup()
        # Full-screen spacetime grid: edge-to-edge inside the portrait frame.
        for x0 in np.linspace(-3.78, 3.78, 34):
            mesh.add(ParametricFunction(lambda t, x0=x0: warp(x0, t),
                t_range=[-7.05, 7.05], color=CYAN, stroke_width=0.85, stroke_opacity=0.42))
        for y0 in np.linspace(-7.05, 7.05, 52):
            mesh.add(ParametricFunction(lambda t, y0=y0: warp(t, y0),
                t_range=[-3.78, 3.78], color=BLUE, stroke_width=0.85, stroke_opacity=0.46))
        self.add(mesh)

        # Black hole and enlarged luminous accretion disc.
        # The central black-hole shadow stays the same size; only the surrounding disc grows.
        shadow = Circle(radius=0.48, color="#000000", fill_opacity=1, stroke_width=0).move_to([bh[0], bh[1]+0.12, 0])
        ring = Ellipse(width=2.35, height=0.78, color=CYAN, stroke_width=3.0).rotate(-0.14).move_to([bh[0], bh[1]+0.12, 0])
        ring2 = Ellipse(width=1.82, height=0.54, color=PALE, stroke_width=1.0, stroke_opacity=0.75).rotate(-0.14).move_to([bh[0], bh[1]+0.12, 0])
        self.add(ring.copy().set_stroke(BLUE, width=16, opacity=0.18), ring, ring2, shadow)

        # Horizontal transition arrows toward the right-side funnel
        self.add(
            CurvedArrow([-0.15, 1.65, 0], [2.05, 1.25, 0], angle=-0.28,
                        color=PALE, stroke_width=1.8),
            CurvedArrow([-0.15, -1.65, 0], [2.05, -1.25, 0], angle=0.28,
                        color=BLUE, stroke_width=1.8)
        )

        # Funnel / spacetime-well cross-section on the right
        fx, fy = 2.65, 0.0
        upper = Ellipse(width=1.35, height=0.38, color=CYAN, stroke_width=2.0).move_to([fx, fy+1.65, 0])
        lower = Ellipse(width=1.35, height=0.38, color=CYAN, stroke_width=2.0).move_to([fx, fy-1.65, 0])
        left_pts = [[fx-0.67, fy+1.65, 0], [fx-0.48, fy+0.82, 0],
                    [fx-0.20, fy+0.28, 0], [fx, fy, 0],
                    [fx-0.20, fy-0.28, 0], [fx-0.48, fy-0.82, 0],
                    [fx-0.67, fy-1.65, 0]]
        right_pts = [[fx+0.67, fy+1.65, 0], [fx+0.48, fy+0.82, 0],
                     [fx+0.20, fy+0.28, 0], [fx, fy, 0],
                     [fx+0.20, fy-0.28, 0], [fx+0.48, fy-0.82, 0],
                     [fx+0.67, fy-1.65, 0]]
        left = VMobject().set_points_smoothly([np.array(p) for p in left_pts]).set_stroke(BLUE, width=2.2, opacity=0.95)
        right = VMobject().set_points_smoothly([np.array(p) for p in right_pts]).set_stroke(BLUE, width=2.2, opacity=0.95)
        fill = Polygon([fx-0.65, fy+1.6, 0], [fx+0.65, fy+1.6, 0],
                       [fx+0.10, fy, 0], [fx+0.65, fy-1.6, 0],
                       [fx-0.65, fy-1.6, 0], [fx-0.10, fy, 0],
                       stroke_width=0, fill_color=BLUE, fill_opacity=0.08)
        funnel = VGroup(left, right)
        self.add(fill, funnel.copy().set_stroke(CYAN, width=9, opacity=0.12),
                 funnel, upper, lower)

        # Compact explanatory label below the horizontal illustration
        note = Text("SPACE-TIME CURVATURE", font="DejaVu Sans",
                    font_size=17, color=PALE)
        note.move_to([0, -3.35, 0])
        self.add(note)
        self.add(Line([-2.45, -3.72, 0], [2.45, -3.72, 0],
                      color=CYAN, stroke_width=0.8, stroke_opacity=0.4))

        # Minimal footer ticks
        ticks = VGroup()
        for i in range(21):
            x = -3.1 + i * 0.31
            ticks.add(Line([x, -6.85, 0], [x, -6.68, 0],
                           color=CYAN, stroke_width=1, stroke_opacity=0.5))
        self.add(ticks)
        self.wait(1)


class BlackHoleApproachAnimation(BlackHoleApproachStatic):
    """10-second animated reveal using the exact approved static composition."""
    def construct(self):
        super().construct()

        # Reuse the approved artwork exactly; reveal it in clear visual layers.
        layers = list(self.mobjects)
        self.remove(*layers)

        # Layer order follows the approved static scene's add() order.
        self.play(FadeIn(VGroup(*layers[:5]), lag_ratio=0.12), run_time=1.4)
        self.play(Create(layers[5]), run_time=2.0)
        self.play(
            FadeIn(VGroup(*layers[6:10]), lag_ratio=0.18),
            run_time=1.25
        )
        self.play(
            Create(VGroup(*layers[10:12])),
            FadeIn(VGroup(*layers[12:17]), lag_ratio=0.12),
            run_time=1.7
        )
        self.play(
            FadeIn(VGroup(*layers[17:]), lag_ratio=0.12),
            run_time=0.9
        )

        # Subtle energy pulse around the accretion disc; no layout changes.
        self.play(
            Indicate(VGroup(*layers[6:9]), color=PALE, scale_factor=1.06),
            run_time=1.0
        )
        self.wait(0.75)
