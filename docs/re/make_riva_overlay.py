"""Genera el overlay de Riva en tres idiomas con etiquetas que no se solapan.

Coordenadas: las de cada ALF, proyectadas con la formula del motor
(raster = (mundo - origen) / 5, origen = d_1a0388[0] = -1700,-2195).
Etiquetas: se prueban 8 posiciones por marcador y se elige la primera que no
choque con otra etiqueta ni con ningun marcador; si ninguna cabe, la de menor
solape, con linea guia.
"""
import os, re, json
from PIL import Image, ImageDraw, ImageFont

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
BASE = os.path.join(ROOT, r"_research\maps\RI_MAP.png")
OUTDIR = os.path.join(ROOT, r"wiki\assets\img\maps")
ALF = {
    "es": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF",
    "de": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\DATA\RIVA.ALF",
}
ORIGIN = (-1700, -2195)
TILE = 5
K = 2

# ingles: traduccion propia desde el aleman (no existe RIVA.ALF ingles)
EN = {
    "Wahrsagerin <Quenya Sternenstaub>": "Fortune-teller <Quenya Stardust>",
    "Herberge <Trutzburg>": "Inn <Trutzburg>",
    "Herberge <Blauer Kvill>": "Inn <Blue Kvill>",
    "Herberge <Am Ufergraben>": "Inn <On the Moat>",
    "Herberge <Rivastube>": "Inn <Riva Parlour>",
    "Rathaus zu Riva": "Riva Town Hall",
    "Öffentliches Badehaus": "Public Bathhouse",
    "Bordell <Sinnesrausch>": "Brothel <Sensory Rapture>",
    "Gemischtwaren <Gorm Doldrecht>": "General Store <Gorm Doldrecht>",
    "Gemischtwaren <Isida Ingstrok>": "General Store <Isida Ingstrok>",
    "Seilerin <Jette Hafgebel>": "Ropemaker <Jette Hafgebel>",
    "Volkschule von Riva": "Riva Primary School",
    "Kräuterkundige <Belona Huisdorn>": "Herbalist <Belona Huisdorn>",
    "Bogenbauerin <Caya Sennscheid>": "Bowmaker <Caya Sennscheid>",
    "Feste zu Riva": "Riva Fortress",
    "Hufschmiedin <Jisila Bardenberg>": "Farrier <Jisila Bardenberg>",
    "Helmschmied <Burian Rodebrecht>": "Helmsmith <Burian Rodebrecht>",
    "Stadt- und Landesgericht zu Riva": "Riva District Court",
    "Markthalle zu Riva": "Riva Market Hall",
    "Schneider <Yeto Orbegast>": "Tailor <Yeto Orbegast>",
    "Instrumentenbauer <Storanio Vardari>": "Instrument Maker <Storanio Vardari>",
    "Taverne <Hafenmaid>": "Tavern <Harbour Maiden>",
    "Taverne <Zum Fröhlichen Spitzohr>": "Tavern <The Happy Ear>",
    "Taverne <Fuchsfell>": "Tavern <Fox Fur>",
    "Efferd Tempel": "Temple of Efferd",
    "Firun Tempel": "Temple of Firun",
    "Phex Tempel": "Temple of Phex",
    "Rahja Tempel": "Temple of Rahja",
    "Travia Tempel": "Temple of Travia",
    "Tsa Tempel": "Temple of Tsa",
    "Boronsacker von Riva": "Field of Boron, Riva",
}
WELL_ES = "Pozo de Ruppert-Knorre"
WELL_EN = "Ruppert-Knorre Well"

pat = re.compile(r"([A-Z\u00c0-\u017f][^\x00\n]{2,40})\x00(-?\d{1,5}),(-?\d{1,5})\x00")


def places(lang):
    t = open(ALF[lang], "rb").read().decode("cp850", errors="ignore")
    seen, out = set(), []
    for m in pat.finditer(t):
        n = " ".join(m.group(1).split())
        x, y = int(m.group(2)), int(m.group(3))
        if (x, y) in seen or "!" in n or n.lower().startswith("dummy"):
            continue
        seen.add((x, y))
        out.append((n, x, y))
    return out


