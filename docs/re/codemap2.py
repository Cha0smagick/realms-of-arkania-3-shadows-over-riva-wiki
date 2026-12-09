import os, re, json

SRC = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research\riva-src\Quelle\cpp"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data"

rx = re.compile(r"Code 0x([0-9a-fA-F]{6})-0x([0-9a-fA-F]{6})")
mods = {}
for fn in os.listdir(SRC):
    if not fn.upper().endswith(".CPP"):
        continue
    head = open(os.path.join(SRC, fn), encoding="utf-8", errors="ignore").read(2500)
    m = rx.search(head)
    if not m:
        continue
    a, b = int(m.group(1), 16), int(m.group(2), 16)
    name = fn.rsplit("_P", 1)[0]
    cur = mods.get(name)
    mods[name] = (min(a, cur[0]) if cur else a, max(b, cur[1]) if cur else b)

rows = sorted((a, b, n) for n, (a, b) in mods.items())
runs = []
for a, b, n in rows:
    if runs and a <= runs[-1]["end"]:
        runs[-1]["end"] = max(runs[-1]["end"], b)
        runs[-1]["mods"].add(n)
    else:
        runs.append(dict(start=a, end=b, mods={n}))

CODE_START, CODE_END = 0x10000, 0x10000 + 1627696
covered = sum(r["end"] - r["start"] for r in runs)

gaps = []
cur = CODE_START
for r in runs:
    if r["start"] - cur > 0:
        gaps.append(dict(start=cur, end=r["start"], size=r["start"] - cur))
    cur = max(cur, r["end"])
if CODE_END - cur > 0:
    gaps.append(dict(start=cur, end=CODE_END, size=CODE_END - cur))
gaps.sort(key=lambda g: -g["size"])

out = dict(
    total=CODE_END - CODE_START, covered=covered,
    runs=[dict(start=r["start"], end=r["end"], size=r["end"] - r["start"],
               mods=sorted(r["mods"])) for r in runs],
    gaps=gaps,
)
json.dump(out, open(os.path.join(OUT, "modulos.json"), "w", encoding="utf-8"), indent=1)
print(f"tramos {len(runs)}  cubierto {covered} ({100*covered/(CODE_END-CODE_START):.1f}%)")
print(f"huecos {len(gaps)}  mayor {gaps[0]['size']} B en {gaps[0]['start']:#x}")
for g in gaps[:6]:
    print(f"  hueco {g['start']:#08x}-{g['end']:#08x}  {g['size']:6d} B")
