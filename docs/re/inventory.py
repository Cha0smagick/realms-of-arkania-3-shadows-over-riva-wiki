import struct, json, os
from collections import Counter

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows on riva\wiki\_src\data"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data"

b = open(ALF, "rb").read()
ft, = struct.unpack_from("<i", b, 0x0A)
nf, = struct.unpack_from("<h", b, 0x0E)
off = ft
rows = []
for _ in range(nf):
    n = b[off:off + 13].split(b"\x00")[0].decode("cp850", "ignore")
    s, = struct.unpack_from("<i", b, off + 14)
    o, = struct.unpack_from("<i", b, off + 24)
    d = b[o + 0x30:o + 0x30 + min(s, 16)]
    magic = d[:4].decode("latin1", "ignore").strip("\x00 ")
    rows.append(dict(name=n, size=s, ext=n.rsplit(".", 1)[-1].upper() if "." in n else "", magic=magic))
    off += 28

by_ext = Counter(r["ext"] for r in rows)
print("entradas:", len(rows))
print("extensiones:", len(by_ext))
for e, c in by_ext.most_common(30):
    total = sum(r["size"] for r in rows if r["ext"] == e)
    print(f"  {e:6s} {c:4d}  {total/1048576:7.1f} MB")

json.dump(rows, open(os.path.join(OUT, "inventario.json"), "w", encoding="utf-8"), ensure_ascii=False)
print("escrito inventario.json")
