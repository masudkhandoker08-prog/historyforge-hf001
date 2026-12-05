from manim import *
import numpy as np
import random

# HISTORYFORGE — BLACK HOLE
# Premium educational motion design | vertical 9:16 | 1080x1920 | 30fps
config.pixel_width = 1080
config.pixel_height = 1920
config.frame_width = 9
config.frame_height = 16
config.frame_rate = 30

BG = "#050812"
WHITE = "#F4F7FF"
CYAN = "#76E5FF"
BLUE = "#398DFF"
GOLD = "#FFB86B"
PALE = "#B9D8E8"
DIM = "#527184"
FONT = "DejaVu Sans"


def txt(s, size=30, color=WHITE, weight=NORMAL):
    return Text(s, font=FONT, font_size=size, color=color, weight=weight)


def title_block(kicker, headline, color=CYAN):
    a = txt(kicker.upper(), 18, color, BOLD).move_to(UP * 6.1)
    b = txt(headline.upper(), 32, WHITE, BOLD).move_to(UP * 5.35)
    return VGroup(a, b)


def stars(seed=12, count=115):
    rng = random.Random(seed)
    group = VGroup()
    for _ in range(count):
        p = [rng.uniform(-4.35, 4.35), rng.uniform(-7.6, 7.6), 0]
        d = Dot(p, radius=rng.uniform(0.008, 0.023), color=rng.choice([WHITE, CYAN, PALE]))
        d.set_opacity(rng.uniform(0.15, 0.55))
        group.add(d)
    return group


def glow_ring(radius, color, width=3, glow_factor=1.0, center=ORIGIN):
    ring = VGroup()
    # Layered translucent strokes create a soft bloom in standard Cairo renders.
    for i, opacity in enumerate([0.035, 0.065, 0.12, 0.30, 0.82]):
        sw = width + (5-i) * 5.0 * glow_factor
        c = Circle(radius=radius, color=color, stroke_width=sw).move_to(center)
        c.set_stroke(color=color, width=sw, opacity=opacity * min(glow_factor, 1.5))
        ring.add(c)
    # Use Manim's native glow when supported by the installed renderer.
    if hasattr(ring, "set_glow_factor"):
        ring.set_glow_factor(glow_factor)
    return ring


def black_hole(center=ORIGIN, scale=1.0):
    c = np.array(center, dtype=float)
    disk = VGroup()
    # Accretion disk: layered elliptical bands with warm-to-cool luminous edges.
    for w, h, col, sw, op in [
        (4.5, 1.34, "#7B3F2B", 15, 0.18),
        (4.15, 1.12, "#E77C42", 10, 0.34),
        (3.75, 0.88, GOLD, 7, 0.78),
        (3.35, 0.62, "#FFF0C9", 3, 0.88),
        (4.75, 1.55, BLUE, 3, 0.28),
    ]:
        e = Ellipse(width=w, height=h, color=col, stroke_width=sw)
        e.move_to(c + DOWN * 0.08)
        e.set_stroke(col, width=sw, opacity=op)
        disk.add(e)
    # Extra halo layers simulate a glowing gradient around the photon ring.
    halo = glow_ring(1.14, CYAN, 2, 1.35, c)
    core = Circle(radius=1.0, stroke_width=0, fill_color="#000000", fill_opacity=1).move_to(c)
    rim = Circle(radius=1.025, color="#E8FBFF", stroke_width=2).move_to(c).set_opacity(0.9)
    return VGroup(disk, halo, core, rim).scale(scale).move_to(c)


def astronaut(scale=1.0, color=WHITE):
    head = Circle(radius=0.14, color=color, stroke_width=2, fill_color="#B8D9E8", fill_opacity=1)
    visor = Arc(radius=0.10, start_angle=0.1, angle=PI-0.2, color=BLUE, stroke_width=3).move_to(head)
    body = RoundedRectangle(width=0.27, height=0.42, corner_radius=0.08,
                            color=color, stroke_width=2, fill_color="#25435A", fill_opacity=1).shift(DOWN*0.34)
    arms = VGroup(
        Line(UP*0.0+LEFT*0.10, LEFT*0.35+DOWN*0.23, color=color, stroke_width=4),
        Line(UP*0.0+RIGHT*0.10, RIGHT*0.35+DOWN*0.23, color=color, stroke_width=4))
    legs = VGroup(
        Line(DOWN*0.54, DOWN*0.83+LEFT*0.12, color=color, stroke_width=4),
        Line(DOWN*0.54, DOWN*0.83+RIGHT*0.12, color=color, stroke_width=4))
    return VGroup(head, visor, body, arms, legs).scale(scale)


