# -*- coding: utf-8 -*-
"""Detector de muletillas de texto automatico en las paginas de la wiki.
No juzga la prosa: cuenta patrones concretos y da un numero por fichero."""
import io, os, re, glob

PAGES = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "wiki", "_src", "pages")

TELLS = [
    # ingles
    (r"\bnot (?:just|only|merely)\b", "not just/only"),
    (r"\bis not (?:a|an|the)?\s*\w+[,.]?\s*it is\b", "is not X, it is Y"),
    (r"\bthe honest\b|\bhonestly\b|\bto be honest\b", "honest*"),
    (r"\bworth (?:knowing|noting|saying)\b", "worth knowing/noting"),
    (r"\bdeliberate(?:ly)?\b", "deliberate"),
    (r"\bin practice\b", "in practice"),
    (r"\bthe part that matters\b|\bwhat matters\b", "what matters"),
    (r"\bexactly\b", "exactly"),
    (r"\bprecisely\b", "precisely"),
    (r"\barguably\b", "arguably"),
    (r"\bif you only\b", "if you only"),
    (r"\btwo things\b|\bthree things\b|\bten rules\b", "two/three things"),
    (r"\bwhich is (?:exactly|why|what)\b", "which is why"),
    (r"\bno guesswork\b|\bnothing invented\b|\bnot invented\b", "nothing invented"),
    (r"\bthis is a\b", "this is a"),
    (r"\bthe whole (?:thing|point)\b", "the whole thing"),
    (r"\bare (?:not|n't) (?:the )?(?:art|point)\b", "art/point"),
    # espanol
    (r"\bsin (?:adornos|inventar|relleno)\b", "sin adornos/inventar"),
    (r"\bno es (?:un|una|el|la)?\s*\w+[,.]?\s*(?:es|sino)\b", "no es X, es Y"),
    (r"\bla parte que (?:importa|cuenta)\b", "la parte que importa"),
    (r"\bvale la pena\b", "vale la pena"),
    (r"\ben la practica\b|\ben la pr\u00e1ctica\b", "en la practica"),
    (r"\bdos cosas\b|\btres cosas\b", "dos/tres cosas"),
]

dash = re.compile(r"[—–]")

rows = []
for f in sorted(glob.glob(os.path.join(PAGES, "*.mjs"))):
    src = io.open(f, encoding="utf-8").read()
    words = len(re.findall(r"[A-Za-z\u00c0-\u017f]{3,}", src))
    if words < 400:
        continue
    hits = {}
    for pat, name in TELLS:
        n = len(re.findall(pat, src, re.I))
        if n:
            hits[name] = n
    dashes = len(dash.findall(src))
    score = sum(hits.values())
    rows.append((score, dashes, words, os.path.basename(f), hits))

rows.sort(reverse=True)
print(f"{'score':>5} {'dash':>5} {'words':>6}  pagina")
for score, dashes, words, name, hits in rows:
    print(f"{score:5d} {dashes:5d} {words:6d}  {name}   {dict(sorted(hits.items(), key=lambda x: -x[1])[:5])}")
print("\ntotal paginas con prosa:", len(rows))
