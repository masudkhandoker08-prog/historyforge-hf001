#!/usr/bin/env python3
"""Build real Esri World Street Map raster map plates centered on Newnan, Georgia."""
import math, time
from io import BytesIO
from pathlib import Path
import requests
from PIL import Image

LAT, LON = 33.3807, -84.7997
ZOOMS = [2, 4, 6, 8, 11, 14]
OUT = Path("public/mapzoom")
OUT.mkdir(parents=True, exist_ok=True)
session = requests.Session()
session.headers.update({"User-Agent": "HistoryForgeRoom117/1.0 (documentary video; map tile attribution displayed)"})

def tile_xy(lat, lon, z):
    n = 2 ** z
    lat = max(min(lat, 85.05112878), -85.05112878)
    x = (lon + 180.0) / 360.0 * n
    r = math.radians(lat)
    y = (1.0 - math.asinh(math.tan(r)) / math.pi) / 2.0 * n
    return x, y

for z in ZOOMS:
    cx, cy = tile_xy(LAT, LON, z)
    ix, iy = int(cx), int(cy)
    canvas = Image.new("RGB", (4 * 256, 7 * 256), "#e7e5df")
    for row, ty in enumerate(range(iy - 3, iy + 4)):
        if ty < 0 or ty >= 2 ** z:
            continue
        for col, tx in enumerate(range(ix - 2, ix + 2)):
            tx_wrapped = tx % (2 ** z)
            url = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{ty}/{tx_wrapped}"
            response = session.get(url, timeout=35)
            response.raise_for_status()
            tile = Image.open(BytesIO(response.content)).convert("RGB")
            if tile.size != (256, 256):
                raise RuntimeError(f"Unexpected tile size {tile.size}: {url}")
            canvas.paste(tile, (col * 256, row * 256))
            time.sleep(0.08)
    px = (cx - (ix - 2)) * 256
    py = (cy - (iy - 3)) * 256
    left, top = round(px - 504), round(py - 896)
    plate = canvas.crop((left, top, left + 1008, top + 1792))
    plate = plate.resize((1080, 1920), Image.Resampling.LANCZOS)
    plate.save(OUT / f"map-z{z}.jpg", quality=92, optimize=True)
    print(f"Created {OUT / f'map-z{z}.jpg'}")
