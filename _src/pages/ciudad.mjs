import { readFileSync } from "node:fs";

const raw = JSON.parse(
  readFileSync(new URL("../data/lugares.json", import.meta.url), "utf8")
);
const slugs = JSON.parse(
  readFileSync(new URL("../data/lugares_slugs.json", import.meta.url), "utf8")
);
const byName = Object.fromEntries(slugs.map((s) => [s.name, s.slug]));

function kindOf(n) {
  if (/^Templo/i.test(n)) return "Temple";
  if (/^Taberna/i.test(n)) return "Tavern";
  if (/^Albergue/i.test(n)) return "Inn";
  if (/^(Herrero|Herrador|Sastre|Cordelera|Fabricante|Casa de empeños|Experta en hierbas|Adivina)/i.test(n))
    return "Shop";
  if (/^Burdel/i.test(n)) return "Brothel";
  return "Building";
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const npcSet = new Set(
  JSON.parse(readFileSync(new URL("../data/npc_names.json", import.meta.url), "utf8")).map(slugify)
);
const linkOwner = (n) => {
  const m = n.match(/<([^>]+)>/);
  if (!m) return esc(n);
  const hit = m[1].split(/\s+/).find((p) => npcSet.has(slugify(p)));
  if (!hit) return esc(n);
  return `${esc(n.slice(0, m.index))}&lt;<a href="/npcs/${slugify(hit)}/">${esc(m[1])}</a>&gt;`;
};

const lugares = raw
  .filter((l) => l.n && !l.n.includes("!") && !/^Dummy/i.test(l.n))
  .map((l) => ({ ...l, tipo: kindOf(l.n) }))
  .sort((a, b) => a.tipo.localeCompare(b.tipo) || a.n.localeCompare(b.n));

const placeCell = (l) => {
  const href = `/ciudad/${byName[l.n] || ""}`;
  const m = l.n.match(/^(.*?)<([^>]+)>$/);
  if (!m) return `<a href="${href}">${esc(l.n)}</a>`;
  const base = esc(m[1].trim());
  const hit = m[2].split(/\s+/).find((p) => npcSet.has(slugify(p)));
  const own = hit
    ? `<a href="/npcs/${slugify(hit)}/">${esc(m[2])}</a>`
    : esc(m[2]);
  return `<a href="${href}">${base}</a> <span class="muted">&lt;${own}&gt;</span>`;
};
const rows = lugares
  .map(
    (l) =>
      `<tr><td>${placeCell(l)}</td><td><span class="badge">${l.tipo}</span></td><td class="muted">${l.x}, ${l.y}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/ciudad",
    section: "ciudad",
    title: "Riva, city and hub",
    tagline: "The city's real directory: temples, taverns, shops and buildings, with the game's own coordinates.",
    description: "Riva directory in Shadows over Riva: temples, taverns, inns, shops and buildings with the game's internal map coordinates, extracted from RIVA.ALF.",
    keywords: ["Riva", "city", "shops", "temples", "taverns", "inns", "coordinates", "hub", "map"],
    body: `
<p class="lead">Riva is not a backdrop: it is the operating system of the run. Here you buy, heal, sleep,
interrogate and receive the next commission. The table below comes from <code>RIVA.ALF</code> itself:
it is the establishment directory the game uses for the automap.</p>

<div class="note"><strong>How to use the coordinates.</strong> They are Riva's internal map coordinates,
the same ones the automap uses (key <strong>F6</strong>). They are not a compass: they place each
building relative to the others and help when two streets look alike. To put one on the map image:
<code>pixel = (coordinate − (−1700, −2195)) / 5</code> — five world units per pixel, the engine's own
transform. Negative values lie west and north.</div>

<h2 id="districts">How the city is organised</h2>
<ul>
  <li><strong>Harbour and market.</strong> The natural entry point. Basic gear shops and constant movement.</li>
  <li><strong>Temple quarter.</strong> Several temples across the city; each heals, sells or informs
      about different things.</li>
  <li><strong>Hoberkian quarter.</strong> The mixed-blood community in the poor part of town. Opens after
      you save them from the mob.</li>
  <li><strong>Field of Boron.</strong> The cemetery, with its disappearing bodies.</li>
  <li><strong>Palace and court.</strong> The magistrate and the bureaucracy that denies the problem.</li>
  <li><strong>Sewers.</strong> The city below: the alternative to streets once the city is hunting you.</li>
</ul>

<h2 id="directory">Establishment directory</h2>
<p>${lugares.length} places registered by the engine. Names are the official Spanish ones from the game
data (<em>Templo</em> temple, <em>Taberna</em> tavern, <em>Albergue</em> inn, <em>Herrero</em> smith).</p>
<table>
<tr><th>Establishment</th><th>Type</th><th>Coordinates</th></tr>
${rows}
</table>

<h2 id="services">What each type is for</h2>
<table>
<tr><th>Type</th><th>What for</th><th>Warning</th></tr>
<tr><td>Temple</td><td>Heal, bless, resurrect, buy holy water and potions</td><td>Not every god offers the same; ask before paying</td></tr>
<tr><td>Tavern</td><td>Rumours, contacts, hiring NPCs</td><td>The most useful leads are in conversations, not quests</td></tr>
<tr><td>Inn</td><td>Sleep, recover, save the game</td><td>Sleeping in a dangerous zone does not always work</td></tr>
<tr><td>Shop</td><td>Gear, arrows, herbs, maps, pawnbroking</td><td>Prices are negotiable; charisma matters</td></tr>
<tr><td>Brothel</td><td>Information and the odd scene</td><td>Not mandatory, but one rumour only appears there</td></tr>
</table>

<h2 id="routine">Recommended routine on arrival</h2>
<ol>
  <li>Inn: sleep and save (clean save before exploring).</li>
  <li>Temple: heal wounds and buy basic potions.</li>
  <li>Shop: minimum gear for the first two acts (weapons, arrows, antidote).</li>
  <li>Taverns: listen to the act's three rumours. Write them down.</li>
  <li>Town hall and court: introduce yourselves. The refusal is part of the plot.</li>
</ol>

<figure>
  <img src="/assets/img/menu.jpg" alt="View of the harbour of Riva at the start of the game" loading="lazy">
  <figcaption>The harbour, first view of the city. Own capture.</figcaption>
</figure>

<p class="muted small">Pending (see PLAN.md): a drawn map of Riva with the coordinates projected, NPC
schedules and per-shop prices.</p>
`,
  },
];
