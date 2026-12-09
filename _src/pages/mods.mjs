export default [
  {
    path: "/mods",
    section: "mods",
    title: "Mods",
    tagline: "Dos piezas para jugar hoy: borderless con mando y la localización oficial española rescatada.",
    description: "Mods para Realms of Arkania 3: parche borderless con soporte de mando Xbox y traducción oficial al español rescatada.",
    keywords: ["mods", "borderless", "mando", "xbox", "español", "traduccion", "descarga", "dosbox"],
    body: `
<p class="lead">La Sombra sobre Riva funciona hoy, pero funciona <em>mal</em> de fábrica: el fullscreen
se rompe al cambiar de ventana y la versión española nunca se distribuyó digitalmente. Estos dos mods
arreglan cada cosa por separado.</p>

<div class="grid" style="margin:26px 0">
  <a class="card" href="/mods/borderless/"><span class="icon">⛶</span><h3>Borderless + mando</h3><p>Fullscreen que sobrevive al alt-tab, configuración estable y mando Xbox para un juego de ratón.</p></a>
  <a class="card" href="/mods/espanol/"><span class="icon">✒</span><h3>Traducción al español</h3><p>La localización oficial de TopWare, rescatada del CD de una revista.</p></a>
</div>

<h2 id="por-que">Por qué hacen falta</h2>
<table>
<tr><th>Problema</th><th>Causa</th><th>Mod</th></tr>
<tr><td>Ventana negra o diminuta al arrancar</td><td>DOSBox 0.74 con <code>output=ddraw</code> en Windows 10/11</td><td>Borderless</td></tr>
<tr><td>Al volver al juego se queda pequeño</td><td>El fullscreen exclusivo no recupera el modo</td><td>Borderless</td></tr>
<tr><td>No se puede jugar con mando</td><td>El juego es 100 % ratón</td><td>Borderless + mando</td></tr>
<tr><td>Todo en inglés</td><td>La edición digital solo trae inglés</td><td>Español</td></tr>
</table>

<h2 id="legal">Nota legal</h2>
<p>Ninguno de los dos mods incluye el juego. El primero no incluye ni siquiera datos: descarga DOSBox
Staging (GPL) desde su repositorio oficial. El segundo incluye únicamente los archivos de texto y el
ejecutable de la localización española, y exige una copia legítima del juego. Las voces y la música no
se distribuyen: se leen del CD que ya tengas.</p>

<h2 id="instalacion">Instalación, en dos pasos</h2>
<ol>
  <li>Instala el <a href="/mods/borderless/">mod borderless</a> (es el que arregla la pantalla).</li>
  <li>Si quieres el juego en español, encima instala la <a href="/mods/espanol/">traducción</a>.</li>
</ol>
<p>Los dos instaladores guardan copia de lo que tocan y se pueden deshacer copiando la copia de
seguridad de vuelta.</p>
`,
  },
  {
    path: "/mods/borderless",
    section: "mods",
    title: "Borderless + mando Xbox",
    tagline: "Fullscreen de verdad, configuración estable y mando para un RPG de ratón.",
    description: "Mod borderless para Realms of Arkania 3: DOSBox Staging, fullscreen que sobrevive al alt-tab, fixes de audio y CPU, y mapeador de mando Xbox.",
    keywords: ["borderless", "fullscreen", "dosbox staging", "mando", "xbox", "alt-tab", "fix", "descarga"],
    body: `
<p class="lead">Sustituye el DOSBox 0.74 de la instalación digital por DOSBox Staging en modo
<em>borderless</em> forzado, y añade un mapeador que convierte el mando Xbox en ratón y teclas.</p>

<p><a class="card" style="display:inline-block" href="/downloads/RoA3-Borderless-1.1.zip"><span class="icon">⬇</span><h3>RoA3-Borderless-1.1.zip</h3><p>v1.1 · 10 KB · instalador PowerShell</p></a></p>

<h2 id="que-hace">Qué hace exactamente</h2>
<table>
<tr><th>Cambio</th><th>Motivo</th></tr>
<tr><td>DOSBox Staging 0.83.1 portable</td><td>0.74 no sabe hacer borderless y su fullscreen se rompe</td></tr>
<tr><td><code>fullscreen_mode = forced-borderless</code></td><td>Sin cambio de modo de vídeo: alt-tab no toca la resolución</td></tr>
<tr><td><code>cpu_cycles = 50000</code></td><td>Sustituye <code>max</code>, que acelera animaciones y desestabiliza</td></tr>
<tr><td><code>irq = 5</code></td><td>Coincidir con el <code>HMISET.CFG</code> del juego (SB16, 220, IRQ 5, DMA 1)</td></tr>
<tr><td><code>mpu401/mididevice = none</code></td><td>Quita un dispositivo que puede fallar al abrir</td></tr>
<tr><td><code>imgmount ... -t cdrom</code></td><td>Monta también las pistas de audio del CD (música)</td></tr>
<tr><td><code>mouse_raw_input = off</code></td><td>Necesario para que DOSBox acepte el ratón sintético del mapeador</td></tr>
<tr><td><code>mando-xbox.ps1</code></td><td>XInput → ratón y teclas, sin instalar nada</td></tr>
<tr><td><code>memsize = 64</code> + <code>DSA3\\JEMMEX.EXE load noems</code></td><td><strong>Arreglo del cuelgue de la pelea de espejos y de la reina final</strong> (ver <a href="/fixes/">Fixes</a>)</td></tr>
</table>

<h2 id="instalar">Instalación</h2>
<ol>
  <li>Descomprime el zip <strong>dentro de la carpeta del juego</strong>, de forma que quede
      <code>&lt;juego&gt;\\RoA3-Borderless\\</code>.</li>
  <li>Cierra el juego.</li>
  <li>Botón derecho en <code>RoA3-Borderless\\Instalar.ps1</code> → <em>Ejecutar con PowerShell</em>.</li>
  <li>Arranca el juego desde Steam o con <code>RoA3-Borderless\\Jugar RoA3.bat</code>.</li>
</ol>
<p>El instalador descarga DOSBox Staging (36 MB) y apunta <code>start.bat</code> al lanzador, guardando
<code>start.bat.original</code>. No modifica datos del juego.</p>

<h2 id="mando">Controles del mando</h2>
<table>
<tr><th>Mando</th><th>Acción</th></tr>
<tr><td>Stick izquierdo</td><td>Ratón (acelera al fondo)</td></tr>
<tr><td>A / LB</td><td>Clic izquierdo</td></tr>
<tr><td>B / RB</td><td>Clic derecho</td></tr>
<tr><td>X / Start</td><td>Enter</td></tr>
<tr><td>Y</td><td>Escape</td></tr>
<tr><td>Back</td><td>Tab</td></tr>
<tr><td>Cruceta</td><td>Flechas</td></tr>
<tr><td>Back + Start</td><td>Cierra el mapeador</td></tr>
</table>
<p>Se ajusta en <code>mando-xbox.ps1</code>: tablas <code>botones</code>/<code>acciones</code> y la
línea final <code>[MandoXbox]::Iniciar(0, 12, 0.18, 1.8)</code> (paso máximo, zona muerta, curva).</p>

<h2 id="verificado">Qué está comprobado</h2>
<ul>
  <li>El juego arranca en borderless 1920×1080, 4:3 centrado.</li>
  <li>Alt-tab ida y vuelta: la ventana sigue a 1921×1080 y el juego continúa.</li>
  <li>El ratón inyectado por el mapeador llega al juego con el ratón capturado.</li>
  <li>El lanzador arranca juego y mapeador, y mata el mapeador al salir.</li>
</ul>
<p class="muted small">No verificado: pulsaciones físicas del mando en partida (requiere probarlo con
mando en mano).</p>

<h2 id="problemas">Si algo falla</h2>
<ul>
  <li><strong>El ratón está atrapado:</strong> Ctrl+F10 o clic central en DOSBox.</li>
  <li><strong>El mando no responde desde Steam:</strong> desactiva Steam Input para este juego.</li>
  <li><strong>Va rápido o lento:</strong> ajusta <code>cpu_cycles</code> en <code>riva-borderless.conf</code>.</li>
  <li><strong>Deshacer:</strong> restaura <code>start.bat.original</code> y borra <code>RoA3-Borderless\\</code>.</li>
</ul>
`,
  },
  {
    path: "/mods/espanol",
    section: "mods",
    title: "Traducción oficial al español",
    tagline: "La localización de TopWare, rescatada del CD de Computer Gaming World España.",
    description: "Mod de traducción oficial al español para La Sombra sobre Riva: RIVA.EXE español, textos y ayuda, con instalación y notas legales.",
    keywords: ["español", "traduccion", "castellano", "topware", "localizacion", "descarga", "riva.exe"],
    body: `
<p class="lead">España solo vio este juego en el CD de una revista. Esa edición existe, está en
castellano y se puede volver a jugar. Este mod la aplica sobre la instalación digital inglesa.</p>

<p><a class="card" style="display:inline-block" href="/downloads/Sombra-Sobre-Riva-ES-1.0.zip"><span class="icon">⬇</span><h3>Sombra-Sobre-Riva-ES-1.0.zip</h3><p>24 MB · ejecutable + textos</p></a></p>

<h2 id="historia">La historia del rescate</h2>
<p>La versión española la tradujo <strong>TopWare</strong> en 1997 y se distribuyó en el CD de la
revista <em>Computer Gaming World España</em>. Nunca hubo edición digital. El CD sobrevivió en archivos
de abandonware y de ahí se ha recuperado.</p>
<p>Comparando ese CD con el inglés, archivo por archivo, aparece lo importante: <strong>el ejecutable
también cambia</strong>. El <code>RIVA.EXE</code> español ocupa 2.511.703 bytes frente a los 2.464.255
del inglés. Y esa diferencia no es cosmética.</p>

<div class="warn"><strong>El fallo que casi nadie documenta.</strong> Si aplicas solo los textos
españoles sobre el ejecutable inglés, el templo inicial carga bien… y al salir a la ciudad, la ciudad
no carga. Los desplazamientos internos del <code>RIVA.ALF</code> no coinciden con los que espera el
motor inglés. El mod incluye el ejecutable español precisamente por esto.</div>

<h2 id="incluye">Qué incluye</h2>
<table>
<tr><th>Archivo</th><th>Contenido</th></tr>
<tr><td><code>RIVA.EXE</code> (raíz)</td><td>Motor español. Obligatorio.</td></tr>
<tr><td><code>DATA\\RIVA.ALF</code></td><td>Texto: diálogos, descripciones, objetos, hechizos, enemigos</td></tr>
<tr><td><code>DATA\\RIVAHELP.ALF</code> + <code>RIVAHELP.EXE</code></td><td>Ayuda del juego</td></tr>
<tr><td><code>DATA\\LANG.CFG</code></td><td>Identificador de idioma</td></tr>
<tr><td><code>DATA\\ERROR.LXT</code>, <code>SETUP.LXT</code>, <code>UNINTEXT.LXT</code>, <code>RIVA_WIN.LXT</code></td><td>Errores, instalador y textos varios</td></tr>
</table>

<h2 id="no-incluye">Qué NO incluye</h2>
<ul>
  <li><strong>Voces y música:</strong> van en el CD (<code>SEQS.ALF</code>, <code>RAW*.ALF</code>,
      <code>SPEX.ALF</code> y las pistas de audio). Si tienes la imagen del CD español, el instalador
      del mod borderless puede montarla y tendrás voces y música en castellano.</li>
  <li>Los vídeos de distribuidora (<code>*_VERT.SMK</code>).</li>
</ul>

<h2 id="instalar">Instalación</h2>
<ol>
  <li>Cierra el juego.</li>
  <li>Botón derecho en <code>Instalar.ps1</code> → <em>Ejecutar con PowerShell</em>.</li>
  <li>Arranca el juego.</li>
</ol>
<p>Los originales se guardan en <code>&lt;juego&gt;\\ES-backup\\</code>. Con CD español:</p>
<pre style="overflow:auto;background:#0b0607;border:1px solid rgba(201,162,74,.3);padding:10px"><code>powershell -ExecutionPolicy Bypass -File Instalar.ps1 -CdEspanol "D:\\cd\\LSSR.cue"</code></pre>

<h2 id="verificado">Verificado</h2>
<ul>
  <li>El <code>RIVA.ALF</code> instalado contiene cadenas en castellano (<em>soldado de la guardia</em>)
      frente a las inglesas del original (<em>Guardsman</em>).</li>
  <li>Con el mod aplicado, el juego arranca, carga partida y muestra la interfaz en español:
      <strong>«Templo de Travia en Riva»</strong>.</li>
  <li>La entrada a la ciudad funciona con el ejecutable español: el fallo de carga queda corregido.</li>
</ul>

<figure>
  <img src="/assets/img/es-templo.jpg" alt="Interfaz del juego en español dentro del Templo de Travia" loading="lazy">
  <figcaption>«Templo de Travia en Riva». Captura propia de la versión española rescatada.</figcaption>
</figure>

<h2 id="hechizos">Regalo: el grimorio español</h2>
<p>El archivo de textos español contiene la tabla de hechizos del juego. Está volcada en
<a href="/personajes/hechizos/">el grimorio</a>: 84 hechizos con sus pruebas de atributos, tal como
los llama la traducción oficial.</p>

<h2 id="fuente">Fuente del rescate</h2>
<p>Imagen del CD español preservada en Internet Archive
(<code>la-sombra-sobre-riva_shadows-over-riva_sir-tech_spanish</code>). Comparación propia con el CD
inglés de la edición digital. Requiere copia legítima del juego.</p>
`,
  },
];
