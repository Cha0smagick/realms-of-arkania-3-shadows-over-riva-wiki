import json, os, re
from PIL import Image, ImageDraw

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
MAP = os.path.join(ROOT, r"_research\maps\RI_MAP.png")
OUT = os.path.join(ROOT, "wiki", "assets", "img", "places")
os.makedirs(OUT, exist_ok=True)

ORIGIN = (-1700, -2195)
TILE = 5
lug = json.load(open(os.path.join(ROOT, "wiki", "_src", "data", "lugares.json"), encoding="utf-8"))
lug = [l for l in lug if l["n"] and "!" not in l["n"] and not l["n"].lower().startswith("dummy")]

base = Image.open(MAP).convert("RGB")
W, H = base.size


def slug(s):
    s = s.lower()
    for a, b in (("á", "a"), ("é", "e"), ("í", "i"), ("ó", "o"), ("ú", "u"), ("ñ", "n"), ("ü", "u")):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


seen = {}
rows = []
for l in lug:
    s = slug(l["n"])
    seen[s] = seen.get(s, 0) + 1
    if seen[s] > 1:
        s = f"{s}-{seen[s]}"
    x = (l["x"] - ORIGIN[0]) // TILE
    y = (l["y"] - ORIGIN[1]) // TILE
    cw, ch = 220, 150
    left = max(0, min(W - cw, x - cw // 2))
    top = max(0, min(H - ch, y - ch // 2))
    crop = base.crop((left, top, left + cw, top + ch)).resize((cw * 2, ch * 2), Image.LANCZOS)
    d = ImageDraw.Draw(crop)
    cx, cy = (x - left) * 2, (y - top) * 2
    d.ellipse([cx - 9, cy - 9, cx + 9, cy + 9], outline=(232, 200, 119), width=3)
    d.line([(cx - 22, cy), (cx - 11, cy)], fill=(232, 200, 119), width=2)
    d.line([(cx + 11, cy), (cx + 22, cy)], fill=(232, 200, 119), width=2)
    d.line([(cx, cy - 22), (cx, cy - 11)], fill=(232, 200, 119), width=2)
    d.line([(cx, cy + 11), (cx, cy + 22)], fill=(232, 200, 119), width=2)
    p = os.path.join(OUT, s + ".jpg")
    crop.save(p, quality=82, optimize=True)
    rows.append(dict(name=l["n"], slug=s, x=l["x"], y=l["y"]))

json.dump(rows, open(os.path.join(ROOT, "wiki", "_src", "data", "lugares_slugs.json"), "w",
                     encoding="utf-8"), ensure_ascii=False, indent=1)
print("lugares:", len(rows), "recortes en", OUT)
