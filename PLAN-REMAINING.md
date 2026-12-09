# PLAN RESTANTE — pasos atómicos

**Qué es:** todo lo que falta, en pasos pequeños, ordenados y marcables.
**Cómo se usa:** un paso se marca `[x]` solo cuando su *Evidencia* existe (HTTP 200, fichero extraído,
captura, salida de comando o partida comprobada).
**Leyenda:** `[ ]` pendiente · `[x]` hecho · `[~]` parcial · `(bloqueado)` depende de terceros.

Estado de partida: 36 páginas online, mods 1.1/1.0, 52 fixes documentados, atlas de 65 sprites,
164 nombres, 3 mapas oficiales + esquema SVG, walkthrough de 54 pasos.

---

## M1 — Retratos de PNJ (`.BOB`) · máximo valor

- [x] **M1.1** Leer entero `Quelle/cpp/fz_15ec70_P1.CPP` y anotar el layout `VC {a,dst,src,idx,off,mode,pw,ph}`.
      *Evidencia:* notas en `docs/bob-format.md` con offsets.
- [x] **M1.2** Extraer la firma y el contrato de `f_147ef0` (LZ) del código reconstruido.
      *Evidencia:* pseudocódigo del descompresor en el mismo doc.
- [ ] **M1.3** Portar `f_147ef0` + RLE (escape 127) a Python en `tools/bob.py`.
      *Evidencia:* `bob.py DHANA.BOB salida.png` produce un PNG del tamaño declarado por el header.
- [ ] **M1.4** Validar visualmente **DHANA.BOB** contra el retrato de Dhana en partida.
      *Evidencia:* captura lado a lado en `diagnostico/`.
- [ ] **M1.5** Si M1.4 falla: probar variantes (orden de planos, espejo horizontal, paleta 6 bits vs 8).
      *Evidencia:* informe de qué variante coincide.
- [ ] **M1.6** Extraer los **90 `.BOB`** a PNG con nombre de fichero como identificador.
      *Evidencia:* `assets/img/npc/` con ≥ 85 ficheros válidos.
- [ ] **M1.7** Publicar `/npcs` con retrato + nombre de fichero + rol conocido (comerciante, templo, trama).
      *Evidencia:* página 200 con ≥ 40 retratos y 0 imágenes rotas.

## M2 — Animaciones (`.ACE`)

- [ ] **M2.1** Estudiar `OpenShadows/Images/AceExtractor.cs` y el formato ACE (cabecera `ACE\0`).
      *Evidencia:* doc con estructura de frames y offsets.
- [ ] **M2.2** Portar el extractor y sacar una animación completa (`M_KRIEGE.ACE`).
      *Evidencia:* secuencia de PNG numerados y GIF/WebP de prueba.
- [ ] **M2.3** Publicar `/art` con 3–5 animaciones reproducibles (GIF o `<video>` con WebP).
      *Evidencia:* animación visible en el navegador y peso < 2 MB por pieza.

## M3 — Unión nombre ↔ sprite (bestiario real)

- [ ] **M3.1** Leer `Quelle/inc/RIVACDAT.H` y `RIVA_HELD.H` (`sprite_no` en +0x0ad, `portrait` en +0x010).
      *Evidencia:* tabla de campos con offset y tipo.
- [ ] **M3.2** Localizar en `MONSTER.DAT` (66 registros × 145 B) el byte de sprite probando contra 5
      criaturas inequívocas (ogro, esqueleto, arpía, lobo, mantis).
      *Evidencia:* 5/5 aciertos con el mismo offset.
- [ ] **M3.3** Regenerar `monstruos.json` con `nombre, sprite_idx, stats` y reescribir `/bestiario`.
      *Evidencia:* 0 etiquetas "atlas" en las 20 primeras entradas.
- [ ] **M3.4** Jubilar el atlas numerado a `/art` y dejar `/bestiario` solo con criaturas nombradas.
      *Evidencia:* atlas ya no enlazado desde el bestiario.

