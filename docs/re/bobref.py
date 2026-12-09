import struct

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
CBASE = 0x10000
b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]

TARGET = 0x1B6444
needle = struct.pack("<I", TARGET)
hits = []
i = 0
while True:
    i = CODE.find(needle, i)
    if i < 0:
        break
    hits.append(CBASE + i)
    i += 1
print(f"referencias al literal 'BOB' ({TARGET:#x}): {len(hits)}")
for h in hits[:10]:
    print("  ", hex(h), " (instruccion en", hex(h - 1), ")")
