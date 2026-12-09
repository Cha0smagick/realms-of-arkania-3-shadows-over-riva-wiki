import os, sys, struct
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ace as A
import acedec as D
import rlz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "wiki", "assets", "img", "anim")
os.makedirs(OUT, exist_ok=True)


def frame_pal(d, fr):
    data = d[fr["data_off"]:fr["data_off"] + fr["sz"]]
    w, h = fr["w"], fr["h"]
    if w <= 0 or h <= 0 or w > 512 or h > 512:
        return None
    if fr["f"] == 1:
        raw, _ = D.rle7f(data, w, h)
    elif fr["f"] == 2:
        raw = D.packbits(data, fr["sz"])[: w * h]
        raw += b"\x00" * (w * h - len(raw))
    elif fr["f"] == 0:
        raw = data[: w * h]
        raw += b"\x00" * (w * h - len(raw))
    else:
        raw = rlz.unpack(data, w * h)
        if raw is None:
            return None
    im = Image.frombytes("P", (w, h), raw)
    im.putpalette([c for rgb in D.pal(d) for c in rgb])
    return im


made = skipped = 0
manifest = []
for name in sorted(A.aces):
    d = A.aces[name]
    info = A.parse(d)
    base = name.replace(".ACE", "")
    for s in info["seqs"]:
        try:
            frames = A.frames(d, s)
        except Exception:
            continue
        imgs = []
        for fr in frames:
            im = frame_pal(d, fr)
            if im is None:
                imgs = []
                break
            imgs.append((fr, im))
        if len(imgs) < 2:
            skipped += 1
            continue
        W = max(fr["x"] + fr["w"] for fr, _ in imgs)
        H = max(fr["y"] + fr["h"] for fr, _ in imgs)
        if W <= 0 or H <= 0 or W > 512 or H > 512:
            skipped += 1
            continue
        canvas = []
        for fr, im in imgs:
            c = Image.new("P", (W, H), 0)
            c.putpalette(im.getpalette())
            c.paste(im, (max(0, fr["x"]), max(0, fr["y"])))
            canvas.append(c)
        path = os.path.join(OUT, f"{base.lower()}_s{s['idx']:02d}.gif")
        try:
            canvas[0].save(path, save_all=True, append_images=canvas[1:], duration=120,
                           loop=0, transparency=0, disposal=2, optimize=True)
        except Exception:
            skipped += 1
            continue
        made += 1
        manifest.append(dict(file=name, seq=s["idx"], w=W, h=H, frames=len(canvas)))

print("gifs:", made, "saltados:", skipped)
import json
json.dump(manifest, open(os.path.join(ROOT, "_research", "anim.json"), "w"), ensure_ascii=False, indent=1)
total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
print("tamano total:", round(total / 1048576, 1), "MB")
