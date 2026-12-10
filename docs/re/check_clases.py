import io, os, re

root = "."
bad = []
for d in os.listdir("clases"):
    p = os.path.join("clases", d, "index.html")
    if not os.path.isfile(p):
        continue
    h = io.open(p, encoding="utf-8").read()
    if "of 0 sequences" in h or "all 0 sequences" in h:
        bad.append(d)
    m = re.search(r'id="male-anim"', h)
    print("%-24s poses=%d  %s" % (d, len(re.findall(r'<figure style="margin:0;text-align:center">', h)),
                                  "PROBLEMA" if d in bad else ""))

print("clases con huecos:", bad)
