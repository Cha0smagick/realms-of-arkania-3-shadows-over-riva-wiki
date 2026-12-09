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

for nm in ("DHANA.BOB", "BOSPER.BOB", "SINA.BOB", "HEADQUAR.BOB"):
    d = E[nm]
    N = len(d)
    cands = []
    for w in range(32, 321):
        if max(d[-w:]) - min(d[-w:]) > 2:
            continue
        for k in range(0, 1025):
            rem = N - k
            if rem % w:
                continue
            h = rem // w
            if not (32 <= h <= 400):
                continue
            first = d[k:k + w]
            flat = max(first) - min(first) <= 8
            cands.append((0 if flat else 1, w, h, k))
    cands.sort()
    print(f"\n{nm} {N} B  candidatos con ultima fila plana: {len(cands)}")
    for bad, w, h, k in cands[:6]:
        print(f"   {w}x{h}  header={k:4d}  primera fila plana={bad == 0}")
    if cands:
        bad, w, h, k = cands[0]
        im = Image.frombytes("P", (w, h), d[k:k + w * h])
        im.putpalette([i for i in range(256) for _ in range(3)])
        im.resize((w * 3, h * 3), Image.NEAREST).save(os.path.join(OUT, f"{nm[:-4]}_best_{w}x{h}.png"))
