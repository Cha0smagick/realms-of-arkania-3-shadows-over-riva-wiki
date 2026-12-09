import re, os

P = {
    "ES": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF",
    "DE": r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DSA3\DATA\RIVA.ALF",
}


def table(path, anchor):
    b = open(path, "rb").read()
    i = b.find(anchor)
    if i < 0:
        return None
    # retroceder hasta el inicio del bloque (una cabecera de columna acaba en \0)
    start = b.rfind(b"\x00", 0, i) + 1
    blk = b[start:start + 2500].split(b"\x00")
    rows = []
    for line in blk:
        txt = line.decode("cp850", errors="ignore")
        if "%2d" not in txt:
            if rows:
                break
            continue
        parts = txt.split("%2d")
        names = []
        for p in parts:
            p = p.strip()
            m = re.match(r"^(.+?):$", p)
            if m:
                names.append(m.group(1).strip())
        if len(names) == 3:
            rows.append(names)
    return rows


es = table(P["ES"], b"Acrobacia")
de = table(P["DE"], b"Akrobatik")
print("ES filas:", len(es), " DE filas:", len(de))
print(f"{'CUERPO / KÖRPER':<26}{'SOCIEDAD / GESELLSCHAFT':<28}{'NATURALEZA / NATUR'}")
for k in range(max(len(es or []), len(de or []))):
    e = es[k] if es and k < len(es) else ["", "", ""]
    d = de[k] if de and k < len(de) else ["", "", ""]
    print(f"{e[0]:<26}{e[1]:<28}{e[2]}")
    print(f"{'  ' + d[0]:<26}{'  ' + d[1]:<28}{'  ' + d[2]}")
