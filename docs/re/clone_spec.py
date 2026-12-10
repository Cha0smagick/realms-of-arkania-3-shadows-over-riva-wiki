# -*- coding: utf-8 -*-
"""Genera el plano de clonacion: un JSON con lo que esta decodificado y como encaja.
Fuente: los datos ya extraidos y los documentos de formato del proyecto."""
import json, io, os
from collections import Counter, defaultdict

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
D = os.path.join(ROOT, "wiki", "_src", "data")
OUT = os.path.join(ROOT, "wiki", "downloads", "roa3-clone-spec.json")

def load(name):
    return json.load(io.open(os.path.join(D, name), encoding="utf-8"))

mods = load("modulos.json")
inv = load("inventario.json")
obj = load("objetos.json")
hech = load("hechizos.json")
tal = load("talentos.json")
mst = load("mascaras.json")
lug = load("lugares_slugs.json")
ace = load("ace.json")
anim = load("anim.json")
son = load("sonidos.json")
mon = load("monstruos.json")
dia = load("dialogos.json")
npc = load("npc_names.json")

# familias de modulos por prefijo reconocible
FAM = {
    "fi_": "render de tablero de combate (field)",
    "fight": "resolucion de combate",
    "ace": "animaciones .ACE",
    "tower": "torre del mago",
    "mine": "minas enanas",
    "ship": "pecio / barco",
    "star": "importacion de partidas (Star Trail)",
    "tdm": "sistema de mapa/terreno (tdm*)",
    "amap": "automapa",
    "ch_": "hoja de personaje",
    "loc_": "carga de localizaciones",
    "pool": "memoria/pool de recursos",
    "lang": "idiomas",
    "gz_": "funciones sin modulo nombrado",
    "fz_": "funciones sin modulo nombrado (overlay)",
}
fam_count = Counter()
fam_examples = defaultdict(list)
for run in mods["runs"]:
    for m in run["mods"]:
        for k, label in FAM.items():
            if m.startswith(k):
                fam_count[k] += 1
                if len(fam_examples[k]) < 6:
                    fam_examples[k].append(m)
                break

pct = round(100.0 * mods["covered"] / mods["total"], 1)