## M4 — Mapas de mazmorra

- [ ] **M4.1** Descifrar `*_PPOS.LST`: cabecera `APAP`, entradas de 7 B (tipo, x, y, índice).
      *Evidencia:* doc con la tabla de entradas de `KA1_PPOS.LST` sin bytes sobrantes.
- [ ] **M4.2** Dibujar el grafo de salas de **una** mazmorra (cloacas KA1) como SVG.
      *Evidencia:* SVG con nodos y aristas, nombres de sala del propio juego.
- [ ] **M4.3** Contrastar el SVG con la automapa del juego en partida.
      *Evidencia:* captura de la automapa junto al SVG.
- [ ] **M4.4** Repetir para minas, torre, castillo y colmena.
      *Evidencia:* 5 SVG, cada uno con su captura de contraste.

## M5 — Walkthrough milimétrico

- [ ] **M5.1** Barrido web: GameFAQs (todas las FAQ), foros alemanes (crystals-dsa), guías de vídeo con
      timestamps. Guardar enlaces y extraer soluciones concretas.
      *Evidencia:* `docs/walkthrough-sources.md` con ≥ 6 fuentes y qué aporta cada una.
- [ ] **M5.2** Fusionar en `/walkthrough` las soluciones exactas: palancas de la torre, compuertas de
      cloacas, espejos, vagoneta, cofre 0x489.
      *Evidencia:* cada solución con pasos numerados y fuente.
- [ ] **M5.3** Verificar en partida los 10 pasos más frágiles y marcarlos `verified`.
      *Evidencia:* nota por paso con fecha de comprobación.

## M6 — Datos que faltan

- [ ] **M6.1** Tabla de objetos: nombres, precio, peso, ranura.
      *Evidencia:* `objetos.json` ≥ 100 entradas; 10 precios contrastados en tienda.
- [ ] **M6.2** Hechizos: coste AE, duración y efecto.
      *Evidencia:* `/personajes/hechizos` con 4 columnas nuevas en los 84.
- [ ] **M6.3** Talentos: nombre + tres atributos.
      *Evidencia:* `/personajes/talentos` generada del JSON.
- [ ] **M6.4** Directorio de PNJ: rol, ubicación y servicios.
      *Evidencia:* `/npcs` con ≥ 40 entradas y coordenada cuando exista.

## M7 — Port EN/ES de los 52 fixes

- [ ] **M7.1** Reconstruir el mapa unidad→dirección desde `Bauen/bauen.py` / `teile_alle`.
      *Evidencia:* `docs/unit-map.tsv` con 579 unidades y rangos.
- [ ] **M7.2** Firmas para los 10 fixes más rentables (R010, R030, R055, R068, R076, R052, R026, R042,
      R021, R044) y escaneo de unicidad en EN/ES.
      *Evidencia:* informe con 10 firmas y 0/1/2 coincidencias por binario.
- [ ] **M7.3** Parche local **R010** sobre copia del `RIVA.EXE` inglés.
      *Evidencia:* partida con dos herreros y armas conservadas.
- [ ] **M7.4** Parche equivalente en el `RIVA.EXE` español.
      *Evidencia:* partida con dos herreros en español.
- [ ] **M7.5** Empaquetar "Fix Pack EN/ES v0.1" con los fixes portados y verificados.
      *Evidencia:* zip + SHA-256 + notas de versión.

## M8 — Plataforma y publicación

- [ ] **M8.1** GitHub Action de comprobación de enlaces (falla el PR con un 404).
      *Evidencia:* PR de prueba en rojo y luego en verde.
- [ ] **M8.2** SHA-256 de cada zip en `/downloads` y página de integridad.
      *Evidencia:* hashes publicados y verificados con `certutil`.
- [ ] **M8.3** `LICENSE` (textos CC BY-SA 4.0, scripts MIT) + `CONTRIBUTING.md`.
      *Evidencia:* ambos ficheros en `main`.
