import subprocess, os, json, shutil

TMP = os.environ.get("TEMP")
ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "wiki", "assets", "img", "walk")
SCR = os.path.join(TMP, "opencode", "walkscratch")
os.makedirs(OUT, exist_ok=True)
os.makedirs(SCR, exist_ok=True)

SRC = {"100": os.path.join(TMP, "roa3-100.webm"), "any": os.path.join(TMP, "roa3-any.webm")}
STEP = 20  # segundos entre muestras

# ventanas por acto, en tiempo de la run (fuente 100%): limites tomados de sus splits
ACTS = [
    ("prologo", 0, 243),
    ("acto-1", 243, 1243),
    ("acto-2", 1243, 2469),
    ("acto-3", 2469, 5955),
    ("acto-4", 5955, 6628),
    ("acto-5", 6628, 7419),
]

def act_of(src, secs):
    if src == "any":  # la run Any% salta contenido: se etiqueta por su propio reparto
        if secs < 212: return "prologo"
        if secs < 952: return "acto-1"
        if secs < 1404: return "acto-2"
        if secs < 2578: return "acto-3"
        if secs < 2745: return "acto-4"
        return "acto-5"
    for name, a, b in ACTS:
        if a <= secs < b:
            return name
    return "acto-5"

made = []
for tag, src in SRC.items():
    if not os.path.exists(src):
        print("falta", src)
        continue
    d = os.path.join(SCR, tag)
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        os.remove(os.path.join(d, f))
    # una pasada, un fotograma cada STEP segundos
    subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", src,
         "-vf", f"fps=1/{STEP},scale=640:-2", "-q:v", "4",
         os.path.join(d, "%05d.jpg")], check=False)
    files = sorted(os.listdir(d))
    kept = 0
    for i, f in enumerate(files):
        p = os.path.join(d, f)
        kb = os.path.getsize(p) / 1024
        if kb < 30:            # pantalla de carga / negro
            continue
        secs = i * STEP
        act = act_of(tag, secs)
        m, s = divmod(secs, 60)
        name = f"walk-{tag}-{secs:05d}.jpg"
        shutil.copyfile(p, os.path.join(OUT, name))
        made.append(dict(file=name, act=act, source="100%" if tag == "100" else "Any%",
                         t=f"{m}:{s:02d}", secs=secs))
        kept += 1
    print(f"{tag}: {len(files)} muestras, {kept} utiles")

json.dump(made, open(os.path.join(ROOT, "wiki", "_src", "data", "walk.json"), "w", encoding="utf-8"),
          ensure_ascii=False, separators=(",", ":"))
print("total:", len(made))
