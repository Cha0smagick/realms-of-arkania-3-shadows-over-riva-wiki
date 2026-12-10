import subprocess, os, json

TMP = os.environ.get("TEMP")
ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "wiki", "assets", "img", "runs")
os.makedirs(OUT, exist_ok=True)

SRC = {
    "any": os.path.join(TMP, "roa3-any.webm"),
    "full": os.path.join(TMP, "roa3-100.webm"),
}

# desfase medido: cronometro del overlay = video - 6.14 s (8 ventanas, ±0.03)
OFF = 6.14
# +1.0 s para no pillar el fundido del cambio de pantalla
LEAD = 1.0

# places: (slug, video, mm:ss del titulo, titulo, enlace wiki o "")
PLACES = [
    ("templo-de-travia", "any", "00:22", "Temple of Travia in Riva", "/ciudad/templo-de-travia/"),
    ("puerto-de-riva", "any", "00:38", "Harbor Town of Riva", ""),
    ("campo-de-boron", "any", "01:06", "Boron's Field (cemetery)", ""),
    ("tumba-bajo-el-cementerio", "any", "01:22", "Tomb under the cemetery", ""),
    ("fortaleza-de-riva", "any", "02:50", "Mighty Fortress", "/ciudad/fortaleza-de-riva/"),
    ("alcantarillas-de-riva", "any", "03:18", "Sewers of Riva", ""),
    ("mercado-cubierto", "any", "10:02", "Market Hall", "/ciudad/mercado-cubierto-de-riva/"),
    ("torre-del-mago", "any", "14:58", "Tower of the Magician", ""),
    ("100-templo", "full", 27, "Temple of Travia in Riva", "/ciudad/templo-de-travia/"),
    ("100-puerto", "full", 42, "Harbor Town of Riva", ""),
    ("100-campo-de-boron", "full", 97, "Boron's Field (cemetery)", ""),
    ("100-mercado", "full", 327, "Market Hall", "/ciudad/mercado-cubierto-de-riva/"),
    ("100-fortaleza", "full", 427, "Mighty Fortress", "/ciudad/fortaleza-de-riva/"),
    ("100-alcantarillas", "full", 462, "Sewers of Riva", ""),
]

# 100%: etapas con su acumulado en la run (segundos)
S100 = [
    (243.5, "Defeat necromancer"),
    (442.4, "Acquaint Tarik"),
    (639.7, "Guild admittance"),
    (824.3, "Deliver pirate document"),
    (1128.4, "Help Stpen"),
    (1243.0, "Enter dwarven mine"),
    (1507.2, "Enter dwarven mine level 3"),
    (1823.2, "Defeat dwarven mine orc leader"),
    (2291.3, "Enter swamp"),
    (2469.1, "Enter magician's tower"),
    (2683.4, "Enter magician's tower level 2"),
    (2967.7, "Enter magician's tower level 3"),
    (3358.6, "Enter magician's tower level 4"),
    (3779.4, "Defeat Pengor"),
    (4078.5, "Confront Gorm"),
    (4135.0, "Enter Bride of the Winds"),
    (4878.1, "Win acquittal"),
    (5126.7, "Defeat Feylamia"),
    (5347.9, "Defeat water dragon"),
    (5645.4, "Release mages"),
    (5775.3, "Retrieve urns"),
    (5955.2, "Enter wine cellar"),
    (6136.0, "Enter Even Star"),
    (6394.3, "Defeat water elementals"),
    (6594.3, "Deliver runes translation"),
    (6628.8, "Enter edifice of the queen"),
    (6810.8, "Enter chambers of the queen"),
    (7145.1, "Enter labyrinth of the queen"),
    (7249.1, "Exit labyrinth of the queen"),
    (7418.5, "Defeat queen"),
]

# Any%: etapas con su acumulado (del overlay del Any%)
SANY = [
    (212.5, "Acquaint Tarik"),
    (415.5, "Guild admittance"),
    (567.2, "Deliver pirate document"),
    (952.3, "Enter magician's tower"),
    (1119.7, "Enter magician's tower level 2"),
    (1404.6, "Enter magician's tower level 3"),
    (1816.6, "Defeat Toranor"),
    (2162.4, "Confront Gorm"),
    (2578.5, "Defeat Feylamia"),
    (2745.1, "Defeat queen"),
]


def grab(src, ts, dst, src_is_seconds=False):
    """ts en segundos de video; -ss antes de -i = seek rapido y exacto en webm."""
    if src_is_seconds:
        t = f"{ts:.2f}"
    else:
        mm, ss = ts.split(":")
        t = str(int(mm) * 60 + int(ss))
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
           "-ss", t, "-i", src, "-frames:v", "1",
           "-vf", "scale=640:-2", "-q:v", "4", dst]
    r = subprocess.run(cmd, capture_output=True)
    return r.returncode == 0 and os.path.exists(dst)


made = []

for slug, vid, ts, label, link in PLACES:
    src = SRC[vid]
    if not os.path.exists(src):
        print(f"  falta src {vid}")
        continue
    secs = ts if isinstance(ts, (int, float)) else None
    dst = os.path.join(OUT, f"place-{slug}.jpg")
    if grab(src, ts, dst, src_is_seconds=secs is not None):
        made.append(dict(file=f"place-{slug}.jpg", kind="place", label=label,
                         source="100%" if vid == "full" else "Any%",
                         ts=(f"{int(ts)//60}:{int(ts)%60:02d}" if secs is not None else ts),
                         link=link))
        print(f"  place {slug}")
    else:
        print(f"  FALLO place {slug}")

# las etapas (acciones) las extrae run_actions.py, que descarta las pantallas de carga
json.dump(made, open(os.path.join(ROOT, "wiki", "_src", "data", "runs_places.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("frames:", len(made))
