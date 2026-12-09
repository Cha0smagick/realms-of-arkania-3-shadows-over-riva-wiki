import struct, os, json
from PIL import Image

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "wiki", "assets", "img", "masks")
os.makedirs(OUT, exist_ok=True)

b = open(ALF, "rb").read()
ft, = struct.unpack_from("<i", b, 0x0A)
nf, = struct.unpack_from("<h", b, 0x0E)
off = ft
E = {}
for _ in range(nf):
    n = b[off:off + 13].split(b"\x00")[0].decode("cp850", "ignore")
    s, = struct.unpack_from("<i", b, off + 14)
    o, = struct.unpack_from("<i", b, off + 24)
    E[n] = b[o + 0x30:o + 0x30 + s]
    off += 28

rows = []
for k in sorted(E):
    if not k.upper().endswith(".MST"):
        continue
    d = E[k]
    w, = struct.unpack_from("<H", d, 8)
    h, = struct.unpack_from("<H", d, 10)
    row = (w + 3) // 4
    data = d[16:]
    im = Image.new("P", (w, h))
    px = im.load()
    counts = {0: 0, 1: 0, 2: 0, 3: 0}
    for y in range(h):
        line = data[y * row:(y + 1) * row]
        for x in range(w):
            v = (line[x // 4] >> ((x % 4) * 2)) & 3
            px[x, y] = v
            counts[v] += 1
    im.putpalette([c for v in (0, 85, 170, 255) for c in (v, v, v)])
    scale = max(1, min(3, 900 // max(w, h)))
    im.resize((w * scale, h * scale), Image.NEAREST).save(
        os.path.join(OUT, k[:-4].lower() + ".png"), optimize=True)
    rows.append(dict(name=k[:-4], w=w, h=h, used=sum(1 for v in counts.values() if v),
                     counts=counts, scale=scale))

json.dump(rows, open(os.path.join(ROOT, "wiki", "_src", "data", "mascaras.json"), "w",
                     encoding="utf-8"), ensure_ascii=False, indent=1)
print("mascaras:", len(rows))
for r in rows:
    print(f"  {r['name']:10s} {r['w']:3d}x{r['h']:3d} valores usados={r['used']} {r['counts']}")
