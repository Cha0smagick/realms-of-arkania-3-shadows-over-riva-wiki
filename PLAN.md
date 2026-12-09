# PLAN — Wiki de *Shadows over Riva*

**Este es el único plan.** `PLAN-REMAINING.md` queda como puntero a este archivo.
**Repo:** `Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki` · **Sitio:** https://cha0smagick.github.io/realms-of-arkania-3-shadows-over-riva-wiki/

## Reglas (por qué el plan anterior no se seguía)

1. **Un paso a la vez.** Se elige el primero de la cola, se ejecuta, se verifica y se marca. No se salta.
2. **Solo se marca con evidencia**: HTTP 200, fichero extraído, captura, salida de comando.
3. **Si un paso se bloquea, se documenta el muro y se pasa al siguiente de la cola** — no se abren frentes nuevos.
4. **Nada de páginas vacías**: si falta el dato (precio, sprite, retrato), el paso espera al bloque que lo produce.

## Estado verificado

| Área | Estado |
|---|---|
| Juego jugable | Borderless + JEMMEX (`JemmEx loaded`, 64 MB XMS) |
| Versión española | Instalada, verificada en juego |
| Mods | 1.1 (borderless+mando) y 1.0 (ES) publicados |
| Wiki | **129 páginas**, inglés nativo, ES vía Google Translate |
| Enlaces | **0 rotos** (comprobado en cada build) |
| Diálogo | **2.257 líneas**, 103 escenas, publicadas |
| PNJ | **90 páginas** propias + 135 retratos `CHEADS` visibles |
| Mapas | **27 mapas del motor** en PNG nativo + overlay de 31 coordenadas + 3 regionales |
| Arte | 65 sprites, 135 cabezas, 16 fondos, 8 BMP |
| Fixes | 52 documentados; crash de espejos/reina arreglado y verificado |
| Exploits | Catálogo con 5 exploits y 4 skips |
| Port EN/ES | Medido (35,8% / 28,1%); herramientas publicadas; **sin parche** |

## Cola de trabajo (orden estricto, siguientes 10)

1. **M12.3a** — Unión nombre↔sprite: leer `RIVACDAT.H`, hallar el byte en `MONSTER.DAT`, verificar con 5 criaturas.
2. **M12.3b** — Regenerar `monstruos.json` y crear **una página por criatura**.
3. **M12.1** — Índice `/bestiario` como rejilla de tarjetas.
4. **M6.2** — AE, duración y efecto por hechizo → **una página por hechizo** (84).
- [x] **M6.1** Tabla de objetos: **477 registros × 16 B** (`ITEMS.DAT`) emparejados por índice con los
      **477 nombres** de `ITEMNAME.LXT`. Semántica **confirmada por los accesores reconstruidos**:
      `s4` icono, `u6` flags, `c8` ranura, `c9` clase, `sa` **peso en onzas**, `sc` **precio base**,
      `ce` **multiplicador de moneda**, `c11` fila de tabla. **365 iconos** extraídos de `ITEMS.NVF`
      (16×16, indexados por `s4`). Publicadas **478 páginas** (`/objetos/lista` + una por objeto) y
      `docs/items.md`. Quedan sin identificar `cf`, `c10`, `c12`, `c13`.
      *Evidencia:* `docs/items.md`, `_src/data/objetos.json`, `docs/re/items2.py`, `/assets/img/items/`.
6. **M12.4** — Clases × sexo (`M_*`/`W_*`) con su página.
- [~] **M6.3** Talentos: **25 talentos** extraídos de la tabla de texto de cada versión, en sus tres bloques
      (9 cuerpo, 8 sociedad, 8 naturaleza), con nombres **ES y DE** emparejados fila a fila. Página
      `/talentos` publicada. **Hallazgo:** la versión española traduce `Gassenwissen` y `Lügen` ambos como
      «Saber popular» — dos talentos distintos con el mismo nombre en la hoja de personaje.
      **Falta:** las ternas de atributos de cada talento; no son un array plano en el ejecutable (barrido de
      25 ternas con valores 1–7: 0 candidatos).
8. **M10.6** — Sesión de captura (tú juegas, yo grabo) y frames reales por beat.
9. **M11.5** — Contraste de la automapa con el mapa decodificado.
10. **M8.1–M8.3** — CI de enlaces, SHA-256 de zips, licencia.

## Bloques

### M1 — Retratos grandes (`.BOB`) · **MURO**
- [x] M1.1 layout `VC` documentado (`docs/bob-format.md`).
- [x] M1.2 contrato del LZ documentado.
- [x] M1.3 probado y **falsado**: 0 hits escaneando toda la cabecera VC; 0 hits interpretando offsets; 0 con PP20.
- [ ] M1.4 **desensamblar el cargador de `.BOB`** (no hay fuente de `f_147ef0`).
- [x] Alternativa: 135 cabezas `CHEADS` extraídas y publicadas.

