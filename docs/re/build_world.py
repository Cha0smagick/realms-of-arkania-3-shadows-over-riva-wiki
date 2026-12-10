# -*- coding: utf-8 -*-
"""Genera el mapa del mundo (SVG equirectangular) y la tabla de centroides por pais
a partir de Natural Earth 110m (dominio publico)."""
import json, io, os, math

ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
GEO = os.path.join(ROOT, "_research", "geo")
WIKI = os.path.join(ROOT, "wiki")

def rings(geom):
    t = geom["type"]
    if t == "Polygon":
        return [geom["coordinates"][0]]
    if t == "MultiPolygon":
        return [poly[0] for poly in geom["coordinates"]]
    return []

def project(lon, lat):
    return (round(lon + 180.0, 1), round(90.0 - lat, 1))

# --- contorno de tierra -> un solo path
land = json.load(io.open(os.path.join(GEO, "land110.json"), encoding="utf-8"))
parts, pts = [], 0
for f in land["features"]:
    for ring in rings(f["geometry"]):
        if len(ring) < 4:
            continue
        # anillo: quitar puntos consecutivos repetidos tras redondear
        cmds = []
        last = None
        for lon, lat in ring:
            p = project(lon, lat)
            if p == last:
                continue
            last = p
            cmds.append(("M" if not cmds else "L") + f"{p[0]},{p[1]}")
        if len(cmds) < 3:
            continue
        pts += len(cmds)
        parts.append("".join(cmds) + "Z")

path = "".join(parts)
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180" '
       'preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map">'
       f'<path d="{path}" fill="currentColor" fill-rule="evenodd" stroke="none"/>'
       '</svg>')
out_svg = os.path.join(WIKI, "assets", "img", "world.svg")
io.open(out_svg, "w", encoding="utf-8", newline="\n").write(svg)

# --- centroides por pais (centro de la caja del anillo mayor)
cty = json.load(io.open(os.path.join(GEO, "countries110.json"), encoding="utf-8"))
rows = []
for f in cty["features"]:
    pr = f["properties"]
    cc = (pr.get("ISO_A2") or "").strip()
    if len(cc) != 2 or cc == "-99":
        continue
    best, best_area = None, -1
    for ring in rings(f["geometry"]):
        lons = [p[0] for p in ring]
        lats = [p[1] for p in ring]
        area = (max(lons) - min(lons)) * (max(lats) - min(lats))
        if area > best_area:
            best_area, best = area, (min(lons), max(lons), min(lats), max(lats))
    if not best:
        continue
    lon = (best[0] + best[1]) / 2
    lat = (best[2] + best[3]) / 2
    rows.append({"cc": cc.upper(), "name": pr.get("NAME_EN") or pr.get("NAME") or cc,
                 "lat": round(lat, 2), "lon": round(lon, 2)})

rows.sort(key=lambda r: r["name"])
io.open(os.path.join(WIKI, "_src", "data", "countries.json"), "w", encoding="utf-8", newline="\n").write(
    json.dumps(rows, ensure_ascii=False, separators=(",", ":")))

print("world.svg:", round(os.path.getsize(out_svg) / 1024), "KB", "puntos:", pts)
print("countries:", len(rows))
for cc in ("ES", "MX", "AR", "CO", "US", "DE"):
    r = next((x for x in rows if x["cc"] == cc), None)
    print("  ", cc, r["lat"] if r else None, r["lon"] if r else None, r["name"] if r else "")
