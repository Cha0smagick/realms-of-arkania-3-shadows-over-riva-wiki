import os, sys, zipfile
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ace as A
import acedec as D
import rlz

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
FR = os.path.join(ROOT, "_research", "ace_frames")
SHEETS = os.path.join(ROOT, "wiki", "assets", "img", "ace")
os.makedirs(FR, exist_ok=True)
os.makedirs(SHEETS, exist_ok=True)


def frame_rgba(d, fr):
    data = d[fr["data_off"]:fr["data_off"] + fr["sz"]]
    w, h = fr["w"], fr["h"]
    if w <= 0 or h <= 0 or w > 1024 or h > 1024:
        return None
    mode = fr["f"]
    if mode == 1:
        raw, _ = D.rle7f(data, w, h)
    elif mode == 2:
        raw = D.packbits(data, fr["sz"])[: w * h]
        raw += b"\x00" * (w * h - len(raw))
    elif mode == 0:
        raw = data[: w * h]
        raw += b"\x00" * (w * h - len(raw))
    else:
        raw = rlz.unpack(data, w * h)
        if raw is None:
            return None
    im = Image.frombytes("P", (w, h), raw)
    im.putpalette([c for rgb in D.pal(d) for c in rgb])
    rgba = im.convert("RGBA")
    px = rgba.load()
    for y in range(h):
        for x in range(w):
            if im.getpixel((x, y)) == 0:
                px[x, y] = (0, 0, 0, 0)
    return rgba


def sheet(images, cols=6, cell=96):
    if not images:
        return None
    rows = (len(images) + cols - 1) // cols
    canvas = Image.new("RGBA", (cols * cell, rows * cell), (18, 10, 11, 255))
    for i, im in enumerate(images):
        t = im.copy()
        t.thumbnail((cell - 6, cell - 6), Image.LANCZOS)
        x = (i % cols) * cell + (cell - t.width) // 2
        y = (i // cols) * cell + (cell - t.height) // 2
        canvas.alpha_composite(t, (x, y))
    return canvas


total = 0
manifest = []
for name in sorted(A.aces):
    d = A.aces[name]
    info = A.parse(d)
    outdir = os.path.join(FR, name.replace(".ACE", ""))
    firsts = []
    n_ok = n_skip = 0
    for s in info["seqs"]:
        try:
            frames = A.frames(d, s)
        except Exception:
            continue
        got_one = False
        for i, fr in enumerate(frames):
            im = frame_rgba(d, fr)
            if im is None:
                n_skip += 1
                continue
            os.makedirs(outdir, exist_ok=True)
            im.save(os.path.join(outdir, f"s{s['idx']:02d}_f{i:03d}.png"), optimize=True)
            n_ok += 1
            if not got_one:
                firsts.append(im)
                got_one = True
    if n_ok:
        sh = sheet(firsts)
        sh.save(os.path.join(SHEETS, name.replace(".ACE", "").lower() + ".png"), optimize=True)
        manifest.append(dict(name=name, seqs=len(info["seqs"]), ok=n_ok, skip=n_skip,
                             sheet=name.replace(".ACE", "").lower()))
        total += n_ok
    print(f"{name:16s} ok={n_ok:4d} lzw={n_skip:4d}")

print("frames extraidos:", total)
import json
json.dump(manifest, open(os.path.join(ROOT, "_research", "ace_manifest.json"), "w"), indent=1)
print("ficheros con salida:", len(manifest))

