import { readFileSync } from "node:fs";

const sonidos = JSON.parse(
  readFileSync(new URL("../data/sonidos.json", import.meta.url), "utf8")
);
const totalMin = sonidos.reduce((a, s) => a + s.s, 0) / 60;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const muestras = ["FSP39", "FX138", "FX008", "FSP12", "FSP59", "FX122"];

const filas = sonidos
  .map((s) => `<tr><td><code>${s.n}</code></td><td class="muted">${s.rate}</td><td>${s.s.toFixed(2)} s</td><td class="muted">${s.kb} KB</td></tr>`)
  .join("\n");

export default [
  {
    path: "/sound",
    section: "sound",
    title: "Sound effects and voices",
    tagline: "All 294 sound files, decoded from the .ASF format and catalogued with durations.",
    description: "Sound catalogue of Shadows over Riva: 294 ASF files decoded to WAV (8-bit PCM, 22,050 Hz) with durations, and the whole set as a download.",
    keywords: ["sound", "audio", "asf", "wav", "voices", "sfx", "catalogue"],
    body: `
<p class="lead">The game stores its audio in its own <code>.ASF</code> container. It is not an image format,
as the name suggests — it is raw 8-bit PCM at 22,050 Hz, and all ${sonidos.length} files are decoded here.</p>

<h2 id="format">The format</h2>
<table>
<tr><th>Offset</th><th>Field</th></tr>
<tr><td>0x00</td><td><code>"ASF "</code></td></tr>
<tr><td>0x08</td><td><code>u16</code> header size — always <strong>20</strong></td></tr>
<tr><td>0x0A</td><td><code>"PITC"</code></td></tr>
<tr><td>0x10</td><td><code>u32</code> sample rate — <strong>22,050 Hz</strong> in every file</td></tr>
<tr><td>0x14</td><td>PCM samples, unsigned 8-bit, mono</td></tr>
</table>
<p>Silence sits at <code>0x80</code>, which is why the payload looks like a grey wash rather than data.</p>

<h2 id="totals">What is inside</h2>
<table>
<tr><th>Metric</th><th>Value</th></tr>
<tr><td>Files</td><td><strong>${sonidos.length}</strong></td></tr>
<tr><td>Total duration</td><td><strong>${totalMin.toFixed(1)} minutes</strong></td></tr>
<tr><td>Format</td><td>WAV, 8-bit unsigned, mono, 22,050 Hz</td></tr>
<tr><td>Longest</td><td>${sonidos[0].n} — ${sonidos[0].s.toFixed(2)} s</td></tr>
</table>

<h2 id="download">Download the whole set</h2>
<p><a class="card" style="display:inline-block" href="/downloads/roa3-sonido-294-wav.zip"><img class="cardicon" src="/assets/img/anim/buettel_s21.gif" alt="" loading="lazy"><h3>roa3-sonido-294-wav.zip</h3><p>294 WAV · 8,8 MB</p></a></p>

<h2 id="samples">Samples</h2>
${muestras
  .map(
    (n) => `<figure><figcaption><code>${n}</code></figcaption><audio controls preload="none" src="/assets/audio/${n}.wav"></audio></figure>`
  )
  .join("\n")}

<h2 id="catalogue">Catalogue (${sonidos.length})</h2>
<table>
<tr><th>File</th><th>Rate</th><th>Duration</th><th>Size</th></tr>
${filas}
</table>

<p class="muted small">Names are the internal file names. No mapping between a file and the scene it plays
in exists yet: that requires the resource table, and is tracked as M13.3-bis in the plan.</p>
`,
  },
];
