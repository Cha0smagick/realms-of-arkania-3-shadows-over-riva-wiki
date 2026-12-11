import { readFileSync } from "node:fs";

const places = JSON.parse(readFileSync(new URL("../data/runs_places.json", import.meta.url), "utf8"));
const actions = JSON.parse(readFileSync(new URL("../data/runs_actions.json", import.meta.url), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const fig = (f, extra) => `<figure style="margin:0 0 18px;width:320px">
<a href="/assets/img/runs/${f.file}" title="Open full size"><img src="/assets/img/runs/${f.file}"
 alt="${esc(f.label)}" loading="lazy"
 style="width:320px;height:auto;image-rendering:auto;border:1px solid rgba(201,162,74,.3);background:#0d0708"></a>
<figcaption class="small muted" style="margin-top:6px">${esc(f.label)}<br>${extra}</figcaption>
</figure>`;

const grid = (list, extra) =>
  `<div style="display:flex;gap:16px;flex-wrap:wrap">${list.map((f) => fig(f, extra(f))).join("\n")}</div>`;

const placeFig = (f) =>
  grid([f], (p) => `${p.source} run · location title at ${p.ts}${p.link ? ` · <a href="${p.link}">wiki page</a>` : ""}`);

const placesAny = places.filter((p) => p.source === "Any%");
const places100 = places.filter((p) => p.source === "100%");
const actionsAny = actions.filter((a) => a.source === "Any%");
const actions100 = actions.filter((a) => a.source === "100%");

const sorted100 = actions100.slice().sort((a, b) => a.run_time.localeCompare(b.run_time));

const actGrid = (list) => grid(list, (a) => `${a.source} run · split at ${a.run_time}`);

const byPlace = placesAny
  .map(
    (p) =>
      `<tr><td>${esc(p.label.replace(/ \(.*\)$/, ""))}</td><td><code>${p.ts}</code></td>
<td>${p.link ? `<a href="${p.link}">${esc(p.link.replace(/^\//, "").replace(/\/$/, ""))}</a>` : "—"}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/runs",
    section: "galeria",
    title: "Frames from the runs",
    tagline: `${places.length} places and ${actions.length} split moments, captured from the two recorded runs of the game — real footage, not artwork.`,
    description:
      "Screenshots taken from two full recorded runs of Shadows over Riva: every location title and every split moment, with timestamp and source video.",
    keywords: ["frames", "capturas", "speedrun", "imagenes", "lugares", "run"],
    body: `
<p class="lead">These frames come from two runs by <strong>AmenAnthem</strong>: the Any% and the 100% on
speedrun.com. He recorded them, he routed them, and the credit is his. What they give us is a picture of the game
doing things: <strong>${places.length} places</strong> as their names appear on screen, and
<strong>${actions.length} split moments</strong> with the run timer still visible in the corner.</p>

<div class="note"><strong>Credit.</strong> Runs and routes by <a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva" rel="noopener">AmenAnthem</a>.
The recordings are his; the timestamps, crops and captions are ours.</div>

<h2 id="places">Places</h2>
<p>Each frame is the moment the game prints the area name as you walk in, so what you read in the caption is the
game's own text, not a label we invented.</p>

<h3 id="places-any">Any%</h3>
${placesAny.map(placeFig).join("\n")}

<h3 id="places-100">100%</h3>
${places100.map(placeFig).join("\n")}

<h2 id="actions">Split moments</h2>
<p>Splits tend to fire on a loading screen, so the picture is the first second of play after it. You can check any
of them against the timer printed in the image.</p>

<h3 id="actions-any">Any%</h3>
${actGrid(actionsAny)}

<h3 id="actions-100">100%</h3>
${actGrid(sorted100)}

<h2 id="index">Index of places</h2>
<table>
<tr><th>Location title</th><th>In the run</th><th>Wiki page</th></tr>
${byPlace}
</table>

<h2 id="method">How these were taken</h2>
<ul>
  <li><strong>Source:</strong> the two recordings, downloaded once and sampled on this machine.</li>
  <li><strong>Places:</strong> an OCR pass over the video gives the timestamps, so each frame is the moment the
  title was read on screen.</li>
  <li><strong>Splits:</strong> the names and times come from the run's own overlay, read frame by frame. The
  picture follows a few seconds later because the split itself lands on a load.</li>
  <li><strong>No retouching:</strong> the overlay, the keyboard and the party bar are all in the shots because
  they are in the stream.</li>
</ul>
<p class="small muted">Titles and places on this page come from a video. The wiki's own place and item pages come
from <code>RIVA.ALF</code>, and where the two disagree the files win.</p>

<p class="small"><a href="/speedrun/">← speedrun route</a> · <a href="/galeria/">gallery</a> ·
<a href="/maps/">maps</a></p>
`,
  },
];
