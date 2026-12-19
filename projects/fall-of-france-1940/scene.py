"""Fall of France (1940): flag-led historical atlas film built with Cinematic Film Skill."""
import math
import skia
from engine import (
    Film, GeoMap, RegionFill, Route, XMarker, BigText, Counter, Item, PenMark,
    WHITE, paint, ramp, ease_in_out, draw_text
)

K = 65000
LON0, LAT0 = 5.0, 49.5
RED = (164, 34, 28)          # German / Axis advance
GOLD = (222, 194, 145)       # France / Vichy free zone
ALLY = (63, 111, 139)        # Allied routes
ITALY = (35, 112, 73)        # Italian forces
INK = (53, 43, 32)
CREAM = (239, 226, 198)
MAP_STYLE = dict(
    sheet=(231, 221, 198), water=(164, 190, 190), land=(226, 209, 174),
    border=(105, 82, 57), relief=0.055,
    neighbor=(211, 198, 170), neighbor_line=(133, 108, 78),
    dark=(103, 88, 65), dark_line=(65, 54, 41), frame=(104, 80, 54)
)


def project(lon, lat):
    return (math.radians(lon-LON0)*math.cos(math.radians(LAT0))*K,
            -math.radians(lat-LAT0)*K)


def _swastika(c, alpha):
    # Period-correct black hooked cross, kept small inside the white disc.
    p=skia.Path()
    pts=[(-16,-48),(16,-48),(16,-16),(48,-16),(48,16),(16,16),
         (16,48),(-16,48),(-16,16),(-48,16),(-48,-16),(-16,-16)]
    p.moveTo(*pts[0])
    for q in pts[1:]: p.lineTo(*q)
    p.close()
    c.save(); c.rotate(45); c.drawPath(p,paint((18,18,18),alpha)); c.restore()


def draw_flag(c, x, y, nation, scale, alpha):
    """Original vector flag-on-pole marker, readable at phone size."""
    w,h=250*scale,148*scale
    c.save(); c.translate(x,y)
    c.drawCircle(0,0,34*scale,paint((40,34,26),0.22*alpha))
    c.drawLine(0,-190*scale,0,72*scale,paint((75,61,43),alpha,stroke=11*scale))
    left,top=0,-190*scale
    def rect(rx,ry,rw,rh,col):
        c.drawRect(skia.Rect.MakeXYWH(left+rx,top+ry,rw,rh),paint(col,alpha))
    # Fine outline makes the flag stand out on both sea and land.
    c.drawRect(skia.Rect.MakeXYWH(left,top,w,h),paint((249,240,218),alpha,stroke=7*scale))
    n=nation.lower()
    if n=='germany':
        rect(0,0,w,h,(190,22,26)); c.drawCircle(w*.5,top+h*.5,48*scale,paint((250,245,230),alpha))
        c.save(); c.translate(w*.5,top+h*.5); _swastika(c,alpha); c.restore()
    elif n=='italy':
        rect(0,0,w/3,h,(0,104,65)); rect(w/3,0,w/3,h,(247,244,229)); rect(2*w/3,0,w/3,h,(206,42,48))
    elif n=='france':
        rect(0,0,w/3,h,(35,73,142)); rect(w/3,0,w/3,h,(247,244,229)); rect(2*w/3,0,w/3,h,(202,48,48))
    elif n=='britain':
        rect(0,0,w,h,(22,48,104))
        c.drawLine(left,top,left+w,top+h,paint((245,245,237),alpha,stroke=38*scale))
        c.drawLine(left+w,top,left,top+h,paint((245,245,237),alpha,stroke=38*scale))
        c.drawLine(left,top,left+w,top+h,paint((190,35,43),alpha,stroke=15*scale))
        c.drawLine(left+w,top,left,top+h,paint((190,35,43),alpha,stroke=15*scale))
        c.drawRect(skia.Rect.MakeXYWH(left,top+h*.36,w,h*.28),paint((245,245,237),alpha))
        c.drawRect(skia.Rect.MakeXYWH(left+w*.40,top,w*.20,h),paint((245,245,237),alpha))
        c.drawRect(skia.Rect.MakeXYWH(left,top+h*.42,w,h*.16),paint((190,35,43),alpha))
        c.drawRect(skia.Rect.MakeXYWH(left+w*.45,top,w*.10,h),paint((190,35,43),alpha))
    elif n=='belgium':
        rect(0,0,w/3,h,(24,24,22)); rect(w/3,0,w/3,h,(247,205,35)); rect(2*w/3,0,w/3,h,(205,40,43))
    elif n=='netherlands':
        rect(0,0,w,h/3,(190,35,43)); rect(0,h/3,w,h/3,(247,244,229)); rect(0,2*h/3,w,h/3,(35,70,132))
    elif n=='luxembourg':
        rect(0,0,w,h/3,(205,48,54)); rect(0,h/3,w,h/3,(247,244,229)); rect(0,2*h/3,w,h/3,(112,177,207))
    c.restore()


