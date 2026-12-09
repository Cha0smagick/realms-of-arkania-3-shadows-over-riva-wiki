# PLAN — Wiki definitiva de *Realms of Arkania III: La Sombra sobre Riva*

Repositorio: `Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki`
Publicación: GitHub Pages (rama `main`, raíz).
Leyenda: `[x]` hecho y comprobado en local · `[ ]` pendiente.

Última actualización: primera entrega publicada y **online** (17 páginas).

---

## 0. Decisiones de arquitectura

- [x] **Sitio estático sin dependencias**: HTML + CSS + JS propios. Sin Jekyll ni frameworks.
- [x] **Generador propio** (`_src/build.mjs`, Node sin dependencias) que compone layout + contenido
      y escribe HTML en la raíz. El HTML generado se commitea: Pages no necesita build.
- [x] **Diseño "UI del juego"**: cortinas granate, marcos de oro, blackletter en títulos,
      fuente de píxel para etiquetas, paneles de pergamino.
- [x] **Idioma**: español, con términos DSA originales entre paréntesis.
- [x] **Assets**: capturas reales del juego, adornos en CSS, sin arte de terceros.
- [x] Repo comprobado: estaba vacío (rama `main`, sin commits).

## 1. Cimientos

- [x] `PLAN.md` (este archivo)
- [x] `_src/build.mjs` + `_src/layout.mjs` (layout, navegación, sitemap, índice de búsqueda)
- [x] `assets/css/style.css` (sistema visual completo, responsive)
- [x] `assets/js/site.js` (buscador local sobre `search-index.json`)
- [x] `assets/img/` 4 capturas propias (menú, diálogo, español, intro)
- [x] `404.html`, `robots.txt`, `sitemap.xml`
- [x] Primer commit y push a `main` (46 archivos)

## 2. Contenido — núcleo (primera entrega)

- [x] `index.html` — portada
- [x] `lore/` — trilogía, Riva, trama, cronología
- [x] `lore/das-schwarze-auge/` — sistema DSA
- [x] `guia/` — guía de progresión por actos + errores clásicos
- [x] `personajes/` — razas, profesiones, reparto, talentos
- [x] `personajes/hechizos/` — **grimorio de 84 hechizos minado de `RIVA.ALF`**
- [x] `ciudad/` — **32 establecimientos con coordenadas internas del juego**
- [x] `mazmorras/` — seis escenarios con peligros y claves
- [x] `objetos/` — equipo, objetos clave, alquimia, venenos, economía
- [x] `combate/` — turnos, formaciones, terreno, bugs de combate
- [x] `secretos/` — **52 bugs con código R, exploits y rarezas del motor**
- [x] `mods/`, `mods/borderless/`, `mods/espanol/` — con descarga en `downloads/`
- [x] `tecnico/` — controles del manual alemán + solución de problemas
- [x] `galeria/` — 4 capturas
- [x] `fuentes/` — bibliografía y créditos
- [x] Enlaces internos verificados: **0 rotos**
- [x] Títulos, descripciones y `search-index.json` (17 entradas)

## 3. Datos y verificación

- [x] `BUGFIXES.md` (52 bugs) traducido y agrupado
- [x] Grimorio y tabla de lugares extraídos del `RIVA.ALF` español
- [x] Controles extraídos del manual alemán (PDF escaneado del inglés no aporta texto)
- [x] Capturas propias en 1920×1080 borderless

## 4. Publicación

- [x] Push a `main`
- [x] **GitHub Pages activado**: Deploy from a branch, `main`, `/` (hecho desde el navegador).
      un clic en la web o un token con permiso `repo`
- [x] URL pública verificada: https://cha0smagick.github.io/realms-of-arkania-3-shadows-over-riva-wiki/ (200 en portada, secciones, CSS, buscador, 404 y zip de 24 MB)
- [x] Zips de los mods en `downloads/`
- [x] README del repo

## 5. Backlog ordenado (siguiente)

- [ ] Guía detallada por zona: paso a paso con coordenadas, cofres y palancas
- [ ] Mapas SVG propios de Riva y de cada mazmorra (proyectar las 32 coordenadas)
- [ ] Coste en AE, duración y efecto de cada hechizo (minar la tabla de efectos del ALF)
- [ ] Directorio de PNJ con ubicación y horarios
- [ ] Lista completa de objetos con precios (tabla del motor)
- [ ] Capturas de combate, creación, inventario y automapa
- [ ] Finales alternativos y condiciones exactas
- [~] Versión inglesa: selector EN/ES con Google Translate operativo (EN por defecto fuera de
      navegadores en español). Traducción nativa de los cuerpos pendiente.

---

## 6. Publicado después de la primera entrega

- [x] `fixes/` — **crash de la pelea de espejos y de la reina final** analizado y arreglado
      (memsize 64 + XMS/EMS/UMB off + `DSA3\JEMMEX.EXE load noems`), verificado con salida de `mem`
      (`JemmEx loaded`, 64 MB XMS, sin EMS/UMB).
- [x] `fixes/` — los **52 bugs** expuestos uno a uno con ancla propia (`#R010`…), en inglés.
- [x] Mod borderless **1.1** con el arreglo de memoria; zip y ficha actualizados.
- [x] `bestiario/` — **arte real extraído de `RIVA.ALF`**: 65 retratos de monstruo (NVF + PP20),
      35 especies únicas, nombres de `MONNAMES.LXT` en español.
- [x] `auditoria/` — contraste juego/canon: Borbarad (no «Borborad»), toponimia divina
      castellanizada, Riva del juego ≠ Riva canónico, Hjalmefjord, lagunas declaradas.
- [x] Selector de idioma con banderas (Google Translate, `translate.goog` verificado 200).
- [x] Traducción nativa al inglés de **las 29 páginas** (fuente en inglés; español vía Google Translate,
      con detección de navegador y banderas).
- [ ] Retratos grandes de diálogo (contenedores `.BOB`/`.ACE`/`.ASF`) y fichas de `MONSTER.DAT`.
- [ ] Página de enlaces a la comunidad (parches alemanes, OpenShadows)

---

## Fuentes

1. Reconstrucción del código + `BUGFIXES.md` — https://github.com/MeowMuhMuhCow/riva
2. Motor reimplementado — https://github.com/romatthe/OpenShadows
3. Wikipedia (trama, fechas, créditos)
4. Manual alemán (`DOKUMENTE/Schatten_ueber_Riva.pdf`)
5. Manual inglés (`Manual.pdf`, escaneado)
6. Mapas NLT (`DOKUMENTE/NLT_karten.pdf`)
7. FAQ histórica de Stefan Schatzl (GameFAQs)
8. PCGamingWiki
9. `RIVA.ALF` de la edición española (grimorio y coordenadas)
