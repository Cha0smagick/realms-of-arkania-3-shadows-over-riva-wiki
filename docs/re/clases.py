import json, os

OUT = os.path.dirname(os.path.abspath(__file__))

clases = [
    dict(ace="GAUKLE", es_m="Juglar", es_f="Juglar", de_m="Gaukler", de_f="Gauklerin"),
    dict(ace="JAEGER", es_m="Cazador", es_f="Cazadora", de_m="Jäger", de_f="Jägerin"),
    dict(ace="KRIEGE", es_m="Guerrero", es_f="Guerrera", de_m="Krieger", de_f="Kriegerin"),
    dict(ace="STREUN", es_m="Vagabundo", es_f="Vagabunda", de_m="Streuner", de_f="Streunerin"),
    dict(ace="THORWA", es_m="Thorwalo", es_f="Thorwala", de_m="Thorwaler", de_f="Thorwalerin"),
    dict(ace="ZWERG", es_m="Enano", es_f="Enana", de_m="Zwerg", de_f="Zwergin"),
    dict(ace="HEXE", es_m="Brujo", es_f="Bruja", de_m="Hexer", de_f="Hexe"),
    dict(ace="DRUIDE", es_m="Druida", es_f="Druida", de_m="Druide", de_f="Druidin"),
    dict(ace="MAGIER", es_m="Mago", es_f="Maga", de_m="Magier", de_f="Magierin"),
    dict(ace="ELF", es_m="Elfo (pradera, nieve, bosque)", es_f="Elfa (pradera, nieve, bosque)",
         de_m="Auelf, Firnelf, Waldelf", de_f="Auelfe, Firnelfe, Waldelfe"),
]

json.dump(clases, open(os.path.join(OUT, "clases.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("clases:", len(clases))
for c in clases:
    print(f"  {c['ace']:8s} {c['es_m']:34s} | {c['de_m']}")
