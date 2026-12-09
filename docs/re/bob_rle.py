import struct, os
from collections import Counter

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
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


def rle_len(data, limit=400000):
    """longitud de salida del RLE del motor (0x7F, count, value)"""
    i = 0
    out = 0
    while i < len(data) and out < limit:
        c = data[i]; i += 1
        if c == 0x7F:
            if i + 1 >= len(data):
                break
            cnt = data[i]; val = data[i + 1]; i += 2
            if cnt == 0:
                cnt = 256
            out += cnt
        else:
            out += 1
    return out


for name in ("DHANA.BOB", "BOSPER.BOB", "SINA.BOB", "HEADQUAR.BOB"):
    d = BOB[name]
    print(f"\n{name} {len(d)} B")
    hits = []
    for s in range(0, 400):
        L = rle_len(d[s:])
        if L < 2000 or L > 300000:
            continue
        # factorizacion plausible
        for w in range(24, 320):
            if L % w == 0:
                h = L // w
                if 24 <= h <= 400:
                    hits.append((s, L, w, h))
    # agrupar por longitud
    c = Counter((L) for _, L, _, _ in hits)
    print("  longitudes mas frecuentes:", [(L, n) for L, n in c.most_common(4)])
    for s, L, w, h in hits[:6]:
        print(f"   offset={s:3d} len={L:6d} -> {w}x{h}")
