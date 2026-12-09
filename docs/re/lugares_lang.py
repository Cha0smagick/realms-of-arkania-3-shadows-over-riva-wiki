import re, json, io, os

A = {
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF",
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\DATA\RIVA.ALF",
}
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\_research"

pat = re.compile(r"([A-Z\u00c0-\u017f][^\x00\n]{2,40})\x00(-?\d{1,5}),(-?\d{1,5})\x00")

res = {}
for lang, path in A.items():
    t = open(path, "rb").read().decode("cp850", errors="ignore")
    seen = {}
    for name, x, y in pat.findall(t):
        n = " ".join(name.split())
        key = (int(x), int(y))
        if key in seen:
            continue
        if "!" in n or n.lower().startswith("dummy"):
            continue
        seen[key] = n
    res[lang] = seen
    print(f"{lang}: {len(seen)} lugares")

common = sorted(set(res["ES"]) & set(res["DE"]))
print("coordenadas en ambos:", len(common))
only_es = sorted(set(res["ES"]) - set(res["DE"]))
only_de = sorted(set(res["DE"]) - set(res["ES"]))
print("solo ES:", len(only_es), only_es[:6])
print("solo DE:", len(only_de), only_de[:6])

rows = []
for k in common:
    rows.append(dict(x=k[0], y=k[1], es=res["ES"][k], de=res["DE"][k]))
rows.sort(key=lambda r: r["es"])
json.dump(rows, io.open(os.path.join(OUT, "lugares_es_de.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("\nmuestra:")
for r in rows[:8]:
    print(f"  ({r['x']:5d},{r['y']:5d})  ES: {r['es'][:40]:40s} | DE: {r['de'][:40]}")
