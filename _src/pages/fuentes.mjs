export default [
  {
    path: "/galeria",
    section: "galeria",
    title: "Galería",
    tagline: "Capturas propias: el juego funcionando hoy, en inglés y en la versión española.",
    description: "Capturas de Realms of Arkania 3: La Sombra sobre Riva, incluyendo la versión española rescatada.",
    keywords: ["galeria", "capturas", "screenshots", "imagenes", "español"],
    toc: false,
    body: `
<p class="lead">Todas las capturas están hechas desde la instalación de esta casa, a 1920×1080 en
borderless. Nada de imágenes de terceros.</p>

<div class="gallery">
  <figure>
    <img src="/assets/img/menu.jpg" alt="Puerto de Riva al inicio de la partida" loading="lazy">
    <figcaption>El puerto de Riva, primera pantalla.</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/dialogo.jpg" alt="Diálogo con la sacerdotisa en el templo" loading="lazy">
    <figcaption>Diálogo con PNJ: retratos y texto, la mitad del juego.</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/es-templo.jpg" alt="Templo de Travia en la versión española" loading="lazy">
    <figcaption>Versión española rescatada: «Templo de Travia en Riva».</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/intro.jpg" alt="Secuencia de introducción del juego" loading="lazy">
    <figcaption>Una de las secuencias de vídeo de la introducción.</figcaption>
  </figure>
</div>

<h2 id="pendiente">Lo que falta</h2>
<p>La galería crecerá con capturas de combate isométrico, creación de personaje, inventario, la
automapa de Riva y las mazmorras. Está en el backlog del
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/PLAN.md">PLAN.md</a>.</p>
`,
  },
  {
    path: "/fuentes",
    section: "fuentes",
    title: "Fuentes y créditos",
    tagline: "De dónde sale cada dato y a quién hay que darle las gracias.",
    description: "Fuentes usadas en la wiki de La Sombra sobre Riva y créditos del juego y de la comunidad.",
    keywords: ["fuentes", "creditos", "bibliografia", "attribution"],
    body: `
<h2 id="juego">El juego</h2>
<p><em>Das Schwarze Auge: Schatten über Riva</em> / <em>Realms of Arkania III: Shadows over Riva</em>.
Desarrollado por <strong>Attic Entertainment Software</strong> (1996). Publicado por TopWare
(Alemania, 1996), Sir-Tech (EE. UU., 1997) y U.S. Gold (Reino Unido). Diseño: Guido Henkel,
Hans-Jürgen Brändle, Horst Weidle. Música: Guido Henkel. Portada: Ugurcan Yüce.
<i>Das Schwarze Auge</i> es propiedad de Ulisses Spiele.

<h2 id="datos">Datos propios</h2>
<ul>
  <li><strong>Grimorio y directorio de Riva:</strong> extraídos del archivo <code>RIVA.ALF</code> de la
      versión española (tabla de hechizos y tabla de lugares con coordenadas del motor).</li>
  <li><strong>Controles:</strong> manual alemán incluido en la edición digital
      (<code>DOKUMENTE/Schatten_ueber_Riva.pdf</code>).</li>
  <li><strong>Capturas:</strong> instalación propia, 1920×1080 borderless.</li>
  <li><strong>Comparación de versiones:</strong> CD inglés de la edición digital frente al CD español
      de Computer Gaming World España.</li>
</ul>

<h2 id="comunidad">Comunidad y preservación</h2>
<ul>
  <li><strong>MeowMuhMuhCow/riva</strong> — reconstrucción byte a byte del código fuente y
      <code>BUGFIXES.md</code> con los 52 fallos documentados (base de la página de secretos).</li>
  <li><strong>romatthe/OpenShadows</strong> — reimplementación del motor, referencia técnica.</li>
  <li><strong>Stefan Schatzl</strong> — FAQ histórica de 1997 (GameFAQs), contexto de la época.</li>
  <li><strong>PCGamingWiki</strong> — datos técnicos y de lanzamiento.</li>
  <li><strong>Wikipedia</strong> — resumen argumental y ficha de créditos.</li>
  <li><strong>Abandonsocios</strong> y <strong>Internet Archive</strong> — preservación de la edición
      española.</li>
</ul>

<h2 id="política">Política de contenido</h2>
<p>Esta wiki no aloja el juego ni sus datos de audio. Los mods incluyen solo lo necesario para
aplicar los arreglos descritos, y exigen una copia legítima. Las capturas son propias. Los textos son
redacción original a partir de las fuentes citadas; las traducciones de textos alemanes son propias.</p>

<h2 id="contacto">Correcciones</h2>
<p>Si encuentras un error (un dato, un nombre, un precio, una coordenada), abre un
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/issues">issue</a> en
el repositorio. La wiki se corrige con fuentes, no con memoria.</p>
`,
  },
];
