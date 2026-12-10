# -*- coding: utf-8 -*-
"""Clasifica los 477 objetos por tipo.

Motivo: los campos del motor (c8 ranura, c9 clase) NO dan un tipo util:
la ranura 1 mezcla venenos, provisiones y armaduras. La clasificacion se hace
por nombre (espanol + aleman), que es dato del juego, y se contrasta con la
ranura en la pagina.
"""
import json, io
from collections import defaultdict

SRC = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data\objetos.json"
OUT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\data\tipos.json"

# (clave, etiqueta, subcadenas)  -> la primera regla que casa gana
RULES = [
    ("magia", "Quest & magic items",
     ["bola de cristal", "escudo mágico", "escudo magico", "vara de borbarad", "urna",
      "huevo de borbarad", "excretor", "arcano", "fluido", "caminos", "hechizo"]),
    ("llaves", "Keys", ["llave", "manojo", "schlüssel", "ganzúa", "ganzua", "dietrich"]),
    ("documentos", "Books, letters & documents",
     ["receta", "documento", "carta ", "carta(", "carta de", "libro", "pergamino", "diario",
      "plano", "testamento", "título", "titulo", "cuaderno", "lista de miembros", "glorificaciones",
      "traducción", "traduccion", "certificado", "resguardo", "obligación", "daimonicon", "codex",
      "arcano", "caminos sin nombre", "trilogia", "buch", "brief", "rezept", "urkunde", "schrift"]),
    ("pociones", "Potions & elixirs",
     ["elixir", "pócima", "pocima", "poción", "pocion", "tisana", "supertisana", "expurgicum",
      "vomicum", "miastmaticum", "antídoto", "antidoto", "cura milagrosa", "anti-hipnótico",
      "anti-hipnotico", "gragea", "trank", "elixier", "heiltrank"]),
    ("venenos", "Poisons",
     ["veneno", "colchicum", "fuego hylailo", "polvos mágicos", "polvos magicos", "polvo de fuego",
      "gift", "schlafgift"]),
    ("hierbas", "Herbs & reagents",
     ["trébol", "trebol", "musgo", "amanita", "hoja", "flor", "raíz", "raiz", "tallo", "saúco",
      "sauco", "verbena", "brezo", "seta", "telaraña", "telarana", "espina", "rama", "brote",
      "cicuta", "mandrágora", "mandragora", "selenicereus", "turnera", "withania", "cúrcuma",
      "curcuma", "belladona", "muérdago", "muerdago", "opio", "loto", "acónito", "aconito",
      "kraut", "pilz", "wurzel", "blüte", "bluete",
      "piel de nutria", "otterfell", "oído de lince", "luchsohr"]),
    ("comida", "Food & drink",
     ["cerveza", "vino", "aguardiente", "pan", "morral", "cantimplora", "agua", "pescado",
      "regaliz", "caramelo", "pepino", "provisiones", "paquetito", "bier", "wein", "brot",
      "wasser", "fisch"]),
    ("espadas", "Swords",
     ["espada", "mandoble", "sable", "cimatarra", "cimitarra", "florete", "estoque", "espadín",
      "matadragones", "corcesca", "schwert", "säbel", "sabel", "degen"]),
    ("dagas", "Daggers & knives",
     ["daga", "cuchillo", "puñal", "punal", "navaja", "dolch", "messer",
      "dientes incisivos", "schneidzahn"]),
    ("hachas", "Axes, maces & flails",
     ["hacha", "maza", "martillo", "mangual", "garrote", "clava", "látigo", "latigo", "fusta",
      "axt", "beil", "hammer", "streitkolben", "peitsche",
      "pilluelo", "brabakbengel", "matafocas", "robbentöter"]),
    ("astas", "Polearms & thrown",
     ["pica", "alabarda", "partesana", "espontón", "esponton", "tridente", "arpón", "arpon",
      "jabalina", "garrocha", "chuzo", "vara", "hoz", "guadaña", "guadana", "disco", "estaca",
      "lengua de basilisco", "nariz de orco", "uña de escarabajo", "una de escarabajo", "buyada",
      "gruufhai", "pico de cuervo", "machete", "azada", "pala", "trillo", "speer", "spieß",
      "sense", "sichel", "cazador de ogros", "ogerfänger", "uña de dragón", "drachenklaue"]),
    ("arcos", "Bows, crossbows & ammunition",
     ["arco", "ballesta", "cerbatana", "honda", "flecha", "virote", "piedra", "bogen", "armbrust",
      "pfeil", "bolzen", "onda", "schleuder"]),
    ("escudos", "Shields", ["escudo", "schild"]),
    ("armaduras", "Armour",
     ["armadura", "loriga", "coracina", "coraza", "jubón", "jubon", "cota", "piel de sapo",
      "rüstung", "ruestung", "panzer", "kettenhemd"]),
    ("yelmos", "Helmets", ["yelmo", "almete", "cimera", "helm"]),
    ("calzado", "Clothing & footwear",
     ["botas", "zapatos", "camisa", "pantalón", "pantalon", "toga", "abrigo", "chaqueta", "manta",
      "cinturón", "cinturon", "cinta de la frente", "stiefel", "schuh", "hemd", "hose", "mantel",
      "escarcela", "waffenrock"]),
    ("luz", "Light & containers",
     ["antorcha", "lámpara", "lampara", "luz de luna", "botella", "redoma", "caldero", "saco de",
      "caja de", "fackel", "lampe", "flasche"]),
    ("joyas", "Jewellery & valuables",
     ["anillo", "amuleto", "joya", "aro", "brazalete", "pulsera", "broche", "medallón", "medallon",
      "diadema", "piedra preciosa", "diamante", "cristal", "prisma", "monedas", "estatuilla",
      "pedazo", "ring", "juwel", "kette", "armband"]),
    ("instrumentos", "Instruments",
     ["arpa", "laúd", "laud", "flauta", "cuerno", "cuerna", "harfe", "laute", "flöte", "floete",
      "horn"]),
    ("herramientas", "Tools & gear",
     ["barreta", "anzuelo", "escalera", "gancho", "espejo", "instrumento", "alquimia", "aceite",
      "cerillas", "amolar", "cubierto", "cacharro", "red", "soga", "cadena", "manivela", "tenazas",
      "herramienta", "carbón", "carbon", "grasa", "varita", "escoba", "dummy", "mano inerme",
      "manos", "seil", "werkzeug", "spiegel", "angel",
      "cola dorada", "goldleim", "bola de mineral", "erzklumpen"]),
]

data = json.load(io.open(SRC, encoding="utf-8"))

by_item = {}
groups = defaultdict(list)
unmatched = []

for x in data:
    hay = (x["name"] + " " + x.get("de", "")).lower()
    for key, label, subs in RULES:
        if any(s in hay for s in subs):
            by_item[str(x["i"])] = key
            groups[key].append(x["i"])
            break
    else:
        unmatched.append(x)

order = list(dict.fromkeys(k for k, _, _ in RULES))
labels = {k: l for k, l, _ in RULES}
order = [k for k in order if k in groups]

print("tipos:", len(order))
for k in order:
    print("  %-14s %-34s %3d" % (k, labels[k], len(groups[k])))
print("sin clasificar:", len(unmatched))
for x in unmatched:
    print("   %3d  %-34s %s" % (x["i"], x["name"][:34], x["de"]))

io.open(OUT, "w", encoding="utf-8", newline="\n").write(json.dumps(
    dict(labels=labels, order=order, groups={k: groups[k] for k in order}, byItem=by_item),
    ensure_ascii=False, indent=1))
print("escrito", OUT)