class MovingFlag(Item):
    """A national/army flag travels between real map coordinates and then holds position."""
    z=39
    def __init__(self,a,b,t_in,dur,nation,scale=0.78,t_out=None,bend=0.0):
        super().__init__(t_in,t_out,None,False)
        self.a,self.b,self.dur,self.nation,self.scale=a,b,dur,nation,scale
        (x0,y0),(x1,y1)=a,b; d=math.hypot(x1-x0,y1-y0)
        nx,ny=-(y1-y0)/max(d,1),(x1-x0)/max(d,1)
        self.path=skia.Path(); self.path.moveTo(x0,y0)
        self.path.quadTo((x0+x1)/2+nx*d*bend,(y0+y1)/2+ny*d*bend,x1,y1)
        self.box=self.path.getBounds().makeOutset(550*scale,550*scale)
    def bounds(self,res): return self.box
    def draw(self,c,res,t):
        alpha=ramp(t,self.t_in,0.22)*self.fade(t)
        if alpha<=0:return
        u=ease_in_out(ramp(t,self.t_in,self.dur))
        if math.hypot(self.b[0]-self.a[0],self.b[1]-self.a[1])<1:
            x,y=self.a
        else:
            pm=skia.PathMeasure(self.path,False); pos=pm.getPosTan(pm.getLength()*u)
            if not pos:return
            x,y=pos[0].x(),pos[0].y()
        draw_flag(c,x,y,self.nation,self.scale,alpha)


class FlagFormation(Item):
    """A broad, moving wall of national flags spanning the advancing front line."""
    z=40
    def __init__(self,a,b,t_in,dur,nation,scale=0.82,count=19,t_out=None,bend=0.0):
        super().__init__(t_in,t_out,None,False)
        self.a,self.b,self.dur,self.nation=a,b,dur,nation
        self.scale,self.count=scale,count
        (x0,y0),(x1,y1)=a,b
        d=math.hypot(x1-x0,y1-y0)
        nx,ny=-(y1-y0)/max(d,1),(x1-x0)/max(d,1)
        self.path=skia.Path()
        self.path.moveTo(x0,y0)
        self.path.quadTo((x0+x1)/2+nx*d*bend,(y0+y1)/2+ny*d*bend,x1,y1)
        self.measure=skia.PathMeasure(self.path,False)
        self.length=self.measure.getLength()
        self.front_width=min(5200.0,max(3000.0,self.length*0.58))
        self.box=self.path.getBounds().makeOutset(self.front_width*0.7+900,self.front_width*0.7+900)
    def bounds(self,res): return self.box
    def draw(self,c,res,t):
        alpha=ramp(t,self.t_in,0.18)*self.fade(t)
        if alpha<=0 or self.length<=0:return
        progress=ease_in_out(ramp(t,self.t_in,self.dur))
        pos=self.measure.getPosTan(self.length*progress)
        if not pos:return
        center,tangent=pos
        tx,ty=tangent.x(),tangent.y()
        mag=max(1.0,math.hypot(tx,ty))
        nx,ny=-ty/mag,tx/mag
        for i in range(self.count):
            offset=((i/(self.count-1))-0.5)*self.front_width
            x=center.x()+nx*offset
            y=center.y()+ny*offset
            size=self.scale*1.48
            draw_flag(c,x,y,self.nation,size,alpha)

