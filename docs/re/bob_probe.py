import os, struct, io
from collections import Counter

D = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\bob"
files = sorted(os.listdir(D))

print("primeros 24 bytes de 6 ficheros:")
for f in files[:6]:
    d = open(os.path.join(D, f), "rb").read(24)
    print(f"{f:12s} " + " ".join(f"{x:02x}" for x in d))

print("\ninterpretacion de campos, 90 ficheros:")
c03, c04, c05, c06, c07 = Counter(), Counter(), Counter(), Counter(), Counter()
w16, w18 = Counter(), Counter()
for f in files:
    d = open(os.path.join(D, f), "rb").read(0x20)
    c03[d[3]] += 1; c04[d[4]] += 1; c05[d[5]] += 1; c06[d[6]] += 1; c07[d[7]] += 1
    w16[struct.unpack_from("<H", d, 0x10)[0]] += 1
    w18[struct.unpack_from("<H", d, 0x12)[0]] += 1
for name, c in (("b3", c03), ("b4", c04), ("b5", c05), ("b6", c06), ("b7", c07)):
    print(f"  {name}: {dict(list(c.most_common(6)))}")
print("  u16@0x10:", dict(list(w16.most_common(8))))
print("  u16@0x12:", dict(list(w18.most_common(8))))

# correlacion del byte 0x06 con el tamaño
print("\nfichero, size, b6, size/b6:")
for f in files[:8]:
    d = open(os.path.join(D, f), "rb").read()
    b6 = d[6]
    print(f"  {f:12s} {len(d):6d}  {b6:3d}  {len(d)/max(1,b6):8.1f}")

# buscar pies de LZ (u32 BE con size plausible) en un fichero
f = files[0]
d = open(os.path.join(D, f), "rb").read()
print("\nposibles finales LZ en", f, len(d), "B")
hits = []
for off in range(0, len(d) - 4, 2):
    v = struct.unpack_from(">I", d, off)[0]
    size, skip = v >> 8, v & 0xFF
    if 100 < size <= 8192 and skip < 40:
        hits.append((off, size, skip))
print("  candidatos:", len(hits), hits[:10])