def project(x, y):
    return ((x - ORIGIN[0]) // TILE) * K, ((y - ORIGIN[1]) // TILE) * K


def intersects(a, b):
    return not (a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1])


def overlap_area(a, b):
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    return w * h if w > 0 and h > 0 else 0


def render(lang, entries, path):
    base = Image.open(BASE).convert("RGB")
    W, H = base.size
    big = base.resize((W * K, H * K), Image.NEAREST)
    d = ImageDraw.Draw(big, "RGBA")
    try:
        font = ImageFont.truetype("arial.ttf", 18)
    except OSError:
        font = ImageFont.load_default()

    pts = [(n, *project(x, y)) for n, x, y in entries]
    # los mas rodeados primero: tienen menos sitios libres
    def density(i):
        return sum(1 for j, (_, px, py) in enumerate(pts) if j != i and abs(px - pts[i][1]) < 220 and abs(py - pts[i][2]) < 60)
    order = sorted(range(len(pts)), key=density, reverse=True)

    boxes, drawn = [], []
    for i in order:
        name, mx, my = pts[i]
        w = d.textbbox((0, 0), name, font=font)[2]
        h = d.textbbox((0, 0), name, font=font)[3]
        cands = []
        for gap in (13, 26, 42, 62, 86):
            cands += [
                (mx + gap, my - h // 2),
                (mx - w - gap, my - h // 2),
                (mx - w // 2, my - h - gap),
                (mx - w // 2, my + gap),
                (mx + gap - 3, my - h - gap + 5),
                (mx + gap - 3, my + gap - 5),
                (mx - w - gap + 3, my - h - gap + 5),
                (mx - w - gap + 3, my + gap - 5),
            ]
        best, best_cost = None, None
        for (tx, ty) in cands:
            box = (tx, ty, tx + w, ty + h + 4)
            if box[0] < 8 or box[1] < 8 or box[2] > W * K - 8 or box[3] > H * K - 8:
                continue
            cost = 0
            for b in boxes:
                if intersects(box, b):
                    cost += 10000 + overlap_area(box, b)
            for j, (_, qx, qy) in enumerate(pts):
                mb = (qx - 9, qy - 9, qx + 9, qy + 9)
                if intersects(box, mb):
                    cost += 4000 + overlap_area(box, mb) * 8
            if best_cost is None or cost < best_cost:
                best, best_cost = box, cost
            if cost == 0:
                break
        if best is None:
            continue
        boxes.append(best)
        drawn.append((name, mx, my, best))

    for name, mx, my, box in drawn:
        cx = min(max(mx, box[0]), box[2])
        cy = min(max(my, box[1]), box[3])
        if (cx - mx) ** 2 + (cy - my) ** 2 > 400:
            d.line([(mx, my), (cx, cy)], fill=(201, 162, 74, 170), width=1)
        d.ellipse([mx - 7, my - 7, mx + 7, my + 7], fill=(232, 200, 119, 235),
                  outline=(40, 20, 10, 255), width=2)
        d.text((box[0], box[1]), name, font=font, fill=(255, 245, 220, 255),
               stroke_width=3, stroke_fill=(20, 10, 8, 255))

    big.save(path, optimize=True)
    ov = 0
    for a in range(len(boxes)):
        for b in range(a + 1, len(boxes)):
            if intersects(boxes[a], boxes[b]):
                ov += 1
    print(f"{lang}: {len(drawn)} etiquetas de {len(pts)} · solapes entre etiquetas: {ov} -> {os.path.basename(path)}")
    return ov


es = places("es")
de = places("de")

en = []
for n, x, y in de:
    en.append((EN.get(n, n), x, y))
for n, x, y in es:
    if n == WELL_ES:
        en.append((WELL_EN, x, y))

render("es", es, os.path.join(OUTDIR, "riva-overlay-es.png"))
render("de", de, os.path.join(OUTDIR, "riva-overlay-de.png"))
render("en", en, os.path.join(OUTDIR, "riva-overlay-en.png"))
# compatibilidad: el enlace antiguo sigue siendo el espanol
import shutil
shutil.copyfile(os.path.join(OUTDIR, "riva-overlay-es.png"), os.path.join(OUTDIR, "riva-overlay.png"))
print("es:", len(es), "de:", len(de), "en:", len(en))