class MovingUnit(Item):
    """Small secondary ship/aircraft vector; flags remain the primary unit markers."""
    z=34
    def __init__(self,a,b,t_in,dur,kind='ship',rgb=ALLY,scale=0.75):
        super().__init__(t_in,t_in+dur+1.0,None,False)
        self.a,self.b,self.dur,self.kind,self.rgb,self.scale=a,b,dur,kind,rgb,scale
        pad=350*scale
        self.box=skia.Rect.MakeLTRB(min(a[0],b[0])-pad,min(a[1],b[1])-pad,
                                    max(a[0],b[0])+pad,max(a[1],b[1])+pad)
    def bounds(self,res):return self.box
    def draw(self,c,res,t):
        u=ease_in_out(ramp(t,self.t_in,self.dur)); a=self.fade(t)
        if a<=0:return
        x=self.a[0]+(self.b[0]-self.a[0])*u; y=self.a[1]+(self.b[1]-self.a[1])*u; s=self.scale
        c.save(); c.translate(x,y)
        if self.kind in ('ship','warship','plane'):
            # Rotate aircraft and vessels to follow their actual route.
            heading=math.degrees(math.atan2(self.b[1]-self.a[1],self.b[0]-self.a[0]))
            c.rotate(heading)
        if self.kind=='ship':
            ivory=(232,224,204); hull=(38,55,68); deck=(174,166,145)
            # Layered hull with a pointed bow, stern and a fine waterline.
            p=skia.Path(); p.moveTo(-245*s,-36*s); p.lineTo(205*s,-36*s)
            p.lineTo(165*s,42*s); p.lineTo(112*s,76*s); p.lineTo(-188*s,76*s); p.lineTo(-232*s,28*s); p.close()
            c.drawPath(p,paint(hull,a))
            c.drawLine(-220*s,48*s,170*s,48*s,paint((210,207,190),a,stroke=5*s))
            # Main deck, fore/aft structures and bridge.
            c.drawRect(skia.Rect.MakeXYWH(-155*s,-48*s,285*s,25*s),paint(deck,a))
            c.drawRect(skia.Rect.MakeXYWH(-92*s,-94*s,125*s,47*s),paint(ivory,a))
            c.drawRect(skia.Rect.MakeXYWH(-40*s,-139*s,78*s,45*s),paint((205,198,179),a))
            c.drawRect(skia.Rect.MakeXYWH(92*s,-76*s,52*s,28*s),paint(ivory,a))
            # Windows, portholes and deck rail details.
            for wx in [-27,-8,11,30]:
                c.drawCircle(wx*s,-119*s,5*s,paint((43,65,76),a))
            for wx in [-170,-125,-80,70,115]:
                c.drawCircle(wx*s,15*s,5*s,paint((224,216,194),a))
            # Two funnels and thin masts give the silhouette a period vessel profile.
            c.drawRect(skia.Rect.MakeXYWH(-8*s,-176*s,24*s,38*s),paint((116,68,48),a))
            c.drawRect(skia.Rect.MakeXYWH(2*s,-185*s,7*s,10*s),paint((50,48,43),a))
            c.drawLine(102*s,-76*s,102*s,-176*s,paint(ivory,a,stroke=5*s))
            c.drawLine(102*s,-166*s,140*s,-142*s,paint(ivory,a,stroke=3*s))
            # White wake trails behind the stern.
            for off in [-34,0,34]:
                c.drawLine(-250*s,off*s,-330*s,(off*1.45)*s,paint((225,235,231),a*0.72,stroke=5*s))
        elif self.kind=='warship':
            # Escort destroyer silhouette: long hull, raised bridge, mast and gun turrets.
            hull=skia.Path(); hull.moveTo(-300*s,-30*s); hull.lineTo(270*s,-30*s)
            hull.lineTo(220*s,55*s); hull.lineTo(150*s,82*s); hull.lineTo(-245*s,65*s); hull.close()
            c.drawPath(hull,paint((34,51,62),a))
            c.drawRect(skia.Rect.MakeXYWH(-115*s,-88*s,190*s,58*s),paint((207,202,185),a))
            c.drawRect(skia.Rect.MakeXYWH(-28*s,-132*s,78*s,44*s),paint((225,218,198),a))
            c.drawLine(12*s,-132*s,12*s,-245*s,paint((228,220,201),a,stroke=7*s))
            c.drawLine(-85*s,-80*s,-85*s,-145*s,paint((226,219,201),a,stroke=8*s))
            c.drawLine(-85*s,-145*s,-145*s,-145*s,paint((226,219,201),a,stroke=7*s))
            for gx in [-210,-145,170]:
                c.drawRect(skia.Rect.MakeXYWH(gx*s,-62*s,45*s,25*s),paint((215,208,190),a))
                c.drawLine((gx+22)*s,-62*s,(gx+55)*s,-92*s,paint((215,208,190),a,stroke=7*s))
            for fx in [-65,70]:
                c.drawRect(skia.Rect.MakeXYWH(fx*s,-180*s,32*s,48*s),paint((116,72,48),a))
            for off in [-38,0,38]:
                c.drawLine(-305*s,off*s,-390*s,(off*1.35)*s,paint((225,235,231),a*0.78,stroke=6*s))
        else:
            # WWII-era aircraft silhouette with fuselage, swept wings, tailplanes and spinning prop.
            p=skia.Path()
            pts=[(230,0),(72,-16),(22,-28),(-35,-142),(-75,-150),(-58,-24),
                 (-180,-48),(-215,-32),(-105,0),(-215,32),(-180,48),
                 (-58,24),(-75,150),(-35,142),(22,28),(72,16)]
            p.moveTo(pts[0][0]*s,pts[0][1]*s)
            for px,py in pts[1:]:p.lineTo(px*s,py*s)
            p.close(); c.drawPath(p,paint(self.rgb,a))
            c.drawLine(235*s,-48*s,235*s,48*s,paint((238,228,205),a,stroke=8*s))
            c.drawCircle(235*s,0,34*s,paint((238,228,205),a*0.85,stroke=6*s))
            # Small roundel makes the aircraft's side identifiable at phone size.
            c.drawCircle(-10*s,0,23*s,paint((245,240,222),a))
            c.drawCircle(-10*s,0,12*s,paint(self.rgb,a))
        c.restore()


