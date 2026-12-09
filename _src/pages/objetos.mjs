export default [
  {
    path: "/objetos",
    section: "objetos",
    title: "Equipo, objetos y alquimia",
    tagline: "Qué comprar, qué guardar y qué objetos clave no se pueden perder.",
    description: "Equipo y objetos en La Sombra sobre Riva: armas, armaduras, objetos de misión, alquimia y venenos.",
    keywords: ["objetos", "equipo", "armas", "armaduras", "alquimia", "venenos", "pociones", "artherion"],
    body: `
<p class="lead">El inventario de La Sombra sobre Riva es el de un RPG de 1996: poco peso, pocas
ranuras y objetos que importan más por lo que abren que por lo que suman.</p>

<h2 id="armas">Armas</h2>
<table>
<tr><th>Familia</th><th>Ventaja</th><th>Problema</th></tr>
<tr><td>Espadas</td><td>Equilibradas, mucha variedad</td><td>Contra esqueletos y gólems, poco útiles</td></tr>
<tr><td>Hachas</td><td>Daño alto</td><td>Más lentas y peor parada</td></tr>
<tr><td>Contundentes</td><td>La respuesta a lo no-muerto</td><td>Pesan y ensucian el inventario</td></tr>
<tr><td>Lanzas</td><td>Alcance: pegas desde la segunda fila</td><td>Dependen de la formación</td></tr>
<tr><td>Arcos</td><td>Daño antes del cuerpo a cuerpo</td><td>Munición y línea de visión</td></tr>
<tr><td>Dagas</td><td>Rápidas, se esconden</td><td>Poco daño</td></tr>
</table>
<p><strong>Regla de oro:</strong> lleva al menos un arma contundente. Los no-muertos son frecuentes y
el filo les hace cosquillas.</p>

<h2 id="armaduras">Armaduras</h2>
<p>La protección (RS) reduce daño, pero lastra: las armaduras pesadas bajan la agilidad efectiva y
penalizan talentos físicos. Un arquero con cota de malla es un arquero que falla.</p>
<ul>
  <li><strong>Primera línea:</strong> lo más pesado que pueda llevar sin quedar inmóvil.</li>
  <li><strong>Magos y arqueros:</strong> ropa ligera. Su defensa es la distancia.</li>
  <li><strong>Escudos:</strong> suben la parada; en el juego original, el escudo también estorba al
      lanzar hechizos con las dos manos.</li>
</ul>

<h2 id="clave">Objetos clave</h2>
<table>
<tr><th>Objeto</th><th>Para qué</th><th>Aviso</th></tr>
<tr><td>Espada de Artherion (<em>Schwert des Artherion</em>)</td><td>Encargo de herrería con recompensa</td><td>Bug del original: si dejas armas en dos herreros, las pierdes (<code>R010</code>). Recoge antes de cambiar de herrero.</td></tr>
<tr><td>Stirnreif (diadema)</td><td>Objeto importado de <em>El Rastro de las Estrellas</em></td><td>En el original aterriza en la ranura del pecho en vez de la cabeza (<code>R015</code>)</td></tr>
<tr><td>Urna / reina gusano</td><td>Prueba del acto del pecio</td><td>No la vendas. Nunca.</td></tr>
<tr><td>Notas de Borborad</td><td>Abrir el hilo de la torre y del puerto</td><td>Se pueden releer desde el diario</td></tr>
<tr><td>Llaves de la ciudad</td><td>Puertas del castillo y cloacas</td><td>Algunas se pierden si cambias de capítulo sin usarlas</td></tr>
</table>

<h2 id="alquimia">Alquimia</h2>
<p>Con hierbas y un laboratorio (o el talento adecuado) se preparan pociones. Las familias útiles:</p>
<ul>
  <li><strong>Curación:</strong> recupera LE. La más usada del juego.</li>
  <li><strong>Antídoto:</strong> neutraliza veneno. Sin esto, las minas son una trampa.</li>
  <li><strong>Energía astral:</strong> recupera AE. Cara, pero salva un acto.</li>
  <li><strong>Estimulantes:</strong> suben temporalmente un atributo o la moral.</li>
</ul>
<div class="warn">El original comprobaba la duración de la elaboración en días en vez de horas, y podía
romper el inventario al cancelar una receta (<code>R025</code>). Si elaboras mucho, guarda antes.</div>

<h2 id="venenos">Venenos</h2>
<p>Los venenos hacen daño por turno y se aplican a armas y proyectiles. La regla del original: al
apilar proyectiles se podían perder las cargas de veneno (<code>R021</code>). Si vas a envenenar
flechas, no las apiles después.</p>

<h2 id="economia">Economía</h2>
<ul>
  <li>El dinero se gana con encargos, saqueo y venta de equipo.</li>
  <li>Regatear funciona: el carisma y el talento de negociar bajan el precio.</li>
  <li>El original prometía descuentos de más del 30 % y redondeaba mal las cifras grandes
      (<code>R027</code>); con inventario lleno, devolvía solo la mitad (<code>R037</code>).</li>
</ul>

<p class="muted small">Pendiente (ver PLAN.md): lista completa de objetos con precios y estadísticas,
extraída de las tablas del motor.</p>
`,
  },
  {
    path: "/combate",
    section: "combate",
    title: "Combate por turnos",
    tagline: "Cómo se pelea de verdad: iniciativa, parada, formación y el terreno que casi nadie usa.",
    description: "Sistema de combate de La Sombra sobre Riva: turnos, AT/PA, armadura, formaciones y magia en combate.",
    keywords: ["combate", "turnos", "iniciativa", "AT", "PA", "armadura", "formacion", "isometrico"],
    body: `
<p class="lead">Cuando empieza la pelea, el juego cambia de primera persona a un tablero isométrico por
turnos. Es el mismo sistema DSA, pero con una capa táctica encima.</p>

<h2 id="flujo">El turno</h2>
<ol>
  <li><strong>Iniciativa:</strong> cada participante actúa según su orden, no según el jugador.</li>
  <li><strong>Movimiento:</strong> cada unidad tiene un alcance por turno. Mover y atacar compite por
      el mismo turno.</li>
  <li><strong>Ataque:</strong> tirada de AT contra la PA del defensor. Si acierta, entra la armadura.</li>
  <li><strong>Daño:</strong> se resta la protección (RS). Lo que queda baja la LE.</li>
</ol>
<p>Un personaje con 0 LE cae y hay que estabilizarlo; si el grupo entero cae, fin de la partida.</p>

<h2 id="formacion">Formación</h2>
<p>La formación importa más de lo que parece:</p>
<ul>
  <li><strong>Primera fila:</strong> muros con escudo. Reciben y aguantan.</li>
  <li><strong>Segunda fila:</strong> lanzas y magos. La lanza ataca desde atrás; el mago no debería
      estar delante nunca.</li>
  <li><strong>Arqueros:</strong> flancos, con línea de visión. Un arquero rodeado es un cadáver.</li>
</ul>

<h2 id="terreno">Terreno y cobertura</h2>
<p>El tablero usa las imágenes de la zona como escenario. Los obstáculos cortan líneas de carga y
algunos dan cobertura. Dos cosas que casi nadie aprovecha:</p>
<ul>
  <li><strong>Pasillos:</strong> obligan al enemigo a atacarte de uno en uno. Es la mejor arma del
      juego y es gratis.</li>
  <li><strong>Retirada:</strong> a veces vale más salir del tablero que ganar. El juego no penaliza
      huir tanto como morir.</li>
</ul>

<h2 id="magia">Magia en combate</h2>
<ul>
  <li>Gasta AE: un mago sin AE es un civil con bastón.</li>
  <li>Los hechizos de área castigan a los tuyos: coloca antes de lanzar.</li>
  <li>Contra no-muertos, el arma contundente y el conjuro adecuado valen más que el nivel.</li>
  <li>Los hechizos de control (sueño, parálisis, miedo) ganan peleas que el daño pierde.</li>
</ul>

<h2 id="bugs">Bugs de combate del original</h2>
<ul>
  <li>Proyectiles a distancia mínima podían tumbar el motor (<code>R040</code>).</li>
  <li>Con más de 20 unidades en el tablero, desbordamiento en la búsqueda de caminos
      (<code>R039</code>).</li>
  <li>Los espejos del mago tenían ataque sin tope (<code>R030</code>).</li>
</ul>
<p>Todos documentados en <a href="/secretos/">secretos y bugs</a>.</p>

<h2 id="trucos">Diez reglas prácticas</h2>
<ol>
  <li>Guarda antes de cada pelea grande.</li>
  <li>Antídoto siempre en el inventario de dos héroes.</li>
  <li>No mandes al mago a la primera fila.</li>
  <li>En pasillos, pon el muro delante y deja que vengan.</li>
  <li>Usa el terreno: nunca pelees en campo abierto si puedes evitarlo.</li>
  <li>Los enemigos también fallan; aguantar un turno puede ser la jugada.</li>
  <li>La moral importa: un grupo asustado pelea peor.</li>
  <li>No malgastes AE en enemigos de un golpe.</li>
  <li>Los objetos de curación son para el combate, no para después.</li>
  <li>Si la pelea está perdida, huye. El juego sigue.</li>
</ol>
`,
  },
];
