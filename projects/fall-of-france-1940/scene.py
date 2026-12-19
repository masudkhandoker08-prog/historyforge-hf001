"""Fall of France (1940): original map-only documentary scene for Cinematic Film Skill."""
import math
import skia
from engine import (
    Film, GeoMap, RegionFill, Route, XMarker, BigText, Counter, Item,
    RUST, MUSTARD, HILITE, WHITE, paint, ramp, ease_in_out
)

K = 65000
LON0, LAT0 = 4.0, 49.5
RED = (164, 34, 28)
GOLD = (204, 164, 76)
ALLY = (78, 119, 139)
CREAM = (239, 226, 198)
MAP_STYLE = dict(
    sheet=(220, 208, 181), water=(13, 31, 49), land=(210, 192, 153),
    border=(111, 82, 54), relief=0.13,
    neighbor=(186, 170, 140), neighbor_line=(125, 102, 74),
    dark=(79, 70, 58), dark_line=(54, 49, 42), frame=(89, 69, 47)
)


def project(lon, lat):
    return (
        math.radians(lon - LON0) * math.cos(math.radians(LAT0)) * K,
        -math.radians(lat - LAT0) * K
    )


class MovingUnit(Item):
    """Small original vector military symbol travelling between two map coordinates."""
    z = 34

    def __init__(self, a, b, t_in, dur, kind="tank", rgb=RED, scale=1.0):
        super().__init__(t_in, t_in + dur + 0.9, None, False)
        self.a, self.b, self.dur, self.kind, self.rgb, self.scale = a, b, dur, kind, rgb, scale
        pad = 500 * scale
        self.box = skia.Rect.MakeLTRB(min(a[0], b[0])-pad, min(a[1], b[1])-pad,
                                      max(a[0], b[0])+pad, max(a[1], b[1])+pad)

    def bounds(self, res):
        return self.box

    def draw(self, c, res, t):
        u = ease_in_out(ramp(t, self.t_in, self.dur))
        a = self.fade(t)
        if a <= 0:
            return
        x = self.a[0] + (self.b[0] - self.a[0]) * u
        y = self.a[1] + (self.b[1] - self.a[1]) * u
        angle = math.degrees(math.atan2(self.b[1] - self.a[1], self.b[0] - self.a[0]))
        s = self.scale
        c.save()
        c.translate(x, y)
        c.rotate(angle)
        if self.kind == "tank":
            c.drawRoundRect(skia.Rect.MakeXYWH(-185*s, -62*s, 370*s, 124*s), 24*s, 24*s,
                            paint((26, 30, 28), 0.95*a))
            c.drawRoundRect(skia.Rect.MakeXYWH(-75*s, -48*s, 155*s, 96*s), 22*s, 22*s,
                            paint(self.rgb, a))
            c.drawLine(30*s, 0, 205*s, 0, paint(self.rgb, a, stroke=24*s))
            c.drawRoundRect(skia.Rect.MakeXYWH(-205*s, -76*s, 410*s, 22*s), 9*s, 9*s,
                            paint((214, 199, 165), 0.9*a))
            c.drawRoundRect(skia.Rect.MakeXYWH(-205*s, 54*s, 410*s, 22*s), 9*s, 9*s,
                            paint((214, 199, 165), 0.9*a))
        elif self.kind == "plane":
            p = skia.Path()
            pts = [(220,0),(-70,-34),(-25,-10),(-145,-105),(-188,-98),(-105,0),(-188,98),(-145,105),(-25,10),(-70,34)]
            p.moveTo(pts[0][0]*s, pts[0][1]*s)
            for px,py in pts[1:]:
                p.lineTo(px*s,py*s)
            p.close()
            c.drawPath(p, paint(self.rgb, a))
            c.drawCircle(0,0,22*s,paint((245,232,204),a))
        elif self.kind == "ship":
            p = skia.Path()
            p.moveTo(-180*s, -25*s); p.lineTo(155*s,-25*s); p.lineTo(105*s,65*s)
            p.lineTo(-125*s,65*s); p.close()
            c.drawPath(p, paint(self.rgb,a))
            c.drawRect(skia.Rect.MakeXYWH(-55*s,-100*s,105*s,75*s),paint((226,214,185),a))
            c.drawLine(0,-100*s,0,-145*s,paint((226,214,185),a,stroke=10*s))
        else:
            for dx in (-80,0,80):
                c.drawCircle(dx*s,-35*s,23*s,paint(self.rgb,a))
                c.drawLine(dx*s,-10*s,dx*s,75*s,paint(self.rgb,a,stroke=18*s))
                c.drawLine(dx*s,20*s,(dx+35)*s,55*s,paint(self.rgb,a,stroke=13*s))
        c.restore()


