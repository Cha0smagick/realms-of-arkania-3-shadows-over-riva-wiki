import struct, json, io, os

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
OUT = os.path.dirname(os.path.abspath(__file__))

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

names = [p.decode("cp850", "ignore") for p in E["ITEMNAME.LXT"].split(b"\x00")[:477]]


def singular(n):
    p = n.split(".")
    if len(p) >= 3:
        return (p[0] + p[1]).strip()
    return n.split(".")[0].strip()


rows = []
d = E["ITEMS.DAT"]
for i in range(477):
    r = d[i * 16:(i + 1) * 16]
    w = struct.unpack("<8H", r)
    rows.append(dict(i=i, raw=names[i], name=singular(names[i]), w=list(w)))

print("items:", len(rows))
for r in rows[:14]:
    print(f"{r['i']:3d} {r['name'][:22]:22s} {r['raw'][:26]:26s} {r['w']}")

json.dump(rows, io.open(os.path.join(OUT, "items_raw.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
