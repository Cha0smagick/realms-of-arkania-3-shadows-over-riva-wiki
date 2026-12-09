import struct, capstone

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
CBASE = 0x10000
b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]

md = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
md.detail = False

hits = []
for ins in md.disasm(CODE, CBASE):
    if "eax*2" in ins.op_str or "edx*2" in ins.op_str or "ecx*2" in ins.op_str:
        hits.append((ins.address, ins.mnemonic, ins.op_str))

print("instrucciones con *2 (posible x3):", len(hits))
for a, m, o in hits[:40]:
    print(f"  {a:#08x}  {m} {o}")
