# `.BOB` / VC image format — what is established

Fuente primaria: unidad reconstruida **`fz_15ec70` (0x15EC70–0x15F1B4)** de `riva-src`, comentario de
catálogo + `f_15ed20`. Todo lo de abajo está copiado de ahí, no supuesto.

## 1. El decodificador (VC)

```c
struct VC { unsigned char *a;   // buffer de 100 B para el espejo horizontal
            unsigned char *dst; // destino
            unsigned char *src; // archivo/frame
            short idx;          // índice de frame pedido
            short off;          // offset de línea (dst)
            short mode;         // 0 = LZ/memcpy, 2..5 = RLE
            short *pw, *ph; };  // devuelve ancho/alto
```

Entradas:
- `f_15ecb0(p, dst, src, idx, mode, pw, ph, off)` — carga parámetros.
- `f_15ed20(p)` — decodifica y devuelve el tamaño en bytes.

## 2. Cabecera del bloque de imagen

| Offset | Campo |
|---|---|
| +0 | `b` = tipo (bits 0–6, 0..5) + `flag` (bit 7) |
| +1 | `frames` (int16) — número de fases de animación |
| resto | depende del tipo |

### Tipos 0 y 1 — sin comprimir

- **0**: `w@+3`, `h@+5`; datos en `+7 + n*idx`, `n = w*h`.
- **1**: por frame `w@i*4+3`, `h@i*4+5`; los datos empiezan tras `frames*4+3` y el bloque es la suma de
  `w*h` de los frames anteriores.

### Tipos 2 y 4 — comprimidos, cabecera común

- `w@+3`, `h@+5`; **tamaños por frame** como int32 en `+7 + i*4`.
- Datos en `frames*4+7 + suma(tamaños previos)`, longitud `n` del frame.

### Tipos 3 y 5 — comprimidos, cabecera por frame

- Por frame: `w@i*8+3`, `h@i*8+5`, `size@i*8+7`.
- Datos tras `frames*8+3`.

> `flag` (bit 7 del primer byte) indica que el tamaño comprimido real está al final del bloque
> (`ret = *(long*)s;` en `mode 0`).

## 3. Modos de descompresión — corregido por desensamblado

El catálogo decía "2..5 = RLE". **El binario dice otra cosa.** En `0x15ED20`:

- `type = src[0] & 0x7F`, `flag = src[0] & 0x80`, `frames = u16(src+1)`.
- `switch (type)` con tabla de saltos en `0x14ED00` (6 casos) elige el **layout de cabecera**.
- En `0x15EF74` la decisión de compresor es sobre `type`: **0 y 1 → memcpy; 2..5 → `f_147EF0`, el LZ**.

Y cuando `flag` está puesto, en `0x15EF4B` se lee el dword **al final del bloque**, se hace `bswap`
(`call 0x148180`) y `sar eax,8`: es el mismo pie `(tamaño << 8) | salto` del LZ, pero **al final del bloque
completo, no de cada frame**. Con `flag` a cero, el tamaño es `w*h` calculado en el registro (0x15EF63).

## 3.b Estado real del contenedor (verificado a base de descartar)

Probado sobre `DHANA.BOB`, `BOSPER.BOB`, `SINA.BOB` y `HEADQUAR.BOB`:

| Hipótesis | Resultado |
|---|---|
| Pie `(size<<8)\|skip` al final de **cada frame** | 0 aciertos (ni relajando filtros) |
| Cabecera tipo 2/4 (`w@+3`, `h@+5`, tamaños `i32@+7+i*4`) en cualquier offset 0..48 | 0 |
| Cabecera tipo 3/5 (`w,h,size` por frame a `i*8+3`) en cualquier offset 0..48 | 0 |
| `unpack()` del fichero completo | falla |
| Bloque hasta EOF + decodificar desde cada offset (0..600) | 0 con contenido plausible |
| Tipo 0 crudo (`w@+3`, `h@+5`, datos en `+7`) en offsets 0..64 | 0 pares de dimensiones válidos |
| **Crudo con fuerza bruta** (854 geometrías, puntuadas por correlación horizontal) | todas puntúan igual: ruido, no imagen |
| **RLE del motor** (`0x7F`) desde offsets 0..400 | longitudes variables e incoherentes |
| **Última fila plana** (el ancho correcto deja la última fila de fondo) | 0 para DHANA/BOSPER/HEADQUAR; SINA da candidatos cuyo primer frame no es plano |
| **Paleta de 6 bits** embebida en los primeros 4.000 B | 0 candidatas en los tres ficheros |
| **Estadística sobre los 90 ficheros** (geometría o cabecera comunes) | ninguna dominante: (w,h) y cabecera varían por fichero |