### M2 — Animaciones (`.ACE`)
- [ ] Portar `AceExtractor`; una animación completa; publicar 3–5.

### M3 — Unión nombre↔sprite · **SIGUIENTE**
- [ ] M3.1 leer `RIVACDAT.H` / `RIVA_HELD.H` (`sprite_no` en +0x0ad).
- [ ] M3.2 hallar el byte en `MONSTER.DAT` (66 registros × 145 B).
- [ ] M3.3 regenerar `monstruos.json` con nombre + sprite + stats.

### M4 — Mapas de mazmorra
- [x] M4.1–M4.2 la automapa son imágenes: 27 `_MAP.AIF` decodificados y publicados.
- [ ] M4.3 nombre de los 10 códigos sin confirmar (`NA1/2`, `MH`).
- [ ] M4.4 rejilla de exploración (`fid+6`) desde el guardado, si se descifra.

### M5 — Walkthrough
- [x] 54 pasos atómicos publicados.
- [ ] M5.1 barrido de guías externas con fuentes anotadas.
- [ ] M5.2 soluciones exactas (palancas, compuertas, espejos) fusionadas.
- [ ] M5.3 marcar `verified` los 10 pasos frágiles tras jugarlos.

### M6 — Datos del motor
- [ ] M6.1 objetos (precio/peso/ranura) → **una página por ítem**.
- [ ] M6.2 hechizos (AE/duración/efecto) → **una página por hechizo**.
- [ ] M6.3 talentos (3 atributos).
- [x] M6.4 diálogo y escenas extraídos (2.257 líneas).

### M7 — Port EN/ES
- [x] Medición (35,8% EN / 28,1% ES) y herramientas (`tools/ndp.py`, `tools/scan_sites.py`).
- [ ] M7.1 mapa unidad→dirección.
- [ ] M7.2 firmas de 10 fixes.
- [ ] M7.3 R010 en inglés · M7.4 en español · M7.5 fix pack.

### M8 — Plataforma
- [ ] CI de enlaces · [ ] SHA-256 · [ ] licencia/README · [ ] plantillas de issue · [ ] buscador por anclas.

### M9 — Contenido
- [x] M9.1 90 páginas de PNJ.
- [ ] M9.2 reacciones de PNJ (grafo de nodos XDF).
- [ ] M9.3 finales y condiciones.

### M10 — Captura / TAS
- [x] M10.1 pipeline ffmpeg · M10.2 recorte · M10.3 driver · M10.5 receta (55 clics + foco).
- [x] Captura con ventana tapada (`PrintWindow`) y frame real del templo en `/play`.
- [ ] M10.4 determinismo (DOSBox-X + savestates).
- [ ] M10.6 sesión completa (tú juegas) · M10.7 frames por beat · M10.8 `/play` · M10.9 sustituir genéricas.

### M11 — Mapas internos · **HECHO**
- [x] 27 mapas nativos, overlay sobre Riva, nombres confirmados por el jugador.
- [x] **M11.4** Overlay con la **proyección del motor** (`raster = (mundo − d_1a0388[0]) / 5`) y **etiquetas
      sin solape** (40 candidatos por etiqueta, colisión contra etiquetas y marcadores, línea guía;
      **0 solapes** en las tres). Tres versiones: **ES y DE con el texto del propio ALF**, EN traducido
      (no existe `RIVA.ALF` inglés — declarado en la página). Las tablas difieren por build: DE tiene
      `Boronsacker` (670,3650), ES el `Pozo de Ruppert-Knorre` (1730,1865).
      *Evidencia:* `tools/make_riva_overlay.py`, `docs/re/lugares_lang.py`, `/maps/`.

### M12 — Una página por entidad
- [x] M12.1 generador base + M12.2 **90 páginas de PNJ**.
- [ ] M12.3 una página por criatura (tras M3).
- [ ] M12.4 clases × sexo · M12.5 ítems · M12.6 hechizos · M12.7 índices de tarjetas.

## M13 — Ingeniería inversa completa y análisis de bugs por versión

Programa formal de RE sobre los tres binarios y todos los contenedores. Inventario en `docs/formats.md`
(las 1.304 entradas del ALF, comprobadas formato por formato).

