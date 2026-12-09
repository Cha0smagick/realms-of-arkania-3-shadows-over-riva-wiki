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

for nm in ("DHANA.BOB", "BOSPER.BOB", "SINA.BOB"):
    d = BOB[nm]
    u16 = lambda o: struct.unpack_from("<H", d, o)[0] if o + 2 <= len(d) else 0
    i32 = lambda o: struct.unpack_from("<i", d, o)[0] if o + 4 <= len(d) else 0
    found = []
    for s in range(0, 48):
        for frames in (1, 2, 3, 4, 5, 6):
            # layout A: w@+3 h@+5 sizes@+7+i*4  (tipos 2/4)
            w, h = u16(s + 3), u16(s + 5)
            if 8 <= w <= 512 and 8 <= h <= 512:
                sizes = [i32(s + 7 + 4 * i) for i in range(frames)]
                if all(0 < x < 200000 for x in sizes):
                    data0 = s + 7 + 4 * frames
                    end = data0 + sum(sizes)
                    if end <= len(d):
                        raw = rlz.unpack(d[s:end], w * h)
                        if raw is not None:
                            found.append((s, frames, "A", w, h, sizes[:3], data0, end))
            # layout B: por frame w@i*8+3 h@i*8+5 size@i*8+7 (tipos 3/5)
            ws = [(u16(s + 3 + 8 * i), u16(s + 5 + 8 * i), i32(s + 7 + 8 * i)) for i in range(frames)]
            if all(8 <= a <= 512 and 8 <= b2 <= 512 and 0 < c < 200000 for a, b2, c in ws):
                data0 = s + 3 + frames * 8
                end = data0 + sum(c for _, _, c in ws)
                if end <= len(d):
                    w0, h0 = ws[0][0], ws[0][1]
                    raw = rlz.unpack(d[s:end], w0 * h0)
                    if raw is not None:
                        found.append((s, frames, "B", w0, h0, [c for _, _, c in ws][:3], data0, end))
    print(nm, len(d), "->", len(found), "candidatos")
    for f in found[:6]:
        print("   s=%d frames=%d layout=%s %dx%d sizes=%s data0=%d end=%d" % f)
