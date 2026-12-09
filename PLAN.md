# PLAN — Wiki definitiva de *Realms of Arkania III: La Sombra sobre Riva*

Repositorio: `Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki`
Publicación: GitHub Pages (rama `main`, raíz).
Leyenda: `[x]` hecho y comprobado en local · `[ ]` pendiente.

---

## 0. Decisiones de arquitectura

- [x] **Sitio estático sin dependencias**: HTML + CSS + JS propios. Sin Jekyll ni frameworks.
- [x] **Generador propio** (`_src/build.mjs`, Node sin dependencias) que compone layout + contenido
      y escribe HTML en la raíz. El HTML generado se commitea: Pages no necesita build.
- [x] **Diseño "UI del juego"**: cortinas granate, marcos de oro, blackletter en títulos,
      fuente de píxel para etiquetas, paneles de pergamino.
- [x] **Idioma**: español, con términos DSA originales entre paréntesis.
- [x] **Assets**: capturas reales del juego, adornos en CSS/SVG, sin arte de terceros.
- [x] Repo comprobado: estaba vacío (rama `main`, sin commits).

## 1. Cimientos

- [x] `PLAN.md` (este archivo)
- [ ] `_src/build.mjs` + `_src/layout.mjs` (layout, navegación, sitemap)
- [ ] `assets/css/style.css` (sistema visual completo, responsive)
- [ ] `assets/js/site.js` (menú móvil, sección activa, buscador local)
- [ ] `assets/img/` capturas del juego
- [ ] `404.html`, `robots.txt`, `sitemap.xml`
- [ ] Primer commit y push a `main`

## 2. Contenido — núcleo

- [ ] `index.html` — portada: qué es, por qué esta wiki, accesos rápidos
- [ ] `lore/` — Aventuria, Riva, la trilogía NLT, cronología, Borbarad
- [ ] `lore/das-schwarze-auge.html` — el sistema DSA 3ª edición
- [ ] `guia/` — guía de progresión por actos (prólogo + actos + final)
- [ ] `personajes/` — creación de grupo: razas, profesiones, atributos, talentos
- [ ] `personajes/hechizos.html` — grimorio (coste, duración, efecto)
- [ ] `ciudad/` — Riva: distritos, servicios, tiendas, templos, posadas
- [ ] `ciudad/npcs.html` — directorio de PNJ
- [ ] `mazmorras/` — minas enanas, cloacas, torre del mago, isla, castillo, mazmorra final
- [ ] `objetos/` — equipo, armas, armaduras, objetos clave, alquimia, venenos
- [ ] `combate/` — turnos, iniciativa, formaciones, magia en combate
- [ ] `secretos/` — 52 bugs documentados, curiosidades, exploit y contenido cortado
- [ ] `mods/` — borderless+mando y traducción ES, con descarga
- [ ] `tecnico/` — controles, DOSBox, arreglo del español, problemas
- [ ] `galeria/` — capturas
- [ ] `fuentes/` — bibliografía y créditos

## 3. Datos y verificación

- [x] Minas de datos localizadas: `BUGFIXES.md` (52 bugs), manual alemán (controles), manual EN
      (PDF escaneado), mapas NLT, trama de Wikipedia, FAQ histórica, PCGamingWiki.
- [ ] Extraer nombres de lugares/objetos desde `RIVA.ALF` para contrastar el texto
- [ ] Capturas propias: menú, diálogo, intro, versión española (ya hay 6 en `diagnostico\`)

## 4. Publicación

- [ ] Push a `main`
- [ ] Activar GitHub Pages (Settings → Pages → Deploy from branch → `main` → `/`)
- [ ] Verificar URL pública
- [ ] Añadir zips de los mods a `downloads/`
- [ ] README del repo

## 5. Backlog ordenado

- [ ] Walkthrough paso a paso por zona con mapas SVG propios
- [ ] Tabla completa de hechizos (coste AE y pruebas)
- [ ] Directorio de PNJ con horarios
- [ ] Lista de objetos con precios
- [ ] Finales alternativos
- [ ] Versión inglesa
- [ ] Buscador con índice precomputado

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
9. Instalación propia GOG/Steam + CD español