- [ ] **M8.4** Plantillas de issue: error de dato, enlace roto, aporte de mapa.
      *Evidencia:* `.github/ISSUE_TEMPLATE/*.yml` activos.
- [ ] **M8.5** Buscador con anclas internas (hoy indexa 36 páginas, no secciones).
      *Evidencia:* buscar "R068" lleva a `/fixes/#R068`.
- [ ] **M8.6** Accesibilidad: foco visible, contraste AA, `prefers-reduced-motion`.
      *Evidencia:* auditoría con axe o Lighthouse ≥ 95.
- [ ] **M8.7** (bloqueado) Ficha del juego en Nexus; si no, espejo en ModDB/itch.io.
      *Evidencia:* URL pública del mod.

## M9 — Refuerzo de contenido

- [ ] **M9.1** Página por PNJ relevante (10–15) con rol en la trama y etiquetas de evidencia.
      *Evidencia:* 10 páginas enlazadas desde `/npcs`.
- [ ] **M9.2** Conversaciones: extraer los textos de diálogo del ALF y agrupar por escena.
      *Evidencia:* `dialogos.json` con ≥ 200 líneas y su contexto.
- [ ] **M9.3** Reacciones de PNJ: matriz de quién cambia qué según el acto.
      *Evidencia:* tabla con ≥ 15 PNJ × 5 actos, celdas vacías marcadas.
- [ ] **M9.4** Finales y condiciones exactas.
      *Evidencia:* `/finales` con condiciones y captura del desenlace.

## M10 — Captura guiada (TAS-lite) para imágenes reales

Objetivo: sustituir toda imagen "de archivo" por **frames reales de una partida grabada**, y usar esa
partida como fuente de verdad para los pasos que hoy son `verify`.

- [x] **M10.1** Pipeline base probado: `ffmpeg -f gdigrab` graba la partida y `-ss` extrae frames.
      *Evidencia:* `capture/prueba.mp4` (12 s, 11,5 MB) y `capture/frame_09s.png` mostrando el juego en español.
- [x] **M10.2** Capturar **por ventana** y recortar el área 4:3:
      `-f gdigrab -i title="RIVA"` + `-vf crop=1440:1080:240:0`.
      *Evidencia:* MP4 de 10 s cuyo frame no contenga escritorio ni navegador.
- [x] **M10.3** Driver de entradas por macro: `tools/play.json` = lista `[delay_ms, acción]`
      (tecla, clic en coordenada, espera). Reutiliza SendInput de `mando-xbox.ps1`.
      *Evidencia:* una macro reproduce el prólogo de forma idéntica dos veces seguidas (comparar 3 frames).
- [ ] **M10.4** Evaluar determinismo real con **DOSBox-X** (savestates + replay). Documentar si el RNG
      impide un TAS estricto.
      *Evidencia:* nota en `docs/tas.md` con veredicto: TAS determinista sí/no y por qué.
- [~] **M10.5** Beats por acto. **Receta medida:** 14 s de arranque → forzar foco con
      `AttachThreadInput` → **55 clics** a (960,540) cada 0,9 s → diálogo de dificultad → templo. Los clics
      inyectados **sí** avanzan el intro cuando el foco se fuerza (antes no: era un problema de foco).
      **Captura sin foco:** `tools/shots.ps1` usa `PrintWindow` y funciona con la ventana tapada
      (verificado: `/play` muestra el templo con el editor delante).
      *Evidencia:* `capture/shots/shot_002.png`, `assets/img/play/templo-01.jpg`, `/play` 200.
      *Falta:* el resto de beats (mercado, cementerio, mina, torre, pecio, castillo, espejos, reina).
- [ ] **M10.6** Grabar 6 clips (prólogo + actos I–V) a 1080p, `-crf 26 -preset veryfast`.
      *Evidencia:* 6 MP4 con duración declarada y revisados con `ffprobe`.
