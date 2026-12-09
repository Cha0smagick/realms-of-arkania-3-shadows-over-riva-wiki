const A = [
  ["R001", "Arranque", "Bloqueo al iniciar por una estructura de registros DPMI sin inicializar."],
  ["R002", "Vídeo", "Pantalla negra o gráficos rotos en tarjetas VESA con dos ventanas de memoria."],
  ["R003", "CD", "Comportamiento aleatorio de la consulta de audio de CD si no hay unidad abierta."],
  ["R004", "Memoria", "Últimos 4 bytes de datos sin inicializar y desbordamiento de tabla en el heap."],
  ["R005", "Archivos", "Búfer de lectura corto e índice obsoleto al cargar desde archivos .ALF."],
  ["R006", "Animación", "Cuelgue por puntero colgante y desbordamiento de array en el motor de animación ACE."],
  ["R008", "Vídeo", "Texturas 3D no cuadradas deformadas y reducción de mipmap incorrecta."],
  ["R009", "Inventario", "Cuelgue al sacar el último objeto de una lista de inventario."],
  ["R010", "Herrero", "Todas las armas entregadas al primer herrero desaparecen al visitar al segundo (¡Espada de Artherion!)."],
  ["R011", "Herrero", "Las armas terminadas no se entregan si hay un encargo anterior en curso."],
  ["R012", "Grupo", "Cuelgue al cancelar la división del grupo."],
  ["R015", "Importación", "El Stirnreif (RM +2) importado de El Rastro de las Estrellas cae en la ranura del pecho."],
  ["R016", "Automapa", "Error de acceso a memoria al abrir la automapa sin grupo en el mapa actual."],
  ["R021", "Proyectiles", "Se pierden las cargas de veneno al apilar y el plural del trueque está mal."],
  ["R026", "Hechizo", "Dumpfschädel incurable tras Vientos fuertes: Fortaleza y Porte no vuelven nunca."],
  ["R033", "Alquimia", "Expurgicum daña al lanzador en vez del objetivo y el objeto 0x17 deja una botella de cristal."],
  ["R040", "Combate", "Cuelgue con proyectiles a distancia mínima y desbordamiento con más de 20 unidades."],
  ["R042", "Exploit", "Esputo de bruja cura sin energía astral suficiente."],
  ["R043", "Exploit", "Armatrutz ofrece 1 punto de armadura más de los que la AE puede pagar."],
  ["R044", "Hechizo", "Mensaje de error duplicado y turno perdido con Axxeleratus ya activo."],
  ["R045", "Hechizo", "Valor de pila sin inicializar en hechizo de objeto sin objeto en el inventario."],
  ["R049", "Hechizo", "Destructibo destruye el objeto aunque no haya AE para lanzarlo."],
  ["R052", "Mina", "La vagoneta se salta el combate y la apertura de la barrera si todo el grupo pasa la prueba de Porte."],
  ["R054", "Trampas", "El aviso de Sinnesschärfe aparece en la prueba fallada en vez de la superada."],
  ["R055", "Ciudad", "El encuentro callejero número 20 de Riva no se dispara o no se reinicia nunca."],
  ["R056", "Castillo", "El interruptor de cuerda/palanca de la torre no se puede volver a accionar y lee el índice -1."],
  ["R058", "Barco", "El daño aleatorio del barco disminuye con cada héroe alcanzado."],
  ["R068", "Torre", "Bucle infinito en las trampas del pasillo si solo queda consciente el líder."],
  ["R072", "Calendario", "Desbordamiento de calendario al cambiar de mes o año."],
  ["R084", "Diario", "Las entradas del diario con número de palabra clave ≥ 128 no se encuentran."],
  ["R092", "Texto", "Llamada a puntero nulo sin sentido (strcat(p2, 0)) al formatear texto."],
];

