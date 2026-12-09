import { readFileSync } from "node:fs";

const raw = JSON.parse(
  readFileSync(new URL("../data/lugares.json", import.meta.url), "utf8")
);

const lugares = raw
  .filter((l) => l.n && !/[>!]/.test(l.n) && !/^Dummy/i.test(l.n))
  .map((l) => ({ ...l, tipo: tipoDe(l.n) }))
  .sort((a, b) => a.tipo.localeCompare(b.tipo, "es") || a.n.localeCompare(b.n, "es"));

function tipoDe(n) {
  if (/^Templo/i.test(n)) return "Templo";
  if (/^Taberna/i.test(n)) return "Taberna";
  if (/^Albergue/i.test(n)) return "Albergue";
  if (/^(Herrero|Herrador|Sastre|Cordelera|Fabricante|Casa de empeños|Experta en hierbas|Adivina)/i.test(n))
    return "Tienda";
  if (/^Burdel/i.test(n)) return "Burdel";
  return "Edificio";
}

const filas = lugares
  .map(
    (l) =>
      `<tr><td>${l.n}</td><td><span class="badge">${l.tipo}</span></td><td class="muted">${l.x}, ${l.y}</td></tr>`
  )
  .join("\n");

const porTipo = {};
for (const l of lugares) porTipo[l.tipo] = (porTipo[l.tipo] || 0) + 1;

export default [
  {
    path: "/ciudad",
    section: "ciudad",
    title: "Riva, ciudad y hub",
    tagline: "El directorio real de la ciudad: templos, tabernas, tiendas y edificios, con las coordenadas del propio juego.",
    description: "Directorio de Riva en La Sombra sobre Riva: templos, tabernas, albergues, tiendas y edificios con coordenadas del juego, extraídas de RIVA.ALF.",
    keywords: ["Riva", "ciudad", "tiendas", "templos", "tabernas", "albergues", "coordenadas", "hub", "mapa"],
    body: `
<p class="lead">Riva no es un decorado: es el sistema operativo de la partida. Aquí se compra, se cura,
se duerme, se interroga y se recibe el próximo encargo. La tabla de abajo sale del propio
<code>RIVA.ALF</code>: es el directorio de establecimientos que el juego usa para la automapa.</p>

<div class="note"><strong>Cómo usar las coordenadas.</strong> Son las coordenadas internas del mapa
de Riva (las mismas que maneja la automapa del juego, tecla <strong>F6</strong>). No son una brújula:
sirven para situar cada edificio respecto a los demás y para orientarse cuando dos calles se parecen.
El origen está cerca del centro; los valores negativos quedan al oeste y al norte.</div>

<h2 id="distritos">Cómo está organizada</h2>
<ul>
  <li><strong>Puerto y mercado.</strong> La entrada natural de la partida. Tiendas de equipo básico y
      movimiento constante.</li>
  <li><strong>Barrio de los templos.</strong> Varios templos repartidos por la ciudad; cada uno cura,
      vende o informa de cosas distintas.</li>
  <li><strong>Barrio hoberkiano.</strong> La comunidad de sangre mixta, en la parte pobre. Se abre
      tras salvarla de la turba.</li>
  <li><strong>Campo de Boron.</strong> El cementerio, con sus desapariciones de cuerpos.</li>
  <li><strong>Palacio y juzgado.</strong> El magistrado y la burocracia que niega el problema.</li>
  <li><strong>Cloacas.</strong> La ciudad de abajo: alternativa a las calles cuando la ciudad te busca.</li>
</ul>

<h2 id="directorio">Directorio de establecimientos</h2>
<p>${lugares.length} lugares registrados por el motor (${Object.entries(porTipo)
      .map(([k, v]) => `${v} ${k.toLowerCase()}${v > 1 ? "s" : ""}`)
      .join(", ")}).</p>
<table>
<tr><th>Establecimiento</th><th>Tipo</th><th>Coordenadas</th></tr>
${filas}
</table>

<h2 id="servicios">Qué hacer en cada tipo</h2>
<table>
<tr><th>Tipo</th><th>Para qué</th><th>Aviso</th></tr>
<tr><td>Templo</td><td>Curar, bendecir, resucitar, comprar agua bendita y pociones</td><td>No todos los dioses ofrecen lo mismo; pregunta antes de pagar</td></tr>
<tr><td>Taberna</td><td>Rumores, contactos, contratar PNJ</td><td>Las pistas más útiles están en conversaciones, no en misiones</td></tr>
<tr><td>Albergue</td><td>Dormir, recuperar, guardar la partida</td><td>Dormir en zona peligrosa no siempre funciona</td></tr>
<tr><td>Tienda</td><td>Equipo, flechas, hierbas, mapas, empeños</td><td>Los precios se negocian; el carisma importa</td></tr>
<tr><td>Burdel</td><td>Información y alguna escena peculiar</td><td>No es obligatorio, pero hay un rumor que solo sale ahí</td></tr>
</table>

<h2 id="rutina">Rutina recomendada al llegar</h2>
<ol>
  <li>Albergue: dormir y guardar (partida limpia antes de explorar).</li>
  <li>Templo: curar heridas y comprar pociones básicas.</li>
  <li>Tienda: equipo mínimo para los dos primeros actos (armas, flechas, antídoto).</li>
  <li>Tabernas: escuchar los tres rumores del acto. Anotarlos.</li>
  <li>Ayuntamiento y juzgado: presentarse. La negativa es parte de la trama.</li>
</ol>

<figure>
  <img src="/assets/img/menu.jpg" alt="Vista del puerto de Riva al empezar la partida" loading="lazy">
  <figcaption>El puerto, primera vista de la ciudad. Captura propia.</figcaption>
</figure>

<p class="muted small">Pendiente (ver PLAN.md): mapa dibujado de Riva con las coordenadas proyectadas,
horarios de PNJ y precios de cada tienda.</p>
`,
  },
];
