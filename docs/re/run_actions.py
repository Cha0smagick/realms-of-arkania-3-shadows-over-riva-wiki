import subprocess, os, json, shutil

TMP = os.environ.get("TEMP")
ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "wiki", "assets", "img", "runs")
SCRATCH = os.path.join(TMP, "opencode", "cand")
os.makedirs(OUT, exist_ok=True)
os.makedirs(SCRATCH, exist_ok=True)

SRC = {"any": os.path.join(TMP, "roa3-any.webm"), "full": os.path.join(TMP, "roa3-100.webm")}

S100 = [
    (243.5, "Defeat necromancer"), (442.4, "Acquaint Tarik"), (639.7, "Guild admittance"),
    (824.3, "Deliver pirate document"), (1128.4, "Help Stpen"), (1243.0, "Enter dwarven mine"),
    (1507.2, "Enter dwarven mine level 3"), (1823.2, "Defeat dwarven mine orc leader"),
    (2291.3, "Enter swamp"), (2469.1, "Enter magician's tower"),
    (2683.4, "Enter magician's tower level 2"), (2967.7, "Enter magician's tower level 3"),
    (3358.6, "Enter magician's tower level 4"), (3779.4, "Defeat Pengor"),
    (4078.5, "Confront Gorm"), (4135.0, "Enter Bride of the Winds"), (4878.1, "Win acquittal"),
    (5126.7, "Defeat Feylamia"), (5347.9, "Defeat water dragon"), (5645.4, "Release mages"),
    (5775.3, "Retrieve urns"), (5955.2, "Enter wine cellar"), (6136.0, "Enter Even Star"),
    (6394.3, "Defeat water elementals"), (6594.3, "Deliver runes translation"),
    (6628.8, "Enter edifice of the queen"), (6810.8, "Enter chambers of the queen"),
    (7145.1, "Enter labyrinth of the queen"), (7249.1, "Exit labyrinth of the queen"),
    (7418.5, "Defeat queen"),
]

SANY = [
    (212.5, "Acquaint Tarik"), (415.5, "Guild admittance"), (567.2, "Deliver pirate document"),
    (952.3, "Enter magician's tower"), (1119.7, "Enter magician's tower level 2"),
    (1404.6, "Enter magician's tower level 3"), (1816.6, "Defeat Toranor"),
    (2162.4, "Confront Gorm"), (2578.5, "Defeat Feylamia"), (2745.1, "Defeat queen"),
]

# candidatos relativos al tiempo de split (s); la pantalla de carga se descarta por tamano
OFFSETS = [0, 20, 40, 60, 90, 120, 160]


def shot(src, t, dst):
    r = subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{t:.1f}", "-i", src,
         "-frames:v", "1", "-vf", "scale=640:-2", "-q:v", "4", dst],
        capture_output=True)
    return r.returncode == 0 and os.path.exists(dst) and os.path.getsize(dst) > 0


def slugify(s):
    s = "".join(c if c.isalnum() else "-" for c in s.lower())
    while "--" in s:
        s = s.replace("--", "-")
    return s.strip("-")[:50]


def mmss(t):
    m, s = divmod(int(round(t)), 60)
    h, m = divmod(m, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


made = []
for key, list_, tag in (("full", S100, "100%"), ("any", SANY, "Any%")):
    src = SRC[key]
    if not os.path.exists(src):
        print(f"falta {key}")
        continue
    for cum, label in list_:
        best, best_off, best_size = None, None, -1
        for off in OFFSETS:
            t = cum + off
            cand = os.path.join(SCRATCH, f"{key}-{int(cum)}-{off}.jpg")
            if not shot(src, t, cand):
                continue
            sz = os.path.getsize(cand)
            # pantalla de carga (negra con reloj de arena) comprime por debajo de 30 KB:
            # nos quedamos con el primer candidato que sea juego de verdad
            if sz >= 30000:
                best, best_off, best_size = cand, off, sz
                break
            if sz > best_size:
                best, best_off, best_size = cand, off, sz
        if not best:
            print(f"  FALLO {label}")
            continue
        name = f"action-{'100-' if key == 'full' else ''}{slugify(label)}.jpg"
        shutil.copyfile(best, os.path.join(OUT, name))
        made.append(dict(file=name, kind="action", label=label, source=tag,
                         run_time=mmss(cum), video_ts=mmss(cum + best_off),
                         offset=best_off, kb=best_size // 1024))
        print(f"  {tag:5s} {label:34s} run {mmss(cum):>9s}  video {mmss(cum + best_off):>9s} "
              f"(+{best_off:3d}s) {best_size // 1024:3d} KB")

json.dump(made, open(os.path.join(ROOT, "wiki", "_src", "data", "runs_actions.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("acciones:", len(made))
