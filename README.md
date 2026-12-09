# La Sombra sobre Riva — wiki definitiva

Wiki en español de **Realms of Arkania III: Shadows over Riva** (Attic, 1996): trasfondo, guía por
actos, creación de personajes, Riva, mazmorras, objetos, combate, secretos, los dos mods y la
localización española rescatada.

Sitio: https://cha0smagick.github.io/realms-of-arkania-3-shadows-over-riva-wiki/

## Qué hay dentro

- **Guía** por actos con objetivos, atascos clásicos y errores que cuestan una partida.
- **Grimorio** con los 84 hechizos del juego, extraídos de `RIVA.ALF`, con sus pruebas de atributos.
- **Riva**: 32 establecimientos con las coordenadas internas que usa la automapa del juego.
- **Secretos**: los 52 bugs documentados del motor original (proyecto `riva`) y los exploits.
- **Mods**: borderless + mando Xbox, y la traducción oficial al español.
- **Técnico**: controles del manual y solución de problemas.

## Cómo se construye

Sitio estático sin dependencias. El HTML se genera desde `_src/`:

```bash
node _src/build.mjs
```

El resultado se escribe en la raíz del repositorio (GitHub Pages sirve desde `main` / `/`).
`PLAN.md` tiene la hoja de ruta atómica con lo que falta.

## Estructura

```
_src/            generador y contenido (módulos .mjs)
assets/          CSS, JS, imágenes
downloads/       zips de los mods
*/index.html     páginas generadas
PLAN.md          plan atómico
```

## Créditos

Juego: Attic Entertainment Software, TopWare, Sir-Tech, U.S. Gold. *Das Schwarze Auge* es propiedad
de Ulisses Spiele. Datos de bugs: proyecto [riva](https://github.com/MeowMuhMuhCow/riva).
Sin ánimo de lucro; requiere copia legítima del juego.
