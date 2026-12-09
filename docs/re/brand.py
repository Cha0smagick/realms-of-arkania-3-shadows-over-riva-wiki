import os
from PIL import Image

SRC = r"D:\STEAM\steamapps\common\Realms of Arkania 3 SoR Classic\game.ico"
ROOT = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva"
OUT = os.path.join(ROOT, "wiki", "assets", "img", "brand")
os.makedirs(OUT, exist_ok=True)

im = Image.open(SRC).convert("RGBA")
im.save(os.path.join(OUT, "cover.png"), optimize=True)
print("cover:", im.size)

# recorte de la parte superior: el logotipo tipografico de la caratula
logo = im.crop((0, 0, im.width, int(im.height * 0.42)))
logo.save(os.path.join(OUT, "logo.png"), optimize=True)
print("logo:", logo.size)

# emblema cuadrado (la reina arana), para usos pequenos
w, h = im.size
side = int(h * 0.45)
emblem = im.crop((0, int(h * 0.12), side, int(h * 0.12) + side))
emblem.save(os.path.join(OUT, "emblem.png"), optimize=True)
print("emblem:", emblem.size)