class VichyZone(Item):
    """Schematic southern-zone overlay, clipped strictly to the France polygon."""
    z = 3

    def __init__(self, geomap, t_in):
        super().__init__(t_in, None, None, False)
        self.geomap = geomap
        pts = [(-5.0,43.0),(8.2,43.0),(7.1,44.6),(6.2,45.4),(5.2,46.0),
               (3.8,46.25),(2.1,46.1),(0.4,45.8),(-1.3,45.45),(-5.0,45.45)]
        self.path = skia.Path()
        for i,(lon,lat) in enumerate(pts):
            x,y = project(lon,lat)
            (self.path.moveTo if i == 0 else self.path.lineTo)(x,y)
        self.path.close()
        self.box = self.path.getBounds().makeOutset(400,400)

    def bounds(self, res):
        return self.box

    def draw(self, c, res, t):
        alpha = ease_in_out(ramp(t,self.t_in,0.8))*self.fade(t)
        if alpha <= 0:
            return
        france = self.geomap.region_paths.get("France")
        if france is None:
            return
        c.save()
        c.clipPath(france, skia.ClipOp.kIntersect, True)
        c.drawPath(self.path, paint(GOLD,0.96*alpha))
        c.drawPath(self.path, paint((245,225,185),0.9*alpha,stroke=12))
        c.restore()


