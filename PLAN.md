# PLAN — Wiki definitiva de *Realms of Arkania III: La Sombra sobre Riva*

**Repo:** `Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki` · **Sitio:** https://cha0smagick.github.io/realms-of-arkania-3-shadows-over-riva-wiki/
**Método:** cada paso es pequeño, verificable y se marca solo cuando está comprobado en producción o en ejecución.
**Leyenda:** `[x]` hecho y verificado · `[~]` parcial · `[ ]` pendiente · *(bloqueado)* espera a otro paso.

**Plan detallado por pasos:** [`PLAN-REMAINING.md`](PLAN-REMAINING.md) — 9 bloques (M1–M9), orden de ejecución y definición de terminado.

Regla dura: **no se marca un paso por haberlo escrito, sino por haberlo comprobado** (HTTP 200, salida de
comando, captura o partida).

---

## 0. Estado actual (snapshot)

| Área | Estado real |
|---|---|
| Juego instalado y jugable | `[x]` Borderless + JEMMEX verificado (`JemmEx loaded`, 64 MB XMS) |
| Versión española | `[x]` Instalada y verificada en juego ("Templo de Travia en Riva") |
| Mod 1 (borderless + mando) | `[x]` v1.1 · zip publicado |
| Mod 2 (traducción ES) | `[x]` v1.0 · zip publicado |
| Wiki | `[x]` 33 páginas, inglés nativo, ES vía Google Translate |
| Enlaces internos | `[x]` 0 rotos |
| Datos minados | `[~]` 84 hechizos, 32 lugares, 65 monstruos (de 164 nombres) |
| Arte real extraído | `[~]` 119 fondos AIF + 2.592 imágenes NVF; usados 65 iconos |
| Port EN/ES de los 52 fixes | `[ ]` Medido y documentado, **sin parche** |
| Retratos grandes (diálogo) | `[ ]` Contenedores `.BOB`/`.ACE`/`.ASF` sin decodificar |
| Mapas | `[ ]` Sin dibujar |

---

## FASE A — Rigor y verificación (1–2 sesiones)

Objetivo: que ninguna afirmación de la wiki dependa de memoria. Desbloquea Fase C.

- [ ] **A1.** Auditar las 52 descripciones de `/fixes` contra `BUGFIXES.md` línea a línea.
      *Criterio:* tabla de contraste pegada en el PR; 0 discrepancias o corregidas.
- [ ] **A2.** Verificar el mapeo fix→unidad de compilación usando los marcadores `FIX_BUGS` (63 archivos).
      *Criterio:* fichero `docs/fix-map.md` con Rxxx → fichero → función.
- [ ] **A3.** Contrastar trama de `/lore` con el texto del juego (`RIVA.ALF`): nombres, orden de actos,
      identidad del comprador.
      *Criterio:* cada afirmación de trama con cita del ALF o etiqueta `read`.
- [ ] **A4.** Revisar `/lore/riva-canon` contra Wiki Aventurica (fechas, templos, distritos).
      *Criterio:* tabla fecha→fuente.
- [ ] **A5.** Página `/metodologia` que explique cómo se minó cada JSON y cómo reproducirlo.
      *Criterio:* scripts enlazados y ejecutables desde el repo.

---

## FASE B — Minería de datos del juego (la columna vertebral)

Todo lo que sigue sale del propio juego; nada inventado.

- [ ] **B1.** Decodificar `MONSTER.DAT` (9.570 B; 65 registros de ~147 B + cabecera de 15).
      *Criterio:* volcado de LE/AT/PA/RS de las 3 primeras criaturas que cuadre con la ficha en juego.
- [ ] **B2.** Mapear las 164 entradas de `MONNAMES.LXT` (hoy 65 con retrato).
      *Criterio:* `monstruos.json` con 164 entradas y campo `tiene_retrato`.
- [ ] **B3.** Ficha de criatura en `/bestiario`: familia, variantes, stats, notas de combate.
      *Criterio:* 20 fichas completas verificadas contra partida.
- [ ] **B4.** Extraer la tabla de objetos (nombres, precios, peso, ranuras) del ALF.
      *Criterio:* `objetos.json` ≥ 100 entradas; contraste de 10 precios en tienda.
- [ ] **B5.** Extraer coste AE, duración y efecto de hechizos (tabla de efectos).
      *Criterio:* `/personajes/hechizos` con columnas AE/duración/efecto en los 84.
- [ ] **B6.** Extraer tabla de talentos con sus tres atributos.
      *Criterio:* página `/personajes/talentos` generada del JSON.
- [ ] **B7.** Volcar `LXT` y `XDF` (textos) para buscar contenido huérfano.
      *Criterio:* informe de cadenas sin referencia; sin publicar nada sin confirmar.
- [ ] **B8.** Directorio de PNJ: nombres, rol y coordenadas desde las tablas del motor.
      *Criterio:* `/ciudad/npcs` con ≥ 25 entradas y coordenada cuando exista.

---

## FASE C — Contenido de wiki (crece con la Fase B)

- [ ] **C1.** `/ciudad/npcs` — directorio con rol, ubicación y servicios.
- [ ] **C2.** `/ciudad/mapa` — mapa SVG generado con las 32 coordenadas reales.
      *Criterio:* SVG con puntos etiquetados; nombres legibles a 100 % y 200 % de zoom.
- [ ] **C3.** Mapas de mazmorra (minas, cloacas, torre, castillo, colmena).
      *Criterio:* un SVG por mazmorra con leyenda de trampas/cofres/palancas **verificada jugando**.
- [ ] **C4.** Guía paso a paso por acto con coordenadas y objetos concretos.
      *Criterio:* cada acto con checklist de 10–20 pasos probados.
