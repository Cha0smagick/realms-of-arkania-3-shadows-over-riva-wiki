import { readFileSync } from "node:fs";

const m = JSON.parse(readFileSync(new URL("../data/modulos.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hex = (n) => "0x" + n.toString(16).toUpperCase();
const kb = (n) => (n / 1024).toFixed(1) + " KB";

const pct = (100 * m.covered) / m.total;

// lo que sabemos que vive dentro de cada hueco grande
const KNOWN = [
  [0x1699cc, "the LZ unpacker at 0x169A33, which we read out of the binary to decode the 15,134 compressed frames"],
  [0x15f1b4, "right after the VC unpacker (0x15EC70–0x15F1B4): the .BOB <em>loader</em> that would name its header is what is missing, not the unpacker"],
  [0x149caa, "watchdog and timer helpers, unreconstructed"],
];

const gaps = m.gaps
  .slice(0, 12)
  .map((g) => {
    const note = KNOWN.find(([a]) => g.start <= a && a < g.end);
    return `<tr><td><code>${hex(g.start)}–${hex(g.end)}</code></td><td>${kb(g.size)}</td>
<td class="small muted">${note ? esc(note[1]) : "—"}</td></tr>`;
  })
  .join("\n");

const runs = m.runs
  .slice()
  .sort((a, b) => b.size - a.size)
  .slice(0, 20)
  .map(
    (r) => `<tr><td><code>${hex(r.start)}–${hex(r.end)}</code></td><td>${kb(r.size)}</td>
<td class="small">${r.mods.slice(0, 3).map(esc).join(", ")}${r.mods.length > 3 ? ` +${r.mods.length - 3}` : ""}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/codigo",
    section: "tecnico",
    title: "Code map",
    tagline: `${pct.toFixed(1)}% of the executable's code segment is reconstructed, in ${m.runs.length} contiguous runs — and the gaps are where the hard parts live.`,
    description:
      "Address map of the reconstructed Shadows over Riva source: 508 modules over the 1.6 MB code segment, coverage per run, and the biggest unreconstructed gaps.",
    keywords: ["codigo", "desensamblado", "modulos", "direcciones", "cobertura"],
    body: `
<p class="lead">The reconstructed source names its modules by the address range they occupy, so the whole code
segment can be mapped. <strong>${pct.toFixed(1)}%</strong> of it is accounted for; the rest are gaps.</p>

<table>
<tr><th>Metric</th><th>Value</th></tr>
<tr><td>Code segment (object 1)</td><td><code>0x10000</code>–<code>0x19D630</code> · ${kb(m.total)}</td></tr>
<tr><td>Covered by a named module</td><td><strong>${kb(m.covered)}</strong> (${pct.toFixed(1)}%)</td></tr>
<tr><td>Contiguous runs</td><td>${m.runs.length}</td></tr>
<tr><td>Gaps</td><td>${m.gaps.length}</td></tr>
<tr><td>Modules with an address range</td><td>508</td></tr>
</table>

<h2 id="gaps">The gaps, and what we know lives in them</h2>
<p>The largest uncovered regions are not empty: they are the parts nobody rebuilt, and two of them are exactly
where this wiki had to read the binary by hand.</p>
<table>
<tr><th>Range</th><th>Size</th><th>What we know</th></tr>
${gaps}
</table>

<h2 id="runs">The biggest reconstructed runs</h2>
<table>
<tr><th>Range</th><th>Size</th><th>Modules (first three)</th></tr>
${runs}
</table>

<h2 id="download">The whole thing, disassembled</h2>
<p>Every instruction in the paged image, address by address, plus the index of known function starts:</p>
<p><a class="card" style="display:inline-block" href="/downloads/RoA3-disassembly-547k.zip"><span class="icon">⬇</span>
<h3>RoA3-disassembly-547k.zip</h3><p>547,437 instructions · 29.4 MB of text · plus 6,136 function starts · 3.6 MB</p></a></p>
<pre><code>00010003  90                        nop
00010004  90                        nop
; and RIVA-functions.txt:
00104B0   ace_t1
00104B0   ace_t2a1</code></pre>
<p class="small muted">Generated with Capstone in 32-bit mode; bytes that do not decode are skipped, not
invented. The listing covers the <em>whole paged image</em> (code object + data object), so it also contains
data that the disassembler renders as instructions where it does not align.</p>

<h2 id="why">Why it matters</h2>
<p>Coverage is not a score. It tells you where the reconstruction can be read as C, and where you must fall back
to disassembly: the LZ decompressor, the <code>.BOB</code> loader and the timer helpers all sit in gaps, which is
why they had to be recovered from the executable rather than read from the source.</p>

<p class="small"><a href="/arquitectura/">How to clone it →</a></p>
<p class="small"><a href="/tecnico/">← technical notes</a> · <a href="/versions/">the three builds</a></p>
`,
  },
];
