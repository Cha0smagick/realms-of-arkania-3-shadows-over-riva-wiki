import struct, sys
import capstone

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
CBASE = 0x10000
b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]

target = int(sys.argv[1], 16) if len(sys.argv) > 1 else 0x15ECB0
hits = []
for i in range(len(CODE) - 5):
    if CODE[i] == 0xE8:
        rel, = struct.unpack_from("<i", CODE, i + 1)
        dst = CBASE + i + 5 + rel
        if dst == target:
            hits.append(CBASE + i)
print(f"llamadas a {target:#x}: {len(hits)}")
for h in hits[:8]:
    print("  ", hex(h))
