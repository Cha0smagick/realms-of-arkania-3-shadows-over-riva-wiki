import hashlib, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DL = os.path.join(ROOT, "wiki", "downloads")
OUT = os.path.join(ROOT, "wiki", "_src", "data", "descargas.json")


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


rows = []
for name in sorted(os.listdir(DL)):
    p = os.path.join(DL, name)
    if not os.path.isfile(p):
        continue
    rows.append(dict(
        name=name,
        bytes=os.path.getsize(p),
        sha256=sha256(p),
    ))

json.dump(rows, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(rows)} ficheros")
for r in rows:
    print(f"  {r['name']:46s} {r['bytes']:>10d}  {r['sha256'][:16]}…")
