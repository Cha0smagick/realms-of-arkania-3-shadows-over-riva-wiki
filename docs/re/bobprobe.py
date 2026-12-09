import sys, struct
sys.path.insert(0, r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research")
import rlz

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

nm = sys.argv[1] if len(sys.argv) > 1 else "DHANA.BOB"
d = BOB[nm]
u16 = lambda o: struct.unpack_from("<H", d, o)[0]
i32 = lambda o: struct.unpack_from("<i", d, o)[0]

print(nm, len(d), "B")
for s in range(0, 80):
    t = d[s] & 0x7F
    flag = bool(d[s] & 0x80)
    if t > 5:
        continue
    frames = u16(s + 1)
    if not (1 <= frames <= 16):
        continue
    info = f"s={s:3d} t={t} flag={int(flag)} frames={frames}"
    if t in (2, 4):
        w, h = u16(s + 3), u16(s + 5)
        sizes = [i32(s + 7 + 4 * i) for i in range(frames)]
        data0 = s + 7 + 4 * frames
        info += f" w={w} h={h} sizes={sizes[:4]} data0={data0}"
        if sizes and sizes[0] > 0:
            blk = d[data0:data0 + sizes[0]]
            raw = rlz.unpack(blk, w * h) if not flag else None
            info += f" dec={'-' if raw is None else 'OK'}"
    print(" ", info)