Y el dato que cierra el asunto: en estos ficheros `src[0]` es `0x42` = `'B'`, que como tipo vale 66 → el
decodificador VC caería en `memmove`, no en LZ. **Los `.BOB` no son bloques VC** tal como los describe el
catálogo, o el puntero `src` que reciben apunta dentro del fichero con un desplazamiento que aún no se conoce.

Lo que falta es una sola cosa: **el sitio donde el cargador calcula ese puntero**. La función que construye el
objeto VC (`0xBE0F0`) resultó ser una ruta genérica de carga por id de recurso (abre ids 9 y 0x1A, llama a
`f_15ec70` y pasa a `f_15f130` con un puntero tomado de una estructura); no hay ahí ni comprobación de la firma
`BOB` ni cálculo de offset.

Criterio de éxito: reconocer a Dhana en el PNG generado.

## 4. El contenedor exterior `.BOB`

Aquí empieza lo que **no** está cerrado. Lo que sabemos:

```
42 4F 42   "BOB"
01 01      versión
NN         número de "partes"
0A 01      constante (0x010A)
00 ×9      reservado
...        tabla por parte, luego cabeceras de imagen, luego datos
```

Volcado real de `DHANA.BOB` (15.028 B):

```
0000  42 4f 42 01 01 02 0a 01 00 00 00 00 00 00 00 00
0010  00 2a 0e 00 2a 00 01 00 32 00 02 00 0a 00 01 00
0020  05 00 03 00 05 00 04 00 0a 00 02 00 0a 00 01 00
```

`HEADQUAR.BOB` (40.426 B) usa `03` partes y tras la cabecera repite parejas `(06,03) (06,00) (06,00)
(01,00) (0a,00) …` que parecen tablas de frames por parte.

### Lo que falta para cerrar el formato

1. **Dónde empieza el primer bloque VC** dentro del contenedor (el offset tras las tablas de partes).
2. **La paleta**: no aparece en las cabeceras vistas. Hipótesis a comprobar: paleta global compartida
   (¿`CHEADS`? ¿un `.PAL` del ALF?) o paleta de 768 B al final de los datos.
3. **Semántica de las tablas de partes**: el lector Ruby de la comunidad está marcado literalmente
   *«TODO: alles kaputt»*, así que no sirve como referencia.

Script de la comunidad (no fiable, pero útil para contraste): `nlt/convert/bob_new.rb`.

## 5. Resultados de la prueba (M1.3) — hipótesis falsada

Se probaron dos hipótesis sobre `DHANA.BOB` (15.028 B) y **ambas fallan**:

| Prueba | Resultado |
|---|---|
| Escaneo de la cabecera VC (tipo 0–5, `frames` 1..120, `w,h` 32..400/32..500) en **todo el fichero** | **0 coincidencias** |
| Escaneo en desplazamientos 0x08–0x90 con `w*h` compatible | **0 candidatos** |
| Palabras del header interpretadas como **offsets** a un bloque VC (con y sin +4/+8/+16) | **0 aciertos** |

**Conclusión:** los bloques de imagen **no están en línea con el layout de `f_15ed20`**, o el contenedor
guarda una tabla de desplazamientos en otro sitio (posiblemente de 32 bits) que aún no se ha localizado.

Esto descarta la ruta fácil (leer `w,h` del header) y deja dos vías serias:

1. **Desensamblar el cargador de `.BOB`** en el binario original en los puntos donde abre estos ficheros,
   y leer la tabla real de partes.
2. **Seguir el flujo del motor**: `RIVA_KOEPFE.H` menciona los retratos de cabeza; localizar la función que
   pide un retrato y ver qué offset pasa a `f_15ecb0`.

