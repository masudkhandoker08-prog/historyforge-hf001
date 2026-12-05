from manim import *
import numpy as np

# HistoryForge — Scene 02 static approval frame
# Reference: user's cyan/blue gravitational-well illustration.
# Portrait adaptation: 9:16, dark navy, luminous cyan grid, central black hole,
# and a blue hourglass/funnel visualization on the right.

config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.background_color = "#020812"

BG = "#020812"
CYAN = "#54EFFF"
BLUE = "#238DFF"
PALE = "#B8F8FF"
DIM = "#14516C"
WHITE = "#DDFBFF"

class BlackHoleApproachStatic(Scene):
    def construct(self):
        self.camera.background_color = BG

        # Sparse deep-space particles
        np.random.seed(12)
        stars = VGroup()
        for _ in range(85):
            x = np.random.uniform(-4.05, 4.05)
            y = np.random.uniform(-6.0, 6.0)
            r = np.random.uniform(0.008, 0.022)
            stars.add(Dot([x, y, 0], radius=r, color=BLUE, fill_opacity=np.random.uniform(0.15, 0.5)))
        self.add(stars)

        # Main rounded HUD frame
        frame = RoundedRectangle(
            width=7.9, height=12.5, corner_radius=0.28,
            stroke_color=CYAN, stroke_width=1.8, fill_color="#031321", fill_opacity=0.12
        ).move_to(ORIGIN)
        frame_glow = frame.copy().set_stroke(CYAN, width=7, opacity=0.12)
        self.add(frame_glow, frame)

        # Subtle left/right technical edge traces
        for side in [-1, 1]:
            x = side * 4.18
            rail = VGroup(
                Line([x, -6.1, 0], [x, 6.1, 0], color=BLUE, stroke_width=1.2, stroke_opacity=0.45),
                Line([x + side*0.16, -5.2, 0], [x + side*0.16, 5.2, 0], color=CYAN, stroke_width=0.7, stroke_opacity=0.25)
            )
            self.add(rail)

        # Heading label
        label = Text("GRAVITATIONAL WELL", font="DejaVu Sans", weight=BOLD, font_size=22, color=PALE)
        label.move_to([-2.25, 5.45, 0])
        label_box = SurroundingRectangle(label, buff=0.12, color=CYAN, stroke_width=0.8)
        label_box.set_fill("#061827", opacity=0.9)
        self.add(label_box, label)

        # Warped surface grid around the black hole.
        bh = np.array([-0.92, 0.55])
        def warp(x, y):
            dx, dy = x - bh[0], y - bh[1]
            r2 = dx*dx + dy*dy
            influence = np.exp(-r2 / 2.15)
            # Radial displacement + gentle lensing bend, preserving the clean vector grid.
            xx = x + 0.42 * dx * influence
            yy = y + 0.42 * dy * influence + 0.10 * np.sin(0.8*x) * influence
            # Perspective compression toward the lower edge of the panel.
            yy = yy * (0.91 + 0.035 * (y + 5.4))
            xx = xx * (0.96 + 0.018 * (y + 5.4))
            return np.array([xx, yy, 0])

        grid = VGroup()
        # Vertical mesh lines
        for x0 in np.linspace(-3.55, 3.55, 23):
            curve = ParametricFunction(
                lambda t, x0=x0: warp(x0, t),
                t_range=[-5.15, 5.15], color=CYAN, stroke_width=0.85,
                stroke_opacity=0.40
            )
            grid.add(curve)
        # Horizontal mesh lines
        for y0 in np.linspace(-5.1, 5.1, 31):
            curve = ParametricFunction(
                lambda t, y0=y0: warp(t, y0),
                t_range=[-3.55, 3.55], color=BLUE, stroke_width=0.85,
                stroke_opacity=0.42
            )
            grid.add(curve)
        self.add(grid)

        # A few brighter field-flow curves sweeping toward and around the hole
        flow = VGroup()
        for sign in [-1, 1]:
            pts = [
                [-3.55, 2.0*sign, 0],
                [-2.65, 1.55*sign, 0],
                [-1.85, 0.95*sign, 0],
                [-1.10, 0.72*sign, 0],
                [-0.20, 1.02*sign, 0],
                [0.75, 1.55*sign, 0],
            ]
            curve = VMobject().set_points_smoothly([np.array(p) for p in pts]).set_stroke(CYAN, width=2.1, opacity=0.75)
            glow = curve.copy().set_stroke(BLUE, width=9, opacity=0.12)
            flow.add(glow, curve)
        self.add(flow)

        # Black-hole shadow and luminous accretion ring
        shadow = Circle(radius=0.66, color="#000000", fill_opacity=1, stroke_width=0).move_to([bh[0], bh[1], 0])
        ring_outer = Ellipse(width=2.15, height=0.72, color=CYAN, stroke_width=3.2).rotate(-0.16).move_to([bh[0], bh[1], 0])
        ring_glow = ring_outer.copy().set_stroke(BLUE, width=15, opacity=0.17)
        ring_inner = Ellipse(width=1.65, height=0.48, color=PALE, stroke_width=1.1, stroke_opacity=0.7).rotate(-0.16).move_to([bh[0], bh[1], 0])
        self.add(ring_glow, ring_outer, ring_inner, shadow)

        # Right-side hourglass / gravitational funnel visualization
        fx, fy = 2.05, -0.55
        top = Ellipse(width=1.05, height=0.32, color=CYAN, stroke_width=1.8).move_to([fx, fy+1.35, 0])
        bottom = Ellipse(width=1.05, height=0.32, color=CYAN, stroke_width=1.8).move_to([fx, fy-1.35, 0])
        left_edge = CubicBezier(
            [fx-0.52, fy+1.35, 0], [fx-0.30, fy+0.65, 0],
            [fx-0.12, fy+0.20, 0], [fx, fy, 0]
        )
        left_lower = CubicBezier(
            [fx, fy, 0], [fx-0.12, fy-0.20, 0],
            [fx-0.30, fy-0.65, 0], [fx-0.52, fy-1.35, 0]
        )
        right_edge = CubicBezier(
            [fx+0.52, fy+1.35, 0], [fx+0.30, fy+0.65, 0],
            [fx+0.12, fy+0.20, 0], [fx, fy, 0]
        )
        right_lower = CubicBezier(
            [fx, fy, 0], [fx+0.12, fy-0.20, 0],
            [fx+0.30, fy-0.65, 0], [fx+0.52, fy-1.35, 0]
        )
        funnel_lines = VGroup(left_edge, left_lower, right_edge, right_lower).set_stroke(BLUE, width=2.0, opacity=0.85)
        funnel_glow = funnel_lines.copy().set_stroke(CYAN, width=9, opacity=0.13)
        funnel_fill = Polygon(
            [fx-0.50, fy+1.30, 0], [fx+0.50, fy+1.30, 0],
            [fx+0.08, fy, 0], [fx+0.50, fy-1.30, 0],
            [fx-0.50, fy-1.30, 0], [fx-0.08, fy, 0],
            color=BLUE, stroke_width=0, fill_opacity=0.08
        )
        self.add(funnel_fill, funnel_glow, funnel_lines, top, bottom)

        # Direction arrows linking the curved field to the funnel
        arrows = VGroup(
            CurvedArrow([-0.05, 2.65, 0], [1.72, 1.45, 0], angle=-0.45, color=PALE, stroke_width=2.0),
            CurvedArrow([-0.25, -2.65, 0], [1.70, -1.85, 0], angle=0.45, color=BLUE, stroke_width=2.0)
        )
        self.add(arrows)

        # Small restrained annotation
        note = Text("SPACE-TIME CURVATURE", font="DejaVu Sans", font_size=15, color=PALE)
        note.move_to([0.0, -4.85, 0])
        self.add(note)

        # Thin footer ticks for the technical HUD feel
        ticks = VGroup()
        for i in range(17):
            x = -3.1 + i * 0.39
            ticks.add(Line([x, -5.55, 0], [x, -5.43, 0], color=CYAN, stroke_width=1, stroke_opacity=0.55))
        self.add(ticks)

        self.wait(1)
