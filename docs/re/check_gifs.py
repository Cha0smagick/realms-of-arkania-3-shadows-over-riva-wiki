import io, re

pages = ["clases/auelf-firnelf-waldelf", "clases/krieger", "ace", "animaciones/m_elf"]
for p in pages:
    h = io.open(p + "/index.html", encoding="utf-8").read()
    gifs = len(re.findall(r'<img src="[^"]*\.gif"', h))
    anims = len(re.findall(r'href="[^"]*animaciones/', h))
    sheets = len(re.findall(r'href="[^"]*\.png"', h))
    print("%-34s gifs=%-4d enlaces_animaciones=%-4d hojas_png=%d" % (p, gifs, anims, sheets))
