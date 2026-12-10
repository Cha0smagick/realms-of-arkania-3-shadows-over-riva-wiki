import os, re, io

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki"
pat_gif_to_png = re.compile(r'<a [^>]*href="([^"]*\.png)"[^>]*>\s*<img [^>]*src="([^"]*\.gif)"', re.S)
pat_png_to_png = re.compile(r'<a [^>]*href="([^"]*\.png)"[^>]*>\s*<img [^>]*src="([^"]*\.png)"', re.S)

hits = {}
for dp, dn, fn in os.walk(ROOT):
    if any(s in dp for s in ("_src", "docs", "assets", "downloads", ".git")):
        continue
    if "index.html" not in fn:
        continue
    p = os.path.join(dp, "index.html")
    h = io.open(p, encoding="utf-8", errors="ignore").read()
    for m in pat_gif_to_png.finditer(h):
        hits.setdefault("gif->png", []).append((os.path.relpath(p, ROOT), m.group(1)))
    for m in pat_png_to_png.finditer(h):
        hits.setdefault("png->png", []).append((os.path.relpath(p, ROOT), m.group(1)))

for k, v in hits.items():
    print(k, len(v))
    seen = set()
    for f, href in v:
        key = href.rsplit("/", 1)[0]
        if (f.split(os.sep)[0], key) in seen:
            continue
        seen.add((f.split(os.sep)[0], key))
        if len(seen) > 8:
            print("   ...")
            break
        print("   ", f, "->", href)