- [ ] **M10.7** Extraer 3 frames por beat + una carátula por acto.
      *Evidencia:* `assets/img/play/` con ≥ 50 PNG etiquetados `acto-N-paso-XX.png`.
- [ ] **M10.8** Publicar `/play` con las capturas enlazadas al paso correspondiente del walkthrough.
      *Evidencia:* cada paso de `/walkthrough` con su miniatura.
- [ ] **M10.9** Sustituir en `/actos` y `/art` las imágenes genéricas por frames reales del beat.
      *Evidencia:* 0 imágenes genéricas en esas dos páginas.

## M11 — Mapas internos (automapa) · el dato tiene que existir

El juego dibuja una automapa (tecla F6), así que **la geometría está en los datos**. Localizada la cadena
en el código reconstruido:

| Unidad | Qué hace |
|---|---|
| `amap_t12_P1.CPP` (75 KB) | núcleo de dibujo/navegación de la automapa |
| `amap_t345_P1.CPP` (88 KB) | segunda mitad del módulo |
| `amapanno_neu_P1.CPP` | anotaciones del jugador: fichero **"ANNO"**, cabecera de `0x12` B y hasta **500 notas de 12 B** |
| `amapplst_t2_P1.CPP` | estructuras del módulo: `Rec { s8 c; s8 a; s8 b; long pos; }` = **7 bytes** (encaja con las entradas de `*_PPOS.LST`) |

- [x] **M11.1** Recurso identificado: **`XX_MAP.AIF`** (mapa grande) y **`XX_SMAP.AIF`** (reducido),
      27 + 27. La automapa son **imágenes**, no geometría procedural.
      *Evidencia:* catálogo de `amap_t12` («mapa completo `fid+0`, vista reducida `fid+1`, rejilla `fid+2`»)
      + listado del ALF.
- [x] **M11.2** Volcados los 27 `_MAP.AIF` (AIF tipo 3 + PP20).
      *Evidencia:* `RI_MAP` 1272×1272, `KA1` 720×720, `ZW1` 462×462, `SC1`, `MA1–5`, `NA1/2`, `FE`,
      `AB1–3`, `FI1/2`, `BO1/2`, `MH`, `FIX`.
- [x] **M11.3** Formato descrito desde el código (pixel map + overview + rejilla 3×3 + anotaciones ANNO).
      *Evidencia:* bloque M11 de este plan.
- [x] **M11.4** Publicados los **27 mapas** en `/maps` como `ingame_*.jpg`.
      *Evidencia:* `/maps` 200; `ingame_ri.jpg` 200 (586 KB); `ingame_ka1.jpg` 200 (172 KB).
- [ ] **M11.5** Contrastar con la captura real de la automapa en partida (F6).
      *Bloqueado por foco:* las cinco capturas de `beats.ps1` salieron idénticas.
- [x] **M11.6** Cobertura: Riva, minas (ZW1–3), cloacas (KA1–3), torre (MA1–5), castillo (SC1–3).
      *Evidencia:* 5 familias publicadas; `NA`, `FE`, `AB`, `FI`, `BO`, `MH`, `FIX` sin lugar confirmado.

> Nota de estado: la captura de la automapa ya se intentó y **falló por foco** (las teclas F5/F6/F8/F10 no
> llegaron: las cinco capturas salieron idénticas, con el diálogo de dificultad aún abierto). `tools/beats.ps1`
> ya fuerza foco **antes de cada tecla**; falta repetir la sesión.

## M12 — Una página por entidad (wiki diversa, no amontonada)

Regla: **todo lo que tiene nombre tiene página propia**, generada desde datos, no escrita a mano.

Motor: función `entityPage({slug, title, image, meta, sections})` en `_src/build.mjs`, más un índice por
familia con tarjetas. Cada página: retrato/imagen, ficha (stats o rol), texto extraído y enlaces a su familia.

- [ ] **M12.1** Generador `entityPage` + `index` por familia en `build.mjs`.
      *Evidencia:* 3 páginas de prueba generadas y enlazadas.