- [ ] **C5.** `/objetos` completa: armas, armaduras, objetos clave, precios, alquimia.
- [ ] **C6.** `/finales` — condiciones exactas del desenlace y variantes.
- [ ] **C7.** Página por PNJ relevante (10–15), con su rol en la trama y etiquetas de evidencia.
- [ ] **C8.** Enlazado bidireccional: cada acto ↔ sus lugares ↔ sus PNJ ↔ sus bugs.

---

## FASE D — Arte real (sin generar nada)

- [x] **D1.** Localizado el decodificador de `.BOB`: unidad **`fz_15ec70` (0x15EC70–0x15F1B4)**, con
      formatos 0–1 sin comprimir, 2–5 LZ vía `f_147ef0`, RLE con escape 127 y espejo horizontal.
      Los retratos de PNJ son 90 ficheros nombrados (`DHANA.BOB`, `STORANIO.BOB`, `ERAION.BOB`…).
      *Criterio pendiente:* portar `f_147ef0` y extraer un retrato legible.
- [ ] **D2.** Decodificar retratos grandes de diálogo (los que se ven al hablar con un PNJ).
      *Criterio:* ≥ 20 retratos extraídos y visibles en `/antagonists` y `/ciudad/npcs`.
- [ ] **D3.** Decodificar `.ACE` (animaciones) para sprites de combate.
      *Criterio:* una animación de criatura exportada como secuencia de PNG.
- [ ] **D4.** Fondos AIF: identificar los 119 por escena y usarlos en `/mazmorras`.
      *Criterio:* tabla nombre→escena con 20 identificados a ojo en partida.
- [ ] **D5.** Galería: capturas propias de combate, creación, inventario, automapa y cada mazmorra.
      *Criterio:* ≥ 12 capturas, todas de esta instalación.

---

## FASE E — Mods

- [ ] **E1.** `/downloads` con SHA-256 de cada zip y página de integridad.
- [ ] **E2.** Instalador del mod 1: modo `-Desinstalar` y detección de versión del juego.
- [ ] **E3.** Mod 1.2: perfil alternativo "safe" vs "fast" (ciclos, scaler) seleccionable.
- [ ] **E4.** Port EN/ES — hito 1: mapa unidad→dirección desde los scripts de build alemanes.
- [ ] **E5.** Port EN/ES — hito 2: firmas para los 10 fixes más rentables; informe de unicidad.
- [ ] **E6.** Port EN/ES — hito 3: parche local (R010) aplicado a una copia del EXE inglés y probado.
- [ ] **E7.** Port EN/ES — hito 4: parche español equivalente, con partida de prueba.
- [ ] **E8.** Publicación: ficha de juego en Nexus (solicitada) o espejo en ModDB/itch.io.

---

## FASE F — Plataforma y sostenibilidad

- [ ] **F1.** Comprobador de enlaces en CI (GitHub Action) que falle el PR si hay un 404.
- [ ] **F2.** Bilingüe real opcional: contenido `en`/`es` por página, con el gadget como respaldo.
- [ ] **F3.** `LICENSE` (CC BY-SA 4.0 para textos, MIT para scripts) y `CONTRIBUTING.md`.
- [ ] **F4.** Plantillas de issue: "error de dato", "enlace roto", "aporte de mapa".
- [ ] **F5.** `README` con estructura, build y estado.
- [ ] **F6.** Accesibilidad: foco visible, contraste, `prefers-reduced-motion`, navegación por teclado.
- [ ] **F7.** `search-index.json` con secciones internas (anclas), no solo páginas.
- [ ] **F8.** Página `/creditos` separada de `/fuentes` y atribución de cada imagen.

---

## Orden recomendado (dependencias)

1. **A1–A2** (rigor) → habilita C4 y E4.
2. **B1–B3** (stats de criaturas) → mejora `/bestiario` sin bloqueos.
3. **C2** (mapa SVG) → alimenta C3 y C4.
4. **B4–B6** (objetos, hechizos, talentos) → C5 y `/personajes`.
5. **D1–D2** (retratos) → C7 y `/antagonists`.
6. **E4–E7** (port EN/ES) → lo más largo; empezar por R010.
7. **F1, F3–F5** en paralelo, son baratos.

## Próximos 3 pasos concretos

1. **C2** — mapa SVG de Riva con las 32 coordenadas (no depende de nada).
2. **B1** — descifrar `MONSTER.DAT` y publicar stats de las 3 primeras criaturas.
3. **A1** — auditar las 52 descripciones contra `BUGFIXES.md`.

## Criterios de aceptación globales

- Ninguna afirmación sin fuente o etiqueta (`game` / `canon` / `read`).
- Ninguna imagen que no venga del juego o de captura propia.
- Ningún paso marcado sin comprobación en producción.
- Cada página nueva: enlace desde una existente y entrada en `search-index.json`.
- Cada release de mod: zip, SHA-256 y notas de versión.

---

## Fuentes permanentes

1. Reconstrucción del código y `BUGFIXES.md` — https://github.com/MeowMuhMuhCow/riva
2. Motor reimplementado (decodificadores ALF/NVF/AIF) — https://github.com/romatthe/OpenShadows
3. Wiki Aventurica (canon DSA) · 4. Manual alemán del juego · 5. Manual inglés (escaneado)
6. Mapas NLT · 7. FAQ de Stefan Schatzl (1997) · 8. PCGamingWiki
9. crystals-dsa-foren.de (crash de espejos, JEMMEX) · 10. speedrun.com
11. `RIVA.ALF` de la edición española (hechizos, lugares, nombres, retratos)
