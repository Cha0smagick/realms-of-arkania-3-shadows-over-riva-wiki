import re, json, os

P = {
    "es": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF",
    "de": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\DATA\RIVA.ALF",
}
ANCHOR = {"es": b"Acrobacia", "de": b"Akrobatik"}
OUT = os.path.dirname(os.path.abspath(__file__))


def rows(lang):
    b = open(P[lang], "rb").read()
    i = b.find(ANCHOR[lang])
    start = b.rfind(b"\x00", 0, i) + 1
    out = []
    for line in b[start:start + 1200].split(b"\x00")[:9]:
        txt = line.decode("cp850", errors="ignore")
        if "%2d" not in txt:
            break
        names = []
        for part in txt.split("%2d"):
            m = re.match(r"^\s*(.+?):\s*$", part)
            if m:
                names.append(m.group(1).strip())
        out.append(names)
    # dos talentos de naturaleza van aparte, en las dos últimas lineas del bloque
    tail = b[start:start + 1200].decode("cp850", errors="ignore")
    out.append([])
    return out, tail


es_rows, es_tail = rows("es")
de_rows, de_tail = rows("de")

talents = []
for k, (e, d) in enumerate(zip(es_rows, de_rows)):
    for col in range(3):
        en = e[col] if col < len(e) else None
        dn = d[col] if col < len(d) else None
        if en and dn:
            talents.append(dict(es=en, de=dn, group=["body", "social", "nature"][col]))

for extra_es, extra_de in (("Sentido del peligro", "Gefahrensinn"), ("Agudeza sentidos", "Sinnesschärfe")):
    talents.append(dict(es=extra_es, de=extra_de, group="nature"))

print("talentos:", len(talents))
from collections import Counter
print(Counter(t["group"] for t in talents))
for t in talents:
    print(f"  [{t['group']:6s}] {t['es']:22s} | {t['de']}")

json.dump(talents, open(os.path.join(OUT, "talentos.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("escrito talentos.json")
