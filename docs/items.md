# Objetos — `ITEMS.DAT` + `ITEMNAME.LXT`

## Lo que está verificado

| Fichero | Tamaño | Contenido |
|---|---|---|
| `ITEMS.DAT` | 7.632 B | **477 registros × 16 B** (7.632 / 16 = 477, exacto) |
| `ITEMNAME.LXT` | 12.312 B | **477 nombres** separados por `\0` (+1 terminador vacío) |

El emparejamiento es **por índice**: registro *i* ↔ nombre *i*. Comprobado por conteo exacto, no por
parecido.

### Formato del nombre

Los nombres vienen comprimidos como `base.sufijo_plural.final_plural`:

| Crudo | Singular | Plural |
|---|---|---|
| `espada..s` | espada | espada**s** |
| `puñal..es` | puñal | puñal**es** |
| `arco. corto.s cortos` | arco corto | arco**s** cortos |
| `mano. inerme.s inermes` | mano inerme | mano**s** inermes |

Regla: singular = `parte0 + parte1`; plural = `parte0 + "s" + parte2`.

## El registro

`RIVAITEM.H` da el tipo y el binario confirma 16 B:

```c
struct RivaItemRecord { long v[4]; };      // 16 B
struct RivaItemDefinition { char *name; RivaItemRecord rec; };   // 20 B en memoria
```

Visto como 8 palabras de 16 bits (`w0..w7`), con los accesores del binario:

| Palabra | Offset | Accesor | Campo en la cabecera |
|---|---|---|---|
| w0 | +0 | `f_0a7800` (u16) | `s4` |
| w1 | +2 | `f_0a78e0` (u16) | `u6` (16 bits de flags) |
| w2 | +4 | `f_0a7800`? → lectura `mov ax,[eax+4]` | — |
| w3 | +6 | — | — |
| w4 | +8 | `f_0a78b0` (u8) / `f_0a78a0` (+9) | `c8` / `c9` |
| w5 | +10 | `f_0a7810` (u16, +0xa) | `sa` |
| w6 | +12 | `f_0a7820` (u16, +0xc) | `sc` |
| w7 | +14 | `f_0a7830` (i8, +0xe) | `ce` |

> Los nombres de campo de `RIVAITEM.H` son **posicionales** (`sa`, `sc`, `ce`…), no semánticos: la propia
> cabecera dice "Offsetnamen bleiben bis zur fachlichen Benennung erhalten" — los nombres de offset se
> mantienen hasta que se identifique su significado.

## Lo que **no** está verificado

**El significado de cada palabra.** Tengo los offsets y los accesores, no la semántica. Por eso no publico
"precio / peso / daño / ranura": sería inventarlo.

Muestra de lo que hay (índice, nombre, 8 palabras):

```
  1 espada              [0, 2, 3, 80, 85, 4874, 256, 0]
  4 cuchillo            [3, 2, 770, 10, 5, 5130, 0, 0]
  7 escudo              [6, 1, 9, 140, 25, 4618, 0, 0]
 12 ballesta            [11, 2, 2311, 200, 123, 3594, 256, 0]
 22 antorcha            [22, 4, 1536, 20, 5, 1, 256, 0]
199 espada (mágica)     [0, 2, 15363, 80, 20, 100, 257, 0]
```

Observaciones que **no** convierto en conclusiones:

- `w3` se comporta como peso (flecha 4, ballesta 200, antorcha 20), pero no está probado.
- `w5` sólo toma valores con el byte bajo en `0x0A`, `0x09`, `0x01`… huele a campo de bits empaquetado.
- Los nombres se repiten (`espada` en 1, 199, 340, 424): son variantes mágicas con los mismos campos base.

## Siguiente experimento

Encontrar el **precio**: la tienda (`shop`, `f_1094e0`/`f_109800`) lo calcula. Desensamblar dónde lee el
registro y qué palabra multiplica resuelve también, por descarte, las demás.

## Datos

`docs/re/items.py` genera `items_raw.json` (477 filas con id, nombre, crudo y 8 palabras). Copia publicada en
`_src/data/objetos.json`.
