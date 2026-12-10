import re, json

SRC = r"C:\Users\USER\.vidscan\out\roa3-100\index.md"
txt = open(SRC, encoding="utf-8").read()
start = txt.find("## On-screen text (OCR)")
ocr = txt[start:]

rows = [(m.group(1), m.group(2)) for m in re.finditer(r"- `(\d\d:\d\d(?: \d\d:\d\d)?)` (.*)", ocr)]
print("lineas OCR:", len(rows))

pat = re.compile(r"\b((?:[A-Z][A-Za-z'’]+)(?:\s+(?:of|the|in|Town|Field|Level|Cemetary|Cemetery))?(?:\s+[A-Z][A-Za-z'’]+){0,3})\b")
known = []
for t, s in rows:
    for m in pat.finditer(s):
        c = m.group(1).strip()
        if len(c) > 8 and not re.search(r"\d", c):
            if any(k in c for k in ("Riva", "Boron", "Temple", "Harbor", "Harbour", "Sewer",
                                    "Magician", "Tower", "Market", "Field", "Cemetary", "Castle",
                                    "Fortress", "Travia", "Phex", "Efferd", "Tsa", "Rahja", "Firun",
                                    "Orcs", "Hoberk")):
                known.append((t, c))

seen, uniq = set(), []
for t, c in known:
    if c.lower() in seen:
        continue
    seen.add(c.lower())
    uniq.append((t, c))

print("lugares detectados:", len(uniq))
for t, c in uniq[:30]:
    print(f"  {t}  {c}")

# nombres de split visibles
cands = set()
for t, s in rows:
    for m in re.finditer(r"(Defeat\s?\w+|Guild\s?ad\w+|Help\s?S\w+|Acquaint\s?\w+|Deliver\s?\w+|Enter\s?mag\w+)", s):
        cands.add(m.group(1))
print("\nnombres de split:", sorted(cands))