- [x] **M13.1** Inventario de contenedores: 26 combinaciones extensión→magic con estado.
- [x] **M13.2** `.ASF` descifrado: audio PCM u8 mono 22.050 Hz, cabecera de 20 B (3 WAV generados).
- [ ] **M13.3** Extraer los **294 `.ASF`** a WAV y publicar catálogo de sonido.
- [x] **M13.4** `.ACE`: **formato completo descifrado** (cabecera 8 B, tabla de secuencias de 16 B, registros
      de frame de 14 B, paleta en los últimos 768 B) y **16.610 frames extraídos de los 128 ficheros**.
      Los tres compresores: modo 1 = RLE `7F,count,value` (1.472), modo 2 = PackBits (4) y **modo 50 = LZ propio
      reconstruido del binario (`0x169A33`), 15.134 frames, 15.134/15.134 decodificados exactos**.
      *Evidencia:* `docs/formats.md`, `docs/re/rlz.py`, página `/ace`, zip de 16,1 MB.
- [~] **M13.5** `.MST`/`.MSK`/`.APA`: **`.MST` descifrado** — cabecera de 16 B (`"MST "`, versión, flags,
      ancho, alto, tamaño), y **2 bits por celda** con filas de `ceil(ancho/4)` bytes. Verificado en **27 de
      27** ficheros; la fórmula ingenua `ancho×alto/4` falla en 17. Las 27 máscaras renderizadas en `/maskas`.
      **`.APA` descifrado**: cabecera de 14 B (6×6, nº de parches) y parches de 6×6 celdas a 2 bits, 6 u16
      por parche; verificado en **20 de 20**. `.MSK` son 16 B sin carga; `.ANN` 18 B con tres enteros.
      **Falta:** el significado de los 4 códigos y la posición de los parches `.APA`.
      *Evidencia:* `docs/formats.md`, `docs/re/mst.py`, `docs/re/apa2.py`, `/maskas`.
- [ ] **M13.6** `.MOF`/`.MOV`: objetos colocados en los mapas.
- [~] **M13.7** `.BOB`: el compresor **ya no es el muro** — el decodificador VC (`0x15ED20`) llama al mismo
      LZ de M13.4 para `type ≥ 2` (0/1 = memcpy), y con `flag` lee el pie `(tamaño<<8)|salto` **al final del
      bloque**, no de cada frame. Descartadas por medición las cabeceras tipo 2/4 y 3/5 en offsets 0..48 de
      cuatro ficheros. **Falta:** el cargador que llama a `f_15ecb0` (fija `src` en obj+8) para saber dónde
      empieza y acaba cada bloque.
- [x] **M13.8** **Análisis cruzado DE/EN/ES**: estructura LE de los tres, runtime compartido byte a byte,
      **90,0 % del código DE idéntico en EN y 76,0 % en ES** (alineado por anclas), puntos de divergencia
      por módulo, y prueba de que ES se compiló en otro árbol (`p:\riva\source\cpp` vs `\source\cpp`).
      *Evidencia:* `docs/cross-version.md`, `_research/m138b.py`, página `/versions/`.
- [x] **M13.9** **Bugs por versión**, a nivel de función: 6.136 funciones comparadas por esqueleto de
      opcodes (Capstone, sin inmediatos) → **96,9 % idénticas en EN, 93,6 % en ES**. De los 52 fixes:
      **51 portables a EN, 48 a ES**; 1 "parecido" en EN (`R092`), 2 parecidos y 2 distintos en ES
      (`R003 cdaudio_t1`, `R084 diary`). Queda pendiente re-basar cada parche a su dirección en EN/ES.
      *Evidencia:* `docs/cross-version.md` §5-6, `docs/re/funcverdict.json`, tabla en `/versions/`.
- [~] **M13.10** Publicar `/fixes/de`, `/fixes/en`, `/fixes/es`.
      Hecho: `/fixes/de` con los **dos ejecutables alemanes** (MD5 idénticos al proyecto original),
      `/fixes/en` y `/fixes/es` con el estado medido y el motivo de no publicar binarios (traslado byte a
      byte falla: 16 % EN, 3 % ES — medido). Añadido `/vortex` con la extensión y los tres mods.
      **Falta:** el port por función de cada fix para EN/ES.

> Orden: M13.3 → M13.8 → M13.9 → M13.4–M13.6.

## Muros abiertos y su porqué

| Muro | Por qué | Vía |
|---|---|---|
| Retratos `.BOB` | el LZ (`f_147ef0`) no está en la fuente reconstruida | desensamblar el cargador |
| Reacciones de PNJ | viven en el grafo de 16 B por nodo, no en las cadenas | decodificar nodos XDF |
| TAS determinista | DOSBox Staging no tiene savestates ni control de RNG | DOSBox-X |
| Port EN/ES | 35,8% / 28,1% de código compartido | firma por fix |

## Definición de terminado

- Publicado en `main` y **200**.
- Cero enlaces o imágenes rotas introducidas.
- Fuente o evidencia anotada en el propio paso.
- Si toca datos del juego: script reproducible en `tools/` o `_src/`.
