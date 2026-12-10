import { readFileSync } from "node:fs";

const walk = JSON.parse(readFileSync(new URL("../data/walk.json", import.meta.url), "utf8"));

const ACTS = [
  ["prologo", "Prologue — arrival"],
  ["acto-1", "Act I — Three threads"],
  ["acto-2", "Act II — The mines"],
  ["acto-3", "Act III — Hoberkians and the tower"],
  ["acto-4", "Act IV — The wreck"],
  ["acto-5", "Act V — Castle and hive"],
];

const byAct = {};
for (const f of walk) (byAct[f.act] = byAct[f.act] || []).push(f);
for (const k in byAct) byAct[k].sort((a, b) => a.secs - b.secs);

const counts = ACTS.map(([k]) => (byAct[k] || []).length);
const total = counts.reduce((s, n) => s + n, 0);

const index = ACTS.map(
  ([k, label], i) =>
    `<a href="#${k}" style="display:inline-block;margin:0 10px 8px 0;padding:4px 9px;border:1px solid var(--gold-dim);border-radius:20px;text-decoration:none">${label} <span class="muted small">${counts[i]}</span></a>`
).join("");

const sections = ACTS.map(([k, label], i) => {
  const list = byAct[k] || [];
  const grid = list
    .map(
      (f) => `<figure class="shot"><a href="/assets/img/walk/${f.file}" title="Open full size">
<img src="/assets/img/walk/${f.file}" alt="${label} — ${f.source} run at ${f.t}" loading="lazy"></a>
<figcaption class="small muted">${f.source} · ${f.t}</figcaption></figure>`
    )
    .join("\n");
  return `<h2 id="${k}">${label} <span class="muted small">${list.length} frames</span></h2>
<div class="shotgrid">
${grid}
</div>`;
}).join("\n\n");

export default [
  {
    path: "/galeria-zonas",
    section: "galeria",
    title: "Every zone, frame by frame",
    tagline: `${total} screenshots of the game, one every 20 seconds of the two recorded runs, grouped by act and stripped of every loading screen.`,
    description:
      "Screenshot gallery of Shadows over Riva by act, captured from two full runs: every zone of the campaign with the time it appears in the recording.",
    keywords: ["capturas", "galeria", "zonas", "screenshots", "walkthrough"],
    body: `
<p class="lead">The walkthrough is a list of things to do. This is what those places look like when someone is actually
doing them: <strong>${total} frames</strong> taken from the two recorded runs, one every twenty seconds, with the
loading screens and black frames dropped.</p>

<p class="small muted">Nothing here is retouched or posed. Each frame carries the run and the minute it comes from, so
any of them can be checked against the video. The acts are cut at the run's own split times, which is why a frame can
sit a minute before or after the exact moment a section describes.</p>

<div style="margin:18px 0 6px">${index}</div>

${sections}

<p class="small"><a href="/walkthrough/">← the walkthrough</a> · <a href="/runs/">the split moments</a> ·
<a href="/maps/">maps</a></p>
`,
  },
];
