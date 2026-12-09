import { readFileSync } from "node:fs";

const inv = JSON.parse(readFileSync(new URL("../data/inventario.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const kb = (n) => (n < 1024 ? `${n} B` : `${(n / 1024).toFixed(1)} KB`);

const byExt = {};
for (const r of inv) {
  const e = r.ext || "(none)";
  byExt[e] = byExt[e] || { n: 0, bytes: 0 };
  byExt[e].n++;
  byExt[e].bytes += r.size;
}
const extRows = Object.entries(byExt)
  .sort((a, b) => b[1].bytes - a[1].bytes)
  .map(
    ([e, v]) =>
      `<tr><td><code>${esc(e)}</code></td><td>${v.n}</td><td>${(v.bytes / 1048576).toFixed(2)} MB</td></tr>`
  )
  .join("\n");

const total = inv.reduce((s, r) => s + r.size, 0);
const rows = inv
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(
    (r) =>
      `<tr><td><code>${esc(r.name)}</code></td><td class="muted">${esc(r.ext)}</td><td>${kb(r.size)}</td>
<td class="muted small">${esc(r.magic.replace(/[^\x20-\x7e]/g, "·"))}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/inventario",
    section: "tecnico",
    title: "Archive inventory",
    tagline: `All ${inv.length.toLocaleString("en-US")} entries in RIVA.ALF, with size and magic bytes — the complete file list of the game.`,
    description:
      "Complete inventory of Shadows over Riva's RIVA.ALF: 1,304 entries, 21 file types, sizes and header signatures.",
    keywords: ["inventario", "alf", "ficheros", "archivo", "formato"],
    body: `
<p class="lead">Everything the game ships lives in one container. This is the whole table: name, size and the
first bytes of each entry, so the format of any file can be checked against its extension.</p>

<table>
<tr><th>Metric</th><th>Value</th></tr>
<tr><td>Entries</td><td><strong>${inv.length.toLocaleString("en-US")}</strong></td></tr>
<tr><td>Total size</td><td>${(total / 1048576).toFixed(1)} MB</td></tr>
<tr><td>Distinct extensions</td><td>${Object.keys(byExt).length}</td></tr>
</table>

<h2 id="types">By type</h2>
<table>
<tr><th>Extension</th><th>Files</th><th>Size</th></tr>
${extRows}
</table>

<h2 id="all">Every entry</h2>
<p class="small muted">Magic is the first four bytes of the entry, shown as text where printable. A dot means a
non-printable byte.</p>
<div style="overflow-x:auto">
<table>
<tr><th>Name</th><th>Ext</th><th>Size</th><th>Magic</th></tr>
${rows}
</table>
</div>

<p class="small"><a href="/tecnico/">← technical notes</a> · <a href="/codigo/">code map</a> ·
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/docs/formats.md">formats</a></p>
`,
  },
];
