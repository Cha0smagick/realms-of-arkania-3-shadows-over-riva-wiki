import { readFileSync } from "node:fs";

const mons = JSON.parse(
  readFileSync(new URL("../data/monstruos.json", import.meta.url), "utf8")
);

// Agrupar variantes por nombre (el juego repite criatura con distinto nivel/equipo)
const grupos = [];
const porNombre = new Map();
for (const m of mons) {
  if (!porNombre.has(m.n)) {
    const g = { n: m.n, i: m.i, n_var: 1 };
    porNombre.set(m.n, g);
    grupos.push(g);
  } else {
    porNombre.get(m.n).n_var++;
  }
}

const ficha = (g) =>
  `<figure class="mon">
    <img src="/assets/img/game/${g.i}" alt="${g.n}" loading="lazy">
    <figcaption><strong>${g.n}</strong>${g.n_var > 1 ? `<br><span class="muted small">${g.n_var} variantes</span>` : ""}</figcaption>
  </figure>`;

const tarjetas = grupos.map(ficha).join("\n");

export default [
  {
    path: "/bestiario",
    section: "bestiario",
    title: "Bestiario",
    tagline: "Las criaturas del juego con su retrato original, extraído del archivo RIVA.ALF.",
    description: "Bestiario de La Sombra sobre Riva: 65 retratos originales extraídos de RIVA.ALF con los nombres de la tabla interna del juego.",
    keywords: ["bestiario", "monstruos", "criaturas", "orcos", "no muertos", "arlequin", "datos", "RIVA.ALF"],
    body: `
<p class="lead">No hay arte inventado aquí: cada retrato sale del <code>MONPICS.NVF</code> del propio
juego, descomprimido (PP20) y ampliado ×4 sin interpolar. Los nombres son los de la tabla
<code>MONNAMES.LXT</code>, en la traducción oficial española.</p>

<div class="note"><strong>Cómo se hizo.</strong> El archivo <code>RIVA.ALF</code> es un contenedor
propio de Attic: 1.304 entradas con tabla de nombres, tamaño y desplazamiento. Los gráficos van en
NVF (contenedor de imágenes indexadas) comprimidos con PP20. El retrato de cada criatura ocupa
32×40 píxeles; aquí se muestran a 128×160 con muestreo por vecino, que es la única ampliación
honesta para arte de paleta.</div>

<h2 id="cifras">Lo que hay dentro</h2>
<table>
<tr><th>Dato</th><th>Valor</th></tr>
<tr><td>Entradas en <code>RIVA.ALF</code></td><td>1.304</td></tr>
<tr><td>Nombres de criatura en <code>MONNAMES.LXT</code></td><td>164 (incluye variantes)</td></tr>
<tr><td>Retratos en <code>MONPICS.NVF</code></td><td>65</td></tr>
<tr><td>Fondos de escenario (<code>.AIF</code>)</td><td>119</td></tr>
<tr><td>Cabezas de personaje (<code>CHEADS.NVF</code>)</td><td>135</td></tr>
</table>
<p class="muted small">El juego define más criaturas de las que tienen retrato: la tabla de nombres
tiene 164 entradas y solo 65 ilustraciones. Las demás comparten figura o no la tienen.</p>

<h2 id="catalogo">Catálogo (${grupos.length} criaturas únicas)</h2>
<div class="bestiario">
${tarjetas}
</div>

<h2 id="claves">Las que importan en la trama</h2>
<dl class="fichas">
  <dt>Orco y orco veterano</dt><dd>La infantería del asedio. Lo anómalo no es su número, sino su
  coordinación: patrullas, relevos y un caudillo con magia. El juego lo dice desde la primera mina.</dd>
  <dt>Ogro de guerra</dt><dd>Carne de asedio. Lento, mucho daño, poca defensa mágica: el hechizo de
  sueño o parálisis rinde más que la espada.</dd>
  <dt>Esqueleto y esqueleto guerrero</dt><dd>El motivo por el que el grupo debe llevar un arma
  contundente. El filo les hace cosquillas.</dd>
  <dt>Momia</dt><dd>Aparece donde el juego habla del <em>Campo de Boron</em> y de cuerpos que
  desaparecen. No es decoración: es pista.</dd>
  <dt>Necrófago y zombi</dt><dd>Más lentos que un esqueleto, más duros. En pasillos obligan a
  pelear de uno en uno, que es donde el grupo gana.</dd>
  <dt>Arpía</dt><dd>Vuela: castiga a los magos y arqueros si quedan aislados. Formación cerrada.</dd>
  <dt>Araña de las cavernas y del bosque</dt><dd>Veneno por turnos y emboscadas. Antídoto en dos
  inventarios, no en uno.</dd>
  <dt>Tigre con dientes de sable</dt><dd>El depredador del norte. Daño alto y poca paciencia: la
  primera ronda decide.</dd>
  <dt>Lobo salvaje</dt><dd>Ataca en manada. Contra grupos numerosos, el terreno estrecho es la
  única ventaja real.</dd>
  <dt>Gusano</dt><dd>El corazón de la trama: entra por la nariz, comparte mente con la reina y no
  muere mientras ella viva. La colmena final es su casa.</dd>
</dl>

<h2 id="nota">Nota de rigor</h2>
<p>Los retratos son de 1996 y algunos son ambiguos a 32×40 (dos criaturas pueden compartir figura).
La correspondencia nombre→retrato se ha hecho por orden de tabla, que es el orden que usa el motor;
se ha verificado en las primeras entradas (ogro, orco, gibón) y en las siluetas inequívocas
(esqueleto, arpía, lobo). Las dudosas quedan marcadas por nombre, no por descripción inventada.</p>
`,
  },
];
