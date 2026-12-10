import os, struct
from collections import Counter

D = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\bob"
files = sorted(os.listdir(D))

def parse(d, s):
    """Interpreta d[s:] con la estructura de f_15ed20. Devuelve dict o None."""
    if s + 7 > len(d):
        return None
    b = d[s]
    typ, flag = b & 0x7F, bool(b & 0x80)
    if typ > 5:
        return None
    frames = struct.unpack_from("<h", d, s + 1)[0]
    if not (1 <= frames <= 64):
        return None
    n = len(d)
    if typ == 0:
        w, h = struct.unpack_from("<hh", d, s + 3)
        if not (2 <= w <= 400 and 2 <= h <= 400):
            return None
        need = s + 7 + w * h * frames
        if need > n + 64:
            return None
        return dict(typ=typ, frames=frames, w=w, h=h, start=s, data=s + 7, flag=flag, end=need)
    if typ == 1:
        tot = 0
        for i in range(frames):
            w, h = struct.unpack_from("<hh", d, s + 3 + i * 4)
            if not (2 <= w <= 400 and 2 <= h <= 400):
                return None
            tot += w * h
        base = s + 3 + frames * 4
        if base + tot > n + 64:
            return None
        return dict(typ=typ, frames=frames, start=s, data=base, flag=flag, end=base + tot)
    if typ in (2, 4):
        w, h = struct.unpack_from("<hh", d, s + 3)
        if not (2 <= w <= 400 and 2 <= h <= 400):
            return None
        base = s + 7 + frames * 4
        lens = struct.unpack_from("<%dI" % frames, d, s + 7)
        if base + sum(lens) > n + 64:
            return None
        return dict(typ=typ, frames=frames, w=w, h=h, start=s, data=base, lens=lens, flag=flag, end=base + sum(lens))
    if typ in (3, 5):
        base = s + 3 + frames * 8
        ws = [struct.unpack_from("<h", d, s + 3 + i * 8)[0] for i in range(frames)]
        hs = [struct.unpack_from("<h", d, s + 5 + i * 8)[0] for i in range(frames)]
        lens = [struct.unpack_from("<I", d, s + 7 + i * 8)[0] for i in range(frames)]
        if not all(2 <= x <= 400 for x in ws + hs):
            return None
        if base + sum(lens) > n + 64:
            return None
        return dict(typ=typ, frames=frames, start=s, data=base, lens=lens, ws=ws, hs=hs, flag=flag, end=base + sum(lens))
    return None

# ¿que offset de inicio funciona en los 90 ficheros?
votes = Counter()
detail = {}
for s in range(0, 40):
    ok = 0
    for f in files:
        d = open(os.path.join(D, f), "rb").read()
        p = parse(d, s)
        if p and abs(p["end"] - len(d)) <= 64:
            ok += 1
    votes[s] = ok

print("aciertos por offset de inicio (de", len(files), "ficheros):")
for s, k in votes.most_common(6):
    print(f"  offset {s:2d}: {k}")

best = votes.most_common(1)[0][0]
print("\ndetalle en el mejor offset", best)
for f in files[:10]:
    d = open(os.path.join(D, f), "rb").read()
    p = parse(d, best)
    print(f"  {f:12s} {len(d):6d}  " + (f"tipo {p['typ']} frames {p['frames']} {p.get('w','?')}x{p.get('h','?')} fin {p['end']}" if p else "NO"))
