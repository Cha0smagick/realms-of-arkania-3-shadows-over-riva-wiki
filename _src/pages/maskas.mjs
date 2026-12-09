import { readFileSync } from "node:fs";

const masks = JSON.parse(readFileSync(new URL("../data/mascaras.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const cards = masks
  .map(
    (m) => `<a class="card" href="/assets/img/masks/${m.name.toLowerCase().replace("_mask", "")}_mask.png">
<img src="/assets/img/masks/${m.name.toLowerCase().replace("_mask", "")}_mask.png" alt="${esc(m.name)}" loading="lazy"
     style="width:100%;image-rendering:pixelated;background:#120a0b;border:1px solid rgba(201,162,74,.25)">
<h3>${esc(m.name.replace("_MASK", ""))}</h3><p>${m.w}×${m.h} cells</p></a>`
  )
  .join("\n");

const rows = masks
  .map(
    (m) => `<tr><td><code>${esc(m.name)}</code></td><td>${m.w}</td><td>${m.h}</td>
<td>${m.used}</td><td class="muted small">${[0, 1, 2, 3].map((v) => m.counts[v]).join(" · ")}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/maskas",
    section: "maps",
    title: "Terrain masks (.MST)",
    tagline: "The engine's own 424×424 grid of Riva, two bits per cell — the plan behind the automap.",
    description:
      "MST terrain masks of Shadows over Riva: format decoded (header, 2 bits per cell, row padding), all 27 maps rendered, and what remains unknown.",
    keywords: ["mst", "mascara", "terreno", "colision", "automapa", "formato"],
    body: `
<p class="lead">The automap is not only an image: every map carries a <code>.MST</code> grid where each cell
covers 3×3 map pixels. Riva's is <strong>424×424</strong> — exactly a third of the 1272-pixel map.</p>

<h2 id="format">The format</h2>
<pre><code>0x00  "MST "
0x04  u16  version   0
0x06  u16  flags     1
0x08  u16  width     cells
0x0A  u16  height    cells
0x0C  u32  data size
0x10  rows: height × ceil(width / 4) bytes, <strong>2 bits per cell</strong>, low bits first

    byte = (c0) | (c1 &lt;&lt; 2) | (c2 &lt;&lt; 4) | (c3 &lt;&lt; 6)</code></pre>
<p>The row length is <code>ceil(width / 4)</code>, not <code>width × height / 4</code>: rows are padded to a
whole byte. That distinction is what makes all 27 files fit exactly — the naive formula fails on 17 of them.</p>

<h2 id="values">What the four values mean</h2>
<p><strong>Not established.</strong> Each cell holds 0–3, and in practice three of the four appear. I checked
the grid against the rendered map: value 1 lands on built ground 95% of the time, value 2 splits 54% water and
44% structure, value 3 is mostly terrain. That is consistent with a passability map, but it does not prove
which code is "blocked", "street" or "water" — so no legend is published.</p>

<h2 id="gallery">All 27 masks</h2>
<div class="grid">
${cards}
</div>

<h2 id="table">Numbers</h2>
<table>
<tr><th>Mask</th><th>W</th><th>H</th><th>Codes used</th><th>Cells per code (0 · 1 · 2 · 3)</th></tr>
${rows}
</table>

<h2 id="other">The companions</h2>
<ul>
  <li><code>.MSK</code> — 16 bytes in all 27 cases: the magic <code>"MSK "</code> and zeros. No payload.</li>
  <li><code>.ANN</code> — 18 bytes: <code>"ANNO"</code> plus three 32-bit values (12, 18, 18 in Riva's).
  Looks like an annotation count, not a map.</li>
  <li><code>.APA</code> — 20 files of 38–254 bytes, still unread.</li>
</ul>

<p class="small"><a href="/maps/">← maps</a> · <a href="/ciudad/">Riva directory</a></p>
`,
  },
];
