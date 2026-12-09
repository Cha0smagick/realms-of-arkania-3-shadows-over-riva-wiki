import struct, os
from PIL import Image

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bob")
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

BOB = {k: v for k, v in E.items() if k.upper().endswith(".BOB")}
name = "DHANA.BOB"
d = BOB[name]
N = len(d)


def score(px, w, h):
    """imagen 8-bit: correlacion horizontal. Alto = textura coherente (imagen), bajo = ruido."""
    same = 0
    tot = 0
    for y in range(h):
        row = px[y * w:(y + 1) * w]
        for x in range(1, w):
            tot += 1
            if abs(row[x] - row[x - 1]) <= 2:
                same += 1
    return same / tot if tot else 0


cands = []
for k in range(0, 400):
    rem = N - k
    if rem < 2000:
        break
    for w in range(24, 320):
        if rem % w:
            continue
        h = rem // w
        if not (24 <= h <= 400):
            continue
        px = d[k:k + rem]
        s = score(px, w, h)
        cands.append((s, k, w, h))

cands.sort(reverse=True)
print("candidatos:", len(cands))
for s, k, w, h in cands[:8]:
    print(f"  score={s:.3f}  offset={k:3d}  {w}x{h}")
    im = Image.frombytes("P", (w, h), d[k:k + w * h])
    im.putpalette([i for i in range(256) for _ in range(3)])
    im.resize((w * 3, h * 3), Image.NEAREST).save(os.path.join(OUT, f"{name[:-4]}_k{k}_{w}x{h}.png"))
print("guardados los 8 mejores en", OUT)
