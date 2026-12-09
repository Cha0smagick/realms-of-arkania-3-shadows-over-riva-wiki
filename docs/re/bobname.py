import struct, re

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
CBASE = 0x10000
b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]

# buscar literales de extension en el segmento de datos (objeto 2)
objs = [struct.unpack_from("<IIIII", b, off + u(0x40) + 24 * i) for i in range(u(0x44))]
o2 = objs[1]
dseg_start = DATA + (o2[3] - 1) * ps
dseg = b[dseg_start:dseg_start + o2[0]]

for pat in (b".BOB", b"BOB", b"BOB\x00"):
    idx = [m.start() for m in re.finditer(re.escape(pat), dseg)]
    print(f"{pat!r}: {len(idx)} en datos, offsets {idx[:6]}")
    for i in idx[:3]:
        lin = o2[1] + i
        print(f"   lin {lin:#x} contexto:", dseg[max(0, i - 24):i + 24])
