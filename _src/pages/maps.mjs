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

const dots = lugares
  .map((l) => {
    const x = sx(l.x).toFixed(1), y = sy(l.y).toFixed(1);
    return `<circle cx="${x}" cy="${y}" r="3.2" fill="#e8c877"/>
  <text x="${(+x + 6).toFixed(1)}" y="${(+y + 4).toFixed(1)}" font-size="9" fill="#c9a24a">${l.n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`;
  })
  .join("\n  ");

const svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic map of Riva from engine coordinates">
  <rect width="${W}" height="${H}" fill="#120a0b"/>
  <rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="none" stroke="#8a6d2c" stroke-width="1"/>
  <text x="24" y="30" font-size="14" fill="#e8c877">Riva — schematic from the engine's own coordinates (${lugares.length} places)</text>
  ${dots}
</svg>`;

export default [
  {
    path: "/maps",
    section: "maps",
    title: "Maps",
    tagline: "The shipped regional maps, and a schematic of Riva built from the engine's coordinates.",
    description: "Maps for Shadows over Riva: official NLT regional maps (Gulf of Riva, Thorwal) and a schematic city map generated from the game's own coordinates.",
    keywords: ["maps", "map", "Riva", "Nivesenland", "Thorwal", "coordinates", "schematic"],
    body: `
<p class="lead">Two kinds of map here, and it matters which is which: the regional maps are the ones
shipped with the game; the city schematic is generated from the engine's coordinate table.</p>

<h2 id="riva">Riva, schematic from the data</h2>
<p>Every dot is one of the ${lugares.length} establishments in <code>RIVA.ALF</code>, placed with the
coordinates the automap uses. It is a relative diagram, not the game's artwork: distances are proportional,
orientation is preserved, and nothing is invented.</p>
<figure>
  <div style="background:#120a0b;border:1px solid rgba(201,162,74,.3);padding:6px">${svg}</div>
  <figcaption>Generated from the 32-entry location table. Labels are the Spanish in-game names.</figcaption>
</figure>
<p class="muted small">The full directory with each coordinate is in <a href="/ciudad/">Riva</a>.</p>

<h2 id="regional">Official regional maps</h2>
<p>These come from the NLT map pack bundled with the digital edition
(<code>DOKUMENTE/NLT_karten.pdf</code>), extracted at full resolution.</p>

<figure>
  <img src="/assets/img/maps/map_nivesenland.jpg" alt="Map of the western Nivesenland including the Gulf of Riva" loading="lazy">
  <figcaption><strong>Das westliche Nivesenland</strong> — the Gulf of Riva, the Kvill and the city of Riva in
  the lower left. This is the region the game plays in.</figcaption>
</figure>

<figure>
  <img src="/assets/img/maps/map_thorwal.jpg" alt="Map of Thorwal and neighbouring regions" loading="lazy">
  <figcaption><strong>Thorwal und die angrenzenden Gebiete</strong> — the wider north: Hjaldings, the Gulf of
  Prem and the Sea of Seven Winds.</figcaption>
</figure>

<figure>
  <img src="/assets/img/maps/map_third.jpg" alt="Third regional map from the NLT map pack" loading="lazy">
  <figcaption>The third plate of the pack.</figcaption>
</figure>

<h2 id="ingame">Real in-game maps (27)</h2>
<p>These are the game's own pixel maps, decoded from the <code>*_MAP.AIF</code> resources. The engine
draws the automap from them: a full pixel map (<code>fid+0</code>), a reduced overview
(<code>fid+1</code>) and a terrain grid where one cell equals 3×3 map pixels (<code>fid+2</code>), as
described in the reconstructed <code>amap.cpp</code>. Nothing here is redrawn by hand.</p>
<div class="gallery">
${[
  ["ri", "Riva (city)", "RI — the harbour city, walls, streets and water"],
  ["zw1", "Dwarven mines I", "ZW1 — mine galleries"],
  ["zw2", "Dwarven mines II", "ZW2 — deeper galleries"],
  ["zw3", "Dwarven mines III", "ZW3 — lower level"],
  ["ka1", "Sewers I", "KA1 — city sewers"],
  ["ka2", "Sewers II", "KA2"],
  ["ka3", "Sewers III", "KA3"],
  ["ma1", "Mage tower I", "MA1 — the island tower"],
  ["ma2", "Mage tower II", "MA2"],
  ["ma3", "Mage tower III", "MA3"],
  ["ma4", "Mage tower IV", "MA4"],
  ["ma5", "Mage tower V", "MA5"],
  ["sc1", "Castle I", "SC1"],
  ["sc2", "Castle II", "SC2"],
  ["sc3", "Castle III", "SC3"],
  ["na1", "NA1", "internal name; location unconfirmed"],
  ["na2", "NA2", "internal name; location unconfirmed"],
  ["fe", "FE", "internal name; location unconfirmed"],
  ["ab1", "AB1", "internal name; location unconfirmed"],
  ["ab2", "AB2", "internal name; location unconfirmed"],
  ["ab3", "AB3", "internal name; location unconfirmed"],
  ["fi1", "FI1", "internal name; location unconfirmed"],
  ["fi2", "FI2", "internal name; location unconfirmed"],
  ["bo1", "BO1", "internal name; location unconfirmed"],
  ["bo2", "BO2", "internal name; location unconfirmed"],
  ["mh", "MH", "internal name; location unconfirmed"],
  ["fix", "FIX", "internal name; location unconfirmed"],
].map(([code, title, note]) => `<figure><a href="/assets/img/maps/ingame_${code}.jpg"><img src="/assets/img/maps/ingame_${code}.jpg" alt="${title} — in-game map" loading="lazy"></a><figcaption><strong>${title}</strong><br><span class="muted small">${note}</span></figcaption></figure>`).join("\n")}
</div>
<p class="muted small">Names: the confident ones come from the file code (RI = Riva, ZW = Zwergenbinge,
KA = Kanalisation, MA = Magierturm, SC = Schloss). The rest keep their internal code rather than an
invented location.</p>

<h2 id="missing">What is still missing</h2>
<ul>
  <li><strong>Dungeon maps.</strong> The engine stores room positions in <code>PPOS.LST</code> files
  (<code>KA1_PPOS.LST</code>, <code>ZW1_PPOS.LST</code>, <code>SC1_PPOS.LST</code>…) with an
  <code>APAP</code> header and 7-byte entries. They encode positions, not geometry: they can seed a diagram,
  not a floor plan.</li>
  <li><strong>The in-game automap</strong> is drawn at runtime from the map data; capturing it needs play.</li>
</ul>
<p class="muted small">Honest note: no fan-made map is used here. If a floor plan appears, it will be either
the game's own data or a traced capture.</p>
`,
  },
];
