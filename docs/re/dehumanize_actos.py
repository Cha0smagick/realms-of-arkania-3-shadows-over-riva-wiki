# -*- coding: utf-8 -*-
"""Baja el tono de maquina en actos.mjs: convierte las rayas de lista en dos puntos y
quita las rayas de prosa una a una, sin tocar tablas ni coordenadas."""
import io, os, re

P = r"D:\18. MODS HECHOS\realms de arkania 3 shadows o riva\wiki\_src\pages\actos.mjs"
P = r"D:\18. MODS HECHOS\realms of arkania 3 shadows over riva\wiki\_src\pages\actos.mjs"

s = io.open(P, encoding="utf-8").read()
before = s.count("—")

# 1. negritas de lista: "**Nombre** — cargo" -> "**Nombre**: cargo"
s = re.sub(r"\*\*([^*]+?)\*\* — ", r"**\1**: ", s)
# 2. codigos de bug: "<code>R010</code> — texto" -> "<code>R010</code>. Texto" (mayuscula)
def bug(m):
    code, rest = m.group(1), m.group(2)
    rest = rest[:1].upper() + rest[1:]
    return f"<code>{code}</code>{rest}"
s = re.sub(r"<code>(R\d{3})</code> — ([^<]+)", bug, s)

# 3. rayas restantes en prosa: ", " si sigue minuscula; " " si sigue mayuscula
def prose(m):
    nxt = m.group(1)
    if nxt.islower():
        return ", " + nxt
    if nxt.isupper():
        return ". " + nxt
    return " " + nxt
s = re.sub(r" — ([A-Za-zÁÉÍÓÚÜÑáéíóúüñ«\"])", prose, s)

io.open(P, "w", encoding="utf-8", newline="\n").write(s)
after = s.count("—")
print("rayas:", before, "->", after)
