import { readFileSync } from "node:fs";

const places = JSON.parse(readFileSync(new URL("../data/lugares_slugs.json", import.meta.url), "utf8"));
const esde = JSON.parse(readFileSync(new URL("../data/lugares_es_de.json", import.meta.url), "utf8"));
const npcs = JSON.parse(readFileSync(new URL("../data/npc_names.json", import.meta.url), "utf8"));
const runs = JSON.parse(readFileSync(new URL("../data/runs_places.json", import.meta.url), "utf8"));

// frame de la run para este lugar, si existe (la clave es la ruta de la ficha)
const frameByPath = {};
for (const r of runs) if (r.link) frameByPath[r.link.replace(/\/$/, "")] = r;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// nombre aleman por coordenada
const deByCoord = {};
for (const r of esde) deByCoord[`${r.x},${r.y}`] = r.de;

// indice de PNJ por slug
const npcSet = new Set(npcs.map((n) => slug(typeof n === "string" ? n : n.n || n.name || "")));

const owner = (name) => {
  const m = name.match(/<([^>]+)>/);
  if (!m) return null;
  const parts = m[1].split(/\s+/);
  for (const p of parts) {
    const s = slug(p);
    if (npcSet.has(s)) return { slug: s, label: p };
  }
  return null;
};

export default places.map((p) => {
  const de = deByCoord[`${p.x},${p.y}`] || "";
  const own = owner(p.name);
  const frame = frameByPath[`/ciudad/${p.slug}`] || null;
  return {
    path: `/ciudad/${p.slug}`,
    section: "ciudad",
    title: p.name,
    tagline: `Establishment in Riva at ${p.x}, ${p.y}.`,
    description: `${p.name} in Riva, Shadows over Riva: map position, engine coordinates${de ? ` and German name (${de})` : ""}.`,
    keywords: ["riva", "lugar", p.name, de].filter(Boolean),
    body: `
<p class="lead">One of the 31 places the engine registers for Riva's automap.</p>

<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">
  <figure style="margin:0">
    <img src="/assets/img/places/${p.slug}.jpg" alt="Map around ${esc(p.name)}"
         style="width:440px;max-width:100%;border:1px solid rgba(201,162,74,.35)">
    <figcaption class="small muted">The crosshair is this establishment's engine position.</figcaption>
  </figure>
  <div>
    <table>
    <tr><th>Field</th><th>Value</th></tr>
    <tr><td>Name (Spanish)</td><td><strong>${esc(p.name)}</strong></td></tr>
    ${de ? `<tr><td>Name (German)</td><td>${esc(de)}</td></tr>` : ""}
    <tr><td>Engine coordinates</td><td><code>${p.x}, ${p.y}</code></td></tr>
    <tr><td>Map pixel (1272²)</td><td><code>${Math.floor((p.x + 1700) / 5)}, ${Math.floor((p.y + 2195) / 5)}</code></td></tr>
    <tr><td>Projection</td><td><code>(coordinate − (−1700, −2195)) / 5</code></td></tr>
    </table>
    ${own ? `<p>Owner or keeper: <a href="/npcs/${own.slug}/">${esc(own.label)}</a></p>` : ""}
  </div>
</div>

${frame ? `<h2 id="frame">In the run</h2>
<figure style="margin:0">
  <a href="/assets/img/runs/${frame.file}" title="Open full size"><img src="/assets/img/runs/${frame.file}"
    alt="${esc(frame.label)}" loading="lazy"
    style="width:440px;max-width:100%;border:1px solid rgba(201,162,74,.35)"></a>
  <figcaption class="small muted">${frame.source} run, <code>${frame.ts}</code> — the game's own title for this
  area, captured in play. Source: <a href="/runs/">frames from the runs</a>.</figcaption>
</figure>` : ""}

<p class="small"><a href="/ciudad/">← all places in Riva</a> · <a href="/maps/">maps</a></p>
`,
  };
});