Nota útil: el contenedor y el decodificador **son cosas distintas**. `VC` describe un bloque de imagen; el
`.BOB` es el archivo que las agrupa. El error de la primera pasada fue asumir que el bloque empezaba en el
principio del fichero.

## 6. Estado: el compresor ya está resuelto

`f_147ef0` era un thunk a `0x169A33`. El LZ está reconstruido del binario y verificado en los 15.134 frames
`.ACE` que lo usan (todos decodifican exactos): ver `docs/formats.md` § ACE y `docs/re/rlz.py`.

Para `.BOB` queda solo el contenedor: localizar el inicio del bloque comprimido y el pie
`(tamaño << 8) | salto` de cada frame. Con `rlz.unpack(datos[:pie+4], tamaño)` el resto ya funciona.

Criterio de éxito: reconocer a Dhana en el PNG generado.


## Hallazgo: el descompresor está en la fuente (_15ed20)

La unidad Quelle/cpp/fz_15ec70_P1.CPP (0x15EC70-0x15F1B4) es el **descompresor VC** de los archivos de sprites y
.BOB. Su estructura de trabajo:

`
struct VC { u8 *a; u8 *dst; u8 *src; short idx; short off; short mode; short *pw; short *ph; }
`

_15ed20 interpreta **seis tipos de contenedor (0-5)**:

| tipo | cabecera | datos |
|---|---|---|
| 0 | , rames, w, h | desde +7, w*h por frame, crudo |
| 1 | , rames, (w,h) por frame | desde 3+frames*4, crudo |
| 2, 4 | , rames, w, h, u32[len] por frame | desde 7+frames*4, LZ |
| 3, 5 | , rames, (w,h,u32 len) por frame | desde 3+frames*8, LZ |

-  = tipo en los 7 bits bajos; bit 0x80 = "el tamaño descomprimido está al final del bloque".
- mode == 0: si el flag está, el tamaño se lee con _148180(*(u32*)(s+len-4)) >> 8; luego _147ef0 (el LZ ya
  documentado) o memcpy para tipos 0 y 1.
- mode 2..5: RLE por filas con escape **127** seguido de cnt y al; los modos 4 y 5 escriben espejado en p->a.

## Lo que sigue sin resolverse: el envoltorio del .BOB

Ningún offset de los 90 ficheros satisface esa cabecera. Lo que sí dicen los bytes, en los 90:

`
0x00  "BOB" 0x01
0x04  01 02 0a 01
0x08  8 bytes a cero
0x10  u8 0 | u8 N | u8 M | u8 0
0x14  N entradas de 4 bytes (imagen, duración)
`

Ejemplo, ADRAN.BOB: N = 6 y la tabla es (6,1) (5,2) (5,1) (5,3) (5,1) (5,4), que se lee como un guion de
animación (imagen base / boca-ojos, cinco tics cada una). LISKA.BOB: N = 35 con duraciones 5 y 10. Tras esa tabla
empieza la carga útil, y ahí se acaba lo que se puede afirmar sin el cargador.
## Resultado exhaustivo (10/12/2026)

Con el descompresor portado a docs/re/bob_dec.py (tipos 0-5, RLE 127, espejo, LZ de lz.py),
se probaron las **90** cabeceras posibles en cada uno de los **90** ficheros: para cada offset 0-299 se
exige tipo comprimido (2-5), dimensiones 16-256 y que el **ultimo frame termine exactamente al final del
fichero** (el mismo criterio que resolvio los 15.134 frames de .ACE).

    ficheros: 90   cabeceras que cuadran: 0

Conclusion: **el .BOB de disco no es un archivo VC directo**. O el cargador le quita un envoltorio antes de
entregarlo al descompresor, o el contenido no es un VC. Lo que descarta definitivamente la hipotesis "solo
falta el compresor": el compresor esta, y aun asi no hay cabecera valida en ningun sitio.

Lo que falta, por tanto, es el **transformador**: el codigo que convierte el fichero en el bloque que
_15ed20 sabe leer. En el codigo de retratos el puntero de origen sale del global  x1F50C, que se rellena
en  x0D2B4A y  x0D2E32: ahi empieza la proxima sesion.