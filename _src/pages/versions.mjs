import { readFileSync } from "node:fs";

const d = JSON.parse(readFileSync(new URL("../data/versiones.json", import.meta.url), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hex = (n) => "0x" + n.toString(16);
const pct = (a, b) => ((100 * a) / b).toFixed(1);

const buildRows = d.builds
  .map(
    (b) => `<tr>
<td><strong>${b.lang}</strong></td>
<td><code>${b.size.toLocaleString("en-US")}</code></td>
<td class="muted small"><code>${b.md5.slice(0, 16)}…</code></td>
<td>${b.pages}</td>
<td><code>${hex(b.entry)}</code></td>
</tr>`
  )
  .join("\n");

const fixed = (key) => {
  const x = d.fixsites[key];
  return `<tr><td><code>${key.replace(".ndp", "")}</code></td><td>${x.n}</td>
<td>${x.en} <span class="muted">(${pct(x.en, x.n)}%)</span></td>
<td>${x.es} <span class="muted">(${pct(x.es, x.n)}%)</span></td></tr>`;
};

const hot = (list) =>
  list
    .map(
      (h) => `<tr><td><code>${esc(h.unit)}</code></td><td><code>${hex(h.lin)}</code></td>
<td>${h.len} B</td><td>${h.pct}%</td></tr>`
    )
    .join("\n");

const fixRows = d.fixes
  .map(
    (f) => `<tr>
<td><code>${f.id}</code></td>
<td class="small">${esc(f.mod)}</td>
<td class="muted small">${f.funcs.map((x) => `<code>${x}</code>`).join(" ")}</td>
<td>${f.en}</td>
<td>${f.es}</td>
</tr>`
  )
  .join("\n");

export default [
  {
    path: "/versions",
    section: "fixes",
    title: "The three builds",
    tagline:
      "German 1.12, English 1.01 and Spanish 1997 compared byte by byte: shared runtime, 90% and 76% identical code, and which bug fixes are portable.",
    description:
      "Byte-level comparison of the German, English and Spanish builds of Shadows over Riva: LE headers, shared DOS/4GW runtime, code similarity, divergence hotspots and whether each known bug fix exists in the other two versions.",
    keywords: ["versions", "german", "english", "spanish", "builds", "comparison", "reverse engineering"],
    body: `
<p class="lead">Three IBM PC builds of the game exist, and they are not the same program with different
texts. This page compares them at the byte level: what is shared, what diverges, and which of the
52 known bugs can be fixed in each version.</p>

<h2 id="builds">The builds</h2>
<table>
<tr><th>Build</th><th>Size</th><th>MD5</th><th>LE pages</th><th>Code entry</th></tr>
${buildRows}
</table>
<table>
<tr><th>Build</th><th>Version field (<code>Master</code>)</th><th>Source tree in the data segment</th></tr>
<tr><td>German</td><td><code>V1.12</code></td><td><code>p:\\riva\\source\\cpp\\</code> (284 paths)</td></tr>
<tr><td>English</td><td><code>V1.01</code></td><td><code>p:\\riva\\source\\cpp\\</code> (281 paths)</td></tr>
<tr><td>Spanish</td><td class="muted">absent</td><td><code>\\source\\cpp\\ACE.CPP</code> — different tree, 287 paths</td></tr>
</table>
<p class="small muted">The <code>V0.01</code> present in all three is the save-game format version, and the
<code>$Id: … 1.12 1995/…</code> lines belong to a bundled third-party library, not to the game.</p>

<p>Two facts follow from those strings and are not interpretation:</p>
<ul>
  <li>The German and English builds were compiled on the <strong>same machine</strong>: their data segments
  carry the same absolute source paths.</li>
  <li>The Spanish build was compiled from a <strong>different tree</strong>, with upper-case file names and no
  drive letter, and it carries no version string. Its file date is 1997-08-19, three and a half months after
  the German 1.12 (1997-05-05). It is not a translation of 1.12; it is an independent later build.</li>
</ul>

<h2 id="shared">What is literally shared</h2>
<table>
<tr><th>Region</th><th>Bytes</th><th>DE / EN / ES</th></tr>
<tr><td>DOS/4GW Professional 2.00 extender</td><td><code>0x00000–0x38D64</code> (232,804)</td><td><strong>identical in all three</strong></td></tr>
<tr><td>Inner linker stub</td><td><code>0x38D64–0x3B9F4</code> (11,408)</td><td><strong>identical in all three</strong></td></tr>
<tr><td>LE header offset</td><td><code>0x3B9F4</code></td><td>same in all three</td></tr>
<tr><td>Page size / object count</td><td>4,096 / 2</td><td>same in all three (code + data)</td></tr>
</table>

<h2 id="code">How much code is the same</h2>
<p>The code segment of each build was aligned to the German one by content anchors — 32-byte windows taken
every 512 bytes that occur exactly once in the other file — and then compared byte by byte inside each
anchor interval, where the file-to-file offset is constant.</p>
<table>
<tr><th>Pair</th><th>Code bytes compared</th><th>Byte-identical</th></tr>
<tr><td>German 1.12 → English 1.01</td><td>${d.aligned.en[1].toLocaleString("en-US")}</td><td><strong>${pct(d.aligned.en[0], d.aligned.en[1])}%</strong></td></tr>
<tr><td>German 1.12 → Spanish 1997</td><td>${d.aligned.es[1].toLocaleString("en-US")}</td><td><strong>${pct(d.aligned.es[0], d.aligned.es[1])}%</strong></td></tr>
<tr><td>Data segment, German → English</td><td class="muted">115,355 B</td><td>54.2%</td></tr>
<tr><td>Data segment, German → Spanish</td><td class="muted">116,199 B</td><td>39.1%</td></tr>
</table>
<p class="small muted">These are lower bounds on source identity, not upper bounds on divergence: every
absolute address inside a machine instruction differs when the code moves, and the aligner treats the bytes
after such a reference as different. A build that is the same source at a different load address does not
score 100%.</p>

<h2 id="hotspots">Where they actually diverge</h2>
<p>Anchor intervals of at least 1 KB whose bytes differ the most. The names are the modules of the
reconstructed German source at those addresses.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
<div>
<p class="kicker">German vs English</p>
<table><tr><th>Module</th><th>Address</th><th>Size</th><th>Same</th></tr>
${hot(d.hotspots.en)}
</table>
</div>
<div>
<p class="kicker">German vs Spanish</p>
<table><tr><th>Module</th><th>Address</th><th>Size</th><th>Same</th></tr>
${hot(d.hotspots.es)}
</table>
</div>
</div>
<p>The list is the expected shape: <code>lang_fin</code>, <code>lang_swe_rand910a</code>, <code>textstub</code>,
<code>diary2</code>, <code>hyperhlp_t1</code>, <code>itemdist_t1</code> — the text, diary, help and item-name
modules. The Spanish build diverges far more widely, down into <code>fight_t2</code> and the
<code>gz_*</code> UI modules, which matches its different source tree.</p>

<h2 id="fixes">Are the German bug fixes portable?</h2>
<p>Each of the 52 fixes was compiled into a patched German binary, and the patch was decomposed into the
exact byte ranges it rewrites. Each range was then looked up in the other two builds at the aligned position.</p>
<table>
<tr><th>Patch</th><th>Change sites</th><th>Identical in English</th><th>Identical in Spanish</th></tr>
${fixed("RIVA_FIX_WICHTIG.ndp")}
${fixed("RIVA_FIX_ALLES.ndp")}
</table>
<p><strong>Read it as: the bytes the German fix rewrites are still there, unchanged, in the other build.</strong>
Where they are identical, the fix is directly portable — it patches code that exists. Where they are not,
the other build already compiled that code differently, and the fix has to be re-derived rather than copied.
That second group is the actual work, and it is what <code>/fixes/en</code> and <code>/fixes/es</code> will
list once each site is resolved by hand.</p>

<h2 id="table">The 52 fixes, with their functions</h2>
<p>Fix identifiers, module and function addresses come from the reconstructed source's fix switches
(<code>R_FIX.H</code>). The two right-hand columns are the percentage of the first 128 bytes of the named
function that is byte-identical in each build after alignment. <strong>They are a locator, not a verdict</strong>:
a function full of absolute references scores 85%, so only the low scores are informative.</p>
<div style="overflow-x:auto">
<table>
<tr><th>Fix</th><th>Module</th><th>Function (DE)</th><th>EN</th><th>ES</th></tr>
${fixRows}
</table>
</div>

<h2 id="limits">What this does not say</h2>
<ul>
  <li>It does not say which of the 52 fixes are <em>absent</em> from the English or Spanish build. That needs a
  function-level diff, not an aligned byte window. Tracked in the plan as the next step of M13.9.</li>
  <li>It does not compare the data tables inside <code>RIVA.ALF</code> across versions. The ALF is a separate
  container and its text is compressed.</li>
  <li>The alignment fails inside regions rewritten wholesale — the language modules. There the numbers are
  "different", which is the honest answer, not a bug.</li>
</ul>

<p class="small"><a href="/fixes/">← fixes</a> · <a href="/tecnico/">technical notes</a> ·
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/docs/cross-version.md">method and raw tables</a></p>
`,
  },
];
