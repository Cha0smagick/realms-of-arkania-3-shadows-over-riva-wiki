import re, struct

ALF = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\DATA\RIVA.ALF"
b = open(ALF, "rb").read()
t = b.decode("cp850", errors="ignore")

for w in ("Nadar", "Trepar", "Sigilo", "Rastrear", "Orientaci"):
    i = t.find(w)
    print(f"\n=== {w} @ {i}")
    if i > 0:
        print(repr(t[max(0, i - 140):i + 160]))
