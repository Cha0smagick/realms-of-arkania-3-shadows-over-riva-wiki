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

## 3. Modos de descompresión

- **`mode == 0`**: si `flag`, salta 4 bytes y usa `f_147ef0` (LZ del motor); si no, `memcpy`.
- **`mode 2..5`**: RLE por líneas.
  - `code == 127` → siguiente byte = `cnt`, siguiente = `val`; escribe `val` `cnt` veces.
  - `mode 4/5`: además **espeja horizontalmente** usando el buffer `a` (100 B por fila).
- Cualquier otro modo: `memmove` (copia de bloque).

Ejemplo del bucle RLE, tal como lo describe el catálogo:

```
leer code
si code == 127: cnt = sig(); val = sig(); repetir val cnt veces
si no:           emitir code
```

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

## 6. Siguiente experimento (M1.3)

1. Descomprimir `DHANA.BOB` con los seis layouts posibles probando `offset_inicio` en
   `0x11..0x40`, y para cada uno comprobar que `frames` y `w*h` dan un tamaño que encaja con el fichero.
2. Dibujar el frame con una paleta de 256 colores arbitraria: si aparece una **cara**, el layout es
   correcto y solo falta el color.
3. Localizar la paleta: buscar en el ALF un fichero de 768 B con todos los bytes < 64, o probar las
   paletas de `CHEADS.NVF`.

Criterio de éxito de M1.4: reconocer a Dhana en el PNG generado.