class BattleBurst(Item):
    """Stylised, non-graphic gunfire, impact flashes, flame and rising smoke."""
    z=42
    def __init__(self,origin,target,t_in,dur=1.25,rgb=(220,174,92),count=6):
        super().__init__(t_in,t_in+dur+1.15,None,False)
        self.origin,self.target,self.dur=origin,target,dur
        self.rgb,self.count=rgb,count
        x0,y0=origin; x1,y1=target
        self.box=skia.Rect.MakeLTRB(min(x0,x1)-1900,min(y0,y1)-1900,
                                    max(x0,x1)+1900,max(y0,y1)+1900)
    def bounds(self,res):return self.box
    def draw(self,c,res,t):
        u=ramp(t,self.t_in,self.dur); fade=self.fade(t)
        if u<=0 or fade<=0:return
        x0,y0=self.origin; x1,y1=self.target
        # Multiple short, bright tracer streaks move toward the impact point.
        for i in range(self.count):
            start=max(0.0,u-(i*0.105)); end=min(1.0,start+0.20)
            if end<=0:continue
            ax=x0+(x1-x0)*start; ay=y0+(y1-y0)*start
            bx=x0+(x1-x0)*end; by=y0+(y1-y0)*end
            c.drawLine(ax,ay,bx,by,paint((255,205,112),fade*(1.0-i*0.075),stroke=24))
            c.drawLine(ax,ay,bx,by,paint((255,244,207),fade*(1.0-i*0.10),stroke=8))
        # A short impact flash blossoms into a warm flame, then fades.
        if u>0.58:
            q=min(1.0,(u-0.58)/0.42)
            pulse=0.78+0.22*math.sin(q*math.pi*5)
            c.drawCircle(x1,y1,180+q*500,paint((255,160,54),fade*(1-q)*0.30,stroke=36))
            c.drawCircle(x1,y1,115*(1-q)*pulse,paint((255,238,176),fade*(1-q)*0.95))
            # Layered orange and yellow flame tongues; no people or graphic injury.
            for j in range(5):
                dx=(j-2)*92
                height=(240+((j*73)%150))*pulse*(0.45+q*0.55)
                flame=skia.Path(); flame.moveTo(x1+dx-58,y1+65)
                flame.quadTo(x1+dx-100,y1-height*0.25,x1+dx,y1-height)
                flame.quadTo(x1+dx+95,y1-height*0.35,x1+dx+58,y1+65)
                flame.close()
                c.drawPath(flame,paint((220,75,28),fade*(1-q)*0.82))
                inner=skia.Path(); inner.moveTo(x1+dx-28,y1+45)
                inner.quadTo(x1+dx-48,y1-height*0.22,x1+dx,y1-height*0.70)
                inner.quadTo(x1+dx+45,y1-height*0.25,x1+dx+28,y1+45)
                inner.close(); c.drawPath(inner,paint((255,190,67),fade*(1-q)*0.90))
            # Smoke rises above the impact in several soft, expanding puffs.
            smoke_alpha=fade*min(0.34,0.34*q)*(1-0.35*q)
            for j in range(4):
                drift=(j-1.5)*105+q*95
                rise=220+q*(420+j*85)
                radius=125+q*(95+j*22)
                c.drawCircle(x1+drift,y1-rise,radius,paint((75,72,66),smoke_alpha*(1-j*0.10)))
            # A few embers arc away from the blast and disappear quickly.
            for j in range(7):
                ang=(j/7)*math.tau+0.35
                dist=180+q*420
                ex=x1+math.cos(ang)*dist; ey=y1+math.sin(ang)*dist*0.72
                c.drawCircle(ex,ey,13*(1-q)+3,paint((255,177,67),fade*(1-q)*0.9))