const B = [
  ["R007", "Animación", "Falta comprobación de capacidad en el registro de variables ACE."],
  ["R013", "Interfaz", "Doble comprobación de lugar en la regeneración de LE y en el menú de talentos."],
  ["R014", "Interfaz", "Falta comprobación de límite inferior en las ranuras de retrato y banderas de un solo uso sin reiniciar en el castillo."],
  ["R017", "Automapa", "Una nota nueva de automapa pisa la existente cuando todos los campos vecinos están ocupados."],
  ["R025", "Alquimia", "Duración de elaboración en días en vez de horas, desbordamiento al cancelar y grupo vacío con la receta 0x153."],
  ["R027", "Comercio", "El tendero promete más del 30 % de descuento y recorta las cantidades grandes."],
  ["R028", "Comercio", "Dificultad +1 al regatear aunque pidas 0 % y falta de protección ante precios negativos."],
  ["R029", "Progresión", "Subir talentos o hechizos a mano con valor 18 consume intentos sin efecto."],
  ["R030", "Combate", "Los espejos del mago tienen ataque sin tope (2 × nivel del héroe)."],
  ["R037", "Exploit", "Con el inventario lleno en la tienda solo se devuelve la mitad del precio de compra."],
  ["R038", "Inventario", "Los objetos no apilables pierden sus propiedades individuales al juntarlos en cofres."],
  ["R039", "Combate", "Los enemigos de dos casillas buscan camino fuera del tablero de 24×24."],
  ["R041", "Exploit", "Hechizos de coste variable, Karnifilo y hechizos contra no-muertos comprueban la AE de forma incompleta."],
  ["R047", "Hechizo", "Mensaje de error duplicado al lanzar Transversalis en lugares prohibidos."],
  ["R051", "Torre", "El subgrupo dejado en la palanca contraria de la torre no se reúne tras el combate."],
  ["R053", "Templo", "Contador de PNJ obsoleto al despedir a varios miembros del grupo en el templo."],
  ["R059", "Final", "El evento de una sola vez de la casilla 0x385 en la mazmorra final no activa su bandera."],
  ["R071", "Final", "El evento 0x1f41 al agotarse un suministro (0x322 / 0x182) no se dispara nunca."],
  ["R074", "Diálogos", "Error de copia en las condiciones de diálogo case 42 y case 43."],
  ["R076", "Cloacas", "El temporizador de inundación tras abrir el cofre 0x489 no arranca nunca."],
  ["R077", "Grupo", "memcpy solapado y huecos dobles saltados al reordenar las posiciones del grupo."],
];

const fila = ([c, zona, txt]) =>
  `<tr><td><code>${c}</code></td><td><span class="badge">${zona}</span></td><td>${txt}</td></tr>`;

