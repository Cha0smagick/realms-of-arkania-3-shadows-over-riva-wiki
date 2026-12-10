import struct, os, io

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\bob"
os.makedirs(OUT, exist_ok=True)

b = open(ALF, "rb").read()
ft = struct.unpack_from("<i", b, 0x0A)[0]
nf = struct.unpack_from("<h", b, 0x0E)[0]

n = 0
sizes = []
for i in range(nf):
    o = ft + i * 28
    name = b[o:o + 13].split(b"\x00")[0].decode("cp850", "ignore")
    size = struct.unpack_from("<i", b, o + 14)[0]
    off = struct.unpack_from("<i", b, o + 24)[0]
    if not name.upper().endswith(".BOB"):
        continue
    data = b[off + 0x30: off + 0x30 + size]
    open(os.path.join(OUT, name), "wb").write(data)
    sizes.append((name, size))
    n += 1

print("BOB extraidos:", n)
print("tamaños:", sorted(set(s for _, s in sizes))[:12], "...", "min", min(sizes, key=lambda x: x[1]), "max", max(sizes, key=lambda x: x[1]))

# volcado del primero
name = sorted(sizes, key=lambda x: x[1])[3][0]
d = open(os.path.join(OUT, name), "rb").read()
print("\n---", name, len(d), "B")
for i in range(0, min(96, len(d)), 16):
    print(f"{i:04x}  " + " ".join(f"{x:02x}" for x in d[i:i + 16]).ljust(48) + "  " +
          "".join(chr(x) if 32 <= x < 127 else "." for x in d[i:i + 16]))
print("...")
for i in range(max(0, len(d) - 48), len(d), 16):
    print(f"{i:04x}  " + " ".join(f"{x:02x}" for x in d[i:i + 16]))
