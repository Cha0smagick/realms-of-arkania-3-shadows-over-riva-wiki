"""Decodificador LZ de RIVA (f_147ef0 -> 0x169A33), portado del desensamblado.

Formato del bloque comprimido (lo que hay en un frame ACE modo 50 o en un .BOB):
    u32 LE   tamano del bloque (= longitud de los datos)
    u8[4]    anchos de bits para los codigos de offset (tipicamente 9,10,12,13)
    ...      flujo de bits
    u32 BE   (tamano_descomprimido << 8) | bits_de_salto
El flujo se lee hacia atras: palabras de 32 bits big-endian desde el final, bit a bit
desde el bit 0, con centinela (el bit 31 se rellena con 1 al recargar).
La salida se escribe tambien hacia atras, del final del buffer al principio.
"""
import struct


class Bits:
    def __init__(self, data, skip):
        self.data = data
        self.pos = len(data) - 4          # palabra de cabecera ya consumida
        self.edx = 1
        if skip:
            self.refill()
            self.edx >>= (skip - 1)

    def refill(self):
        self.pos -= 4
        w = int.from_bytes(self.data[self.pos:self.pos + 4], "big") if self.pos >= 0 else 0
        self.edx = ((w >> 1) | 0x80000000) & 0xFFFFFFFF
        return w & 1

    def bit(self):
        b = self.edx & 1
        self.edx >>= 1
        if self.edx == 0:
            b = self.refill()
        return b

    def bits(self, n):
        v = 0
        for _ in range(n):
            v = (v << 1) | self.bit()
        return v


def unpack(data, expect=None):
    """devuelve los bytes descomprimidos"""
    if len(data) < 12:
        return None
    hdr = int.from_bytes(data[-4:], "big")
    size = hdr >> 8
    skip = hdr & 0xFF
    if size <= 0 or size > (1 << 24):
        return None
    if expect is not None and size != expect:
        return None
    widths = data[4:8]
    if any(w < 1 or w > 24 for w in widths):
        return None

    out = bytearray(size)
    p = size
    br = Bits(data, skip)

    def literal_run():
        nonlocal p
        bx = 0
        while True:
            ax = br.bits(2)
            bx += ax
            if ax != 3:
                break
        for _ in range(bx + 1):
            if p <= 0:
                return False
            val = br.bits(8)
            p -= 1
            out[p] = val
        return True

    def match():
        nonlocal p
        ax = br.bits(2)
        bx = ax
        if ax != 3:
            off = br.bits(widths[ax])
        else:
            w = 7 if br.bit() == 0 else widths[3]
            off = br.bits(w)
            while True:
                ax = br.bits(3)
                bx += ax
                if ax != 7:
                    break
        count = bx + 2
        for _ in range(count):
            if p <= 0:
                return False
            src = p + off
            if src >= size or src < 0:
                return False
            p -= 1
            out[p] = out[src]
        return True

    # flujo identico al ensamblador:
    #   A: bit -> 1 = match, 0 = literales
    #   literales -> siempre un match (si queda espacio)
    #   match     -> vuelve a A (si queda espacio)
    state = "match" if br.bit() else "literal"
    while p > 0:
        if state == "match":
            if not match():
                break
            state = "match" if br.bit() else "literal"
        else:
            if not literal_run():
                break
            state = "match"
    return bytes(out) if p == 0 else None


if __name__ == "__main__":
    import sys, os
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import ace as A
    from PIL import Image
    import acedec as D

    ok = bad = 0
    for nm in ("M_JAEGER.ACE", "DAEMON.ACE", "BETTLER.ACE", "BUETTEL.ACE", "ADELIGER.ACE"):
        d = A.aces[nm]
        info = A.parse(d)
        for s in info["seqs"]:
            for f in A.frames(d, s):
                if f["f"] != 50:
                    continue
                data = d[f["data_off"]:f["data_off"] + f["sz"]]
                raw = unpack(data, f["w"] * f["h"])
                if raw is None:
                    bad += 1
                    continue
                ok += 1
                if ok <= 3:
                    im = Image.frombytes("P", (f["w"], f["h"]), raw)
                    im.putpalette([c for rgb in D.pal(d) for c in rgb])
                    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ace", nm[:-4] + f"_lzw_s{s['idx']}_f{f and info['seqs'].index(s)}.png")
                    im.resize((f["w"] * 4, f["h"] * 4), Image.NEAREST).save(p)
                    print("escrito", p)
    print("decodificados", ok, "fallos", bad)
