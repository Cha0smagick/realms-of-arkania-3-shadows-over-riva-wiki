export default [
  {
    path: "/guia",
    section: "guia",
    title: "Guía de progresión",
    tagline: "El orden de los actos, qué se espera de ti en cada uno y los puntos donde el juego se atasca de verdad.",
    description: "Guía de Realms of Arkania III: La Sombra sobre Riva por actos: llegada a Riva, minas, hoberkianos, torre del mago, pecio, castillo y colmena final.",
    keywords: ["guia", "walkthrough", "actos", "minas", "hoberkianos", "torre", "pecio", "castillo", "final"],
    body: `
<p class="lead">La Sombra sobre Riva no se recorre por pasillos: se investiga. La estructura es una lista
de hilos que se van abriendo y cerrando, y el juego espera que lleves varios a la vez. Esta guía ordena
esos hilos sin destripar los detalles que se disfrutan descubriendo.</p>

<div class="warn"><strong>Aviso de atascos:</strong> hay tres puntos donde es fácil quedarse clavado y no
es culpa tuya: el gremio de la ciudad (si no hablas con la persona correcta), el pecio del puerto y la
puerta del castillo. Cada uno tiene su apartado más abajo.</div>

<h2 id="antes">Antes de empezar</h2>
<ul>
  <li><strong>Guarda a menudo y en ranuras distintas.</strong> El juego permite pocos errores y algunas
      decisiones cierran puertas.</li>
  <li><strong>Lleva cerrajero y curandero.</strong> Sin forzar cerraduras y sin curación, el juego es
      otra cosa (y peor).</li>
  <li><strong>Habla con todo el mundo dos veces.</strong> Los PNJ cambian de conversación según el
      progreso. Un tema aparece solo después de haber oído otro.</li>
  <li><strong>Anota.</strong> El diario automático registra poco; las pistas de verdad se recuerdan o se
      apuntan.</li>
</ul>

<h2 id="acto-1">Acto I — Llegada a una ciudad asediada</h2>
<p>El grupo entra en Riva. La ciudad es el hub: mercado, templos, posadas, gremios y el palacio del
magistrado. El objetivo del acto no es matar nada, sino <strong>entender el tablero</strong>.</p>
<h3>Objetivos</h3>
<ul>
  <li>Instalarse: alojamiento, equipo básico y provisiones.</li>
  <li>Escuchar las tres versiones del problema: el asedio orco, las desapariciones del cementerio y
      el descontento con los hoberkianos.</li>
  <li>Presentarse al magistrado. Su negativa no es un bug: es la trama.</li>
  <li>Conseguir el primer permiso o encargo que lleve fuera de la muralla: las <strong>minas
      enanas</strong> de la comarca.</li>
</ul>
<h3>No te saltes</h3>
<ul>
  <li>El <strong>Campo de Boron</strong> (cementerio). Es la puerta de varias pistas y de una escena
      nocturna que muchos jugadores se pierden.</li>
  <li>Las tiendas de equipo: aquí se compra lo que aguantará los dos primeros actos.</li>
</ul>

<h2 id="acto-2">Acto II — Las minas enanas</h2>
<p>Primera salida seria de la ciudad. Las minas están tomadas y el caudillo orco no es un bruto: hay
patrullas coordinadas, trampas y una jerarquía.</p>
<h3>Objetivos</h3>
<ul>
  <li>Entrar en la mina y abrirse paso hasta el fondo.</li>
  <li>Enfrentarse al caudillo. Trae antídoto, curación y munición: es una pelea larga.</li>
  <li>Presenciar el final del acto: el demonio invocado y el gusano que sale del caudillo muerto.</li>
</ul>
<h3>Avisos</h3>
<ul>
  <li>La <strong>vagoneta</strong> de la mina tiene un tramo con prueba de agilidad. Si todo el grupo la
      pasa, el juego original se salta un combate y una apertura de barrera; está documentado como bug
      <code>R052</code> (<a href="/secretos/">ver fixes</a>).</li>
  <li>Los combates contra grupos numerosos son donde el motor original se pone tenso: guarda antes.</li>
</ul>

<h2 id="acto-3">Acto III — Hoberkianos y la torre del mago</h2>
<p>Vuelta a la ciudad con una prueba incómoda: un gusano. La única gente que puede interpretarla son los
hoberkianos, y están a punto de ser linchados.</p>
<h3>Objetivos</h3>
<ul>
  <li>Salvar al hoberkiano de la turba. Es el interruptor que abre su barrio y su confianza.</li>
  <li>Escuchar su versión del cambio orco y el nombre del <strong>hechicero de la isla</strong>.</li>
  <li>Viajar a la isla del pantano y registrar su <strong>torre</strong>: notas, cartas y el nombre de
      Borborad.</li>
  <li>Volver con la información sobre las dos <strong>reinas gusano</strong>.</li>
</ul>
<h3>Avisos</h3>
<ul>
  <li>La torre tiene trampas de pasillo y un tramo de puertas con palancas. Si el grupo se queda sin
      líder consciente, el original puede entrar en bucle (<code>R068</code>).</li>
  <li>El <strong>Transversalis</strong> (teletransporte) no funciona en ciertos lugares: el juego avisa,
      y un bug duplicaba el mensaje (<code>R047</code>).</li>
</ul>

<h2 id="acto-4">Acto IV — El pecio y la acusación</h2>
<p>La segunda reina se hundió con un barco en el puerto. Recuperarla es el objetivo físico; sobrevivir a
lo que pasa después, el político.</p>
<h3>Objetivos</h3>
<ul>
  <li>Localizar el pecio y bajar a él. El agua, la oscuridad y los turnos limitados son el enemigo.</li>
  <li>Recuperar la prueba que falta.</li>
  <li>Llevarla al magistrado… y descubrir la acusación de asesinato.</li>
</ul>
<h3>El atasco clásico</h3>
<p>Si el magistrado no reacciona a las pruebas, el hilo que falta suele estar en la<b>torre</b> o en el
<b>cementerio</b>: el juego exige tener <em>las dos</em> piezas antes de que la escena de la acusación
se dispare. Vuelve a hablar con los hoberkianos: su diálogo cambia.</p>

<h2 id="acto-5">Acto V — Castillo, cloacas y colmena</h2>
<p>El grupo pasa de investigar a huir. La ciudad se recorre de otra manera: puertas cerradas, guardias y
cloacas como autopista.</p>
<h3>Objetivos</h3>
<ul>
  <li>Entrar en el <strong>castillo</strong> y encontrar lo que el magistrado esconde.</li>
  <li>Usar las <strong>cloacas</strong> para moverse sin ser visto.</li>
  <li>Llegar a la <strong>colmena</strong> y acabar con la reina. Sin reina, sus hijos mueren.</li>
</ul>
<h3>Avisos</h3>
<ul>
  <li>La mazmorra final tiene eventos de una sola vez y un temporizador de inundación: si abres la
      cámara equivocada antes de tiempo, se complica (<code>R059</code>, <code>R076</code>).</li>
  <li>Los espejos del mago tienen un ataque sin tope en el original (<code>R030</code>): pelea con
      personajes en primera línea resistentes.</li>
</ul>

<h2 id="final">El final</h2>
<p>La pelea final es una carrera: la reina, sus hijos y el tiempo. El juego no pide un grupo perfecto,
pide un grupo <strong>entero</strong>: llega con curación, con antídotos y con todos vivos.</p>
<p class="muted small">Nota: existe una escena previa a la batalla final (los espejos) que en el original
puede bloquear la partida. En la práctica se evita no disparando el encuentro; está documentada en
<a href="/secretos/">secretos</a>.</p>

<h2 id="errores">Errores clásicos que cuestan una partida</h2>
<table>
<tr><th>Síntoma</th><th>Causa</th><th>Solución</th></tr>
<tr><td>El herrero pierde tus armas</td><td>Bug del original con el segundo herrero (<code>R010</code>)</td><td>No dejes armas en dos herreros; recoge antes de cambiar</td></tr>
<tr><td>Un héroe queda «tonto» para siempre</td><td><em>Windsbraut</em> y el <em>Dumpfschädel</em> (<code>R026</code>)</td><td>Evita el hechizo o usa la versión corregida</td></tr>
<tr><td>No encuentro la siguiente pista</td><td>Diálogo pendiente con un PNJ</td><td>Habla dos veces con todos los implicados del acto</td></tr>
<tr><td>El grupo no puede descansar</td><td>Zona peligrosa o evento activo</td><td>Sal a una posada o a una zona segura</td></tr>
</table>
`,
  },
];