spec = {
    "game": {
        "title": "Realms of Arkania III: Schatten über Riva (1996, Attic)",
        "build_analysed": "German 1.12 (RIVA.EXE, DOS/4GW)",
        "others": "English 1.01; German 1.00 is the buggy original",
    },
    "binary": {
        "image_bytes": mods["total"],
        "code_with_named_module": mods["covered"],
        "coverage_percent": pct,
        "disassembled_instructions": 547437,
        "known_function_starts": 6136,
        "architecture": "DOS 32-bit protected mode, overlay-based: the resident core plus overlays swapped per scene",
        "module_families": [
            {"prefix": k, "meaning": FAM[k], "modules": fam_count[k], "examples": fam_examples[k]}
            for k in sorted(fam_count, key=lambda x: -fam_count[x])
        ],
    },
    "container": {
        "file": "RIVA.ALF",
        "entries": len(inv),
        "table_offset_field": "0x0A (int32)",
        "count_field": "0x0E (int16)",
        "entry_bytes": 28,
        "entry_layout": [
            "0..12  nombre (13 B, ASCIIz)",
            "14    tamaño (int32)",
            "18    4 B sin identificar",
            "22    4 B sin identificar",
            "24    offset del blob (int32)",
        ],
        "blob_prefix": "0x30 bytes de cabecera por entrada antes de los datos",
    },
    "formats": [
        {"ext": "ASF", "n": 294, "state": "decoded", "layout": "20 B cabecera ('ASF ', v, type, 'PITC', rate=22050) + PCM u8 mono"},
        {"ext": "ACE", "n": 128, "state": "decoded", "layout": "8 B ('ACE\\0', v, secuencias, velocidad) + tabla de secuencias 16 B + frames 14 B + paleta 768 B"},
        {"ext": "AIF", "n": 119, "state": "decoded", "layout": "imagen tipo 3 comprimida PP20"},
        {"ext": "XDF", "n": 103, "state": "decoded", "layout": "dialogo: 2.257 lineas extraidas"},
        {"ext": "MOF/MOV", "n": 194, "state": "unknown", "layout": "objetos de mapa; MOF 68 B fijos, MOV variable"},
        {"ext": "BOB", "n": 90, "state": "unknown", "layout": "retratos; mismo LZ que .ACE, falta la cabecera"},
        {"ext": "LXT", "n": 53, "state": "decoded", "layout": "tablas de cadenas (nombres, mensajes, recetas)"},
        {"ext": "NVF", "n": 92, "state": "decoded", "layout": "2.592 imagenes: tipos 0-5 (sprites, cabezas, monstruos, mapas)"},
        {"ext": "DAT", "n": 44, "state": "decoded", "layout": "tablas: objetos, hechizos, monstruos, talentos..."},
        {"ext": "MST/MSK/ANN", "n": 81, "state": "partial", "layout": "rejilla 2 b/celda, ceil(ancho/4) B por fila; semantica de los 4 codigos sin probar"},
        {"ext": "APA", "n": 20, "state": "partial", "layout": "parches 6x6, 6 u16 por parche, posiciones fuera del fichero"},
        {"ext": "LST", "n": 22, "state": "decoded", "layout": "listas de posiciones, registros de 7 B"},
        {"ext": "RAW", "n": 18, "state": "unknown", "layout": "datos crudos de efectos"},
        {"ext": "NPC", "n": 8, "state": "unknown", "layout": "~1.5 KB por fichero"},
        {"ext": "HMI", "n": 1, "state": "unknown", "layout": "MIDI Roland"},
    ],
    "tables": {
        "items": {
            "files": ["ITEMS.DAT", "ITEMNAME.LXT"],
            "records": len(obj),
            "record_bytes": 16,
            "name_rule": "ITEMNAME.LXT guarda base.singular.plural; singular = p0+p1, plural = p0+p2",
            "fields": [
                {"off": "+0", "name": "c0", "type": "u16", "meaning": "?"},
                {"off": "+2", "name": "c2", "type": "u16", "meaning": "?"},
                {"off": "+4", "name": "icon", "type": "u8", "meaning": "indice de icono en ITEMS.NVF", "status": "verified"},
                {"off": "+6", "name": "flags", "type": "u16", "meaning": "palabra de flags", "status": "verified (16 valores)"},
                {"off": "+8", "name": "slot", "type": "u8", "meaning": "ranura de equipo (0-14)", "status": "verified"},
                {"off": "+9", "name": "class", "type": "u8", "meaning": "categoria de objeto", "status": "verified"},
                {"off": "+10", "name": "weight", "type": "u16", "meaning": "peso en onzas", "status": "verified"},
                {"off": "+12", "name": "price", "type": "u16", "meaning": "precio base", "status": "verified"},
                {"off": "+14", "name": "coin", "type": "u8", "meaning": "multiplicador: 1 cobre, 10 plata, 100 oro", "status": "verified"},
                {"off": "+15", "name": "tbl", "type": "u8", "meaning": "fila en la tabla de armas/armaduras", "status": "verified"},
            ],
        },
        "spells": {
            "records": len(hech),
            "fields": [
                {"name": "n", "meaning": "nombre"},
                {"name": "t", "values": dict(Counter(x["t"] for x in hech)), "meaning": "grupo de la tabla (sin documentar)"},
                {"name": "a", "meaning": "las tres caracteristicas de la prueba de hechizo"},
            ],
            "test": "el hechizo se lanza contra 3 caracteristicas; cada una se tira y se descuenta la diferencia",
        },
        "talents": {
            "records": len(tal),
            "fields": [{"name": "es"}, {"name": "de"}, {"name": "group", "values": dict(Counter(x["group"] for x in tal))}],
            "note": "los valores numericos por clase no se publicaron porque la terna de bytes no se pudo probar",
        },
        "creatures": {"records": len(mon), "fields": [{"name": "n"}, {"name": "i", "meaning": "sprite extraido del juego"}]},
        "npcs": {"records": len(npc), "note": "nombres; los ficheros .NPC (8, ~1.5 KB) siguen sin lector"},
        "places": {"records": len(lug), "fields": [{"name": "x"}, {"name": "y"}, {"name": "name"}, {"name": "slug"}]},
        "animations": {"files": len(ace), "sequences": len(anim), "field_frames": sum(x.get("frames", 0) for x in anim)},
        "sounds": {"files": len(son), "rates": sorted({x["rate"] for x in son})},
        "dialogue": {"files": len(dia), "lines": 2257},
    },
    "map": {
        "world_to_pixel": "(world - (-1700, -2195)) / 5",
        "riva_map_px": 1272,
        "mask_cell_px": 3,
        "mask_dims": {"riva": [424, 424]},
        "layers": [".MST rejilla de terreno", ".APA parches 6x6", ".MSK vacio", ".ANN contador de anotaciones"],
    },
    "rules": {
        "attributes": ["VA Valor", "IN Inteligencia", "IT Intuición", "CA Carisma", "HA Habilidad", "PO Porte", "FO Fortaleza"],
        "coins": {"copper": 1, "silver": 10, "gold": 100},
        "weight_unit": "onza",
        "spell_test": "3 tiradas de atributo con descuento de diferencia",
        "combat": {
            "attack": "AT contra PA, luego armadura (RS) reduce daño",
            "initiative": "orden por iniciativa, no empieza el jugador",
            "turns": "movimiento y ataque comparten turno",
        },
    },
    "unknown": [
        "BOB: cabecera del contenedor (el LZ ya esta resuelto)",
        "MOF/MOV: estructura interna de los objetos de mapa",
        "MST/APA: significado de los 4 codigos y posicion de los parches",
        "talentos: los valores por clase (terna de bytes descartada)",
        "NPC (8 ficheros) y RAW (18) sin lector",
    ],
    "clone_notes": [
        "Todo lo que un clon necesita esta en datos planos: los .DAT son tablas de registros fijos y el .ALF es un contenedor trivial.",
        "El motor original es por overlays; un clon no necesita esa restriccion: cada familia de modulos es un sistema.",
        "La parte que hay que rehacer, no portar: el render VGA y el sonido AdLib; los datos sirven tal cual.",
    ],
}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
io.open(OUT, "w", encoding="utf-8", newline="\n").write(
    json.dumps(spec, ensure_ascii=False, indent=1))
print("escrito", OUT, round(os.path.getsize(OUT) / 1024), "KB")
print("cobertura:", pct, "%")
print("familias:", ", ".join(f"{k}={fam_count[k]}" for k in sorted(fam_count, key=lambda x: -fam_count[x])[:8]))
