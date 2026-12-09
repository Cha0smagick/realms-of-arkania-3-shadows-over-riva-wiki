import struct, os
from PIL import Image
import ace as A


def pal(d):
    p = d[-768:]
    out = []
    for i in range(256):
        r, g, b = p[i * 3], p[i * 3 + 1], p[i * 3 + 2]
        out.append((min(255, r * 4), min(255, g * 4), min(255, b * 4)))
    return out


def rle7f(src, w, h):
    """modo 1: 0x7f, count, value; resto literal, por filas"""
    out = bytearray(w * h)
    o = 0
    i = 0
    n = w * h
    while o < n and i < len(src):
        v = src[i]; i += 1
        if v == 0x7F:
            if i + 1 >= len(src):
                break
            c = src[i]; val = src[i + 1]; i += 2
            for _ in range(c):
                if o < n:
                    out[o] = val; o += 1
        else:
            out[o] = v; o += 1
    return bytes(out), o


def packbits(src, n):
    """modo 2: bit 0x80 = repeticion (1 - value) veces; si no, value+1 literales"""
    out = bytearray()
    i = 0
    while i < len(src):
        v = src[i]; i += 1
        if v & 0x80:
            cnt = 1 - (v - 256 if v > 127 else v)
            if i >= len(src):
                break
            out.extend([src[i]] * cnt); i += 1
        else:
            cnt = v + 1
            out.extend(src[i:i + cnt]); i += cnt
    return bytes(out)


def frame_image(d, seq, fr, index=0):
    idx, = None,
    data = d[fr["data_off"]:fr["data_off"] + fr["sz"]]
    w, h = fr["w"], fr["h"]
    mode = fr["f"]
    if mode == 1:
        raw, got = rle7f(data, w, h)
    elif mode == 2:
        raw = packbits(data, fr["sz"])[: w * h]
        raw = raw + b"\x00" * (w * h - len(raw))
        got = len(raw)
    else:
        raw = data[: w * h]
        raw = raw + b"\x00" * (w * h - len(raw))
        got = len(raw)
    im = Image.frombytes("P", (w, h), raw)
    im.putpalette([c for rgb in pal(d) for c in rgb])
    return im, got, mode


if __name__ == "__main__":
    OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\ace"
    for name in ("QUEEN.ACE", "FIGHTDIV.ACE", "M_JAEGER.ACE"):
        d = A.aces[name]
        info = A.parse(d)
        s = info["seqs"][0]
        fr = A.frames(d, s)
        im, got, mode = frame_image(d, s, fr[0])
        p = os.path.join(OUT, name.replace(".ACE", "_s0f0.png"))
        im.save(p)
        print(f"{name}: mode={mode} {im.size} pintados={got}/{im.size[0]*im.size[1]} -> {os.path.basename(p)}")
