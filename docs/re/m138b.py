import struct, json, os, io, re, hashlib, bisect

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "_research")
SRC = os.path.join(ROOT, r"_research\riva-src\Quelle\cpp")
P = {
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE",
    "EN": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE.en",
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE",
}

rx = re.compile(r"Code 0x([0-9a-fA-F]{6})-0x([0-9a-fA-F]{6})")
mods = {}
for fn in os.listdir(SRC):
    if not fn.upper().endswith(".CPP"):
        continue
    head = open(os.path.join(SRC, fn), encoding="utf-8", errors="ignore").read(2500)
    m = rx.search(head)
    if m:
        a, b = int(m.group(1), 16), int(m.group(2), 16)
        name = fn.rsplit("_P", 1)[0]
        cur = mods.get(name)
        mods[name] = (min(a, cur[0]) if cur else a, max(b, cur[1]) if cur else b)
MODS = sorted((a, b, n) for n, (a, b) in mods.items())


def unit(lin):
    for a, b, n in MODS:
        if a <= lin < b:
            return n
    return "(sin mapa)"


def load(p):
    b = open(p, "rb").read()
    off = b.find(b"LE\x00\x00")
    u = lambda o: struct.unpack_from("<I", b, off + o)[0]
    pages, ps, last = u(0x14), u(0x28), u(0x2C)
    img = pages * ps - ((ps - last) if last else 0)
    return dict(b=b, le=off, pages=pages, ps=ps, last=last, img=img, size=len(b),
                eip=u(0x1C), esp=u(0x24), data=len(b) - img, md5=hashlib.md5(b).hexdigest())


L = {k: load(p) for k, p in P.items()}
DE, EN, ES = L["DE"], L["EN"], L["ES"]
CODE0 = DE["data"]
CODE1 = DE["data"] + DE["img"]
CBASE = 0x10000


def lin(fo):
    return CBASE + (fo - CODE0)


# ---- anclas: ventana unica de 32 B cada 512 B ----
def anchors(dst, label, step=512, W=32):
    out, a = [], CODE0
    while a + W <= CODE1:
        w = DE["b"][a:a + W]
        pos = dst["b"].find(w)
        if pos >= 0 and dst["b"].find(w, pos + 1) < 0:
            out.append((a, pos))
        a += step
    out.sort()
    mono = []
    last = -1
    for a, b in out:
        if b > last:
            mono.append((a, b))
            last = b
    print(f"anclas DE->{label}: {len(mono)} unicas y monotonicas de {len(out)} encontradas")
    return mono


A_EN = anchors(EN, "EN")
A_ES = anchors(ES, "ES")


def mapper(A):
    xs = [a for a, b in A]
    ds = [b - a for a, b in A]

    def m(fo):
        i = bisect.bisect_right(xs, fo) - 1
        if i < 0:
            return None, None
        if xs[i] + 65536 < fo:      # ancla demasiado lejos: no fiable
            return None, None
        return fo + ds[i], ds[i]
    return m


M_EN, M_ES = mapper(A_EN), mapper(A_ES)

# ---- comparacion alineada por intervalos de ancla ----
def aligned(src, mp, label):
    total = same = 0
    reg = []
    for i, (a, b) in enumerate(src):
        a_end = src[i + 1][0] if i + 1 < len(src) else CODE1
        ln = a_end - a
        if ln <= 0 or ln > 200000:
            continue
        dst_off = b
        if a_end - a > 0:
            pass
        x = DE["b"][a:a_end]
        y = dst_off and P["DE"] and L[label]["b"][dst_off:dst_off + ln]
        if y is None or len(y) < ln:
            continue
        eq = sum(1 for k in range(ln) if x[k] == y[k])
        total += ln
        same += eq
        reg.append((a, ln, eq, ln - eq))
    print(f"== alineado DE->{label}: {same}/{total} B iguales ({100.0*same/total:.1f}%) en {len(reg)} intervalos")
    return reg, same, total


