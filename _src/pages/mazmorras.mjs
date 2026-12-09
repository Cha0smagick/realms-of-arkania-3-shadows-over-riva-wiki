export default [
  {
    path: "/mazmorras",
    section: "mazmorras",
    title: "Mazmorras y escenarios",
    tagline: "Las minas, las cloacas, la torre, el pecio, el castillo y la colmena: qué esperar de cada uno.",
    description: "Escenarios de Realms of Arkania 3: minas enanas, cloacas de Riva, torre del mago, pecio del puerto, castillo y colmena final.",
    keywords: ["mazmorras", "minas", "cloacas", "torre", "pecio", "castillo", "colmena", "dungeon"],
    body: `
<p class="lead">El juego alterna la ciudad con seis escenarios cerrados. Cada uno tiene una mecánica
propia y un tipo de muerte favorito. Aquí van por orden de aparición, con lo que hay que llevar.</p>

<h2 id="minas">Las minas enanas (Zwergenbinge)</h2>
<p>Primer escenario grande fuera de la muralla. Estructura de galerías con vías de vagoneta, y una
guarnición orca organizada.</p>
<ul>
  <li><strong>Qué llevar:</strong> antídoto, vendas, munición, una fuente de luz.</li>
  <li><strong>Qué vigilar:</strong> trampas de foso, patrullas que se cruzan, y la vagoneta: un tramo
      pide prueba de agilidad y, si todo el grupo la pasa, el original se salta contenido
      (<code>R052</code>).</li>
  <li><strong>Jefe:</strong> el caudillo orco. Combate largo y con invocación. Guarda antes.</li>
</ul>

<h2 id="cloacas">Las cloacas de Riva (Kanalisation)</h2>
<p>La ciudad de abajo. Pasillo húmedo, ratas, contrabandistas y una puerta que se abre con
palancas.</p>
<ul>
  <li><strong>Qué llevar:</strong> luz, curación, algo contundente para lo que no sangra.</li>
  <li><strong>Qué vigilar:</strong> el sistema de compuertas. Hay una cámara con temporizador de
      inundación: si la abres antes de tiempo, el agua te come el turno (<code>R076</code>).</li>
  <li><strong>Atajo:</strong> es la forma de cruzar la ciudad cuando las calles están vigiladas.</li>
</ul>

<h2 id="torre">La torre del mago (Magierturm)</h2>
<p>La isla del pantano. Aquí no se viene a pelear: se viene a leer. Pero el mago dejó trampas.</p>
<ul>
  <li><strong>Qué llevar:</strong> percepción alta, cerrajero, y paciencia para las palancas.</li>
  <li><strong>Qué vigilar:</strong> las trampas de pasillo y el tramo de puertas con palanca. Si el
      líder cae y el grupo sigue, el original puede entrar en bucle (<code>R068</code>).</li>
  <li><strong>Qué encontrar:</strong> las notas sobre <strong>Borborad</strong>, las dos reinas y el
      naufragio del puerto.</li>
</ul>

<h2 id="pecio">El pecio del puerto</h2>
<p>Bajo el agua, en el puerto. El escenario más corto y el más tenso: oscuridad, agua y turnos
contados.</p>
<ul>
  <li><strong>Qué llevar:</strong> luz, respiración (o el hechizo adecuado), curación.</li>
  <li><strong>Qué vigilar:</strong> no quedarse sin aire ni sin luz; el combate bajo el agua es
      desesperante sin preparación.</li>
  <li><strong>Qué encontrar:</strong> la segunda reina y la prueba que desmonta la versión oficial.</li>
</ul>

<h2 id="castillo">El castillo (Schloss)</h2>
<p>El escenario político convertido en laberinto. Guardias, puertas con llave y una escalera de
servicio que casi nadie encuentra.</p>
<ul>
  <li><strong>Qué llevar:</strong> sigilo, carisma (para excusas) y cerraduras.</li>
  <li><strong>Qué vigilar:</strong> las alarmas; una pelea en el pasillo equivocado llena el castillo
      de enemigos.</li>
  <li><strong>Interruptores:</strong> el mecanismo de cuerda/palanca de la torre tiene un índice
      defectuoso en el original (<code>R056</code>).</li>
</ul>

<h2 id="colmena">La colmena (Enddungeon)</h2>
<p>El cierre. Un organismo, no un edificio: túneles, huevos, hijos y la reina.</p>
<ul>
  <li><strong>Qué llevar:</strong> todo. Es el momento de gastar pociones y pergaminos.</li>
  <li><strong>Qué vigilar:</strong> los eventos de una sola vez. Hay un disparador que no se resetea
      (<code>R059</code>) y un suministro que, al agotarse, debía lanzar un evento que no salta
      (<code>R071</code>).</li>
  <li><strong>La regla:</strong> los hijos mueren con la reina. La pelea no se gana matando bichos: se
      gana llegando a ella con el grupo entero.</li>
</ul>

<h2 id="tabla">Resumen</h2>
<table>
<tr><th>Escenario</th><th>Peligro principal</th><th>Clave</th></tr>
<tr><td>Minas</td><td>Volumen de combate</td><td>Antídoto y guardado previo</td></tr>
<tr><td>Cloacas</td><td>Compuertas e inundación</td><td>Orden de palancas</td></tr>
<tr><td>Torre</td><td>Trampas y bucle de puertas</td><td>Percepción y líder vivo</td></tr>
<tr><td>Pecio</td><td>Aire, luz y turnos</td><td>Preparación mágica</td></tr>
<tr><td>Castillo</td><td>Alarmas</td><td>Sigilo y una buena excusa</td></tr>
<tr><td>Colmena</td><td>Atrición</td><td>Reservas y llegar a la reina</td></tr>
</table>

<p class="muted small">Pendiente (ver PLAN.md): mapas de cada mazmorra con posición de trampas, cofres
y palancas.</p>
`,
  },
];
