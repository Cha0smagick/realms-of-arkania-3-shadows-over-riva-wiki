import struct, sys, os
import capstone

EXE = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\RIVA.EXE"
CBASE = 0x10000

b = open(EXE, "rb").read()
off = b.find(b"LE\x00\x00")
u = lambda o: struct.unpack_from("<I", b, off + o)[0]
pages, ps, last = u(0x14), u(0x28), u(0x2C)
img = pages * ps - ((ps - last) if last else 0)
DATA = len(b) - img
CODE = b[DATA:DATA + img]


def disasm(lin, n=400, base=None):
    fo = lin - CBASE
    buf = CODE[fo:fo + 4096]
    md = capstone.Cs(capstone.CS_ARCH_X86, capstone.CS_MODE_32)
    md.detail = False
    out = []
    for i, ins in enumerate(md.disasm(buf, lin)):
        out.append(ins)
        if i >= n:
            break
    return out


if __name__ == "__main__":
    start = int(sys.argv[1], 16) if len(sys.argv) > 1 else 0x147EF0
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 120
    for ins in disasm(start, n):
        raw = ins.bytes.hex()
        print(f"{ins.address:08x}  {raw:<20} {ins.mnemonic:<7} {ins.op_str}")
