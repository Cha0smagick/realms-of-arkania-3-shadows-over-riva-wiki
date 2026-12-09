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
for k in sorted(E):
    if not k.upper().endswith(".MST"):
        continue
    d = E[k]
    if len(d) < 16:
        continue
    magic = d[:4]
    a, = struct.unpack_from("<H", d, 4)
    c, = struct.unpack_from("<H", d, 6)
    w, = struct.unpack_from("<H", d, 8)
    h, = struct.unpack_from("<H", d, 10)
    sz, = struct.unpack_from("<I", d, 12)
    calc = (w * h + 3) // 4
    good = (sz == calc) and (len(d) == 16 + sz)
    ok += good
    print(f"{k:14s} {magic!r} v={a} hdr={c} {w}x{h} size={sz} calc={calc} {'OK' if good else 'NO'}")
print("coinciden:", ok)