with open(os.path.join(OUT, "crossver2.json"), encoding="utf-8") as f:
    cv = json.load(f)

# reutilizamos las anclas y recomputamos alineamiento leyendo los binarios
def aligned2(dst, A, label):
    total = same = 0
    reg = []
    for i, (a, b) in enumerate(A):
        a_end = A[i + 1][0] if i + 1 < len(A) else CODE1
        ln = a_end - a
        d = b - a
        y = dst["b"][a + d:a + d + ln]
        x = DE["b"][a:a_end]
        if len(y) < ln:
            ln = len(y)
        eq = sum(1 for k in range(ln) if x[k] == y[k])
        total += ln
        same += eq
        reg.append((a, ln, eq))
    print(f"== alineado DE->{label}: {same}/{total} B iguales ({100.0*same/total:.1f}%)")
    return reg


reg_en = aligned2(EN, A_EN, "EN")
reg_es = aligned2(ES, A_ES, "ES")

print("\nIntervalos peor alineados DE->EN (posible reescritura):")
for a, ln, eq in sorted(reg_en, key=lambda r: (r[2] / r[1] if r[1] else 1))[:10]:
    print(f"   lin {lin(a):#08x} {ln:6d} B  iguales {100.0*eq/ln:5.1f}%  {unit(lin(a))}")
print("\nIntervalos peor alineados DE->ES:")
for a, ln, eq in sorted(reg_es, key=lambda r: (r[2] / r[1] if r[1] else 1))[:10]:
    print(f"   lin {lin(a):#08x} {ln:6d} B  iguales {100.0*eq/ln:5.1f}%  {unit(lin(a))}")

# ---- sitios de fix, localizados por mapa ----
runs_json = json.load(open(os.path.join(OUT, "runs.json")))
report = {}
for pname, blobs in runs_json.items():
    rows = []
    for (a0, a1) in blobs:
        ln = a1 - a0
        orig = DE["b"][a0:a1]
        row = dict(file=a0, lin=lin(a0), len=ln, unit=unit(lin(a0)))
        for tag, dst, mp in (("en", EN, M_EN), ("es", ES, M_ES)):
            fo, d = mp(a0)
            if fo is None:
                row[tag] = "sin-mapa"
            elif dst["b"][fo:fo + ln] == orig:
                row[tag] = "identico"
            else:
                row[tag] = "distinto"
        rows.append(row)
    report[pname] = rows
    n = len(rows)
    print(f"\n== {pname}: {n} tramos")
    for tag, lab in (("en", "EN"), ("es", "ES")):
        c = {}
        for r in rows:
            c[r[tag]] = c.get(r[tag], 0) + 1
        print("   " + lab + ": " + " · ".join(f"{k} {v} ({100.0*v/n:.0f}%)" for k, v in sorted(c.items())))

agg = {}
for r in report["RIVA_FIX_WICHTIG.ndp"]:
    d = agg.setdefault(r["unit"], dict(n=0, en=0, es=0))
    d["n"] += 1
    d["en"] += r["en"] == "identico"
    d["es"] += r["es"] == "identico"
print("\n== Tramos WICHTIG por modulo (con mapa):")
for k, d in sorted(agg.items(), key=lambda kv: -kv[1]["n"])[:18]:
    print(f"   {d['n']:3d}  EN id {d['en']:3d}  ES id {d['es']:3d}  {k}")

json.dump(dict(
    layout={k: {kk: vv for kk, vv in v.items() if kk != "b"} for k, v in L.items()},
    modules=[[a, b, n] for a, b, n in MODS],
    anchors=dict(en=A_EN, es=A_ES),
    aligned=dict(en=[[lin(a), ln, eq] for a, ln, eq in reg_en],
                 es=[[lin(a), ln, eq] for a, ln, eq in reg_es]),
    fix=report,
), io.open(os.path.join(OUT, "m13.json"), "w", encoding="utf-8"))
print("\nescrito m13.json")
