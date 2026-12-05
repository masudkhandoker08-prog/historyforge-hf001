from manim import *
import numpy as np
import random

# HistoryForge | What Happens If You Fall Into a Black Hole?
# 9:16, 1080x1920, 30fps, 60 seconds.
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30

BG = "#030812"
CYAN = "#72DFFF"
ICE = "#DDF7FF"
AMBER = "#FFB875"
MUTED = "#6E9DB4"
WHITE = "#F5FBFF"

def label(txt, size=30, color=WHITE, weight=BOLD):
    return Text(txt, font="DejaVu Sans", font_size=size, color=color, weight=weight)

def starfield(seed=7, count=95):
    random.seed(seed)
    dots = VGroup()
    for _ in range(count):
        x = random.uniform(-4.2, 4.2)
        y = random.uniform(-7.4, 7.4)
        r = random.uniform(0.008, 0.025)
        d = Dot([x, y, 0], radius=r, color=random.choice([WHITE, CYAN, MUTED]))
        d.set_opacity(random.uniform(0.18, 0.7))
        dots.add(d)
    return dots

def hole(radius=1.0, center=ORIGIN, disk=True):
    c = np.array(center, dtype=float)
    g = VGroup()
    # luminous gravitational lens / photon ring
    outer = Circle(radius=radius*1.22, color=CYAN, stroke_width=3).move_to(c).set_opacity(0.58)
    glow = Circle(radius=radius*1.08, color=CYAN, stroke_width=13).move_to(c).set_opacity(0.10)
    core = Circle(radius=radius, color="#000000", stroke_width=1, fill_opacity=1).move_to(c)
    rim = Circle(radius=radius*1.025, color=WHITE, stroke_width=2).move_to(c).set_opacity(0.78)
    g.add(glow, outer, core, rim)
    if disk:
        e1 = Ellipse(width=radius*3.9, height=radius*0.82, color=AMBER, stroke_width=7).move_to(c+DOWN*0.05).set_opacity(0.78)
        e2 = Ellipse(width=radius*3.5, height=radius*0.54, color=CYAN, stroke_width=3).move_to(c+DOWN*0.03).set_opacity(0.62)
        e3 = Ellipse(width=radius*4.25, height=radius*1.05, color="#D18B62", stroke_width=2).move_to(c+DOWN*0.04).set_opacity(0.30)
        g.add(e3, e1, e2, core, rim)
    return g

def spacetime_grid(center=ORIGIN, radius=1.2, color=CYAN):
    cx, cy, _ = center
    grid = VGroup()
    # Curved radial spokes
    for i in range(17):
        a = TAU*i/17
        pts = []
        for r in np.linspace(radius*1.08, 3.7, 45):
            bend = 0.48*np.exp(-((r-radius*1.3)/1.1)**2)
            rr = r + bend
            pts.append([cx+rr*np.cos(a), cy+rr*np.sin(a)*0.68, 0])
        path = VMobject().set_points_smoothly([np.array(p) for p in pts])
        path.set_stroke(color=color, width=1.2, opacity=0.24)
        grid.add(path)
    # Elliptical contours around the well
    for k in range(1, 8):
        e = Ellipse(width=radius*2 + k*0.58, height=(radius*2 + k*0.58)*0.56,
                    color=color, stroke_width=1.1).move_to(center)
        e.set_opacity(0.22-k*0.018)
        grid.add(e)
    return grid

def astronaut(color=ICE, scale=1.0):
    head = Circle(radius=0.13, color=color, fill_opacity=1, stroke_width=1)
    body = Line(UP*0.0, DOWN*0.38, color=color, stroke_width=5)
    arms = VGroup(Line(UP*0.12, LEFT*0.23+UP*0.02, color=color, stroke_width=4),
                  Line(UP*0.12, RIGHT*0.23+UP*0.02, color=color, stroke_width=4))
    legs = VGroup(Line(DOWN*0.38, DOWN*0.65+LEFT*0.13, color=color, stroke_width=4),
                  Line(DOWN*0.38, DOWN*0.65+RIGHT*0.13, color=color, stroke_width=4))
    return VGroup(head, body, arms, legs).scale(scale)

