# TAS / captura de sesión

Herramientas en `tools/` para grabar una partida completa, reproducirla y sacar frames reales para la wiki.

## Flujo (dos comandos)

```powershell
# 1. grabar: arranca juego + grabador de entradas + ffmpeg
.\tools\tas.ps1 -Fase grabar -Sesion acto1

# ... juegas tú (los splash del intro se pasan con clics; el intro dura >150 s) ...

# 2. cerrar: para todo y extrae un frame cada 5 s
.\tools\tas.ps1 -Fase cerrar -Sesion acto1
```

Salidas:

| Fichero | Contenido |
|---|---|
| `capture/acto1.jsonl` | eventos de ratón/teclado con tiempo en ms |
| `capture/acto1.mp4` | vídeo 1080p, recortado al área del juego |
| `capture/acto1/frames/f_*.png` | un frame cada N segundos |

## Piezas

- **`record.ps1`** — pollea `GetAsyncKeyState` + `GetCursorPos` a 100 Hz y escribe un JSON por cambio de
  estado (teclas `LMB/RMB/MMB`, `ENTER`, `ESC`, `SPACE`, `TAB`, flechas, `F1–F10`). Se detiene creando
  `capture/STOP`.
- **`replay.ps1`** — reproduce el `.jsonl` respetando los tiempos con `SendInput`. Sirve para repetir una
  sesión sin volver a jugarla, y para comparar frames (prueba de determinismo).
- **`play.ps1`** — macro rápida (JSON de acciones) para pruebas puntuales.

## Prueba ya hecha

- Grabación sintética: **23 eventos** (`capture/test.jsonl`).
- Reproducción: **23 eventos en 5.027 ms**, misma secuencia.

## Límites conocidos

- **Foco de ventana:** `SetForegroundWindow` desde un proceso en segundo plano no siempre funciona en
  Windows. Durante la grabación no importa (tú tienes el foco); al **reproducir** hay que tener la ventana
  del juego delante.
- **Determinismo:** no hay control de RNG ni savestates con DOSBox Staging. Reproducir la misma sesión
  repite las entradas, **no garantiza** el mismo estado del juego. Un TAS estricto exigiría DOSBox-X con
  savestates (paso M10.4 del plan).
- **Vídeo:** `gdigrab` captura el escritorio y se recorta a 1920×1080. Si el juego se mueve de monitor,
  el recorte queda mal.

## Calibración con los récords actuales

Dos referencias del campeón actual (AmenAnthem), leídas de YouTube:

| Categoría | Tiempo RTA | ID |
|---|---|---|
| **Any%** | **1:20:44** | `D7-khM4o0xo` |
| **100%** | **2:03:38** | `uTKu2tl71To` |

Sirven como objetivo de calibración del TAS:

- **Duración de un beat**: si un acto completo cabe en ~1/5 de 1:20:44 (~16 min de media), un clip por
  acto de 3–6 min es suficiente para extraer frames de todos los puntos.
- **Puntos de corte**: la ruta Any% marca qué escenas son inevitables (los espejos, por ejemplo, no se
  saltan en 1.01/1.12), así que las capturas pueden ceñirse a esas.
- **100%** añade el contenido opcional: útil para los beats de cementerio, catacumbas y side quests.

Lo que **no** se puede extraer sin ver el vídeo: los timestamps exactos de cada tramo. Si se quieren,
hay que anotarlos a mano o pedir un `.txt` con los capítulos.

## Qué se hace con la sesión

1. `tas.ps1 -Fase cerrar` deja los frames numerados.
2. Se eligen los frames de cada beat (llegada, mercado, templo, cementerio, mina, torre, pecio, espejos,
   reina) y se copian a `assets/img/play/` con nombre `acto-N-paso-XX.png`.
3. Se enlazan desde `/walkthrough` y se sustituyen las imágenes genéricas de `/actos` y `/art`.
