import struct, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ace as A

totseq = multi = pixels = 0
big = []
for name in sorted(A.aces):
    d = A.aces[name]
    info = A.parse(d)
    for s in info["seqs"]:
        try:
            fr = A.frames(d, s)
        except Exception:
            continue
        totseq += 1
        if len(fr) >= 2:
            multi += 1
            w = abs(s["w"]) or 1
            h = (s["h"] & 0xFF) or 1
            if w <= 0 or h <= 0:
                continue
            pixels += w * h * len(fr)
            if w * h * len(fr) > 4_000_000:
                big.append((name, s["idx"], w, h, len(fr)))
print("secuencias:", totseq, " con >=2 frames:", multi)
print("pixeles totales a animar:", f"{pixels/1e6:.1f} M")
print("secuencias enormes:", len(big))
for x in big[:5]:
    print("   ", x)
