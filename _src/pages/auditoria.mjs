export default [
  {
    path: "/auditoria",
    section: "auditoria",
    title: "Auditoría de la wiki",
    tagline: "Dos lentes sobre el mismo material: la del estudioso del lore y la del jugador. Qué se sostiene, qué se corrige y qué queda abierto.",
    description: "Auditoría de contenido de la wiki de La Sombra sobre Riva: contraste con el canon de Das Schwarze Auge, hallazgos, correcciones y lagunas declaradas.",
    keywords: ["auditoria", "lore", "canon", "DSA", "Borbarad", "Riva", "correcciones", "fuentes"],
    body: `
<p class="lead">Una wiki que no se audita es una colección de rumores. Esta página recoge el contraste
entre lo que dice el juego, lo que dice el canon de <em>Das Schwarze Auge</em> y lo que dice la propia
wiki. Lo que no se ha podido verificar, se dice.</p>

<h2 id="metodo">Método</h2>
<p>Se han aplicado dos lecturas complementarias:</p>
<ul>
  <li><strong>Lectura de lore</strong> (método del estudioso de tradiciones): situar cada elemento en su
      sistema, distinguir el texto canónico de la práctica local, y tratar las variantes contradictorias
      como dato, no como error.</li>
  <li><strong>Lectura de jugador</strong> (método antropológico aplicado al sistema de juego): qué
      obliga a hacer el reglamento, qué decisiones genera, qué alternativas existían y por qué el juego
      premia unas y castiga otras.</li>
</ul>
<p>La fuente primaria es el propio juego: archivo <code>RIVA.ALF</code> (textos, nombres y tablas) y
manual. La fuente de canon es Wiki Aventurica. Donde discrepan, manda el juego para describir el juego,
y el canon para describir Aventuria.</p>

<h2 id="hallazgos">Hallazgos</h2>
<table>
<tr><th>#</th><th>Hallazgo</th><th>Evidencia</th><th>Estado</th></tr>
<tr><td>1</td><td><strong>El antagonista se llama Borbarad, no «Borborad».</strong></td>
    <td>El texto del juego contiene <em>«huevo de Borbarad»</em> y un PNJ se define como <em>«rival del
    borbaradismo»</em>. El resumen de Wikipedia escribe «Borborad».</td>
    <td class="ok">Corregido en la wiki</td></tr>
<tr><td>2</td><td><strong>El Riva del juego no es el Riva del canon.</strong></td>
    <td>El plano, los barrios y los hoberkianos son invención de Attic; el canon no tiene hoberkianos y
    su plano difiere.</td>
    <td class="ok">Declarado en <a href="/ciudad/">Riva</a></td></tr>
<tr><td>3</td><td><strong>La traducción española castellanizó a los dioses.</strong></td>
    <td>La tabla de lugares del <code>RIVA.ALF</code> dice «Templo de Ferón», «de Eferdo», «de Rhaja»,
    «de Phex», «de Tsa», «de Travia». El canon: Firun, Efferd, Rahja, Phex, Tsa, Travia.</td>
    <td class="ok">Anotado en la tabla de templos</td></tr>
<tr><td>4</td><td><strong>«Pozo de Ruppert-Knorre» es una errata del traductor.</strong></td>
    <td>El canon lo llama Rupert-Knorre-Brunnen. El juego duplica la R.</td>
    <td class="ok">Anotado</td></tr>
<tr><td>5</td><td><strong>El asedio orco dialoga con la historia canónica.</strong></td>
    <td>Hjalmefjord, la ciudad anterior en el mismo lugar, fue arrasada por orcos en 154 v.BF; Riva se
    funda sobre sus ruinas en 432 BF. El juego abre con un asedio orco a Riva.</td>
    <td class="ok">Añadido a <a href="/lore/">trasfondo</a></td></tr>
<tr><td>6</td><td><strong>La geografía del juego es compatible con el canon.</strong></td>
    <td>Riva, puerto del golfo de Riva en la desembocadura del Kvill, puerto más septentrional de
    Aventuria; población canónica de 4.000. El juego no contradice nada de esto.</td>
    <td class="ok">Sin cambios</td></tr>
<tr><td>7</td><td><strong>El bestiario visible es incompleto.</strong></td>
    <td>La tabla de nombres tiene 164 entradas; solo 65 tienen retrato en <code>MONPICS.NVF</code>.</td>
    <td class="warn">Declarado en <a href="/bestiario/">bestiario</a></td></tr>
<tr><td>8</td><td><strong>El manual inglés no aporta texto.</strong></td>
    <td>Es un PDF escaneado sin capa de texto (873 caracteres en 42 páginas). Los controles se han
    tomado del manual alemán, que sí tiene texto.</td>
    <td class="warn">Declarado en <a href="/fuentes/">fuentes</a></td></tr>
</table>

<h2 id="lore">Lectura de lore: qué significa este Riva</h2>
<p>El juego construye su ciudad sobre una tensión que el canon conoce bien: una villa comercial del
norte, rica por el comercio con nivesen y elfos, que vive de una paz frágil con las estepas. Attic
introduce en ese marco un elemento que no está en el canon —los <strong>hoberkianos</strong>— y lo usa
como espejo: la ciudad que no quiere ver la amenaza exterior descarga su miedo sobre una minoría
visible.</p>
<p>No es un añadido gratuito. El juego pide investigar tres cosas a la vez (el asedio, las
desapariciones del cementerio y el odio al barrio hoberkiano) y las resuelve con la misma respuesta:
alguien está organizando a los orcos desde dentro del sistema. La estructura del misterio es
<strong>institucional</strong>, no demoníaca: el demonio existe, pero el problema es un magistrado que
niega la evidencia.</p>
<p>El <strong>Campo de Boron</strong> no es un cementerio decorativo: Boron es el dios del sueño y de la
muerte, y la desaparición de cuerpos es, en términos de cultura aventuriana, una profanación que
desordena el rito funerario. El juego lo usa como primera pista y como acusación moral.</p>

<h2 id="jugador">Lectura de jugador: qué enseña este diseño</h2>
<ol>
  <li><strong>El combate es un coste, no una recompensa.</strong> Con 52 bugs conocidos y un sistema de
      tres dados, el juego empuja a evitar peleas: información, posición y magia de control valen más
      que el nivel.</li>
  <li><strong>La investigación exige hablar dos veces.</strong> Los PNJ cambian de tema según el
      progreso. El juego no marca misiones: obliga a recordar.</li>
  <li><strong>El grupo es una economía de especialistas.</strong> Sin cerrajero y sin curandero no se
      pierde una pelea: se pierden puertas y actos enteros.</li>
  <li><strong>La ciudad es el sistema.</strong> Tiendas, templos y gremios no son menús: son el mapa de
      quién sabe qué.</li>
  <li><strong>El fallo del original también enseña.</strong> Los bugs documentados (armas que
      desaparecen, hechizos que rompen atributos) son la otra cara de un motor ambicioso para 1996.</li>
</ol>

<h2 id="vacio">Auditoría técnica del sitio</h2>
<p>Comprobación automática sobre todas las páginas generadas. Cuatro métricas objetivas, sin opinión:</p>
<table>
<tr><th>Métrica</th><th>Resultado</th></tr>
<tr><td>Páginas</td><td><strong>941</strong></td></tr>
<tr><td>Imágenes citadas</td><td>6.659</td></tr>
<tr><td>Enlaces e imágenes rotos</td><td><strong>0</strong></td></tr>
<tr><td>Páginas huérfanas (sin enlaces entrantes)</td><td><strong>0</strong> (había 4: inventario, lore/das-schwarze-auge, speedrun, talentos)</td></tr>
<tr><td>Títulos duplicados</td><td><strong>0</strong> (había 59)</td></tr>
<tr><td>Páginas sin datos (&lt;40 palabras y sin tabla ni imagen)</td><td><strong>0</strong></td></tr>
<tr><td>Página más corta</td><td>85 palabras con 10 imágenes (<code>/clases</code>)</td></tr>
</table>
<p class="small muted">Las 706 páginas con menos de dos secciones son <strong>fichas generadas</strong> (477 objetos,
128 animaciones, 90 PNJ, 65 criaturas, 31 lugares): una ficha de una entidad no necesita subsecciones, y
forzarlas sería ruido. Las páginas editoriales sí llevan índice propio.</p>

<h2 id="correcciones">Correcciones aplicadas</h2>
<ul>
  <li>Se usa <strong>Borbarad</strong> en todas las páginas, con la cita del texto del juego.</li>
  <li>Se distingue explícitamente <em>canon</em> de <em>juego</em> en Riva y en los templos.</li>
  <li>Los nombres de dioses se dan en las dos formas (castellana del juego / canónica).</li>
  <li>Se marcan como pendientes las listas incompletas (bestiario, PNJ, objetos) en lugar de rellenarlas
      con invenciones.</li>
</ul>

<h2 id="abierto">Lo que queda abierto</h2>
<ul>
  <li>Volcar los 164 nombres de criatura completos, con su ficha de <code>MONSTER.DAT</code>
      (LE, AT, PA, RS) cuando se descifre el registro.</li>
  <li>Extraer los retratos grandes de diálogo (no están en los NVF ni en los AIF: quedan los
      contenedores <code>.BOB</code>, <code>.ACE</code> y <code>.ASF</code>).</li>
  <li>Confirmar el nombre canónico del hechicero de la isla y su relación con el borbaradismo.</li>
  <li>Contrastar la cronología interna del juego (fechas del diario) con la canónica.</li>
</ul>
`,
  },
];
