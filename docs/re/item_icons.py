import sys, os, struct, json, io
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from extract_nvf import decode_nvf
from pp20 import E

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "items_icons")
os.makedirs(OUT, exist_ok=True)

d = E["ITEMS.NVF"]
t, imgs = decode_nvf(d)
print("ITEMS.NVF tipo", t, "imagenes", len(imgs))
from collections import Counter
print("tamanos:", Counter(im.size for im in imgs).most_common(8))

items = json.load(io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "items.json"), encoding="utf-8"))
ids = [x["icon"] for x in items]
print("iconos referenciados:", len(set(ids)), "rango", min(ids), max(ids))

for i, im in enumerate(imgs):
    im.save(os.path.join(OUT, f"icon_{i:03d}.png"))
print("guardados", len(imgs))
