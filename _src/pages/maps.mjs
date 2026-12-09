import { readFileSync } from "node:fs";

const lugares = JSON.parse(
  readFileSync(new URL("../data/lugares.json", import.meta.url), "utf8")
).filter((l) => l.n && !l.n.includes("!") && !/^Dummy/i.test(l.n));

const W = 960, H = 620, PAD = 60;
const xs = lugares.map((l) => l.x), ys = lugares.map((l) => l.y);
const minX = Math.min(...xs), maxX = Math.max(...xs);
const minY = Math.min(...ys), maxY = Math.max(...ys);
const sx = (x) => PAD + ((x - minX) / (maxX - minX || 1)) * (W - PAD * 2);
const sy = (y) => PAD + ((y - minY) / (maxY - minY || 1)) * (H - PAD * 2);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const dots = lugares
  .map((l) => {
    const x = sx(l.x).toFixed(1), y = sy(l.y).toFixed(1);
    return `<circle cx="${x}" cy="${y}" r="3.2" fill="#e8c877"/>
  <text x="${(+x + 6).toFixed(1)}" y="${(+y + 4).toFixed(1)}" font-size="9" fill="#c9a24a">${esc(l.n)}</text>`;
  })
  .join("\n  ");

const svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic map of Riva from engine coordinates">
  <rect width="${W}" height="${H}" fill="#120a0b"/>
  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="#8a6d2c" stroke-width="1"/>
  <text x="24" y="30" font-size="14" fill="#e8c877">Riva — schematic from the engine's own coordinates (${lugares.length} places)</text>
  ${dots}
</svg>`;

const MAPAS = [
  ["ri", "Riva (city)", "1272×1272 — harbour, walls, streets, water"],
  ["fe", "Castle of Riva", "the city castle (not the ships)"],
  ["sc1", "Ship I — sea mission", "SC1"],
  ["sc2", "Ship II — sea mission", "SC2"],
  ["sc3", "Ship III — sea mission", "SC3"],
  ["ma1", "Mage tower — level 1", "MA1"],
  ["ma2", "Mage tower — level 2", "MA2"],
  ["ma3", "Mage tower — level 3", "level number unconfirmed"],
  ["ma4", "Mage tower — level 4", "level number unconfirmed"],
  ["ma5", "Mage tower — level 5", "level number unconfirmed"],
  ["ab1", "Underwater mission — extreme level", "AB1"],
  ["ab2", "Sunken ship", "AB2 — the wreck"],
  ["ab3", "Wine cellar of the underwater level", "AB3"],
  ["fi1", "Final hive — level 1", "FI1"],
  ["fi2", "Final hive — level 2", "FI2"],
  ["fix", "Final hive — final map", "FIX"],
  ["bo1", "Cemetery", "BO1 — the Field of Boron"],
  ["bo2", "Cemetery catacombs", "BO2"],
  ["zw1", "Dwarven mines I", "ZW1"],
  ["zw2", "Dwarven mines II", "ZW2"],
  ["zw3", "Dwarven mines III", "ZW3"],
  ["ka1", "Sewers I", "KA1"],
  ["ka2", "Sewers II", "KA2"],
  ["ka3", "Sewers III", "KA3"],
  ["na1", "NA1", "unconfirmed"],
  ["na2", "NA2", "unconfirmed"],
  ["mh", "MH", "unconfirmed"],
];

const galeria = MAPAS.map(
  ([code, title, note]) =>
    `<figure><a href="/assets/img/maps/hd/${code}.png"><img src="/assets/img/maps/hd/${code}.png" alt="${esc(title)} — in-game map" loading="lazy"></a><figcaption><strong>${esc(title)}</strong><br><span class="muted small">${esc(note)}</span></figcaption></figure>`
).join("\n");

export default [
  {
    path: "/maps",
    section: "maps",
    title: "Maps",
    tagline: "The engine's own maps, the regional plates, and the shop coordinates drawn on Riva.",
    description: "Maps for Shadows over Riva: 27 in-game maps at native resolution (Riva, ships, mage tower, underwater level, hive, cemetery), the NLT regional plates, and an overlay of the 31 shop coordinates on Riva.",
    keywords: ["maps", "map", "Riva", "automap", "overlay", "ships", "hive", "cemetery", "Nivesenland"],
    body: `
<p class="lead">Three layers, in order of authority: the <strong>engine's pixel maps</strong> (the real thing),
the <strong>overlay</strong> of the game's own shop coordinates on Riva, and the <strong>regional plates</strong>
shipped with the game.</p>

<h2 id="riva">Coordinates on the real map of Riva</h2>
<p>Every establishment placed with its engine coordinates over the engine's map of the city, using
<strong>the engine's own projection</strong>: <code>raster = (world − origin) / 5</code>, with the map origin
<code>(-1700, -2195)</code> read from the map table in <code>RIVA.EXE</code> (<code>d_1a0388[0]</code>).
One pixel is five world units, and every marker lands on built ground: none on water or grass.</p>

