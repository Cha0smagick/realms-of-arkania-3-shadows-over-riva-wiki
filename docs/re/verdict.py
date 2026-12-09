import json, io, os, re
from collections import Counter, defaultdict

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "_research")
FIXH = os.path.join(ROOT, r"_research\riva-src\Quelle\inc\R_FIX.H")

rows = json.load(io.open(os.path.join(OUT, "funcsample.json"), encoding="utf-8"))
rows = [r for r in rows if r.get("en") is not None]
print("funciones comparadas:", len(rows))


def cls(v):
    if v is None:
        return "sin-datos"
    if v >= 0.95:
        return "identica"
    if v >= 0.7:
        return "parecida"
    return "distinta"


for tag, lab in (("en", "EN"), ("es", "ES")):
    c = Counter(cls(r[tag]) for r in rows)
    n = len(rows)
    print(f"\n== {lab}: " + " · ".join(f"{k} {v} ({100.0*v/n:.1f}%)" for k, v in sorted(c.items())))

# peores modulos en ES
agg = defaultdict(lambda: [0, 0, 0])
for r in rows:
    a = agg[r["unit"]]
    a[0] += 1
    a[1] += cls(r["en"]) != "identica"
    a[2] += cls(r["es"]) != "identica"
print("\n== modulos con mas funciones no identicas (>=15 funcs, orden ES)")
for k, v in sorted(agg.items(), key=lambda kv: -kv[1][2])[:16]:
    if v[0] >= 15:
        print(f"   {v[0]:4d} funcs   EN {v[1]:4d}   ES {v[2]:4d}   {k}")

# ---- 52 fixes ----
txt = open(FIXH, encoding="utf-8", errors="ignore").read()
blocks = re.findall(r"/\*\s*(R0\d\d):(.*?)\*/", txt, re.S)
fixes = []
for rid, body in blocks:
    b = " ".join(body.split())
    addrs = [int(x, 16) for x in re.findall(r"f_([0-9a-fA-F]{6})", b)]
    mods = re.findall(r"\b([a-z0-9_]+(?:_t\d[a-z0-9_]*)?)\s*/", b)
    pick = None
    for a in addrs:
        for r in rows:
            if a <= r["lin"] < a + 512:
                if pick is None or r["lin"] < pick["lin"]:
                    pick = r
        if pick:
            break
    if pick is None:
        fixes.append(dict(id=rid, mod=mods[0] if mods else "", func=None,
                          en=None, es=None, v_en="sin-funcion", v_es="sin-funcion"))
    else:
        fixes.append(dict(id=rid, mod=mods[0] if mods else pick["unit"], func=pick["lin"],
                          en=pick["en"], es=pick["es"],
                          v_en=cls(pick["en"]), v_es=cls(pick["es"])))

for tag, lab in (("v_en", "EN"), ("v_es", "ES")):
    c = Counter(f[tag] for f in fixes)
    print(f"\n== 52 fixes en {lab}: " + " · ".join(f"{k} {v}" for k, v in sorted(c.items())))

print("\nid    modulo                     EN     ES")
for f in fixes:
    print(f"{f['id']}  {(f['mod'] or '?')[:24]:24s} {str(f['en']):>5s} {str(f['es']):>5s}  {f['v_en'][:4]}/{f['v_es'][:4]}")

json.dump(dict(functions=rows, fixes=fixes), io.open(os.path.join(OUT, "funcverdict.json"), "w", encoding="utf-8"))
print("\nescrito funcverdict.json")
