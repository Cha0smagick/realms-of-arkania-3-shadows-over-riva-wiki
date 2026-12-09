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

const VERD = { identica: "identical", parecida: "similar", distinta: "different", "sin-funcion": "no function" };
const fixRows = d.fix_verdicts
  .map(
    (f) => `<tr>
<td><code>${f.id}</code></td>
<td class="small">${esc(f.mod)}</td>
<td class="muted small">${f.func ? "<code>" + f.func.toString(16) + "</code>" : "—"}</td>
<td class="${f.v_en === "identica" ? "ok" : f.v_en === "distinta" ? "bad" : ""}">${VERD[f.v_en] || f.v_en}${
      typeof f.en === "number" ? ` <span class="muted small">${f.en.toFixed(2)}</span>` : ""
    }</td>
<td class="${f.v_es === "identica" ? "ok" : f.v_es === "distinta" ? "bad" : ""}">${VERD[f.v_es] || f.v_es}${
      typeof f.es === "number" ? ` <span class="muted small">${f.es.toFixed(2)}</span>` : ""
    }</td>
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

<h2 id="functions">By function, instruction by instruction</h2>
<p>Byte comparison punishes embedded addresses, so the ${d.functions.n.toLocaleString("en-US")} functions of the
reconstructed German source were compared again by <strong>disassembling both sides and dropping every
immediate value</strong>: what must match is the sequence of instructions and their operand shapes, not the
addresses inside them. That is the right test for "is this the same code".</p>
<table>
<tr><th>Verdict</th><th>English</th><th>Spanish</th></tr>
<tr><td>Identical instruction sequence</td>
<td><strong>${d.functions.en.identica.toLocaleString("en-US")}</strong> (${pct(d.functions.en.identica, d.functions.n)}%)</td>
<td><strong>${d.functions.es.identica.toLocaleString("en-US")}</strong> (${pct(d.functions.es.identica, d.functions.n)}%)</td></tr>
<tr><td>Similar (a few instructions differ)</td><td>${d.functions.en.parecida} (${pct(d.functions.en.parecida, d.functions.n)}%)</td><td>${d.functions.es.parecida} (${pct(d.functions.es.parecida, d.functions.n)}%)</td></tr>
<tr><td>Different</td><td>${d.functions.en.distinta} (${pct(d.functions.en.distinta, d.functions.n)}%)</td><td>${d.functions.es.distinta} (${pct(d.functions.es.distinta, d.functions.n)}%)</td></tr>
</table>
<p>So the English build is the same program: <strong>96.9% of its functions execute the identical instruction
sequence</strong>. The Spanish build is the same engine too (93.6%), but it was rebuilt with more changes —
<code>tdmkey_t1</code>, <code>hyperhlp_t1</code>, <code>lang_fin</code>, <code>lang_swe_rand910a</code> and
<code>mine1_t1</code> carry the bulk of them.</p>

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
<p><strong>Yes, in both versions — with one caveat.</strong> Each fix names the function it repairs, and that
function was compared by instruction sequence in the other two builds:</p>
<table>
<tr><th>Verdict for the 52 fixes</th><th>English</th><th>Spanish</th></tr>
<tr><td>Identical instruction sequence — bug present, fix applies</td><td><strong>51</strong></td><td><strong>48</strong></td></tr>
<tr><td>Similar — check by hand</td><td>1</td><td>2</td></tr>
<tr><td>Different — re-derive the fix</td><td>0</td><td>2</td></tr>
</table>
<p>The caveat is mechanical, not logical: <em>the same bug is there and the same repair is valid, but the
German patch cannot be copied byte for byte</em>. It writes at absolute offsets which differ in the other
builds, so each fix has to be re-based on the function's address there. What the table rules out is the
expensive case — a bug that simply does not exist because the other build wrote different code.</p>

<p>For the record, the same question asked at the byte level: each patch was decomposed into the exact ranges
it rewrites, and each range was located in the other two builds.</p>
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
(<code>R_FIX.H</code>). The verdict is the instruction-sequence comparison of that function in each build;
the number is its score. <strong>Identical</strong> means the bug is there and the fix's logic applies.</p>
<div style="overflow-x:auto">
<table>
<tr><th>Fix</th><th>Module</th><th>Function (DE)</th><th>English</th><th>Spanish</th></tr>
${fixRows}
</table>
</div>

<h2 id="limits">What this does not say</h2>
<ul>
  <li>It does not give you a ready patch for the English or Spanish build. Each fix must be re-based: the
  code is there, its addresses are not.</li>
  <li>Instruction identity cannot see a fix that has to change a <em>data</em> table rather than code.</li>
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
