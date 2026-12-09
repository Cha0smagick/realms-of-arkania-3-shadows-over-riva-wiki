# Contenedores del juego — inventario y estado

Fuente: tabla de 1.304 entradas de `RIVA.ALF` (offset de tabla en `0x0A`, entradas de 28 B).
Cada fila se comprobó leyendo la cabecera de **todas** las entradas de esa extensión.

| Ext | Magic | N | Estado |
|---|---|---|---|
| `ASF` | `ASF ` → `PITC` | **294** | ✅ **descifrado: audio 8-bit 22050 Hz** (ver abajo) |
| `ACE` | `ACE\0` | 128 | ❌ animaciones; extractor en C# por portar |
| `AIF` | `AIF` | 119 | ✅ imágenes (tipo 3 + PP20) — 119/119 |
| `XDF` | `XDF ` | 103 | ✅ diálogo extraído (2.257 líneas) |
| `MOF`/`MOV` | par | 97+97 | ❌ objetos de mapa; `MOF` 68 B, `MOV` variable |
| `BOB` | `BOB` | 90 | ❌ retratos; LZ sin fuente |
| `LXT` | — | 53 | ✅ texto (nombres, mensajes) |
| `NVF` | tipo 0–5 | 92 | ✅ 2.592 imágenes (sprites, cabeza, monstruos, mapas) |
| `DAT` | — | 44 | ✅/❌ según tabla (monstruos, hechizos, objetos) |
| `MST`/`MSK`/`ANN` | — | 27+27+27 | ❌ máscaras de mapa y anotaciones |
| `APA` | `APA` | 20 | ❌ máscaras de 38–950 B |
| `LST` | `APAP` | 22 | ✅ listas de posiciones (`Rec` de 7 B) |
| `RAW` | — | 18 | ❌ datos crudos de FX |
| `NPC` | — | 8 | ❌ 1.5 KB cada uno |
| `HMI` | — | 1 | ❌ MIDI (Roland) |

## `.ASF` — formato descifrado

```
offset 0   "ASF "
offset 4   00 00        (versión)
offset 6   01 00        (tipo)
offset 8   u16 0x0014   = 20 → tamaño de cabecera
offset 10  "PITC"
offset 14  u16 0x0004
offset 16  u32 rate     (22050 en todas las muestras)
offset 20  ...          muestras PCM 8-bit **sin signo**, mono
```

Verificado con tres ficheros:

| Fichero | Bytes | Duración |
|---|---|---|
| `FX070.ASF` | 16.967 | 0,77 s |
| `FX001.ASF` | 10.402 | 0,47 s |
| `DEATH4.ASF` | 549.236 | 24,91 s |

Conversión a WAV: `samples = data[20:]`, `rate = u32 @16`, PCM u8 mono. Los valores giran en torno a
`0x80`, que es el silencio: no es un fichero de imagen, es sonido.

## `.ACE` — formato descifrado (contenedor + los tres compresores)

```
0x00  "ACE\0"    u16 version=1    u8 secuencias    i8 velocidad
0x08  secuencias × 16 B (solo si secuencias > 1)
      i32 offset_tabla_de_frames | i16 ancho | i8 alto | 5 B pad | u8 frames | i8 modo
      (con una sola secuencia: cabecera de 6 B y los frames empiezan en 0x0E)
tabla de frames × 14 B
      i32 tamaño | i16 x,y,ancho,alto | u8 flags | u8 compresión
últimos 768 B: paleta de 256 colores, valores VGA de 6 bits
```

Un frame es un rectángulo con offset sobre el lienzo de la secuencia; el índice 0 de paleta es transparencia.

| Modo | Algoritmo | Frames |
|---|---|---|
| 1 | RLE por filas con escape `0x7F`: `7F count valor` | 1.472 |
| 2 | PackBits (`0x80` = repetición de `1−valor`) | 4 |
| 50 | LZ propio, flujo de bits hacia atrás | **15.134** |

### El LZ (modo 50) — `f_147ef0` → `0x169A33`

```
u32 LE   tamaño del bloque
u8[4]    anchos de bits de los cuatro códigos de offset (9, 10, 12, 13)
...      flujo de bits
u32 BE   (tamaño_descomprimido << 8) | bits_de_salto
```

Se lee **hacia atrás**: palabras de 32 bits big-endian desde el final, bit a bit desde el bit bajo, con el bit
31 como centinela de recarga. La salida se llena del final del buffer al principio, así que una
retro-referencia lee hacia delante en memoria.

```
item:      bit ? match : literales
literales: n=0; while ((g=2 bits)==3) n+=g;  n+=g;  n+1 bytes literales de 8 bits
match:     i=2 bits; si i==3 → w=(bit?widths[3]:7); off=w bits; len por grupos de 3 bits hasta !=7
           sino off=widths[i] bits
           copia len+2 bytes desde (pos+off) a (pos-1)
```

Verificado en **15.134 de 15.134** frames LZW: todos decodifican exactamente `ancho × alto` y el puntero
termina en cero. Implementación: `docs/re/rlz.py`.

## `.MST` — rejilla de terreno

```
0x00  "MST "
0x04  u16 version 0    0x06 u16 flags 1
0x08  u16 ancho       0x0A u16 alto      (en celdas; 1 celda = 3x3 px de mapa)
0x0C  u32 tamanio de datos
0x10  alto x ceil(ancho/4) bytes, 2 bits por celda, bits bajos primero
      byte = c0 | c1<<2 | c2<<4 | c3<<6
```

La fila mide `ceil(ancho/4)` bytes, **no** `ancho*alto/4`: el relleno por fila es lo que cuadra en los
**27 de 27** ficheros (la formula ingenua falla en 17). Riva: 424x424, un tercio del mapa de 1272 px.
Las 27 renderizadas en `/maskas`.

**Sin confirmar:** el significado de los cuatro codigos. La correlacion con el mapa (valor 1 -> 95 % suelo
edificado; valor 2 -> 54 % agua) es compatible con pasabilidad, pero no lo prueba.

## `.APA` — parches de 6x6

```
0x00  "APA "   u16 0   u16 1   u16 ancho=6   u16 alto=6   u16 parches
0x0E  parches x 6 u16      (cada u16 = una fila de 6 celdas, 2 bits por celda)
```

Verificado en **20 de 20**: `tamanio == 14 + parches * 12`. Cada parche cubre 6x6 celdas del mismo sistema
que `.MST`. Las posiciones no estan en el fichero, asi que no se publican.

## `.MSK` / `.ANN`

- `.MSK` — 16 B en los 27 casos: `"MSK "` y ceros. Sin carga.
- `.ANN` — 18 B: `"ANNO"` mas tres enteros de 32 bits (12, 18, 18 en Riva). Parece un contador de anotaciones.

## `.BOB` — pendiente solo de contenedor

Los retratos usan el mismo LZ, asi que el compresor ya no es el muro: falta unicamente su cabecera
(vease `docs/bob-format.md`).
