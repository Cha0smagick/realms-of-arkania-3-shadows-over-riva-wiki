import struct, json
from PIL import Image

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
MAP = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\maps\RI_MAP.png"
LUG = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data\lugares.json"

b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
data = len(b) - img
o2 = struct.unpack_from("<IIIII", b, off + u(0x40) + 24)
TBL = data + (o2[3] - 1) * ps + (0x1A0388 - o2[1])
tab = [struct.unpack_from("<ii", b, TBL + 8 * i) for i in range(40)]

im = Image.open(MAP).convert("RGB")
W, H = im.size
pix = im.load()
lug = json.load(open(LUG, encoding="utf-8"))
lug = [l for l in lug if l["n"] and "!" not in l["n"] and not l["n"].lower().startswith("dummy")]


def kind(x, y):
    if not (0 <= x < W and 0 <= y < H):
        return "fuera"
    rs = gs = bs = n = 0
    for dy in range(-4, 5, 2):
        for dx in range(-4, 5, 2):
            xx, yy = x + dx, y + dy
            if 0 <= xx < W and 0 <= yy < H:
                r, g, bl = pix[xx, yy]
                rs += r; gs += g; bs += bl; n += 1
    r, g, bl = rs / n, gs / n, bs / n
    if bl > 110 and bl > r + 40 and bl > g + 20:
        return "agua"
    if g > r + 18 and g > bl + 18:
        return "vegetacion"
    return "estructura"


res = []
for i, (ox, oy) in enumerate(tab):
    pts = [((l["x"] - ox) // 5, (l["y"] - oy) // 5) for l in lug]
    kinds = [kind(x, y) for x, y in pts]
    res.append((kinds.count("estructura"), i, ox, oy,
                kinds.count("agua"), kinds.count("vegetacion"), kinds.count("fuera")))
res.sort(reverse=True)
print("idx  origen        estructura agua veg fuera")
for sc, i, ox, oy, wa, ve, fu in res[:8]:
    print(f"{i:3d} {ox:6d}{oy:7d}   {sc:3d}      {wa:3d} {ve:3d} {fu:3d}")

best = res[0][1]
ox, oy = tab[best]
print("\nmejor idx", best, "origen", ox, oy)
for l in lug:
    x, y = (l["x"] - ox) // 5, (l["y"] - oy) // 5
    print(f"  {l['n'][:38]:38s} ({x:4d},{y:4d}) {kind(x,y)}")