<p>The names are the ones each build stores in its own <code>RIVA.ALF</code>, and they are placed with
<strong>collision avoidance</strong>: for every point the generator tries 40 label positions and keeps the first
that touches neither another label nor another marker, with a leader line when the label has to move away.
The three maps have <strong>zero overlapping labels</strong>.</p>

<h2 id="languages">The same map in three languages</h2>
<table>
<tr><th>Version</th><th>Where the names come from</th><th>Open</th></tr>
<tr><td>German</td><td>the game's own text, from the German <code>RIVA.ALF</code> (1.12)</td>
<td><a href="/assets/img/maps/riva-overlay-de.png">riva-overlay-de.png</a></td></tr>
<tr><td>Spanish</td><td>the game's own text, from the Spanish <code>RIVA.ALF</code> (1997)</td>
<td><a href="/assets/img/maps/riva-overlay-es.png">riva-overlay-es.png</a></td></tr>
<tr><td>English</td><td class="muted">a translation, not the game's text — the English <code>RIVA.ALF</code> is not available to quote</td>
<td><a href="/assets/img/maps/riva-overlay-en.png">riva-overlay-en.png</a></td></tr>
</table>
<p class="small">The German build also lists the <strong>Field of Boron</strong> (<em>Boronsacker</em>, 670, 3650)
where the Spanish build lists the <strong>Ruppert-Knorre well</strong> (1730, 1865) — the two tables are not
identical, so each map shows its own build's places.</p>

<p><a class="card" style="display:inline-block" href="/maskas/"><img class="cardicon" src="/assets/img/anim/schlinge_s22.gif" alt="" loading="lazy">
<h3>Terrain masks</h3><p>The engine's own 424×424 grid of Riva, and the 26 other maps</p></a></p>

<div class="grid" style="grid-template-columns:repeat(3,1fr)">
  <figure><a href="/assets/img/maps/riva-overlay-de.png"><img src="/assets/img/maps/riva-overlay-de.png" alt="Riva map, German labels" loading="lazy" style="width:100%"></a><figcaption>German</figcaption></figure>
  <figure><a href="/assets/img/maps/riva-overlay-en.png"><img src="/assets/img/maps/riva-overlay-en.png" alt="Riva map, English labels" loading="lazy" style="width:100%"></a><figcaption>English</figcaption></figure>
  <figure><a href="/assets/img/maps/riva-overlay-es.png"><img src="/assets/img/maps/riva-overlay-es.png" alt="Riva map, Spanish labels" loading="lazy" style="width:100%"></a><figcaption>Spanish</figcaption></figure>
</div>
<p class="muted small">A pure-vector version of the same data is available below, generated from the
coordinate table with no image at all.</p>

<h2 id="schematic">Schematic from the coordinate table</h2>
<figure>
  <div style="background:#120a0b;border:1px solid rgba(201,162,74,.3);padding:6px">${svg}</div>
  <figcaption>Generated from the location table. Names are the Spanish in-game ones.</figcaption>
</figure>

<h2 id="ingame">In-game maps (27, native resolution)</h2>
<p>Decoded from the <code>*_MAP.AIF</code> resources. The engine draws the automap from them: full pixel
map (<code>fid+0</code>), reduced overview (<code>fid+1</code>) and a terrain grid where one cell equals
3×3 map pixels (<code>fid+2</code>). Click any plate to open the <strong>PNG at native size, without
rescaling</strong>.</p>
<div class="gallery">
${galeria}
</div>
<p class="muted small">Identifications confirmed from play: SC1–3 are ships (sea mission), FE is Riva's
castle, AB1–3 the underwater mission with its wreck and cellar, FI1–2 the hive levels, FIX the final hive
map, BO1 the cemetery and BO2 its catacombs. MA3–MA5, NA1–NA2 and MH remain unconfirmed.</p>

<h2 id="regional">Regional plates (NLT map pack)</h2>
<p>From the map pack bundled with the digital edition (<code>DOKUMENTE/NLT_karten.pdf</code>), extracted at
full resolution.</p>

<figure>
  <img src="/assets/img/maps/map_nivesenland.jpg" alt="Map of the western Nivesenland including the Gulf of Riva" loading="lazy">
  <figcaption><strong>Das westliche Nivesenland</strong> — the Gulf of Riva, the Kvill and the city in the
  lower left.</figcaption>
</figure>
<figure>
  <img src="/assets/img/maps/map_thorwal.jpg" alt="Map of Thorwal and neighbouring regions" loading="lazy">
  <figcaption><strong>Thorwal und die angrenzenden Gebiete</strong>.</figcaption>
</figure>
<figure>
  <img src="/assets/img/maps/map_third.jpg" alt="Third regional map from the NLT map pack" loading="lazy">
  <figcaption>The third plate of the pack.</figcaption>
</figure>

<h2 id="missing">What is still missing</h2>
<ul>
  <li><strong>Revealed automap</strong> (fog of war): the exploration grid lives in the save file
  (<code>fid+6 | 0x40000000</code>); drawing it would need the save format.</li>
  <li><strong>Remaining names</strong>: MA3-MA5, NA1-NA2, MH.</li>
</ul>
<p class="muted small">No fan-made map is used here. If a floor plan appears, it is either the game's own
data or a traced capture.</p>
`,
  },
];
