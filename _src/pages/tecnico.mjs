export default [
  {
    path: "/tecnico",
    section: "tecnico",
    title: "Técnico: controles y problemas",
    tagline: "Los controles reales del manual y las soluciones a los fallos que más se preguntan.",
    description: "Controles de La Sombra sobre Riva y solución de problemas: pantalla negra, alt-tab, sonido, CD, versión española y mando.",
    keywords: ["controles", "teclas", "manual", "problemas", "dosbox", "pantalla negra", "sonido", "cd", "mando"],
    body: `
<p class="lead">Los controles están sacados del manual original del juego. Los problemas, de haberlos
sufrido y arreglado.</p>

<h2 id="raton">Ratón</h2>
<table>
<tr><th>Acción</th><th>Qué hace</th></tr>
<tr><td>Clic izquierdo</td><td>Activa la opción resaltada, el icono bajo el cursor; selecciona objetos, héroes y enemigos. En la ventana de vista aparece una flecha roja: indica hacia dónde se moverá el grupo.</td></tr>
<tr><td>Clic derecho</td><td>Abre el menú de opciones y cancela la selección o acción actual.</td></tr>
<tr><td>Doble clic izquierdo</td><td>Abre la hoja del héroe bajo el cursor; entra en un edificio.</td></tr>
<tr><td>Mantener izquierdo</td><td>Movimiento continuo (smooth) en la dirección de la flecha roja.</td></tr>
</table>

<h2 id="teclado">Teclado</h2>
<table>
<tr><th>Tecla</th><th>Función</th></tr>
<tr><td>Esc</td><td>Cancela la selección; abandona el lugar actual</td></tr>
<tr><td>PgUp / PgDn</td><td>Abre / cierra el menú actual</td></tr>
<tr><td>Flechas</td><td>Mueven al grupo en ciudad y mazmorra; navegan por los menús</td></tr>
<tr><td>Shift</td><td>Correr</td></tr>
<tr><td>Alt</td><td>Moverse de lado</td></tr>
<tr><td>Enter</td><td>Selecciona la opción resaltada</td></tr>
<tr><td>Num 1 / 5 / 7</td><td>Mirar abajo / al frente / arriba</td></tr>
<tr><td>Ctrl+Q</td><td>Salir del juego</td></tr>
<tr><td>F1 · Ctrl+H</td><td>Manual en pantalla</td></tr>
<tr><td>F2 · Ctrl+O</td><td>Cambiar el orden de los héroes</td></tr>
<tr><td>F3 · Ctrl+S</td><td>Opciones del juego</td></tr>
<tr><td>F4 · Ctrl+T</td><td>Fecha y hora</td></tr>
<tr><td>F5 · Ctrl+J</td><td>Diario</td></tr>
<tr><td>F6 · Ctrl+M</td><td>Automapa</td></tr>
<tr><td>F7 · Ctrl+D</td><td>Opciones de disco (guardar / cargar)</td></tr>
<tr><td>F8 · Ctrl+E</td><td>Hoja de estado del héroe</td></tr>
<tr><td>F9 · Ctrl+W</td><td>Puntos de aventura</td></tr>
<tr><td>F10 · Ctrl+I</td><td>Distribuidor de objetos</td></tr>
<tr><td>Ctrl+P</td><td>Pausa (se sale con cualquier tecla)</td></tr>
<tr><td>Ctrl+V</td><td>Alternar máscara / pantalla completa</td></tr>
</table>
<p class="muted small">Fuente: manual alemán del juego incluido en la edición digital
(<code>DOKUMENTE/Schatten_ueber_Riva.pdf</code>).</p>

<h2 id="pantalla">Pantalla negra o ventana diminuta</h2>
<div class="warn">Síntoma: al arrancar sale una ventana negra pequeña, o el juego va a pantalla
completa pero al volver con alt-tab se queda minúsculo.</div>
<p><strong>Causa:</strong> DOSBox 0.74 con <code>output=ddraw</code>, roto en Windows 10/11.
<strong>Solución:</strong> el <a href="/mods/borderless/">mod borderless</a>, que usa DOSBox Staging con
borderless forzado. Parche mínimo manual: en <code>dosboxrealms3.conf</code>, cambiar
<code>output=ddraw</code> por <code>output=opengl</code> y <code>fullresolution=desktop</code>.</p>

<h2 id="ciudad">«El templo carga pero la ciudad no» (versión española)</h2>
<p>Pasa cuando se mezclan textos españoles con el ejecutable inglés. El motor inglés espera otros
desplazamientos internos del <code>RIVA.ALF</code>. <strong>Solución:</strong> el ejecutable español,
que ya va incluido en la <a href="/mods/espanol/">traducción</a>.</p>

<h2 id="sonido">Sin sonido o música</h2>
<ul>
  <li>Comprueba que el CD está montado con <code>-t cdrom</code>: la música son pistas de audio del CD,
      no archivos de la instalación.</li>
  <li>La tarjeta debe coincidir con <code>DATA\\HMISET.CFG</code>: SB16, puerto 220, IRQ 5, DMA 1.</li>
  <li>Si el juego no arranca por MIDI, desactiva <code>mpu401</code> y <code>mididevice</code>.</li>
</ul>

<h2 id="cd">«Introduce el CD» / no encuentra datos</h2>
<ul>
  <li>El juego monta la imagen <code>realms3.inst</code> (un CUE) como unidad D:.</li>
  <li>Si moviste archivos, el <code>imgmount</code> del <code>riva-borderless.conf</code> apunta a una
      ruta relativa al directorio del juego.</li>
</ul>

<h2 id="mando">El mando no hace nada</h2>
<ul>
  <li>Comprueba que Windows lo detecta (Configurar mandos / Win+G).</li>
  <li>Si lanzas desde Steam, desactiva <strong>Steam Input</strong> para el juego: el mapeador necesita
      ver el mando por XInput.</li>
  <li>No abras dos mapeadores a la vez: solo el primero captura el mando.</li>
</ul>

<h2 id="partidas">Partidas</h2>
<p>Las partidas viven en la carpeta del juego (unidad C: del emulador), dentro de <code>GAMES\\</code>.
Haz copia de esa carpeta antes de tocar mods o de cambiar de versión.</p>

<h2 id="staging">Ajustes finos de DOSBox Staging</h2>
<table>
<tr><th>Opción</th><th>Efecto</th></tr>
<tr><td><code>cpu_cycles</code></td><td>Velocidad emulada. Súbelo si va lento; bájalo si las animaciones se disparan.</td></tr>
<tr><td><code>aspect</code></td><td><code>on</code> mantiene 4:3. <code>stretch</code> llena la pantalla deformando.</td></tr>
<tr><td><code>integer_scaling</code></td><td><code>on</code> da píxeles perfectos con barras; <code>off</code> llena.</td></tr>
<tr><td><code>mouse_raw_input</code></td><td>Debe estar en <code>off</code> para que funcione el mando.</td></tr>
</table>
`,
  },
];
