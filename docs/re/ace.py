import struct, os, json, io
from PIL import Image

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\ace"
os.makedirs(OUT, exist_ok=True)

b = open(ALF, "rb").read()
ft, = struct.unpack_from("<i", b, 0x0A)
nf, = struct.unpack_from("<h", b, 0x0E)
off = ft
E = {}
for _ in range(nf):
    n = b[off:off + 13].split(b"\x00")[0].decode("cp850", "ignore")
    s, = struct.unpack_from("<i", b, off + 14)
    o, = struct.unpack_from("<i", b, off + 24)
    E[n] = b[o + 0x30:o + 0x30 + s]
    off += 28

aces = {k: v for k, v in E.items() if k.upper().endswith(".ACE")}
print("ACE:", len(aces))
for k in list(aces)[:5]:
    print(" ", k, len(aces[k]))


def parse(d):
    tag = d[:4]
    ver, = struct.unpack_from("<H", d, 4)
    cnt = d[6]
    spd, = struct.unpack_from("<b", d, 7)
    seqs = []
    if cnt > 1:
        for i in range(cnt):
            p = 8 + i * 16
            o, = struct.unpack_from("<i", d, p)
            w, = struct.unpack_from("<h", d, p + 6)
            h = struct.unpack_from("<b", d, p + 8)[0]
            n = d[p + 14]
            mode = struct.unpack_from("<b", d, p + 15)[0]
            seqs.append(dict(idx=i, off=o, w=w, h=h, n=n, mode=mode))
    else:
        w, = struct.unpack_from("<h", d, 8)
        h = struct.unpack_from("<b", d, 10)[0]
        n = d[12]
        mode = struct.unpack_from("<b", d, 13)[0]
        seqs.append(dict(idx=0, off=0x0E, w=w, h=h, n=n, mode=mode))
    return dict(tag=tag, ver=ver, cnt=cnt, spd=spd, seqs=seqs)


def frames(d, seq):
    out = []
    p = seq["off"]
    for i in range(seq["n"]):
        sz, = struct.unpack_from("<i", d, p)
        a, bb, c, dd = struct.unpack_from("<hhhh", d, p + 4)
        f = d[p + 12]
        g = d[p + 13]
        out.append(dict(sz=sz, x=a, y=bb, w=c, h=dd, f=f, mode=g, data_off=p + 14))
        p += 14 + sz
    return out


if __name__ == "__main__":
    name = sorted(aces, key=lambda x: -len(aces[x]))[0]
    d = aces[name]
    info = parse(d)
    print("\nmayor:", name, len(d), info["tag"], "ver", info["ver"], "cnt", info["cnt"], "spd", info["spd"])
    for s in info["seqs"][:8]:
        print("  seq", s)
    fr = frames(d, info["seqs"][0])
    print("  frames:", len(fr))
    for f in fr[:6]:
        print("   ", f)
    print("  paleta (ultimos 768 B):", d[-768:-760].hex(" "))
