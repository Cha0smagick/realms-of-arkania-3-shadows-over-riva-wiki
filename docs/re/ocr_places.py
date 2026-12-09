import re, json, os

SRC = r"C:\Users\USER\.vidscan\out\roa3-any\index.md"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data"

txt = open(SRC, encoding="utf-8").read()
start = txt.find("## On-screen text (OCR)")
ocr = txt[start:]

# lineas: - `MM:SS` texto
rows = []
for m in re.finditer(r"- `(\d\d:\d\d)` (.*)", ocr):
    t, s = m.group(1), m.group(2)
    rows.append((t, s))

print("lineas OCR:", len(rows))

# titulos de lugar: frases sin digitos con Riva / of / Field / Temple / Harbor / Sewers...
pat = re.compile(r"\b((?:[A-Z][A-Za-z'’]+(?:\s+(?:of|the|in|Town|Field|Level|Cemetary|Cemetery))?)(?:\s+[A-Z][A-Za-z'’]+){0,3})\b")
known = []
for t, s in rows:
    for m in pat.finditer(s):
        cand = m.group(1).strip()
        if len(cand) > 8 and not re.search(r"\d", cand):
            if any(k in cand for k in ("Riva", "Boron", "Temple", "Harbor", "Harbour", "Sewer",
                                       "Magician", "Tower", "Market", "Field", "Cemetary", "Castle",
                                       "Fortress", "Travia", "Phex", "Efferd", "Tsa", "Rahja", "Firun")):
                known.append((t, cand))

seen = set()
uniq = []
for t, c in known:
    k = c.lower()
    if k in seen:
        continue
    seen.add(k)
    uniq.append((t, c))

print("titulos de lugar detectados:", len(uniq))
for t, c in uniq[:40]:
    print(f"  {t}  {c}")

json.dump([dict(t=t, text=c) for t, c in uniq], open(os.path.join(OUT, "rutas_ocr.json"), "w",
          encoding="utf-8"), ensure_ascii=False, indent=1)