export default [
  {
    path: "/secretos",
    section: "secretos",
    title: "Secretos, bugs y rarezas",
    tagline: "Los 52 fallos documentados del motor original, los exploits que cambiaron y lo que la reconstrucción del código ha sacado a la luz.",
    description: "Los 52 bugs documentados de Realms of Arkania 3 (proyecto riva), exploits, rarezas del motor y detalles internos del juego.",
    keywords: ["secretos", "bugs", "exploits", "errores", "riva-fix", "codigo", "reconstruccion", "curiosidades"],
    body: `
<p class="lead">En 2026 se publicó una reconstrucción <em>byte a byte</em> del código de
<code>RIVA.EXE</code>: el binario recompilado es idéntico al original alemán v1.12, byte por byte.
Eso permitió listar con número de registro los errores que los jugadores llevaban décadas sufriendo
sin saber por qué. Son 52, y aquí están todos.</p>

<div class="warn"><strong>Ojo con la versión.</strong> Los parches binarios del proyecto
<code>riva</code> están hechos para el <strong>ejecutable alemán v1.12</strong>. No se pueden aplicar
al <code>RIVA.EXE</code> inglés ni al español: cada localización es un binario distinto. Esta página
documenta los fallos; la corrección solo existe, por ahora, para la versión alemana.</div>

<h2 id="a">Fase A — 31 fallos seguros</h2>
<p>Cuelgues, bloqueos y pérdidas de datos. Son los que se corrigen en la versión «importante».</p>
<table>
<tr><th>Código</th><th>Zona</th><th>Qué pasa</th></tr>
${A.map(fila).join("\n")}
</table>

<h2 id="b">Fase B — 21 fallos de detalle</h2>
<p>Exactitud de reglas, textos, comercio y casos raros. Cinco son exploits que el parche permite
desactivar para conservar la «ventaja clásica».</p>
<table>
<tr><th>Código</th><th>Zona</th><th>Qué pasa</th></tr>
${B.map(fila).join("\n")}
</table>

<h2 id="favoritos">Los cinco que más duelen en una partida</h2>
<ol>
  <li><strong>R010 · El herrero que se queda tus armas.</strong> Entregas equipo al primer herrero,
      visitas al segundo y lo entregado desaparece. Con la Espada de Artherion de por medio, duele.</li>
  <li><strong>R026 · El Dumpfschädel eterno.</strong> Un <em>Vientos fuertes</em> mal lanzado deja al
      héroe con Fortaleza y Porte destrozadas para siempre. No hay cura en el juego original.</li>
  <li><strong>R068 · El bucle de la torre.</strong> Si el líder cae en las trampas del pasillo y el
      grupo sigue, el juego puede quedarse dando vueltas para siempre.</li>
  <li><strong>R052 · La vagoneta que se salta la mina.</strong> Todo el grupo pasa la prueba de Porte y
      el juego se salta un combate y una barrera: contenido perdido sin avisar.</li>
  <li><strong>R076 · La inundación que nunca llega.</strong> El temporizador de las cloacas no arranca,
      así que una escena pensada con prisas se queda en paseo.</li>
</ol>

<h2 id="exploits">Los exploits (y por qué el parche los deja desactivar)</h2>
<ul>
  <li><strong>R042:</strong> curar con Esputo de bruja sin AE suficiente.</li>
  <li><strong>R043:</strong> Armatrutz dando más armadura de la que pagas.</li>
  <li><strong>R025:</strong> recetas de alquimia con grupo vacío.</li>
  <li><strong>R037:</strong> devolución del 100 % al comprar con inventario lleno.</li>
  <li><strong>R041:</strong> hechizos de coste variable sin comprobar bien la AE.</li>
</ul>
<p>Para muchos jugadores, esos «fallos» son parte del juego. La versión corregida permite conservarlos
con un modificador, y eso es una decisión de diseño tan respetable como la contraria.</p>

<h2 id="motor">Rarezas del motor</h2>
<table>
<tr><th>Dato</th><th>Valor</th></tr>
<tr><td>Compilador original</td><td>Watcom C/C++ 10.6, convención de llamada por registros (watcall)</td></tr>
<tr><td>Extensor DOS</td><td>DOS/4GW Professional 2.00</td></tr>
<tr><td>Unidades de compilación</td><td>579 (571 en C/C++ + 8 anclajes en ensamblador)</td></tr>
<tr><td>Funciones</td><td>6.834, todas comentadas en la reconstrucción</td></tr>
<tr><td>Segmentos de código</td><td>4 (_TEXT a _TEXT3)</td></tr>
<tr><td>Tamaño del ejecutable</td><td>2.477.899 bytes (versión alemana v1.12)</td></tr>
</table>
<p>Que un juego de 1996 se pueda recompilar hoy y salga <em>idéntico</em> es una anomalía histórica.
Y es la razón por la que esta wiki puede hablar de «el bug R010» y no de «un fallo que leí en un foro».</p>

<h2 id="cut">Contenido cortado</h2>
<p>Con el código en la mano se pueden buscar restos de sistemas que no llegaron al juego final
(diálogos huérfanos, módulos sin uso, tablas con entradas muertas). Es una línea de investigación
abierta: la wiki irá publicando hallazgos <strong>solo cuando estén verificados</strong>. No hay
todavía una lista fiable de contenido cortado, y preferimos no inventarla.</p>

<h2 id="fuentes-bugs">Fuente</h2>
<p>Proyecto <a href="https://github.com/MeowMuhMuhCow/riva">MeowMuhMuhCow/riva</a>: reconstrucción
del código, <code>BUGFIXES.md</code> y parches binarios para la versión alemana. Los textos de esta
página son una traducción y síntesis propia, no una copia.</p>
`,
  },
];
