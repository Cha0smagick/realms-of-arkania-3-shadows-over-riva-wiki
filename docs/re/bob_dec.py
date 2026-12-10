# -*- coding: utf-8 -*-
"""Descompresor VC de Attic (f_15ed20, 0x15ED20-0x15F1B4), portado del codigo reconstruido.

Es el descompresor de los archivos de sprites y de los retratos .BOB. Interpreta seis
tipos de contenedor (0-5), descomprime con el LZ de rlz.py (f_147ef0) y tambien hace
RLE por filas con escape 127, incluidos los modos espejados.

Uso:
    python bob_dec.py FILE.BOB            -> prueba la cabecera en los offsets 0..64
    python bob_dec.py FILE.BOB 0 12       -> decodifica el frame 12 con cabecera en 0

Cabecera que espera (src = puntero al bloque):

    0x00  u8   b     : tipo en los 7 bits bajos, bit 0x80 = tamano al final del bloque
    0x01  i16  frames
    tipo 0        w,h en +3,+5; datos crudos desde +7
    tipo 1        (w,h) por frame en +3+i*4; datos desde 3+frames*4
    tipo 2,4      w,h en +3,+5; u32[len] por frame en +7; datos desde 7+frames*4
    tipo 3,5      (w,h,u32 len) por frame en +3+i*8; datos desde 3+frames*8

Si la cabecera no aparece en ningun offset, el fichero usa un envoltorio que este
descompresor no conoce: eso es exactamente lo que sigue sin resolverse en .BOB.
"""
import struct
import sys

try:
    from rlz import unpack as lz_unpack
except ImportError:  # ejecutado desde otra ruta
    import os
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from rlz import unpack as lz_unpack


def _i16(d, o):
    return struct.unpack_from("<h", d, o)[0]


def _u32(d, o):
    return struct.unpack_from("<I", d, o)[0]


def header(src, idx=0):
    """Lee la cabecera y devuelve (tipo, frames, w, h, n, s) o None si no cuadra."""
    if len(src) < 7:
        return None
    b = src[0]
    typ, flag = b & 0x7F, bool(b & 0x80)
    if typ > 5:
        return None
    frames = _i16(src, 1)
    if not (1 <= frames <= 4096):
        return None
    try:
        if typ == 0:
            w, h = _i16(src, 3), _i16(src, 5)
            if not (1 <= w <= 512 and 1 <= h <= 512):
                return None
            n = w * h
            s = 7 + n * idx
        elif typ == 1:
            acc = frames * 4 + 3
            for i in range(min(idx, frames)):
                acc += _i16(src, i * 4 + 3) * _i16(src, i * 4 + 5)
            w, h = _i16(src, idx * 4 + 3), _i16(src, idx * 4 + 5)
            if not (1 <= w <= 512 and 1 <= h <= 512):
                return None
            n = w * h
            s = acc
        elif typ in (2, 4):
            w, h = _i16(src, 3), _i16(src, 5)
            if not (1 <= w <= 512 and 1 <= h <= 512):
                return None
            acc = frames * 4 + 7
            for i in range(min(idx, frames)):
                acc += _u32(src, i * 4 + 7)
            n = _u32(src, idx * 4 + 7)
            s = acc
        else:  # 3, 5
            acc = frames * 8 + 3
            for i in range(min(idx, frames)):
                acc += _u32(src, i * 8 + 7)
            w, h = _i16(src, idx * 8 + 3), _i16(src, idx * 8 + 5)
            if not (1 <= w <= 512 and 1 <= h <= 512):
                return None
            n = _u32(src, idx * 8 + 7)
            s = acc
    except struct.error:
        return None
    if s + n > len(src) or n <= 0:
        return None
    return typ, frames, w, h, n, s


def rle(d, off, w, h, mode):
    """RLE por filas con escape 127 (modos 2..5). Los modos 4/5 escriben espejado."""
    out = bytearray()
    for _ in range(h):
        row = bytearray()
        while len(row) < w:
            if off >= len(d):
                return bytes(out + row)
            code = d[off]
            off += 1
            if code == 127:
                if off + 1 >= len(d):
                    return bytes(out + row)
                cnt, val = d[off], d[off + 1]
                off += 2
                row += bytes([val]) * cnt
            else:
                row.append(code)
        row = row[:w]
        out += bytes(reversed(row)) if mode in (4, 5) else row
    return bytes(out)


def frame(src, idx=0, mode=0, stride=0):
    """Devuelve (pixeles, w, h) del frame idx, o None si la cabecera no cuadra."""
    h = header(src, idx)
    if not h:
        return None
    typ, frames, w, hh, n, s = h
    b = src[0] & 0x7F
    flag = bool(src[0] & 0x80)

    if mode == 0:
        if flag:
            q = s + _u32(src, s) - 4
            if q + 4 > len(src):
                return None
            size = struct.unpack_from(">I", src, q)[0] >> 8
        else:
            size = w * hh
        if b in (0, 1):
            px = src[s:s + n]
        else:
            try:
                px = lz_unpack(src[s:s + n], expect=size)
            except Exception:
                return None
        if px is None or len(px) != w * hh:
            return None
        return px, w, hh

    if 2 <= mode <= 5:
        px = rle(src[s:], 0, w, hh, mode)
        return (px, w, hh) if len(px) == w * hh else None

    return None


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        raise SystemExit(0)
    data = open(sys.argv[1], "rb").read()
    if len(sys.argv) >= 3:
        start = int(sys.argv[2], 0)
        idx = int(sys.argv[3]) if len(sys.argv) > 3 else 0
        got = frame(data[start:], idx, 0)
        print("offset", start, "->", None if not got else f"{got[1]}x{got[2]}, {len(got[0])} bytes")
        raise SystemExit(0)

    found = 0
    for start in range(0, 300):
        h = header(data[start:], 0)
        if not h:
            continue
        typ, frames, w, hh, n, s = h
        # solo tipos comprimidos y dimensiones de retrato: el tipo 0 crudo da falsos positivos
        if typ < 2 or not (16 <= w <= 256 and 16 <= hh <= 256):
            continue
        # el ultimo frame debe terminar justo al final del fichero
        last = frames - 1
        h2 = header(data[start:], last)
        if not h2:
            continue
        if h2[5] + h2[4] != len(data) - start:
            continue
        got = frame(data[start:], 0, 0)
        if got:
            print(f"  offset {start}: tipo {typ}, {frames} frames, {w}x{hh} — cuadra con el fichero")
            found += 1
    print(f"{len(data)} bytes, cabeceras que cuadran: {found}")