- [ ] **M12.2** **PNJ**: 90 páginas (una por `.BOB`), con cabeza `CHEADS` asignada, sus líneas de diálogo
      (buscando su nombre en `/dialogos`), rol y escenas donde aparece.
      *Evidencia:* 90 páginas 200; 0 enlaces rotos; cada una con ≥ 1 línea de diálogo o nota de "sin líneas".
- [ ] **M12.3** **Bestiario**: una página por criatura con retrato (65) o ficha sin retrato (164 nombres),
      stats de `MONSTER.DAT` cuando M3 esté hecho.
      *Evidencia:* ≥ 65 páginas con sprite; familia enlazada desde `/bestiario`.
- [ ] **M12.4** **Clases × sexo**: páginas `M_*` / `W_*` (las `.ACE` ya delatan el par), con
      descripción de la profesión y su animación extraída (M2).
      *Evidencia:* par M/W por clase, con imagen o animación.
- [ ] **M12.5** **Objetos**: una página por ítem con imagen, stats y precio — **depende de M6.1**.
      *Evidencia:* ≥ 100 páginas, cada una con stats reales.
- [ ] **M12.6** **Hechizos**: una página por hechizo (84) con AE, duración, prueba y efecto — depende de
      **M6.2**.
      *Evidencia:* 84 páginas con las 4 columnas.
- [ ] **M12.7** Índices: `/npcs/`, `/bestiario/`, `/clases/`, `/objetos/`, `/personajes/hechizos/` pasan a ser
      rejillas de tarjetas que enlazan a cada página.
      *Evidencia:* cada índice con ≥ 20 tarjetas y 0 enlaces rotos.

### Mapa de dependencias de M12

| Familia | Fuente de datos | Bloqueo actual |
|---|---|---|
| PNJ | 90 `.BOB` + `XDF` (hecho) | retratos grandes sin decodificar; se usa `CHEADS` |
| Bestiario | `MONPICS` + `MONNAMES` (hecho) | falta la unión nombre↔sprite (M3) |
| Clases | nombres `M_*`/`W_*` de `.ACE` | animaciones sin decodificar (M2) |
| Objetos | tabla del ALF | falta B4 (precios/stats) |
| Hechizos | tabla ya extraída | falta coste AE/duración (M6.2) |

> Orden recomendado: **M12.2** (PNJ, ya hay datos) → **M12.1** → **M12.3** tras M3 → **M12.6/M12.5**
> tras M6. Los índices (M12.7) al final de cada familia.

---

## Orden recomendado

1. **M10.2–M10.4** (captura) — desbloquea M4.3, M5.3 y todos los frames reales.
2. **M1.1–M1.4** (retratos) — desbloquea M1.6, M1.7 y M9.1.
2. **M3.1–M3.3** (unión nombre↔sprite) — arregla lo que hoy está en atlas.
3. **M5.1–M5.2** (barrido de guías) — convierte el walkthrough en milimétrico.
4. **M4.1–M4.2** (un mapa de mazmorra) — valida el formato PPOS.
5. **M6.1–M6.2** (objetos y hechizos) — rellena las dos tablas más consultadas.
6. **M7** (port) — el más largo; empezar por M7.1.
7. **M8.1, M8.2, M8.3** en paralelo: baratos y evitan deuda.

## Próximos 3 pasos

1. **M10.2** — capturar por ventana con recorte 4:3 y validar el frame.
2. **M1.1** — leer `fz_15ec70` y escribir `docs/bob-format.md`.
2. **M3.1** — leer `RIVACDAT.H` y buscar el byte de sprite.
3. **M5.1** — barrido de guías con fuentes anotadas.

## Definición de "terminado" por paso

- Fichero o página publicada en `main` y **200**.
- Cero enlaces o imágenes rotas introducidas.
- Fuente o evidencia anotada en el propio paso.
- Si el paso toca datos del juego, el script que lo genera está en `tools/` y es reproducible.