def projected_well_mesh(depth=0.0, center_y=-0.7):
    """A 3D surface mesh projected into the 2D camera plane for a moving-camera scene."""
    mesh = VGroup()
    xs = np.linspace(-4.0, 4.0, 19)
    ys = np.linspace(-3.8, 3.8, 19)

    def project(x, y):
        r2 = x*x + (y-center_y)*(y-center_y)
        z = depth * 2.45 * np.exp(-r2 / 2.35)
        # Oblique projection: vertical height contributes to screen position.
        return np.array([x, y - z*0.72, 0.0])

    for y in ys:
        pts = [project(x, y) for x in np.linspace(-4.0, 4.0, 90)]
        line = VMobject().set_points_smoothly(pts)
        line.set_stroke(CYAN, width=1.0, opacity=0.22)
        mesh.add(line)
    for x in xs:
        pts = [project(x, y) for y in np.linspace(-3.8, 3.8, 90)]
        line = VMobject().set_points_smoothly(pts)
        line.set_stroke(BLUE, width=1.0, opacity=0.19)
        mesh.add(line)
    return mesh


class BlackHoleShort(MovingCameraScene):
    def construct(self):
        self.camera.background_color = BG
        bgstars = stars()
        self.add(bgstars)

        # 01 — HOOK (0–8s): dramatic reveal and controlled camera push-in.
        hero = black_hole(DOWN*0.45, 0.9)
        hero_title = txt("WHAT IF YOU FELL", 38, WHITE, BOLD).move_to(UP*5.7)
        hero_title2 = txt("INTO A BLACK HOLE?", 40, CYAN, BOLD).next_to(hero_title, DOWN, buff=0.18)
        orbit = VGroup(*[
            Arc(radius=1.75+i*0.34, start_angle=0.2, angle=PI*1.55,
                color=CYAN, stroke_width=1.6).move_to(DOWN*0.45).set_opacity(0.25-i*0.035)
            for i in range(4)])
        self.play(FadeIn(hero, scale=0.72), Create(orbit), run_time=1.8)
        self.play(FadeIn(hero_title, shift=UP*0.2), FadeIn(hero_title2, shift=UP*0.2), run_time=1.2)
        self.play(self.camera.frame.animate.scale(0.88).move_to(DOWN*0.15), Rotate(orbit, 0.22), run_time=2.2)
        self.wait(1.5)
        self.play(FadeOut(VGroup(hero, orbit, hero_title, hero_title2)), run_time=0.8)
        self.play(self.camera.frame.animate.scale(1/0.88).move_to(ORIGIN), run_time=0.5)

        # 02 — APPROACH (8–18s): a warped 3D spacetime surface appears under the mass.
        hole = black_hole(DOWN*0.65, 0.76)
        mass = ValueTracker(0.0)
        mesh = always_redraw(lambda: projected_well_mesh(mass.get_value(), -0.65))
        approach = title_block("THE APPROACH", "SPACE ITSELF BEGINS TO CURVE")
        traveler = astronaut(0.82).move_to(UP*4.0+LEFT*2.7)
        path_points = [UP*4.0+LEFT*2.7, UP*2.6+LEFT*1.4, UP*1.8+RIGHT*0.2, UP*0.7+RIGHT*1.7]
        path = VMobject().set_points_smoothly(path_points).set_stroke(GOLD, width=2, opacity=0.8)
        self.add(mesh)
        self.play(FadeIn(hole), FadeIn(approach), run_time=1.5)
        self.play(mass.animate.set_value(1.0), run_time=2.4, rate_func=smooth)
        self.play(Create(path), FadeIn(traveler), run_time=1.0)
        self.play(MoveAlongPath(traveler, path), run_time=3.0, rate_func=smooth)
        self.play(self.camera.frame.animate.scale(0.91).move_to(DOWN*0.45), run_time=1.0)
        self.wait(0.7)
        self.play(FadeOut(VGroup(mesh, hole, approach, traveler, path)), run_time=0.7)
        self.play(self.camera.frame.animate.scale(1/0.91).move_to(ORIGIN), run_time=0.5)

        # 03 — EVENT HORIZON (18–28s): clear concentric boundary and inward crossing.
        h = black_hole(DOWN*0.35, 1.0)
        boundary = glow_ring(1.34, GOLD, 3, 1.2, DOWN*0.35)
        heading = title_block("THE POINT OF NO RETURN", "EVENT HORIZON", GOLD)
        sub = txt("NOT EVEN LIGHT CAN ESCAPE", 23, PALE, BOLD).move_to(DOWN*4.85)
        diver = astronaut(0.95).move_to(UP*3.1)
        fall_line = DashedLine(UP*2.8, DOWN*0.1, color=PALE, dash_length=0.12, stroke_width=2)
        self.play(FadeIn(h), FadeIn(boundary), FadeIn(heading), run_time=1.7)
        self.play(FadeIn(diver), Create(fall_line), run_time=0.8)
        self.play(diver.animate.move_to(DOWN*0.25).scale(0.78), run_time=2.5, rate_func=smooth)
        self.play(Flash(DOWN*0.35, color=WHITE, flash_radius=0.65), FadeOut(diver), run_time=0.8)
        self.play(FadeIn(sub, shift=UP*0.15), self.camera.frame.animate.scale(0.92).move_to(DOWN*0.3), run_time=1.1)
        self.wait(1.0)
        self.play(FadeOut(VGroup(h, boundary, heading, sub, fall_line)), run_time=0.7)
        self.play(self.camera.frame.animate.scale(1/0.92).move_to(ORIGIN), run_time=0.5)

        # 04 — TIME DILATION (28–40s): two clocks, deliberately contrasting rates.
        heading = title_block("RELATIVITY", "TIME DOESN'T PASS THE SAME WAY")
        left = Circle(radius=0.88, color=CYAN, stroke_width=4).move_to(LEFT*2+UP*2.0)
        right = Circle(radius=0.88, color=GOLD, stroke_width=4).move_to(RIGHT*2+UP*2.0)
        ticks = VGroup()
        for center, col in [(LEFT*2+UP*2, CYAN), (RIGHT*2+UP*2, GOLD)]:
            for i in range(12):
                ticks.add(Line(UP*0.72, UP*0.83, color=col, stroke_width=2.5).rotate(i*TAU/12).move_to(center))
        hand1 = Line(LEFT*2+UP*2, LEFT*2+UP*2.55, color=WHITE, stroke_width=6)
        hand2 = Line(RIGHT*2+UP*2, RIGHT*2+UP*2.55, color=WHITE, stroke_width=6)
        cap_left = txt("FAR AWAY", 23, CYAN, BOLD).move_to(LEFT*2+UP*0.65)
        cap_right = txt("YOUR VIEW", 23, GOLD, BOLD).move_to(RIGHT*2+UP*0.65)
        divider = Line(DOWN*0.4, UP*3.6, color=DIM, stroke_width=1).set_opacity(0.6)
        note = txt("TO A DISTANT OBSERVER, YOU APPEAR TO SLOW DOWN", 20, WHITE).move_to(DOWN*3.0)
        self.play(FadeIn(heading), FadeIn(left), FadeIn(right), FadeIn(ticks), FadeIn(cap_left), FadeIn(cap_right), Create(divider), run_time=2.3)
        self.add(hand1, hand2)
        self.play(Rotate(hand1, -PI*1.35, about_point=LEFT*2+UP*2),
                  Rotate(hand2, -PI*0.28, about_point=RIGHT*2+UP*2), run_time=3.0)
        self.play(FadeIn(note, shift=UP*0.12), run_time=1.2)
        self.play(Indicate(left, color=CYAN), Indicate(right, color=GOLD), run_time=1.0)
        self.wait(2.0)
        self.play(FadeOut(VGroup(heading, left, right, ticks, hand1, hand2, cap_left, cap_right, divider, note)), run_time=0.8)

        # 05 — SPAGHETTIFICATION (40–49s): tidal-force vectors stretch the traveller.
        heading = title_block("TIDAL FORCES", "SPAGHETTIFICATION", GOLD)
        person = astronaut(1.65).move_to(UP*0.4)
        up_arrow = Arrow(UP*3.8, UP*2.1, color=CYAN, buff=0, stroke_width=6)
        down_arrow = Arrow(DOWN*1.5, DOWN*3.9, color=GOLD, buff=0, stroke_width=6)
        head_label = txt("HEAD", 18, CYAN, BOLD).next_to(up_arrow, LEFT, buff=0.18)
        feet_label = txt("FEET", 18, GOLD, BOLD).next_to(down_arrow, RIGHT, buff=0.18)
        caption = txt("GRAVITY PULLS HARDER ON YOUR FEET", 21, PALE).move_to(DOWN*5.1)
        self.play(FadeIn(heading), FadeIn(person), run_time=1.4)
        self.play(GrowArrow(up_arrow), GrowArrow(down_arrow), FadeIn(head_label), FadeIn(feet_label), run_time=1.6)
        self.play(person.animate.stretch(1.75, dim=1).shift(DOWN*0.2), run_time=2.2, rate_func=smooth)
        self.play(FadeIn(caption), Indicate(person, color=GOLD), run_time=1.1)
        self.wait(0.6)
        self.play(FadeOut(VGroup(heading, person, up_arrow, down_arrow, head_label, feet_label, caption)), run_time=0.7)

        # 06 — THE MYSTERY (49–60s): return to the black hole; camera slowly closes in.
        final_mesh = projected_well_mesh(0.8, -0.6)
        final_hole = black_hole(DOWN*0.6, 0.9)
        final_title = txt("WHAT LIES INSIDE?", 40, WHITE, BOLD).move_to(UP*5.55)
        line1 = txt("OUR CURRENT PHYSICS CAN'T EXPLAIN IT.", 21, CYAN).move_to(DOWN*4.55)
        line2 = txt("WE STILL DON'T KNOW.", 32, GOLD, BOLD).move_to(DOWN*5.55)
        self.play(FadeIn(final_mesh), FadeIn(final_hole, scale=0.8), run_time=2.0)
        self.play(FadeIn(final_title, shift=UP*0.18), run_time=1.2)
        self.play(FadeIn(line1), run_time=1.2)
        self.play(FadeIn(line2, scale=0.92), self.camera.frame.animate.scale(0.9).move_to(DOWN*0.45), run_time=2.0)
        self.wait(1.0)
        self.wait(6.8)  # Hold the final mystery frame to reach exactly 60 seconds.
