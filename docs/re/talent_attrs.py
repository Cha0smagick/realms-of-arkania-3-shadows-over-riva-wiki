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

N = 24
SIZE = N * 3
cands = []
for i in range(len(CODE) - SIZE):
    blk = CODE[i:i + SIZE]
    if all(1 <= x <= 7 for x in blk):
        # descartar degenerados: todas iguales o casi
        distinct = len(set(blk))
        if distinct >= 4:
            cands.append((CBASE + i, blk))

print("candidatos:", len(cands))
for addr, blk in cands[:10]:
    trips = [tuple(blk[k:k + 3]) for k in range(0, SIZE, 3)]
    print(f"\n{addr:#08x}")
    print("  ", " ".join("".join(str(v) for v in t) for t in trips))
