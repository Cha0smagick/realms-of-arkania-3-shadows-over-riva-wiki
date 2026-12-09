import { readFileSync } from "node:fs";

const hechizos = JSON.parse(
  readFileSync(new URL("../data/hechizos.json", import.meta.url), "utf8")
);

const ATTR = {
  VA: "Valor",
  IT: "Inteligencia",
  IN: "Intuición",
  CA: "Carisma",
  HA: "Habilidad",
  PO: "Porte",
  FO: "Fortaleza",
};

const TRAD = { M: "Magos", E: "Elfos", H: "Brujas", D: "Druidas" };

function tablaHechizos(letra) {
  const rows = hechizos
    .filter((h) => h.t === letra)
    .map(
      (h) =>
        `<tr><td>${h.n}</td><td>${h.a
          .map((c) => `<span title="${ATTR[c] || c}">${ATTR[c] || c}</span>`)
          .join(" / ")}</td></tr>`
    )
    .join("\n");
  return `<table><tr><th>Hechizo</th><th>Prueba (atributos)</th></tr>${rows}</table>`;
}

export default [
  {
    path: "/personajes",
    section: "personajes",
    title: "Crear el grupo",
    tagline: "Razas, profesiones y reparto de puntos: cómo montar un grupo que llegue vivo al final.",
    description: "Creación de personajes en Realms of Arkania 3: razas, profesiones, atributos, talentos y una composición de grupo recomendada.",
    keywords: ["personajes", "creacion", "razas", "profesiones", "atributos", "talento", "grupo"],
    body: `
<p class="lead">El juego te deja meter hasta seis héroes. No hay una combinación «correcta», pero sí
combinaciones que sufren y combinaciones que disfrutan. Esta página va de las segundas.</p>

<h2 id="razas">Razas</h2>
<table>
<tr><th>Raza</th><th>Fortalezas</th><th>Debilidades</th><th>Rol natural</th></tr>
<tr><td>Humanos</td><td>Versátiles, sin penalizaciones duras, buenos en trato social</td><td>Sin bonus destacables</td><td>Cualquiera; el comodín del grupo</td></tr>
<tr><td>Elfos</td><td>Agilidad, percepción, magia innata, arco</td><td>Frágiles; la magia élfica gasta AE distinto</td><td>Arquero, explorador, curación</td></tr>
<tr><td>Enanos</td><td>Resistencia, fuerza, resistencia mágica, visión en oscuridad</td><td>Lentos; poca magia</td><td>Tanque, cerrajero, herrero</td></tr>
<tr><td>Medianos</td><td>Suerte, sigilo, destreza manual</td><td>Poco daño, poca resistencia</td><td>Ladrón, cerrajero, apoyo</td></tr>
</table>
<p class="muted small">La disponibilidad exacta de culturas y profesiones depende de la versión, pero
las cuatro razas están siempre.</p>

<h2 id="profesiones">Profesiones</h2>
<p>La profesión define el paquete inicial de talentos y hechizos. En la práctica se agrupan en cinco
papeles:</p>
<table>
<tr><th>Papel</th><th>Profesiones típicas</th><th>Qué aporta al grupo</th></tr>
<tr><td>Muro</td><td>Guerrero, mercenario, enano combatiente</td><td>Aguanta la primera línea y protege a los frágiles</td></tr>
<tr><td>Daño</td><td>Guerrero, bárbaro, arquero</td><td>Mata rápido; el combate se acaba antes</td></tr>
<tr><td>Magia</td><td>Mago, elfo, bruja, druida</td><td>Control, daño a distancia, utilidades (luz, abrir, detectar)</td></tr>
<tr><td>Apoyo</td><td>Curandero, bendecido, druida</td><td>Cura, envenena, revive, neutraliza magia</td></tr>
<tr><td>Habilidades</td><td>Ladrón, cazador, bardo, acróbata</td><td>Cerraduras, trampas, sigilo, trato social, orientación</td></tr>
</table>

<h2 id="reparto">Reparto sugerido (6 héroes)</h2>
<ol>
  <li><strong>Un muro</strong> con armadura pesada y escudo. Enano o guerrero humano.</li>
  <li><strong>Un segundo combatiente</strong> con arma a dos manos o arco.</li>
  <li><strong>Un mago</strong>: utilidades y daño. Imprescindible para la torre y las cloacas.</li>
  <li><strong>Un curandero</strong>: el juego castiga sin curación. Elfo o bendecido.</li>
  <li><strong>Un cerrajero</strong>: ladrón o enano. Sin esto se pierden puertas y cofres.</li>
  <li><strong>Un comodín</strong> con carisma y orientación: bardo, cazador o elfo.</li>
</ol>

<h2 id="atributos">Repartir atributos</h2>
<p>No subas todo a la media. Un especialista rinde más que seis mediocres. Regla práctica:</p>
<ul>
  <li>Sube a <strong>13–14</strong> los dos atributos que usa tu especialidad (p. ej. Fortaleza y Valor
      para un guerrero; Inteligencia y Carisma para un mago).</li>
  <li>Deja en <strong>10–11</strong> el resto. Un 8 duele en las pruebas de tres dados.</li>
  <li>El <strong>Porte</strong> (agilidad) y la <strong>Habilidad</strong> (destreza) son los que más
      pruebas «de las de verdad» resuelven: cerraduras, trampas, trepar, nadar.</li>
</ul>

<h2 id="talentos">Talentos que pagan la partida</h2>
<div class="cols2">
<ul>
  <li>Forzar cerraduras</li>
  <li>Buscar / percepción</li>
  <li>Trepar y nadar</li>
  <li>Orientación</li>
  <li>Curar heridas (y curar veneno)</li>
  <li>Trato con animales</li>
  <li>Persuadir / engañar</li>
  <li>Herboristería</li>
  <li>Alquimia (si hay mago)</li>
  <li>Sigilo</li>
</ul>
</div>

<h2 id="disparates">Errores de creación que se pagan caros</h2>
<ul>
  <li>Grupo sin cerrajero: media ciudad queda cerrada.</li>
  <li>Grupo sin curación: el primer acto largo termina en TPK.</li>
  <li>Todo el grupo con armas de filo y sin contundentes: hay enemigos que se ríen del filo.</li>
  <li>Nadie con carisma: las negociaciones y los interrogatorios se atascan.</li>
</ul>
`,
  },
  {
    path: "/personajes/hechizos",
    section: "personajes",
    title: "Grimorio",
    tagline: "Los 84 hechizos del juego, extraídos del propio archivo de datos, con su prueba de atributos.",
    description: "Lista completa de hechizos de La Sombra sobre Riva extraída de RIVA.ALF, agrupada por tradición mágica, con los atributos de cada prueba.",
    keywords: ["hechizos", "grimorio", "magia", "AE", "armatrutz", "transversalis", "balsam", "bruja", "druida"],
    body: `
<p class="lead">Esta lista no está copiada de un manual: sale del <code>RIVA.ALF</code> del propio
juego, de la tabla de hechizos que se muestra en la creación de personaje. Los nombres son los de la
traducción oficial española.</p>

<div class="note"><strong>Cómo leerla.</strong> Cada hechizo tiene tres atributos de prueba. En la
tabla aparecen con su nombre tal como los llama el juego: <strong>Valor</strong>,
<strong>Inteligencia</strong>, <strong>Intuición</strong>, <strong>Carisma</strong>,
<strong>Habilidad</strong> (destreza manual), <strong>Porte</strong> (agilidad) y
<strong>Fortaleza</strong> (fuerza). Cuanto más alto el talento mágico, más puntos para tapar los
dados que fallen.</div>

<h2 id="magos">Magos (${hechizos.filter((h) => h.t === "M").length})</h2>
<p>La tradición más amplia: daño, control, utilidades y alguna que otra barbaridad.</p>
${tablaHechizos("M")}

<h2 id="elfos">Elfos (${hechizos.filter((h) => h.t === "E").length})</h2>
<p>Magia natural: movimiento, percepción, sanación y camuflaje. Menos pirotécnica, más útil.</p>
${tablaHechizos("E")}

<h2 id="brujas">Brujas (${hechizos.filter((h) => h.t === "H").length})</h2>
<p>Hechizos de voluntad, suerte y maldición. Varios son de los más rentables del juego.</p>
${tablaHechizos("H")}

<h2 id="druidas">Druidas (${hechizos.filter((h) => h.t === "D").length})</h2>
<p>Pocos pero decisivos: espíritus, elementos y el control de lo que no es humano.</p>
${tablaHechizos("D")}

<h2 id="avisos">Hechizos con trampa</h2>
<ul>
  <li><strong>Vientos fuertes</strong> (<em>Windsbraut</em>): en el original puede dejar al objetivo con
      el <em>Dumpfschädel</em> permanente — Fortaleza y Porte no vuelven. Documentado como
      <code>R026</code>; corregido en los parches de la comunidad.</li>
  <li><strong>Transversalis</strong>: no funciona en ciertos lugares; el original mostraba el aviso dos
      veces (<code>R047</code>).</li>
  <li><strong>Esputo de bruja</strong> (<em>Hexenspeichel</em>): curaba sin energía astral suficiente
      (<code>R042</code>).</li>
  <li><strong>Destructibo</strong>: destruía el objeto aunque no tuvieras AE para lanzarlo
      (<code>R049</code>).</li>
</ul>

<p class="muted small">Pendiente (ver <a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/PLAN.md">PLAN.md</a>):
coste exacto en AE, duración y efecto detallado de cada hechizo, minados de la tabla de efectos.</p>
`,
  },
];
