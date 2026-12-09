import struct, os, re, bisect, json, io, sys, difflib, random
from collections import Counter, defaultdict
import capstone

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
SRC = os.path.join(ROOT, r"_research\riva-src\Quelle\cpp")
OUT = os.path.join(ROOT, "_research")
P = {
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE",
    "EN": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE.en",
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE",
}
CBASE = 0x10000


def load(p):
    b = open(p, "rb").read()
    off = b.find(b"LE\x00\x00")
    u = lambda o: struct.unpack_from("<I", b, off + o)[0]
    pages, ps, last = u(0x14), u(0x28), u(0x2C)
    img = pages * ps - ((ps - last) if last else 0)
    return dict(b=b, data=len(b) - img, img=img)


L = {k: load(p) for k, p in P.items()}
DE, EN, ES = L["DE"], L["EN"], L["ES"]
C0, C1 = DE["data"], DE["data"] + DE["img"]

md = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
md.detail = True
md.skipdata = True

REG = {}


def shape(ins):
    """opcode skeleton: mnemonic + operand kinds, sin valores ni desplazamientos"""
    parts = []
    for op in ins.operands:
        t = op.type
        if t == capstone.x86.X86_OP_REG:
            parts.append("r")
        elif t == capstone.x86.X86_OP_IMM:
            parts.append("i")
        elif t == capstone.x86.X86_OP_MEM:
            m = op.mem
            if m.base == 0 and m.index == 0:
                parts.append("mabs")
            else:
                parts.append("m")
        elif t == capstone.x86.X86_OP_FP:
            parts.append("fp")
        else:
            parts.append("?")
    return ins.mnemonic + " " + ",".join(parts)


def sig(buf, maxins=400):
    out = []
    for ins in md.disasm(buf, 0x1000):
        if ins.id == 0:      # CS_SKIPDATA: byte no decodificable
            out.append(".db")
            continue
        out.append(shape(ins))
        if len(out) >= maxins:
            break
    return out


def ratio(a, b):
    if not a or not b:
        return 0.0
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    return sm.ratio()


def anchors(dst, step=256, W=32):
    out, a = [], C0
    while a + W <= C1:
        w = DE["b"][a:a + W]
        p = dst["b"].find(w)
        if p >= 0 and dst["b"].find(w, p + 1) < 0:
            out.append((a, p))
        a += step
    out.sort()
    mono, last = [], -1
    for a, b in out:
        if b > last:
            mono.append((a, b))
            last = b
    return mono


A = {"EN": anchors(EN), "ES": anchors(ES)}
print("anclas", {k: len(v) for k, v in A.items()}, flush=True)


def mapper(Ax):
    xs = [a for a, b in Ax]
    ds = [b - a for a, b in Ax]

    def m(fo):
        i = bisect.bisect_right(xs, fo) - 1
        if i < 0 or xs[i] + 32768 < fo:
            return None
        return fo + ds[i]
    return m


M = {"EN": mapper(A["EN"]), "ES": mapper(A["ES"])}


def build_index(dst):
    idx, b = {}, dst["b"]
    for i in range(0, len(b) - 12, 2):
        k = b[i:i + 12]
        v = idx.get(k)
        if v is None:
            idx[k] = [i]
        elif len(v) < 3:
            v.append(i)
    return idx


IDX = {"EN": build_index(EN), "ES": build_index(ES)}
print("indices listos", flush=True)

rx_mod = re.compile(r"Code 0x([0-9a-fA-F]{6})-0x([0-9a-fA-F]{6})")
rx_fn = re.compile(r"^//@\s*f_([0-9a-fA-F]{6})", re.M)
mods, funcs = {}, {}
for fn in os.listdir(SRC):
    if not fn.upper().endswith(".CPP"):
        continue
    txt = open(os.path.join(SRC, fn), encoding="utf-8", errors="ignore").read()
    name = fn.rsplit("_P", 1)[0]
    m = rx_mod.search(txt[:3000])
    if m:
        a, b = int(m.group(1), 16), int(m.group(2), 16)
        cur = mods.get(name)
        mods[name] = (min(a, cur[0]) if cur else a, max(b, cur[1]) if cur else b)
    for h in rx_fn.findall(txt):
        ad = int(h, 16)
        if CBASE <= ad < CBASE + DE["img"]:
            funcs.setdefault(ad, name)
FUNC = sorted(funcs)
MODS = sorted((a, b, n) for n, (a, b) in mods.items())
print("funciones", len(FUNC), flush=True)


def unit(lin):
    for a, b, n in MODS:
        if a <= lin < b:
            return n
    return "(sin mapa)"


def extent(i):
    a = FUNC[i]
    b = FUNC[i + 1] if i + 1 < len(FUNC) else a + 192
    u = unit(a)
    for ma, mb, mn in MODS:
        if mn == u and b > mb:
            b = mb
    return max(32, min(b - a, 512))


def cmp_func(a, i, tag):
    dst, idx = L[tag], IDX[tag]
    fo = C0 + (a - CBASE)
    n = extent(i)
    src = DE["b"][fo:fo + n]
    sa = sig(src)
    if not sa:
        return None, None
    base = M[tag](fo)
    cands = []
    if base is not None:
        cands += [base + d for d in (0, -4, 4, -8, 8, -12, 12, -16, 16, -24, 24, -32, 32)]
    for q in (0, 8):
        w = src[q:q + 12]
        if len(w) == 12:
            for p in idx.get(w, [])[:3]:
                cands.append(p - q)
    best, bp = 0.0, None
    tried = set()
    for c in cands:
        if c is None or c in tried or c < 0 or c + n + 16 > len(dst["b"]):
            continue
        tried.add(c)
        sb = sig(dst["b"][c:c + n])
        if not sb:
            continue
        r = ratio(sa, sb)
        if r > best:
            best, bp = r, c
        if best >= 0.98:
            break
    return round(best, 3), bp


N = int(sys.argv[1]) if len(sys.argv) > 1 else 0
sample = FUNC if not N else random.Random(7).sample(FUNC, N)
rows = []
for k, a in enumerate(sample):
    i = FUNC.index(a)
    r = dict(lin=a, len=extent(i), unit=unit(a))
    for tag in ("EN", "ES"):
        s, p = cmp_func(a, i, tag)
        r[tag.lower()] = s
        r[tag.lower() + "_at"] = p
    rows.append(r)
    if k % 500 == 0:
        print(" ", k, flush=True)

hist = Counter()
for r in rows:
    if r["en"] is not None:
        hist[round(r["en"], 1)] += 1
print("\ndistribucion EN:")
for k in sorted(hist):
    print(f"  {k:.1f}: {hist[k]}")
json.dump(rows, io.open(os.path.join(OUT, "funcsample.json"), "w", encoding="utf-8"))
print("escrito funcsample.json")
