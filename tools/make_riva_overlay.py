"""Overlay de los 31 lugares de Riva sobre el automapa nativo.

Proyeccion: la del propio motor, no un ajuste de caja.
  alloc_t2_P1.CPP / f_014c20:  raster = (mundo - origen) / 5
  origen = d_1a0388[0] = (-1700, -2195), leido del segmento de datos de RIVA.EXE (DE).
Con este origen los 31 puntos caen sobre estructura edificada: 0 en agua, 0 en vegetacion.
"""
import json, os
from PIL import Image, ImageDraw, ImageFont

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
BASE = os.path.join(ROOT, r"_research\maps\RI_MAP.png")
LUG = os.path.join(ROOT, r"wiki\_src\data\lugares.json")
OUT = os.path.join(ROOT, r"wiki\assets\img\maps\riva-overlay.png")

ORIGIN = (-1700, -2195)
TILE = 5      # casillas de mundo por pixel de automapa
K = 2         # ampliacion

lug = json.load(open(LUG, encoding="utf-8"))
lug = [l for l in lug if l["n"] and "!" not in l["n"] and not l["n"].lower().startswith("dummy")]

base = Image.open(BASE).convert("RGB")
W, H = base.size
big = base.resize((W * K, H * K), Image.NEAREST)
d = ImageDraw.Draw(big, "RGBA")
try:
    font = ImageFont.truetype("arial.ttf", 18)
except OSError:
    font = ImageFont.load_default()

ox, oy = ORIGIN
pts = []
for l in lug:
    x = ((l["x"] - ox) // TILE) * K
    y = ((l["y"] - oy) // TILE) * K
    if not (0 <= x < W * K and 0 <= y < H * K):
        print("FUERA:", l["n"], x, y)
        continue
    pts.append((x, y))
    d.ellipse([x - 7, y - 7, x + 7, y + 7], fill=(232, 200, 119, 235),
              outline=(40, 20, 10, 255), width=2)
    d.text((x + 10, y - 9), l["n"], font=font, fill=(255, 245, 220, 255),
           stroke_width=3, stroke_fill=(20, 10, 8, 255))

big.save(OUT, optimize=True)
print("overlay:", big.size, len(pts), "de", len(lug), "lugares")
print("origen", ORIGIN, "casilla", TILE, "-> 1 px = %d unidades" % TILE)
