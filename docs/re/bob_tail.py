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

for nm in ("DHANA.BOB", "BOSPER.BOB", "SINA.BOB", "HEADQUAR.BOB"):
    d = E[nm]
    tail = d[-768:]
    print(f"{nm:13s} {len(d):6d}  min={min(tail):3d} max={max(tail):3d} todos<64={max(tail) < 64}  fin={d[-16:].hex(' ')}")
