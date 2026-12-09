import struct, os, io, json
import capstone

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
SRC = os.path.join(ROOT, r"_research\riva-src\Quelle\cpp")
OUTDIR = os.path.join(ROOT, "_research", "disasm")
os.makedirs(OUTDIR, exist_ok=True)

CBASE = 0x10000
b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]

md = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
md.skipdata = True

out = io.open(os.path.join(OUTDIR, "RIVA-code-disassembly.txt"), "w", encoding="utf-8", newline="\n")
out.write("; Realms of Arkania III: Shadows over Riva — German 1.12\n")
out.write(f"; paged image 0x{CBASE:X}..0x{CBASE+len(CODE):X} ({len(CODE)} bytes) = code object + data object\n")
out.write("; generated with capstone CS_MODE_32 ; format: address  bytes  mnemonic operands\n\n")

n = 0
for ins in md.disasm(CODE, CBASE):
    if ins.id == 0:
        n += 1
        continue
    out.write(f"{ins.address:08X}  {ins.bytes.hex():<24} {ins.mnemonic:<8} {ins.op_str}\n")
    n += 1
out.close()
print("instrucciones:", n)

# indice de funciones desde el codigo reconstruido
import re
rx_fn = re.compile(r"^//@\s*f_([0-9a-fA-F]{6})", re.M)
rx_mod = re.compile(r"Code 0x([0-9a-fA-F]{6})-0x([0-9a-fA-F]{6})")
funcs = {}
for fn in os.listdir(SRC):
    if not fn.upper().endswith(".CPP"):
        continue
    txt = open(os.path.join(SRC, fn), encoding="utf-8", errors="ignore").read()
    m = rx_mod.search(txt[:3000])
    mod = fn.rsplit("_P", 1)[0]
    for h in rx_fn.findall(txt):
        a = int(h, 16)
        funcs.setdefault(a, mod)

idx = io.open(os.path.join(OUTDIR, "RIVA-functions.txt"), "w", encoding="utf-8", newline="\n")
idx.write("; function starts known from the reconstructed source (address, module)\n")
for a in sorted(funcs):
    idx.write(f"{a:08X}  {funcs[a]}\n")
idx.close()
print("funciones:", len(funcs))