class BlackHoleShort(Scene):
    def construct(self):
        self.camera.background_color = BG
        stars = starfield()
        self.add(stars)

        # SCENE 1 — THE HOOK (0–8s)
        h1 = hole(0.92, DOWN*0.2, True)
        h1.rotate(-12*DEGREES)
        hook = label("WHAT IF YOU FELL", 38, WHITE).move_to(UP*5.75)
        hook2 = label("INTO A BLACK HOLE?", 42, CYAN).next_to(hook, DOWN, buff=0.22)
        lens_arcs = VGroup(*[
            Arc(radius=1.8+i*0.35, start_angle=0.25, angle=PI*1.5,
                color=CYAN, stroke_width=2).move_to(DOWN*0.2).set_opacity(0.35-i*0.035)
            for i in range(4)
        ])
        self.play(FadeIn(h1, scale=0.65), Create(lens_arcs), run_time=2)
        self.play(FadeIn(hook, shift=UP*0.25), FadeIn(hook2, shift=UP*0.2), run_time=2)
        self.play(Rotate(lens_arcs, angle=0.35, about_point=ORIGIN), h1.animate.scale(1.035), run_time=2)
        self.wait(2)

        # SCENE 2 — APPROACHING THE BLACK HOLE (8–18s)
        self.play(FadeOut(VGroup(h1, lens_arcs, hook, hook2)), run_time=1)
        grid = spacetime_grid(DOWN*0.3, 0.9)
        h2 = hole(0.82, DOWN*0.3, True)
        approach_title = label("SPACE ITSELF BEGINS TO CURVE", 28, CYAN).move_to(UP*6.25)
        traveler = astronaut(scale=0.82).move_to(UP*4.4+LEFT*2.7)
        trajectory = CubicBezier(UP*4.4+LEFT*2.7, UP*3.0+LEFT*1.0, UP*2.1+RIGHT*1.6, UP*0.7+RIGHT*1.9)
        path = DashedVMobject(trajectory, num_dashes=28).set_stroke(CYAN, width=2, opacity=0.65)
        self.play(FadeIn(grid), FadeIn(h2, scale=0.7), FadeIn(approach_title), run_time=2)
        self.play(Create(path), FadeIn(traveler), run_time=1)
        self.play(MoveAlongPath(traveler, trajectory), run_time=4, rate_func=smooth)
        self.play(Indicate(h2, color=AMBER, scale_factor=1.12), run_time=1)
        self.wait(1)

        # SCENE 3 — EVENT HORIZON (18–28s)
        self.play(FadeOut(VGroup(grid, h2, approach_title, traveler, path)), run_time=1)
        h3 = hole(1.28, DOWN*0.25, True)
        horizon = Circle(radius=1.34, color=AMBER, stroke_width=4).move_to(DOWN*0.25).set_opacity(0.9)
        horizon_glow = Circle(radius=1.48, color=AMBER, stroke_width=15).move_to(DOWN*0.25).set_opacity(0.12)
        event = label("EVENT HORIZON", 38, AMBER).move_to(UP*5.35)
        sub = label("THE POINT OF NO RETURN", 25, WHITE).next_to(event, DOWN, buff=0.2)
        diver = astronaut(scale=0.8).move_to(UP*3.5)
        fallpath = Line(UP*3.0, DOWN*0.15, color=ICE, stroke_width=2)
        self.play(FadeIn(h3), FadeIn(horizon_glow), Create(horizon), FadeIn(event), FadeIn(sub), run_time=2)
        self.play(FadeIn(diver), Create(fallpath), run_time=1)
        self.play(diver.animate.move_to(DOWN*0.0).scale(0.72), run_time=3, rate_func=smooth)
        self.play(FadeOut(diver), Flash(DOWN*0.25, color=WHITE, flash_radius=0.8), run_time=1)
        no_escape = label("NOT EVEN LIGHT CAN ESCAPE", 27, CYAN).move_to(DOWN*4.8)
        self.play(FadeIn(no_escape, shift=UP*0.2), run_time=1)
        self.wait(1)

        # SCENE 4 — TIME DILATION (28–40s)
        self.play(FadeOut(VGroup(h3, horizon, horizon_glow, event, sub, fallpath, no_escape)), run_time=1)
        title = label("TIME DOESN'T PASS THE SAME WAY", 28, CYAN).move_to(UP*6.2)
        left = VGroup(Circle(radius=0.88, color=CYAN, stroke_width=4),
                      *[Line(UP*0.72, UP*0.84, color=ICE, stroke_width=3).rotate(i*TAU/12)
                        for i in range(12)])
        left.add(Line(ORIGIN, UP*0.52, color=WHITE, stroke_width=6),
                 Line(ORIGIN, RIGHT*0.38, color=AMBER, stroke_width=4), Dot())
        right = VGroup(Circle(radius=0.88, color=AMBER, stroke_width=4),
                       *[Line(UP*0.72, UP*0.84, color=ICE, stroke_width=3).rotate(i*TAU/12)
                         for i in range(12)])
        right.add(Line(ORIGIN, UP*0.52, color=WHITE, stroke_width=6),
                  Line(ORIGIN, RIGHT*0.38, color=AMBER, stroke_width=4), Dot())
        left.move_to(LEFT*2.0+UP*2.2)
        right.move_to(RIGHT*2.0+UP*2.2)
        far = label("FAR AWAY", 23, CYAN).next_to(left, DOWN, buff=0.35)
        near = label("YOUR VIEW", 23, AMBER).next_to(right, DOWN, buff=0.35)
        sep = Line(DOWN*0.3, UP*4.0, color=MUTED, stroke_width=1).set_opacity(0.35)
        slowbar = RoundedRectangle(width=3.0, height=0.16, corner_radius=0.08, fill_color=CYAN, fill_opacity=0.9, stroke_width=0).move_to(LEFT*2+DOWN*1.1)
        fastbar = RoundedRectangle(width=3.0, height=0.16, corner_radius=0.08, fill_color=AMBER, fill_opacity=0.9, stroke_width=0).move_to(RIGHT*2+DOWN*1.1)
        cap1 = label("DISTANT SIGNAL SLOWS", 20, CYAN).next_to(slowbar, DOWN, buff=0.25)
        cap2 = label("YOUR CLOCK TICKS ON", 20, AMBER).next_to(fastbar, DOWN, buff=0.25)
        explanation = label("TO A DISTANT OBSERVER, YOU APPEAR TO FREEZE", 21, WHITE).move_to(DOWN*4.25)
        self.play(FadeIn(title), FadeIn(left), FadeIn(right), FadeIn(far), FadeIn(near), Create(sep), run_time=3)
        self.play(Rotate(left[ len(left)-3 ], angle=-PI*1.35), Rotate(right[len(right)-3], angle=-PI*0.18),
                  GrowFromCenter(slowbar), GrowFromCenter(fastbar), run_time=4)
        self.play(FadeIn(cap1), FadeIn(cap2), FadeIn(explanation), run_time=2)
        self.wait(2)

        # SCENE 5 — SPAGHETTIFICATION (40–49s)
        self.play(FadeOut(VGroup(title, left, right, far, near, sep, slowbar, fastbar, cap1, cap2, explanation)), run_time=1)
        sp_title = label("SPAGHETTIFICATION", 38, AMBER).move_to(UP*5.9)
        sp_sub = label("GRAVITY PULLS HARDER ON YOUR FEET", 22, WHITE).next_to(sp_title, DOWN, buff=0.22)
        person = astronaut(scale=1.8).move_to(UP*0.7)
        # Stretch the body vertically as tidal force increases.
        up_arrow = Arrow(UP*4.0, UP*2.0, color=CYAN, buff=0, stroke_width=6, max_tip_length_to_length_ratio=0.16)
        down_arrow = Arrow(DOWN*2.0, DOWN*4.2, color=AMBER, buff=0, stroke_width=6, max_tip_length_to_length_ratio=0.16)
        force1 = label("HEAD", 19, CYAN).next_to(up_arrow, LEFT, buff=0.2)
        force2 = label("FEET", 19, AMBER).next_to(down_arrow, RIGHT, buff=0.2)
        stretch_lines = VGroup(*[Line(LEFT*0.5+UP*y, RIGHT*0.5+UP*y, color=AMBER, stroke_width=2).set_opacity(0.4)
                                 for y in np.linspace(-2.7,2.7,11)])
        self.play(FadeIn(sp_title), FadeIn(sp_sub), FadeIn(person), run_time=2)
        self.play(GrowArrow(up_arrow), GrowArrow(down_arrow), FadeIn(force1), FadeIn(force2), run_time=2)
        self.play(person.animate.stretch(1.9, dim=1).shift(DOWN*0.15), Create(stretch_lines), run_time=3, rate_func=smooth)
        self.play(Indicate(person, color=AMBER), run_time=1)

        # SCENE 6 — THE FINAL MYSTERY (49–60s)
        self.play(FadeOut(VGroup(sp_title, sp_sub, person, up_arrow, down_arrow, force1, force2, stretch_lines)), run_time=1)
        final_grid = spacetime_grid(DOWN*0.1, 0.95, color="#4A9DBB")
        final_hole = hole(1.05, DOWN*0.1, True)
        mystery = label("WHAT LIES INSIDE?", 43, WHITE).move_to(UP*5.7)
        unknown = label("OUR PHYSICS CAN'T YET EXPLAIN IT.", 23, CYAN).move_to(DOWN*4.6)
        final_line = label("WE STILL DON'T KNOW.", 36, AMBER).move_to(DOWN*5.6)
        fracture = VGroup()
        for i in range(9):
            y = -3.5+i*0.82
            fracture.add(Polygon(LEFT*4.1+UP*y, LEFT*1.0+UP*(y+0.12), RIGHT*0.8+UP*(y-0.1),
                                 RIGHT*4.1+UP*(y+0.18), color=CYAN, stroke_width=1.2).set_fill(opacity=0).set_opacity(0.2))
        self.play(FadeIn(final_grid), FadeIn(final_hole, scale=0.8), FadeIn(fracture), run_time=3)
        self.play(FadeIn(mystery, shift=UP*0.2), run_time=2)
        self.play(FadeIn(unknown), run_time=2)
        self.play(FadeIn(final_line, scale=0.9), final_hole.animate.scale(1.05), run_time=2)
        self.wait(1)
