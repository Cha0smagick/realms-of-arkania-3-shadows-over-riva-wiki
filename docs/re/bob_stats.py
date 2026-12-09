import struct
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
print("BOB:", len(BOB))

pairs = Counter()
heads = Counter()
for k, d in BOB.items():
    N = len(d)
    for head in range(0, 600):
        rem = N - head
        if rem < 1024:
            break
        for w in range(32, 257):
            if rem % w:
                continue
            h = rem // w
            if 32 <= h <= 320 and 0.4 <= w / h <= 2.0:
                pairs[(w, h)] += 1
                heads[head] += 1

print("\ngeometrias mas repetidas entre los 90 ficheros:")
for (w, h), n in pairs.most_common(8):
    print(f"   {w}x{h}: {n} ficheros")
print("\ncabeceras mas repetidas:")
for head, n in heads.most_common(8):
    print(f"   {head} bytes: {n}")
