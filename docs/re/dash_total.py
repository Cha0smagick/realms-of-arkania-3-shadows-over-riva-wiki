import io, glob, os

D = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\pages"
tot = 0
rows = []
for f in sorted(glob.glob(os.path.join(D, "*.mjs"))):
    s = io.open(f, encoding="utf-8").read()
    n = s.count("\u2014")
    tot += n
    if n:
        rows.append((n, os.path.basename(f)))
rows.sort(reverse=True)
print("rayas en total:", tot)
for n, f in rows:
    print(f"  {n:3d}  {f}")