def build_film(doc):
    L, E = doc.L, doc.E
    film = Film(doc.duration, fps=30, look="wall")
    film.fade_in, film.fade_out = 0.25, 1.25
    europe = film.add(GeoMap(doc.map("europe"), K, look=MAP_STYLE))

    london = europe.place("London")
    dover = europe.place("Dover")
    ramsgate = europe.place("Ramsgate")
    folkestone = europe.place("Folkestone")
    dunkirk = europe.place("Dunkirk")
    abbeville = europe.place("Abbeville")
    sedan = europe.place("Sedan")
    ardennes = europe.place("Ardennes")
    lux = europe.place("Luxembourg City")
    brussels = europe.place("Brussels")
    rotterdam = europe.place("Rotterdam")
    amsterdam = europe.place("Amsterdam")
    aachen = europe.place("Aachen")
    cologne = europe.place("Cologne")
    paris = europe.place("Paris")
    reims = europe.place("Reims")
    orleans = europe.place("Orleans")
    vichy = europe.place("Vichy")

    # -------------------------------------------------- 1. The impossible defeat
    film.add(RegionFill(europe, ["Germany"], RED, 0.15, alpha=0.96))
    film.add(RegionFill(europe, ["France"], GOLD, 0.15, alpha=0.78))
    film.add(RegionFill(europe, ["United Kingdom"], ALLY, 0.15, alpha=0.9))
    film.add(BigText("SIX WEEKS", 0, -5900, 700, 0.15, rgb=CREAM, shadow=False, grunge=False, type_on=0.55))
    film.add(BigText("ONE COLLAPSE", 0, -5000, 340, 0.85, rgb=HILITE, shadow=False, grunge=False, type_on=0.45))
    film.add(XMarker(*paris, "FRANCE", t_in=1.1, side="left", label_size=105, shadow=False))
    film.add(XMarker(*aachen, "GERMANY", t_in=1.3, side="right", label_size=100, shadow=False))
    film.add(XMarker(*london, "BRITAIN", t_in=1.5, side="left", label_size=95, shadow=False))
    film.shot(0.0, 0, 0, 0.08, radius=19000, strength=0.14)
    film.shot(4.7, 0, 0, 0.095, radius=17000, strength=0.18)
    film.cue("boom", 0.12, 0.7)

    # -------------------------------------------------- 2. May 10: the invasion and Allied move north
    film.add(RegionFill(europe, ["Netherlands","Belgium","Luxembourg"], RED, 5.05, alpha=0.96))
    film.add(BigText("MAY 10, 1940", 0, -4800, 420, 5.15, rgb=HILITE, shadow=False, grunge=False))
    for a,b,t,d in [(aachen,rotterdam,5.55,3.5),(aachen,brussels,6.0,3.0),(cologne,lux,7.0,3.0)]:
        film.add(Route(a,b,t,dur=d,bend=0.08,width=30,rgb=RED))
        film.add(MovingUnit(a,b,t+0.25,d,kind="tank",rgb=RED,scale=0.8))
    film.add(Route(paris,brussels,8.2,dur=2.5,bend=-0.12,width=22,rgb=ALLY))
    film.add(MovingUnit(paris,brussels,8.35,2.5,kind="infantry",rgb=ALLY,scale=0.8))
    film.add(XMarker(*brussels,"BELGIUM",t_in=8.5,side="left",label_size=92,shadow=False))
    film.add(XMarker(*rotterdam,"NETHERLANDS",t_in=9.1,side="right",label_size=82,shadow=False))
    film.shot(5.0, *brussels, 0.22, radius=6200, strength=0.3)
    film.shot(10.0, *rotterdam, 0.28, radius=5200, strength=0.34)
    film.shot(13.7, *lux, 0.32, radius=4200, strength=0.38)
    film.cue("riser", 12.6, 0.45, dur=1.0)

    # -------------------------------------------------- 3. Ardennes and Sedan
    film.add(BigText("THE ARDENNES", 0, -2700, 430, 14.15, rgb=HILITE, shadow=False, grunge=False))
    film.add(XMarker(*ardennes,"ARDENNES",t_in=14.25,side="left",label_size=105,shadow=False))
    film.add(XMarker(*sedan,"SEDAN",t_in=15.0,side="right",label_size=110,shadow=False))
    film.add(Route(aachen,ardennes,14.4,dur=2.3,bend=0.05,width=34,rgb=RED))
    film.add(Route(ardennes,sedan,16.3,dur=2.0,bend=-0.04,width=36,rgb=RED))
    film.add(MovingUnit(aachen,ardennes,14.55,2.3,"tank",RED,0.95))
    film.add(MovingUnit(ardennes,sedan,16.5,2.0,"tank",RED,0.95))
    film.add(MovingUnit(cologne,sedan,18.0,2.8,"plane",RED,0.72))
    film.add(MovingUnit(lux,sedan,18.5,2.1,"infantry",RED,0.8))
    film.add(BigText("MEUSE CROSSING", 0, 3000, 330, 21.0, rgb=CREAM, shadow=False, grunge=False))
    film.add(XMarker(*sedan,"MEUSE · MAY 13",t_in=20.7,side="right",label_size=88,shadow=False))
    film.shot(14.0, *ardennes, 0.42, radius=3900, strength=0.38)
    film.shot(18.5, *sedan, 0.58, radius=2600, strength=0.48)
    film.shot(26.7, *sedan, 0.46, radius=3400, strength=0.4)
    film.cue("impact", 20.8, 0.65)

    # -------------------------------------------------- 4. Armoured race to the Channel
    film.add(BigText("TO THE CHANNEL", 0, -3200, 430, 27.15, rgb=HILITE, shadow=False, grunge=False))
    film.add(Route(sedan,abbeville,27.35,dur=3.8,bend=-0.1,width=40,rgb=RED))
    film.add(MovingUnit(sedan,abbeville,27.5,3.8,"tank",RED,1.0))
    film.add(Route(abbeville,dunkirk,31.2,dur=2.8,bend=0.07,width=36,rgb=RED))
    film.add(MovingUnit(abbeville,dunkirk,31.35,2.8,"tank",RED,0.9))
    ring_x=(dunkirk[0]+brussels[0]+abbeville[0])/3
    ring_y=(dunkirk[1]+brussels[1]+abbeville[1])/3
    from engine import PenMark
    film.add(PenMark("ellipse",ring_x,ring_y,4400,2900,t_in=34.0,dur=0.8,width=28,rgb=HILITE,rot=-7))
    film.add(XMarker(*dunkirk,"DUNKIRK",t_in=34.2,side="right",label_size=105,shadow=False))
    film.shot(27.0, *abbeville, 0.36, radius=4200, strength=0.34)
    film.shot(33.0, *dunkirk, 0.48, radius=3000, strength=0.42)
    film.shot(38.7, *dunkirk, 0.42, radius=3500, strength=0.42)
    film.cue("riser", 37.6, 0.55, dur=1.2)

    # -------------------------------------------------- 5. Dunkirk evacuation
    film.add(BigText("DUNKIRK", 0, -3100, 500, 39.1, rgb=HILITE, shadow=False, grunge=False))
    for dest,stagger in [(dover,39.5),(ramsgate,40.3),(folkestone,41.1)]:
        film.add(Route(dunkirk,dest,stagger,dur=4.2,bend=0.13,width=26,rgb=ALLY))
        film.add(MovingUnit(dunkirk,dest,stagger+0.12,4.2,"ship",ALLY,0.78))
    film.add(Counter(0,3500,500,338000,43.0,dur=1.3,prefix="",caption="ALLIED TROOPS EVACUATED",rgb=CREAM))
    film.add(BigText("338,000+",0,4650,250,44.2,rgb=HILITE,shadow=False,grunge=False))
    film.shot(39.0, *dunkirk, 0.52, radius=3000, strength=0.44)
    film.shot(44.2, ((dunkirk[0]+dover[0])/2), ((dunkirk[1]+dover[1])/2), 0.42, radius=3800, strength=0.32)
    film.shot(49.7, *dunkirk, 0.36, radius=4700, strength=0.28)
    film.cue("boom", 43.0, 0.6)

    # -------------------------------------------------- 6. June 5: the renewed offensive
    film.add(BigText("JUNE 5, 1940",0,-3300,420,50.1,rgb=HILITE,shadow=False,grunge=False))
    film.add(Route(abbeville,paris,50.4,dur=3.0,bend=-0.08,width=34,rgb=RED))
    film.add(MovingUnit(abbeville,paris,50.55,3.0,"tank",RED,0.9))
    film.add(Route(reims,orleans,53.2,dur=3.0,bend=0.08,width=30,rgb=RED))
    film.add(MovingUnit(reims,orleans,53.35,3.0,"infantry",RED,0.85))
    film.add(XMarker(*paris,"PARIS",t_in=55.4,side="right",label_size=100,shadow=False))
    film.shot(50.0, *paris, 0.33, radius=4700, strength=0.32)
    film.shot(55.5, *orleans, 0.38, radius=4100, strength=0.34)
    film.shot(59.7, *paris, 0.48, radius=3300, strength=0.4)

    # -------------------------------------------------- 7. Paris falls; armistice is separate
    film.add(BigText("PARIS FALLS",0,-2700,560,60.1,rgb=HILITE,shadow=False,grunge=False,type_on=0.45))
    film.add(BigText("JUNE 14, 1940",0,-1900,290,61.1,rgb=CREAM,shadow=False,grunge=False))
    film.add(XMarker(*paris,"PARIS · JUNE 14",t_in=60.2,side="right",label_size=95,shadow=False))
    film.add(BigText("ARMISTICE",0,2500,470,64.0,rgb=HILITE,shadow=False,grunge=False,type_on=0.55))
    film.add(BigText("JUNE 22, 1940",0,3200,270,65.0,rgb=CREAM,shadow=False,grunge=False))
    film.shot(60.0, *paris, 0.62, radius=2500, strength=0.5)
    film.shot(64.2, *paris, 0.5, radius=3200, strength=0.42)
    film.shot(67.7, *paris, 0.35, radius=4600, strength=0.28)
    film.cue("stamp", 64.0, 0.7)

    # -------------------------------------------------- 8. Final territorial picture
    film.add(RegionFill(europe,["France"],RED,68.05,alpha=0.92))
    film.add(VichyZone(europe,68.7))
    film.add(BigText("FRANCE DIVIDED",0,-5200,490,68.1,rgb=HILITE,shadow=False,grunge=False))
    film.add(XMarker(*paris,"OCCUPIED ZONE",t_in=69.1,side="right",label_size=82,shadow=False))
    film.add(XMarker(*vichy,"VICHY ZONE",t_in=69.8,side="left",label_size=92,shadow=False))
    film.add(XMarker(*london,"BRITAIN STILL FIGHTING",t_in=71.0,side="left",label_size=78,shadow=False))
    film.add(BigText("BRITAIN STILL FIGHTING",0,5300,290,72.0,rgb=CREAM,shadow=False,grunge=False))
    film.shot(68.0, *paris, 0.30, radius=5600, strength=0.28)
    film.shot(72.0, 0, 0, 0.085, radius=19000, strength=0.12)
    film.shot(76.54, 0, 0, 0.08, radius=20000, strength=0.1)
    film.cue("boom", 68.0, 0.5)
    return film