class ArrowRoute(Route):
    """Route with a clear arrowhead at the moving end."""
    def draw(self,c,res,t):
        super().draw(c,res,t)
        u=ease_in_out(ramp(t,self.t_in,self.dur)); a=self.fade(t)
        if u<=0.03 or a<=0:return
        pm=skia.PathMeasure(self.p,False); pos=pm.getPosTan(pm.getLength()*u)
        if not pos:return
        pt,tan=pos; angle=math.degrees(math.atan2(tan.y(),tan.x()))
        c.save(); c.translate(pt.x(),pt.y()); c.rotate(angle)
        p=skia.Path(); p.moveTo(0,0); p.lineTo(-self.wd*3,-self.wd*1.7); p.lineTo(-self.wd*3,self.wd*1.7); p.close()
        c.drawPath(p,paint(self.rgb,a)); c.restore()


class PolygonZone(Item):
    """A restrained, explicitly schematic occupation overlay clipped to mainland France."""
    z=4
    def __init__(self,geomap,points,rgb,t_in,alpha=0.96):
        super().__init__(t_in,None,None,False); self.geomap=geomap; self.rgb=rgb; self.alpha=alpha
        self.path=skia.Path()
        for i,(lon,lat) in enumerate(points):
            x,y=project(lon,lat); (self.path.moveTo if i==0 else self.path.lineTo)(x,y)
        self.path.close(); self.box=self.path.getBounds().makeOutset(400,400)
    def bounds(self,res):return self.box
    def draw(self,c,res,t):
        a=ease_in_out(ramp(t,self.t_in,0.8))*self.fade(t)
        if a<=0:return
        france=self.geomap.region_paths.get('France')
        if france is None:return
        c.save(); c.clipPath(france,skia.ClipOp.kIntersect,True)
        c.drawPath(self.path,paint(self.rgb,self.alpha*a))
        c.drawPath(self.path,paint((250,244,226),0.75*a,stroke=10))
        c.restore()


