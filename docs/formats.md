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

## Qué queda por descifrar y en qué orden

1. **`ACE`** (128) — animaciones de combate por clase y sexo (`M_*`, `W_*`). Es la vía para las páginas
   de clase y para sprites en movimiento.
2. **`MST`/`MSK`/`APA`** (74) — máscaras de mapa: revelarían la rejilla de colisión y la niebla.
3. **`MOF`/`MOV`** (97 pares) — objetos colocados en los mapas.
4. **`BOB`** (90) — retratos grandes; bloqueado por el LZ (`f_147ef0` no reconstruido).
5. **`RAW`/`NPC`/`HMI`** — datos sueltos.
