import struct, json, os, io, re, bisect

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "_research")
FIXH = os.path.join(ROOT, r"_research\riva-src\Quelle\inc\R_FIX.H")
P = {
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE",
    "EN": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE.en",
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE",
}


def load(p):
    b = open(p, "rb").read()
    off = b.find(b"LE\x00\x00")
    u = lambda o: struct.unpack_from("<I", b, off + o)[0]
    pages, ps, last = u(0x14), u(0x28), u(0x2C)
    img = pages * ps - ((ps - last) if last else 0)
    return dict(b=b, data=len(b) - img, img=img, ps=ps, pages=pages)


L = {k: load(p) for k, p in P.items()}
DE, EN, ES = L["DE"], L["EN"], L["ES"]
CODE0 = DE["data"]
CODE1 = DE["data"] + DE["img"]
CBASE = 0x10000


def anchors(dst, step=512, W=32):
    out, a = [], CODE0
    while a + W <= CODE1:
        w = DE["b"][a:a + W]
        pos = dst["b"].find(w)
        if pos >= 0 and dst["b"].find(w, pos + 1) < 0:
            out.append((a, pos))
        a += step
    out.sort()
    mono, last = [], -1
    for a, b in out:
        if b > last:
            mono.append((a, b))
            last = b
    return mono


def mapper(A):
    xs = [a for a, b in A]
    ds = [b - a for a, b in A]

    def m(fo):
        i = bisect.bisect_right(xs, fo) - 1
        if i < 0 or xs[i] + 65536 < fo:
            return None
        return fo + ds[i]
    return m


M = {"EN": mapper(anchors(EN)), "ES": mapper(anchors(ES))}

# ---- extraer los 52 fixes de R_FIX.H ----
txt = open(FIXH, encoding="utf-8", errors="ignore").read()
blocks = re.findall(r"/\*\s*(R0\d\d):(.*?)\*/", txt, re.S)
fixes = []
for rid, body in blocks:
    b = " ".join(body.split())
    addrs = re.findall(r"f_([0-9a-fA-F]{6})", b)
    mods = re.findall(r"\b([a-z0-9_]+(?:_t\d[a-z0-9_]*)?)\s*/", b)
    fixes.append(dict(id=rid, text=b, funcs=addrs, mod=mods[0] if mods else ""))
print(f"fixes extraidos: {len(fixes)}")

rows = []
for fx in fixes:
    if not fx["funcs"]:
        fx["verdict"] = {"EN": "sin-funcion", "ES": "sin-funcion"}
        rows.append(fx)
        continue
    addr = int(fx["funcs"][0], 16)
    fo = CODE0 + (addr - CBASE)
    if not (CODE0 <= fo < CODE1):
        fx["verdict"] = {"EN": "fuera-de-codigo", "ES": "fuera-de-codigo"}
        rows.append(fx)
        continue
    win = DE["b"][fo:fo + 128]
    res = {}
    for tag in ("EN", "ES"):
        g = M[tag](fo)
        if g is None:
            res[tag] = "sin-mapa"
            continue
        other = L[tag]["b"][g:g + len(win)]
        if len(other) < len(win):
            res[tag] = "truncado"
            continue
        eq = sum(1 for i in range(len(win)) if win[i] == other[i])
        res[tag] = f"{100.0*eq/len(win):.0f}%"
    fx["verdict"] = res
    rows.append(fx)

cnt = {"EN": {}, "ES": {}}
for fx in rows:
    for tag in ("EN", "ES"):
        v = fx["verdict"][tag]
        key = "identico" if v == "100%" else ("casi" if v.endswith("%") and int(v[:-1]) >= 90 else v)
        cnt[tag][key] = cnt[tag].get(key, 0) + 1
for tag in ("EN", "ES"):
    print(tag, cnt[tag])

print("\nid   mod                          EN    ES   funcs")
for fx in rows:
    print(f"{fx['id']}  {fx['mod'][:26]:26s} {fx['verdict']['EN']:>6s} {fx['verdict']['ES']:>6s}  "
          f"{','.join(fx['funcs'][:3])}")

json.dump(rows, io.open(os.path.join(OUT, "fix_versions.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("\nescrito fix_versions.json")