def build_film(doc):
    film=Film(doc.duration,fps=30,look='paper')
    film.fade_in,film.fade_out=0.12,0.7
    film.auto_whoosh=True
    film.look['vignette']=0.10; film.look['grain']=0.012; film.look['glow']=0.055; film.look['curve']=0.10
    europe=film.add(GeoMap(doc.map('europe'),K,look=MAP_STYLE))
    def P(n):return europe.place(n)
    london,dover,dunkirk=P('London'),P('Dover'),P('Dunkirk')
    ramsgate,folkestone=P('Ramsgate'),P('Folkestone')
    abbeville,sedan,ardennes=P('Abbeville'),P('Sedan'),P('Ardennes')
    lux,brussels,rotterdam=P('Luxembourg City'),P('Brussels'),P('Rotterdam')
    amsterdam,aachen,cologne=P('Amsterdam'),P('Aachen'),P('Cologne')
    paris,reims,orleans=P('Paris'),P('Reims'),P('Orleans')
    vichy,lille,antwerp,arras=P('Vichy'),P('Lille'),P('Antwerp'),P('Arras')
    turin,aosta,susa,cuneo=P('Turin'),P('Aosta'),P('Susa'),P('Cuneo')
    ventimiglia,menton=P('Ventimiglia'),P('Menton')
    briancon,gap,chambery,annecy=P('Briancon'),P('Gap'),P('Chambery'),P('Annecy')
    bourg,modane=P('Bourg-Saint-Maurice'),P('Modane')

    title_items=[]
    def add_title(text,t,t_out,size_px=48,anchor='top'):
        item=BigText(text,0,0,100,t,t_out=t_out,rgb=INK,shadow=False,grunge=False,track=0.012)
        film.add(item)
        title_items.append((item,t,size_px,anchor))
    def label(name,text,t,side='right',size=145):
        # Increase typed map labels for vertical-phone readability.
        film.add(XMarker(*P(name),text,t_in=t,side=side,label_size=int(size*1.75),label_rgb=INK,shadow=False))
    def flag(name,nation,t,scale=0.72,t_out=None):
        q=P(name); film.add(MovingFlag(q,q,t,0.28,nation,scale,t_out))
    def move(a,b,nation,t,d,scale=0.72,color=RED,width=34,bend=0.04):
        # A complete column of flags advances as one readable formation.
        # Every flag moves with the narration; the spacing forms a visible front.
        start,end=P(a),P(b)
        film.add(ArrowRoute(start,end,t,dur=d,bend=bend,width=width,rgb=color,t_out=t+d+1.5))
        film.add(FlagFormation(start,end,t+0.08,d,nation,scale,count=19,
                               t_out=t+d+2.4,bend=bend))

    # 1 — Wide, clean atlas opening: the whole western theatre is legible before the first push-in.
    film.add(RegionFill(europe,['Germany'],RED,0.0,alpha=0.94))
    film.add(RegionFill(europe,['France'],GOLD,0.0,alpha=0.78))
    film.add(RegionFill(europe,['United Kingdom'],ALLY,0.0,alpha=0.92))
    film.add(RegionFill(europe,['Italy'],(207,194,161),0.0,alpha=0.88))
    add_title('FRANCE · 1940',0.05,4.6,62)
    for name,txt,side in [('Paris','FRANCE','left'),('Aachen','GERMANY','right'),('London','BRITAIN','left'),('Brussels','BELGIUM','right'),('Amsterdam','NETHERLANDS','right'),('Turin','ITALY','left')]:
        label(name,txt,0.45,side,115)
    flag('Paris','france',0.5,0.62,4.7); flag('Aachen','germany',0.5,0.62,4.7)
    flag('London','britain',0.5,0.62,4.7); flag('Brussels','belgium',0.5,0.58,4.7)
    flag('Amsterdam','netherlands',0.5,0.58,4.7); flag('Turin','italy',0.5,0.58,4.7)
    film.cam(0.0,0,0,0.30); film.cam(4.7,0,0,0.30)
    film.cue('boom',0.15,0.55)

    # 2 — 10 May: German flags cross into the Low Countries; BEF is already in France and moves north.
    add_title('MAY 10 · GERMAN INVASION',4.85,13.8,44)
    film.add(RegionFill(europe,['Netherlands','Belgium','Luxembourg'],RED,5.0,alpha=0.96))
    move('Aachen','Rotterdam','germany',5.2,2.2,0.72,RED,40,0.06)
    move('Aachen','Brussels','germany',5.6,2.1,0.72,RED,40,-0.04)
    move('Cologne','Luxembourg City','germany',6.1,2.0,0.68,RED,38,0.02)
    move('Arras','Brussels','britain',7.1,2.0,0.68,ALLY,28,0.06)
    move('Lille','Brussels','france',7.5,1.8,0.65,ALLY,28,-0.04)
    label('Brussels','BRUSSELS',8.4,'left',150); label('Rotterdam','ROTTERDAM',9.0,'right',140)
    film.cam(5.0,*P('Brussels'),0.34); film.cam(9.2,*P('Rotterdam'),0.38); film.cam(13.8,*P('Luxembourg City'),0.34)
    film.cue('riser',12.4,0.42,dur=0.9)

    # 3 — Ardennes / Sedan: the flags lead the advance; a few tank and air symbols are secondary.
    add_title('ARDENNES BREAKTHROUGH',14.0,26.8,48)
    label('Ardennes','ARDENNES',14.2,'left',155); label('Sedan','SEDAN · MAY 13',17.0,'right',150)
    move('Aachen','Ardennes','germany',14.25,1.65,0.76,RED,44,0.04)
    move('Ardennes','Sedan','germany',16.0,1.55,0.78,RED,48,-0.04)
    # Luftwaffe aircraft sweep toward Sedan as the crossing is contested.
    film.add(MovingUnit(P('Cologne'),P('Sedan'),16.6,2.1,'plane',RED,0.74))
    film.add(MovingUnit(P('Aachen'),P('Reims'),18.0,2.2,'plane',RED,0.62))
    film.add(BattleBurst(P('Ardennes'),P('Sedan'),18.2,1.35,(238,174,83),6))
    film.add(BattleBurst(P('Cologne'),P('Sedan'),19.0,1.15,(224,190,120),4))
    film.cam(14.0,*P('Ardennes'),0.58); film.cam(18.4,*P('Sedan'),0.70); film.cam(26.8,*P('Sedan'),0.46)
    film.cue('impact',19.8,0.55)

    # 4 — Race to the Channel and the Allied pocket around Dunkirk.
    add_title('RACE TO THE CHANNEL',26.95,38.8,50)
    move('Sedan','Abbeville','germany',27.1,2.7,0.80,RED,48,-0.08)
    move('Abbeville','Dunkirk','germany',30.0,2.3,0.80,RED,48,0.05)
    move('Antwerp','Lille','germany',31.0,2.0,0.72,RED,42,-0.05)
    move('Brussels','Lille','france',28.4,1.8,0.66,ALLY,28,0.04)
    move('Brussels','Dunkirk','britain',30.0,2.7,0.68,ALLY,28,-0.06)
    move('Lille','Dunkirk','belgium',32.0,1.5,0.62,ALLY,26,-0.03)
    # Encirclement ring is centred on the real Dunkirk–Lille–Abbeville pocket.
    cx=(P('Dunkirk')[0]+P('Lille')[0]+P('Abbeville')[0])/3
    cy=(P('Dunkirk')[1]+P('Lille')[1]+P('Abbeville')[1])/3
    film.add(PenMark('ellipse',cx,cy,4100,2600,t_in=34.0,dur=0.8,width=30,rgb=RED,rot=-6))
    label('Dunkirk','DUNKIRK',34.0,'right',160)
    film.cam(27.0,*P('Abbeville'),0.52); film.cam(32.8,*P('Dunkirk'),0.62); film.cam(38.8,*P('Dunkirk'),0.48)
    film.cue('riser',37.5,0.48,dur=1.0)

    # 5 — Operation Dynamo: ships carry Allied troops across the Channel to Britain.
    add_title('DUNKIRK EVACUATION',39.0,49.8,52)
    for dest,st in [('Dover',39.3),('Ramsgate',40.0),('Folkestone',40.7)]:
        end=P(dest)
        film.add(ArrowRoute(dunkirk,end,st,dur=3.3,bend=0.12,width=25,rgb=ALLY,t_out=49.6))
        # A staggered flotilla: several detailed vessels on each evacuation lane.
        for vessel in range(4):
            delay=vessel*0.38
            film.add(MovingUnit(dunkirk,end,st+0.08+delay,3.3,'ship',ALLY,0.82 if vessel==0 else 0.66))
    # RAF/Luftwaffe air action over the Channel; brief tracers stay map-readable.
    film.add(MovingUnit(P('Calais'),P('Dunkirk'),39.7,1.5,'plane',RED,0.70))
    film.add(MovingUnit(P('Dover'),P('Dunkirk'),40.1,1.6,'plane',ALLY,0.66))
    film.add(BattleBurst(P('Calais'),P('Dunkirk'),41.0,1.2,(238,180,98),5))
    # A destroyer escort joins the small-ship evacuation lanes.
    film.add(MovingUnit(dunkirk,P('Dover'),41.2,3.1,'warship',ALLY,0.54))
    film.add(BattleBurst(P('Dover'),P('Dunkirk'),44.1,1.0,(230,194,126),3))
    flag('Dunkirk','britain',39.25,0.60,49.6)
    film.add(Counter(0,3150,390,338000,43.0,dur=1.25,prefix='',suffix='+',caption='ALLIED TROOPS EVACUATED',rgb=INK,t_out=49.6))
    film.cam(39.0,*P('Dunkirk'),0.65)
    mid=((dunkirk[0]+dover[0])/2,(dunkirk[1]+dover[1])/2)
    film.cam(44.0,*mid,0.43); film.cam(49.8,*P('Dunkirk'),0.40)
    film.cue('boom',43.0,0.48)

    # 6 — 5 June: second German offensive pushes south; French flags fall back.
    add_title('JUNE 5 · SECOND OFFENSIVE',49.95,59.8,46)
    move('Abbeville','Paris','germany',50.1,2.2,0.76,RED,42,-0.06)
    move('Reims','Orleans','germany',52.1,2.2,0.72,RED,40,0.05)
    move('Paris','Vichy','france',54.4,2.6,0.64,ALLY,28,0.03)
    label('Paris','PARIS',55.5,'right',150)
    film.cam(50.0,*P('Paris'),0.43); film.cam(54.4,*P('Orleans'),0.43); film.cam(59.8,*P('Paris'),0.42)

    # 7 — Italy enters the war; Paris falls; the Alpine offensive is shown as limited and resisted.
    add_title('ITALY ENTERS THE WAR · JUNE 10',60.0,61.65,42)
    flag('Turin','italy',60.05,0.82,67.9)
    film.add(ArrowRoute(turin,P('Susa'),60.3,dur=1.0,bend=0.04,width=28,rgb=ITALY,t_out=62.0))
    film.add(MovingFlag(turin,P('Susa'),60.38,1.0,'italy',0.72,t_out=62.2))
    add_title('PARIS FALLS · JUNE 14',61.65,63.4,50)
    label('Paris','PARIS · JUNE 14',61.8,'right',150)
    alpine_mid=((turin[0]+menton[0])/2+1100,(turin[1]+menton[1])/2)
    add_title('ITALY ATTACKS THE ALPS · JUNE 21',63.45,65.4,42)
    # Three mountain corridors are attempted; the Italian flags are checked by French positions.
    film.add(ArrowRoute(aosta,P('Col Petit Saint Bernard'),63.6,dur=1.35,bend=0.02,width=42,rgb=ITALY,t_out=66.5))
    film.add(MovingFlag(aosta,P('Col Petit Saint Bernard'),63.7,1.35,'italy',1.18,t_out=67.0))
    film.add(ArrowRoute(susa,modane,63.9,dur=1.2,bend=-0.02,width=42,rgb=ITALY,t_out=66.5))
    film.add(MovingFlag(susa,modane,64.0,1.2,'italy',1.18,t_out=67.0))
    film.add(ArrowRoute(cuneo,briancon,64.2,dur=1.2,bend=0.04,width=42,rgb=ITALY,t_out=66.5))
    film.add(MovingFlag(cuneo,briancon,64.3,1.2,'italy',1.18,t_out=67.0))
    # Coastal advance: Menton was the notable town captured; show only this limited penetration.
    film.add(ArrowRoute(ventimiglia,menton,64.55,dur=0.9,bend=0.02,width=44,rgb=ITALY,t_out=66.5))
    film.add(MovingFlag(ventimiglia,menton,64.65,0.9,'italy',1.22,t_out=67.0))
    flag('Annecy','france',64.0,0.95,67.9); flag('Chambery','france',64.0,0.95,67.9)
    flag('Briancon','france',64.0,0.95,67.9); flag('Nice','france',64.0,0.95,67.9)
    label('Turin','ITALY',64.35,'right',115); label('Chambery','FRANCE',64.35,'left',115)
    label('Bourg-Saint-Maurice','TARENTAISE',65.0,'left',100); label('Modane','MAURIENNE',65.15,'right',100)
    label('Briancon','BRIANÇON',65.25,'left',100); label('Menton','MENTON',65.5,'right',125)
    add_title('MENTON CAPTURED · JUNE 23',65.5,66.3,42)
    add_title('FRANCE SIGNS ARMISTICE · JUNE 22',66.2,68.0,42)
    film.cam(60.0,*P('Turin'),0.48); film.cam(61.6,*P('Paris'),0.55)
    alpine_mid=((P('Chambery')[0]+P('Menton')[0])/2,(P('Chambery')[1]+P('Menton')[1])/2)
    film.cam(63.5,*alpine_mid,0.34); film.cam(66.1,*P('Menton'),0.42); film.cam(68.0,*P('Paris'),0.36)
    film.cue('stamp',66.2,0.5)

    # 8 — Final territorial map after both armistices: German occupied, Vichy administered,
    # and a narrow Italian occupation strip. These overlays are labelled schematic.
    film.add(RegionFill(europe,['France'],RED,68.05,alpha=0.94))
    vichy_pts=[(6.25,46.20),(5.1,46.05),(3.8,45.9),(2.5,45.45),(1.1,44.95),
               (0.0,44.45),(-0.9,43.75),(-1.8,43.0),(8.0,43.0),(8.0,46.2)]
    film.add(PolygonZone(europe,vichy_pts,GOLD,68.45,0.98))
    italy_pts=[(6.72,46.05),(7.12,45.72),(7.38,45.35),(7.50,44.95),(7.62,44.55),
               (7.78,44.10),(7.92,43.72),(7.58,43.58),(7.30,43.86),(7.02,44.22),
               (6.82,44.68),(6.66,45.15),(6.58,45.62)]
    film.add(PolygonZone(europe,italy_pts,ITALY,69.0,0.95))
    add_title('FRANCE DIVIDED · JUNE 25, 1940',68.1,76.54,44)
    label('Paris','GERMAN-OCCUPIED ZONE',69.0,'right',112)
    label('Vichy','VICHY-ADMINISTERED ZONE',69.8,'left',105)
    label('Menton','ITALIAN OCCUPATION',70.5,'right',100)
    flag('Paris','germany',69.2,0.72,76.2); flag('Vichy','france',69.8,0.68,76.2)
    flag('Menton','italy',70.6,0.70,76.2); flag('London','britain',71.0,0.70,76.2)
    add_title('ITALIAN ARMISTICE · JUNE 24',72.0,74.25,42,'bottom')
    add_title('BRITAIN STILL FIGHTING',74.5,76.54,44,'bottom')
    film.cam(68.0,0,0,0.30); film.cam(72.0,0,0,0.30); film.cam(76.54,0,0,0.30)
    film.cue('boom',68.1,0.42)

    # Re-anchor every headline to the live camera, not fixed map coordinates.
    # This keeps typography inside the vertical safe area through every pan/zoom.
    film._build()
    for item,t,size_px,anchor in title_items:
        cx,cy,zoom,_=film.camera(t)
        frame_h=3840.0*(1920.0/1080.0)/zoom
        item.x=cx
        item.y=cy + (-0.335 if anchor=='top' else 0.335)*frame_h
        item.size=size_px*3840.0/(1080.0*zoom)
    return film
