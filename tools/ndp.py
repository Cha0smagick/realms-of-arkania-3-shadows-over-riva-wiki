import struct, zlib, hashlib, json, os, sys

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

def apply_ndp(orig, p, size):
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
            for _ in range(adl):
                out[cur] = (out[cur] + raw[a]) & 0xFF; cur += 1; a += 1
        dst += cp; last = src + cp
    if dst < size:
        rem = size - dst
        out[dst:size] = raw[l:l+rem]
    return bytes(out)

orig = open(ORIG, "rb").read()
print("DE original", len(orig), hashlib.md5(orig).hexdigest())

results = {}
for name in ("RIVA_FIX_WICHTIG.ndp", "RIVA_FIX_ALLES.ndp"):
    p = open(os.path.join(SRC, name), "rb").read()
    assert p[:4] == b"NDP2"
    tgt_size = struct.unpack_from("<I", p, 8)[0]
    fixed = apply_ndp(orig, p, tgt_size)
    print(name, "->", len(fixed), hashlib.md5(fixed).hexdigest()[:12])

    # rangos cambiados
    runs = []
    i = 0
    n = min(len(orig), len(fixed))
    while i < n:
        if orig[i] != fixed[i]:
            j = i
            while j < n and fixed[j] != orig[j]:
                j += 1
            runs.append((i, j))
            i = j
        else:
            i += 1
    # fusionar cercanos
    merged = []
    for a0, b0 in runs:
        if merged and a0 - merged[-1][1] <= 8:
            merged[-1] = (merged[-1][0], b0)
        else:
            merged.append((a0, b0))
    print("  rangos cambiados:", len(merged), " bytes cambiados:", sum(b-a for a,b in merged))
    results[name] = merged
    open(os.path.join(ROOT, "_research", name.replace(".ndp", ".exe")), "wb").write(fixed)

json.dump({k: v for k, v in results.items()}, open(os.path.join(ROOT, r"_research\runs.json"), "w"))
print("guardado runs.json")
