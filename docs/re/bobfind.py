import sys, struct
sys.path.insert(0, r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research")

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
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
BOB = {k: v for k, v in E.items() if k.upper().endswith(".BOB")}

for nm in ("DHANA.BOB", "BOSPER.BOB", "SINA.BOB", "HEADQUAR.BOB"):
    d = BOB[nm]
    print(f"\n{nm} {len(d)} B")
    for s in range(0, 64):
        if s + 7 > len(d):
            break
        t = d[s] & 0x7F
        flag = d[s] & 0x80
        if t > 5:
            continue
        frames, = struct.unpack_from("<h", d, s + 1)
        w, = struct.unpack_from("<H", d, s + 3)
        h, = struct.unpack_from("<H", d, s + 5)
        if not (1 <= frames <= 16):
            continue
        if not (16 <= w <= 512 and 16 <= h <= 512):
            continue
        ok = ""
        if t in (0,):
            need = w * h * frames
            ok = f"datos={need} cabe={s + 7 + need <= len(d)}"
        print(f"  s={s:2d} t={t} flag={int(flag)} frames={frames} w={w} h={h} {ok}")
