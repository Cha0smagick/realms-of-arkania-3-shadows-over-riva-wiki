import struct, hashlib, json, os

P = {
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE",
    "EN": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE.en",
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\RIVA.EXE",
}
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research"
NAMES = {0: "BYTES", 1: "WORDS", 2: "DWORDS"}
FLAGS = {0x00002045: "CODE|EXEC|PRELOAD|DISCARDABLE?",
         0x00002043: "DATA|PRELOAD|WRITE"}


def find_le(b):
    hits, i = [], 0
    while True:
        i = b.find(b"LE\x00\x00", i)
        if i < 0:
            break
        if i + 0x80 < len(b):
            ps, = struct.unpack_from("<I", b, i + 0x28)
            pages, = struct.unpack_from("<I", b, i + 0x14)
            nobj, = struct.unpack_from("<I", b, i + 0x44)
            dp, = struct.unpack_from("<I", b, i + 0x74)
            if ps in (512, 1024, 2048, 4096, 8192) and 1 <= nobj <= 32 and pages > 0:
                hits.append(i)
        i += 1
    return hits


def parse(b, off):
    u32 = lambda o: struct.unpack_from("<I", b, off + o)[0]
    u16 = lambda o: struct.unpack_from("<H", b, off + o)[0]
    f = dict(
        level=u32(0x04), cpu=u16(0x08), os=u16(0x0A),
        pages=u32(0x14), eip_obj=u32(0x18), eip=u32(0x1C),
        esp_obj=u32(0x20), esp=u32(0x24),
        page_size=u32(0x28), last_page=u32(0x2C),
        objtab_off=u32(0x40), objtab_n=u32(0x44),
        pagetab_off=u32(0x48),
        resname_off=u32(0x54), data_off=u32(0x74),
    )
    objs = []
    for i in range(f["objtab_n"]):
        p = off + f["objtab_off"] + i * 24
        vsize, base, flags, pageidx, npages = struct.unpack_from("<IIIII", b, p)
        objs.append(dict(vsize=vsize, base=base, flags=flags, pageidx=pageidx, npages=npages))
    # resident names: sequence of (len, name, u16 ordinal) until len==0
    p = off + f["resname_off"]
    names = {}
    while b[p] != 0:
        ln = b[p]
        nm = b[p + 1:p + 1 + ln].decode("cp850", "ignore")
        idx, = struct.unpack_from("<H", b, p + 1 + ln)
        names[idx] = nm
        p += 1 + ln + 2
    for i, o in enumerate(objs, 1):
        o["name"] = names.get(i, f"obj{i}")
        o["flagd"] = FLAGS.get(o["flags"], f"{o['flags']:08x}")
    f["objs"] = objs
    f["data_start"] = off + f["data_off"]
    f["img_size"] = f["pages"] * f["page_size"] - ((f["page_size"] - f["last_page"]) if f["last_page"] else 0)
    return f


res = {}
for k, p in P.items():
    b = open(p, "rb").read()
    hits = find_le(b)
    off = hits[0]
    f = parse(b, off)
    print(f"==== {k} {len(b)} B md5={hashlib.md5(b).hexdigest()}")
    print(f"  LE@{off:#x} pages={f['pages']} ps={f['page_size']} last={f['last_page']} img={f['img_size']}")
    print(f"  data@{f['data_start']:#x}  pagetable@{off+f['pagetab_off']:#x}  "
          f"bytes in file after data_start={len(b)-f['data_start']}")
    print(f"  entry {f['eip_obj']}:{f['eip']:#x} stack {f['esp_obj']}:{f['esp']:#x}")
    for o in f["objs"]:
        print(f"   {o['name']:8s} base={o['base']:#010x} vsize={o['vsize']:9d} "
              f"pg={o['npages']:4d} idx={o['pageidx']:4d} {o['flagd']}")
    res[k] = dict(size=len(b), md5=hashlib.md5(b).hexdigest(), le_off=off,
                  pages=f["pages"], page_size=f["page_size"], last_page=f["last_page"],
                  img_size=f["img_size"], data_start=f["data_start"],
                  eip_obj=f["eip_obj"], eip=f["eip"], esp_obj=f["esp_obj"], esp=f["esp"],
                  objects=f["objs"])

json.dump(res, open(os.path.join(OUT, "le_layout.json"), "w"), indent=1)
print("\nescrito le_layout.json")
