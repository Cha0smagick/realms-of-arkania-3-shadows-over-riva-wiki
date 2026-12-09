import os, re, json

WIKI = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki"
rows = []
for root, dirs, files in os.walk(WIKI):
    if "index.html" not in files:
        continue
    if "_src" in root or "docs" in root.replace(WIKI, "")[:6]:
        continue
    p = os.path.join(root, "index.html")
    html = open(p, encoding="utf-8", errors="ignore").read()
    m = re.search(r"<main[^>]*>(.*?)</main>", html, re.S)
    body = m.group(1) if m else html
    text = re.sub(r"<script.*?</script>", " ", body, flags=re.S)
    text = re.sub(r"<style.*?</style>", " ", text, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    rel = "/" + os.path.relpath(root, WIKI).replace("\\", "/")
    if rel == "/.":
        rel = "/"
    rows.append(dict(path=rel, words=len(text.split()), chars=len(text), imgs=len(re.findall(r"<img ", body)),
                     tables=len(re.findall(r"<table", body))))

rows.sort(key=lambda r: r["words"])
thin = [r for r in rows if r["words"] < 40 and r["imgs"] == 0 and r["tables"] == 0]
print(f"paginas: {len(rows)}   sospechosas (<40 palabras, sin imagen ni tabla): {len(thin)}")
for r in rows[:15]:
    print(f"  {r['words']:5d} palabras  {r['tables']} tablas  {r['imgs']} img  {r['path']}")
json.dump(rows, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pages_audit.json"), "w"), indent=1)
