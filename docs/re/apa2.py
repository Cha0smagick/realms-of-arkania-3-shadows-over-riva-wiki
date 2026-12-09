import struct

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

ok = 0
total = 0
for k in sorted(E):
    if not k.upper().endswith(".APA"):
        continue
    d = E[k]
    total += 1
    w, = struct.unpack_from("<H", d, 8)
    h, = struct.unpack_from("<H", d, 10)
    n, = struct.unpack_from("<H", d, 12)
    good = (len(d) == 14 + n * h * 2) and w == 6 and h == 6
    ok += good
    print(f"{k:14s} {w}x{h} parches={n:3d} esperado={14 + n*h*2:4d} real={len(d):4d} {'OK' if good else 'NO'}")

print("coinciden:", ok, "de", total)
