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
    best = []
    for w in range(24, 321):
        last = d[-w:]
        var = max(last) - min(last)
        best.append((var, w))
    best.sort()
    print(f"\n{nm} {len(d)} B  — anchos con la ultima fila mas plana:")
    for var, w in best[:6]:
        print(f"   W={w:3d}  rango de la ultima fila={var:3d}  -> alto si raw = {(len(d))/w:.1f}")
