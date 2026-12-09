import struct, json, io, os
from collections import Counter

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

raw_names = [p.decode("cp850", "ignore") for p in E["ITEMNAME.LXT"].split(b"\x00")[:477]]


def forms(n):
    """base.sufijo.plural -> (singular, plural)"""
    p = n.split(".")
    if len(p) >= 3:
        return (p[0] + p[1]).strip(), (p[0] + p[2]).strip()
    if len(p) == 2:
        return p[0].strip(), (p[0] + p[1]).strip()
    return n.strip(), n.strip()


items = []
d = E["ITEMS.DAT"]
for i in range(477):
    icon, flags, slotcat, wgt, price = struct.unpack_from("<5H", d, i * 16)
    b0, b1 = slotcat & 0xFF, slotcat >> 8            # c8 = ranura, c9 = categoria
    ce, cf = struct.unpack_from("<bB", d, i * 16 + 10)
    c10, c11 = struct.unpack_from("<bB", d, i * 16 + 12)
    c12, c13 = struct.unpack_from("<bB", d, i * 16 + 14)
    s, pl = forms(raw_names[i])
    items.append(dict(
        i=i, name=s, plural=pl, raw=raw_names[i],
        icon=icon, flags=flags, slot=b0, cat=b1,
        weight=wgt, price=price, coin=ce, cf=cf,
        c10=c10, tbl=c11, c12=c12, c13=c13,
        words=list(struct.unpack_from("<8H", d, i * 16)),
    ))

print("items:", len(items))
print("\nespadas:")
for it in items:
    if it["name"].lower().startswith("espada"):
        print(f"  {it['i']:3d} {it['name'][:26]:26s} peso={it['weight']:4d} precio={it['price']:5d} moneda={it['coin']:3d} ranura={it['slot']} cat={it['cat']} tbl={it['tbl']} icono={it['icon']}")
print("\nprecio 0:", sum(1 for x in items if x["price"] == 0), "| peso 0:", sum(1 for x in items if x["weight"] == 0))
print("moneda:", Counter(x["coin"] for x in items).most_common(6))
print("ranura:", Counter(x["slot"] for x in items).most_common(10))
print("categoria:", Counter(x["cat"] for x in items).most_common(10))
print("\nmas caros:")
for it in sorted(items, key=lambda x: -x["price"])[:6]:
    print(f"  {it['price']:6d} {it['name'][:30]}")
print("\nmas pesados:")
for it in sorted(items, key=lambda x: -x["weight"])[:6]:
    print(f"  {it['weight']:6d} {it['name'][:30]}")

json.dump(items, io.open(os.path.join(OUT, "items.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("\nescrito items.json")
