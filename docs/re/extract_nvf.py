import struct, os, sys
from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
from pp20 import pp20_unpack, pal, to_img, E

OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\art\nvf"
os.makedirs(OUT, exist_ok=True)

def decode_nvf(data):
    t = data[0]
    n, = struct.unpack_from("<h", data, 1)
    imgs = []
    if t == 0:
        w, h = struct.unpack_from("<hh", data, 3)
        po = w*h*n + 7
        nc, = struct.unpack_from("<h", data, po)
        P = pal(data[po+2:], nc)
        for i in range(n):
            base = 7 + w*h*i
            imgs.append(to_img(data[base:base+w*h], w, h, P))
    elif t == 1:
        res = []; pos = 3; total = 0
        for _ in range(n):
            w, h = struct.unpack_from("<hh", data, pos); pos += 4
            res.append((w, h)); total += w*h
        po = 3 + n*4 + total
        nc, = struct.unpack_from("<h", data, po)
        P = pal(data[po+2:], nc)
        pos = 3 + n*4
        for (w, h) in res:
            imgs.append(to_img(data[pos:pos+w*h], w, h, P)); pos += w*h
    elif t in (2, 3, 4, 5):
        if t in (2, 4):
            w, h = struct.unpack_from("<hh", data, 3)
            pos = 7
            sizes = list(struct.unpack_from("<%dI" % n, data, pos)); pos += n*4
            res = [(w, h)]*n
        else:
            res = []; sizes = []; pos = 3
            for _ in range(n):
                w, h, cs = struct.unpack_from("<hhI", data, pos); pos += 8
                res.append((w, h)); sizes.append(cs)
        po = pos + sum(sizes)
        nc, = struct.unpack_from("<h", data, po)
        P = pal(data[po+2:], nc)
        for i in range(n):
            w, h = res[i]
            cs = sizes[i]
            blk = data[pos:pos+cs]; pos += cs
            if t in (2, 3):
                px = pp20_unpack(blk[4:], w*h)
            else:
                src = blk[4:] if t == 4 else blk
                out = bytearray(); k = 0
                while k < len(src) and len(out) < w*h:
                    c = src[k]; k += 1
                    if c == 0x7f:
                        cnt = src[k]; k += 1; val = src[k]; k += 1
                        out.extend([val]*cnt)
                    else:
                        out.append(c)
                px = bytes(out)
            imgs.append(to_img(px, w, h, P))
    else:
        raise ValueError("tipo %d" % t)
    return t, imgs

if __name__ == "__main__":
    ok = fail = 0
    for name, data in E.items():
        if not name.upper().endswith(".NVF"):
            continue
        try:
            t, imgs = decode_nvf(data)
            base = name[:-4].lower()
            for i, im in enumerate(imgs):
                im.save(os.path.join(OUT, f"{base}_{i:03d}.png"))
            ok += 1
        except Exception as e:
            fail += 1
            print("FALLO", name, repr(e))
    print("NVF ok:", ok, "fallos:", fail)
