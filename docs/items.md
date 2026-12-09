# Objetos — `ITEMS.DAT` + `ITEMNAME.LXT`

## Lo que está verificado

| Fichero | Tamaño | Contenido |
|---|---|---|
| `ITEMS.DAT` | 7.632 B | **477 registros × 16 B** (7.632 / 16 = 477, exacto) |
| `ITEMNAME.LXT` | 12.312 B | **477 nombres** separados por `\0` (+1 terminador vacío) |

El emparejamiento es **por índice**: registro *i* ↔ nombre *i*. Comprobado por conteo exacto.

### Formato del nombre

`base.sufijo.plural`, comprimido para ahorrar los sufijos repetidos:

| Crudo | Singular | Plural |
|---|---|---|
| `espada..s` | espada | espadas |
| `puñal..es` | puñal | puñales |
| `arco. corto.s cortos` | arco corto | arcos cortos |
| `mano. inerme.s inermes` | mano inerme | manos inermes |

Regla: singular = `parte0 + parte1`; plural = `parte0 + parte2`. **No** se añade una `s` extra: la `s` ya
está dentro de `parte2` (por eso `espada..s` → `espadas`, no `espadass`).

## El registro: 16 bytes, semántica confirmada

La reconstrucción documenta cada accesor (`gz_0a77f0_neu_P1.CPP`), así que la semántica **no** es una
conjetura mía. Los offsets son del registro en fichero (sin el puntero de nombre, que ocupa los 4 primeros
bytes en memoria):

| Offset | Bytes | Campo | Significado |
|---|---|---|---|
| +0 | u16 | `s4` | **id de icono** |
| +2 | u16 | `u6` | palabra de **flags** (16 bits) |
| +4 | u8 | `c8` | **ranura** de equipamiento |
| +5 | u8 | `c9` | **clase** de objeto (tipo de arma/armadura) |
| +6 | u16 | `sa` | **peso en onzas** |
| +8 | u16 | `sc` | **precio base** |
| +10 | i8 | `ce` | **multiplicador de moneda** (1 cobre, 10 plata, 100 oro) |
| +11 | u8 | `cf` | sin identificar |
| +12 | i8 | `c10` | sin identificar |
| +13 | u8 | `c11` | **fila** en la tabla de armas/armaduras |
| +14 | i8 | `c12` | sin identificar |
| +15 | i8 | `c13` | sin identificar |

Fuente: comentarios de catálogo de la unidad reconstruida —
`data.s4` "Grafik- oder Icon-ID", `data.sa` "Einzelgewicht des Gegenstands in Unzen",
`data.sc` "Grundpreis bzw. Wert", `data.ce` "Preiseinheit bzw. Münzmultiplikator",
`data.c9` "Gegenstandskategorie", `data.c8` "Ausrüstungsplatz", `data.c11` "Tabellenindex".

## Comprobación de coherencia

Los valores resultantes se comportan como deben:

| Objeto | Precio | Peso (oz) | Moneda |
|---|---|---|---|
| `mano inerme` (puños) | **0** | 0 | — |
| `espada` | 85 | 80 | plata |
| `ballesta` | 123 | 200 | plata |
| `flecha` | 5 | 4 | cobre |
| `loriga` | 480 | 480 | oro |
| `libro de los demonios` | 10.000 | 100 | oro |
| `piedra preciosa` | 2.000 | 1 | oro |

Sólo **un** objeto en los 477 tiene precio 0: los puños. Sólo uno tiene peso 0. Eso es exactamente lo que
debe pasar si el mapeo es correcto.

## Iconos

`ITEMS.NVF` (94.217 B) contiene **365 iconos de 16×16**, y el campo `s4` los indexa directamente: los
477 objetos referencian **347 ids distintos**, de 0 a 363. El primero es una espada y corresponde al objeto
`espada`, que tiene `s4 = 0`. Extraídos a `/assets/img/items/icon_NNN.png` y mostrados en cada página.

## Lo que queda

- **`cf`, `c10`, `c12`, `c13`**: offsets conocidos, significado no.
- **Las otras lenguas**: `ITEMNAME.LXT` existe en los tres ALF; sólo he cruzado el español.

## Datos

`docs/re/items2.py` genera `items.json`; copia publicada en `_src/data/objetos.json`.
Iconos: `docs/re/item_icons.py` (usa `extract_nvf.py`).
Páginas: `/objetos/lista` y una por objeto (`/objetos/<nombre>`).
