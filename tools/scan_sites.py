import struct, zlib, hashlib, json, os

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
SRC = os.path.join(ROOT, r"_research\riva-src\Patch")
G = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic"
ORIG = os.path.join(G, r"DSA3\RIVA.EXE")
EN = os.path.join(G, "RIVA.EXE.en")
ES = os.path.join(G, "RIVA.EXE")

def varint(buf, pos):
    val = 0; shift = 0
    while True:
        b = buf[pos]; pos += 1
        val |= (b & 0x7F) << shift
        if not (b & 0x80): return val, pos
        shift += 7

def svarint(buf, pos):
    u, pos = varint(buf, pos)
    return (-((u + 1) >> 1) if (u & 1) else (u >> 1)), pos

def apply_ndp(orig, p, size, sites=None):
    nblk, lh, ls, la, ll = struct.unpack_from("<5I", p, 44)
    raw = zlib.decompress(p[64:], -15)
    h = 0; s = lh; a = lh + ls; l = lh + ls + la
    out = bytearray(size); dst = 0; last = 0
    for _ in range(nblk):
        lit, h = varint(raw, h)
        shift, h = svarint(raw, h)
        cp, h = varint(raw, h)
        nsub, h = varint(raw, h)
        if lit:
            out[dst:dst+lit] = raw[l:l+lit]; dst += lit; l += lit
        src = last + lit + shift
        out[dst:dst+cp] = orig[src:src+cp]
        cur = dst
        for _ in range(nsub):
            tag = raw[s]; s += 1
            if tag >= 64: adl, exl = tag >> 6, tag & 0x3F
            elif tag >= 32: adl, exl = 4, tag & 0x1F
            elif tag >= 1: adl = tag; exl, s = varint(raw, s)
            else: exl, s = varint(raw, s); adl, s = varint(raw, s)
            cur += exl
            if sites is not None:
                orig_pos = src + (cur - dst)
                sites.append((orig_pos, adl))
            for _ in range(adl):
                out[cur] = (out[cur] + raw[a]) & 0xFF; cur += 1; a += 1
        dst += cp; last = src + cp
    if dst < size:
        rem = size - dst
        out[dst:size] = raw[l:l+rem]
    return bytes(out)

orig = open(ORIG, "rb").read()
en = open(EN, "rb").read()
es = open(ES, "rb").read()

def scan(name):
    p = open(os.path.join(SRC, name), "rb").read()
    size = struct.unpack_from("<I", p, 8)[0]
    sites = []
    fixed = apply_ndp(orig, p, size, sites)
    # agrupar subs contiguos
    sites.sort()
    groups = []
    for pos, ln in sites:
        if groups and pos - groups[-1][1] <= 16:
            groups[-1] = (groups[-1][0], pos + ln)
        else:
            groups.append((pos, pos + ln))
    print(f"\n{name}: sub-events={len(sites)} sitios agrupados={len(groups)}")
    portable = uniq_found = ambiguous = missing = 0
    rows = []
    for (a, b) in groups:
        pre = orig[max(0, a-20):a]
        post = orig[b:b+20]
        key = pre + b"|" + post
        hits_en = 0 if not pre else en.count(pre)
        hits_es = 0 if not pre else es.count(pre)
        state = "both" if (hits_en and hits_es) else "en" if hits_en else "es" if hits_es else "none"
        if state == "none": missing += 1
        else:
            if hits_en == 1 and hits_es == 1: uniq_found += 1
            else: ambiguous += 1
        rows.append((a, b - a, hits_en, hits_es, state))
    print("  contexto 20B: unico en ambos=%d, ambiguo=%d, no encontrado=%d" % (uniq_found, ambiguous, missing))
    return groups, rows

for n in ("RIVA_FIX_WICHTIG.ndp", "RIVA_FIX_ALLES.ndp"):
    g, r = scan(n)
    json.dump({"groups": g, "rows": r}, open(os.path.join(ROOT, "_research", n.replace(".ndp", "_sites.json")), "w"))
print("\nEN size", len(en), "ES size", len(es))
