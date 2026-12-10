import { readFileSync } from "node:fs";

const escenas = JSON.parse(
  readFileSync(new URL("../data/dialogos.json", import.meta.url), "utf8")
);
const retratos = JSON.parse(
  readFileSync(new URL("../data/npc_names.json", import.meta.url), "utf8")
);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Un hablante se reconoce como linea corta, 2-3 palabras, en mayuscula inicial y sin '?'
const esNombre = (s) =>
  s.length <= 34 &&
  !/[?¡!]/.test(s) &&
  s.split(/\s+/).length >= 1 &&
  s.split(/\s+/).length <= 4 &&
  /^[A-ZÁÉÍÓÚÑ]/.test(s) &&
  !/^(El|La|Los|Las|Un|Una|Vosotros|Vos|Tú|Tu|Al|En|De|No|Sí|Ah|Oh)\b/.test(s);

const indice = Object.entries(escenas)
  .map(([k, v]) => ({ k, v, hablante: v.find(esNombre) || "—", n: v.length }))
  .sort((a, b) => a.k.localeCompare(b.k));

const totalLineas = indice.reduce((a, x) => a + x.n, 0);

const tablaHab = indice
  .map((x) => `<tr><td><a href="#${x.k}"><code>${x.k}</code></a></td><td>${esc(x.hablante)}</td><td class="muted">${x.n}</td></tr>`)
  .join("\n");

const muestra = indice
  .slice(0, 14)
  .map(
    (x) => `<details id="${x.k}"><summary><strong>${x.k}</strong> — ${esc(x.hablante)} <span class="muted small">(${x.n} líneas)</span></summary>
${x.v.slice(0, 8).map((l) => `<p class="small">${esc(l)}</p>`).join("\n")}</details>`
  )
  .join("\n");

const roster = retratos.map((n) => `<span class="badge">${esc(n)}</span>`).join(" ");

export default [
  {
    path: "/npcs",
    section: "npcs",
    title: "NPCs and dialogue",
    tagline: "The 90 portrait files, the 103 dialogue scenes and who speaks in each — extracted from the game's own data.",
    description: "NPCs of Shadows over Riva: 90 portrait resources, 103 dialogue scenes and 2,257 extracted lines, with the speaker of each scene.",
    keywords: ["npc", "personajes", "dialogos", "conversaciones", "retratos", "xdf", "hablantes"],
    body: `
<p class="lead">Two separate things live in the game files: <strong>90 portrait resources</strong>
(<code>*.BOB</code>) and <strong>103 dialogue scenes</strong> (<code>*.XDF</code>). The text is extracted and
published. The portraits are extracted as files and named, but the <em>container</em> that wraps them is still
unidentified — see below, because it is not the compressor.</p>

<h2 id="numeros">The numbers</h2>
<table>
<tr><th>What</th><th>Count</th><th>State</th></tr>
<tr><td>Portrait resources <code>*.BOB</code></td><td>${retratos.length}</td><td class="warn">Extracted, container unidentified</td></tr>
<tr><td>Dialogue scenes <code>*.XDF</code></td><td>${indice.length}</td><td class="ok">Extracted</td></tr>
<tr><td>Dialogue lines</td><td>${totalLineas}</td><td class="ok">Extracted</td></tr>
</table>

<h2 id="porque">Why the portraits are still not pictures</h2>
<p>Not because of the compression. The decompressor was recovered from the reconstructed source — it is
<code>f_15ed20</code>, a VC unpacker that handles <strong>six layout types (0–5)</strong>, a row-wise RLE with escape
<code>127</code>, and horizontal mirroring. The wall is the <em>wrapper</em>: which four bytes say how many frames
there are, where the frame table starts and how wide a frame is.</p>
<p>What the bytes do say, in every one of the 90 files:</p>
<pre><code>0x00  "BOB" 0x01
0x04  01 02 0a 01
0x08  8 bytes a cero
0x10  u8 0 · u8 N · u8 M · u8 0
0x14  N entradas de 4 bytes: (imagen, duración)</code></pre>
<p>For example <code>ADRAN.BOB</code> carries <code>N = 6</code> steps — <code>(6,1) (5,2) (5,1) (5,3) (5,1)
(5,4)</code> — which reads like an animation script: alternate base image and mouth/eye image, five ticks each. After
that table the payload starts, but no offset in the file matches the unpacker's expected header, and that is exactly
what is missing.</p>
<p>And that is now <strong>proven</strong>, not assumed. The unpacker is ported to
<code>docs/re/bob_dec.py</code> (types 0–5, the 127 RLE, the mirrored modes, the LZ of <code>rlz.py</code>) and was
pointed at every one of the <strong>90</strong> files, at every offset from 0 to 299, requiring a compressed type,
portrait-sized dimensions and the last frame ending exactly at the end of the file — the same test that cracked the
15,134 <code>.ACE</code> frames. Result: <strong>0 headers</strong>. The file on disk is not a VC archive: the loader
transforms it first, and that transformer is the missing piece.</p>

<figure style="margin:16px 0">
  <img src="/assets/img/portraits/dialogo-1020.jpg" alt="A dialogue portrait as the game draws it"
       style="width:304px;max-width:100%;border:1px solid rgba(201,162,74,.35)">
  <figcaption class="small muted">What the missing file looks like when the game draws it: a dialogue portrait, taken
  from the 100% record at <code>10:20</code>. The picture is reproducible — it is on screen in the recording — while the
  container that holds it is not decoded yet.</figcaption>
</figure>

<p>What the loader does, and where: the portrait path calls <code>0x15F130</code> with a buffer that comes from the
global <code>0x1F50C</code>. That buffer is filled by <code>0x14540</code> (called at <code>0x0D2E2D</code>) and freed
at <code>0x0D2B4A</code>, so it is a heap copy, not the file: <code>0x14540</code> reads the resource and converts it.
That conversion is the piece nobody has reconstructed.</p>

<h2 id="roster">Portrait roster (${retratos.length})</h2>
<p>File names as they appear in <code>RIVA.ALF</code>: each is a character with a portrait in the game. The
<code>.BOB</code> files are extracted and named; what is missing is the container header, not the compressor — the
reasoning is in <a href="#porque">the section above</a>.</p>
<div class="tags">${roster}</div>

<h2 id="paginas">Every NPC, one page</h2>
<div class="grid">
${retratos
  .map(
    (n) => `<a class="card" href="/npcs/${n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-")}/"><img class="cardicon" src="/assets/img/anim/mantis_s17.gif" alt="" loading="lazy"><h3>${n.charAt(0) + n.slice(1).toLowerCase()}</h3><p><code>${n}.BOB</code></p></a>`
  )
  .join("\n")}
</div>

<h2 id="heads">Character heads (135, extracted)</h2>
<p>These are the real portraits the game ships for characters: 135 heads from <code>CHEADS.NVF</code>,
32×32, shown at 3× with nearest-neighbour. Each file is numbered exactly as the engine stores it.</p>
<div class="bestiario">
${Array.from({ length: 135 }, (_, i) =>
  `<figure class="mon"><img src="/assets/img/heads/cheads_${String(i).padStart(3, "0")}.png" alt="Character head ${i}" loading="lazy"><figcaption><span class="muted small">${i}</span></figcaption></figure>`
).join("\n")}
</div>
<p class="muted small">The large dialogue portraits are the <code>.BOB</code> files listed above; those remain
locked (see <code>docs/bob-format.md</code>).</p>

<h2 id="hablantes">Who speaks, scene by scene</h2>
<p>The first name-like line of each scene is taken as its speaker. It is a heuristic, and it is right in
the samples checked (Dhana Ghune, Eboreus Arsteener, Elaja Karbeck), but a scene can host several voices.</p>
<table>
<tr><th>Scene</th><th>First speaker</th><th>Lines</th></tr>
${tablaHab}
</table>

<h2 id="muestra">Conversations (sample of 14 scenes)</h2>
${muestra}

<h2 id="completo">Full text</h2>
<p>The complete extraction — all ${totalLineas} lines across ${indice.length} scenes — is published in
<a href="/dialogos/">Dialogue corpus</a>, grouped by scene and collapsible.</p>

<h2 id="metodo">How it was extracted</h2>
<ol>
  <li><code>RIVA.ALF</code> entry table → 103 entries ending in <code>.XDF</code> with the magic
  <code>XDF </code>.</li>
  <li>The file is a node graph; the strings live in the tail. They are read as NUL-terminated runs and
  decoded as <strong>cp850</strong> (which recovers the accents: <em>vosotros</em>, <em>habréis</em>).</li>
  <li>Header binary noise is filtered by requiring at least six letters and a space.</li>
</ol>

<h2 id="pendiente">Still missing</h2>
<ul>
  <li><strong>Portraits</strong>: decoding <code>.BOB</code> needs the LZ in <code>f_147ef0</code>, not present
  in the reconstructed source. Documented in <code>docs/bob-format.md</code>.</li>
  <li><strong>Reactions</strong>: which lines depend on the act, the party or earlier choices is encoded in the
  node graph, not in the strings. Mapping it requires decoding the 16-byte nodes.</li>
  <li><strong>Speaker attribution per line</strong>: only the scene's first voice is identified here.</li>
</ul>
`,
  },
  {
    path: "/dialogos",
    section: "npcs",
    title: "Dialogue corpus",
    tagline: "Every extracted line, scene by scene.",
    description: "Full dialogue corpus extracted from Shadows over Riva: 103 scenes and 2,257 lines from the XDF files.",
    keywords: ["dialogos", "corpus", "texto", "conversaciones", "xdf"],
    body: `
<p class="lead">All ${totalLineas} lines from ${indice.length} scenes, exactly as they are stored in the
game's <code>.XDF</code> files (cp850, accents recovered). Some lines are player options; they appear as
questions.</p>
<p class="muted small">Scenes are named by their internal file name. Order is alphabetical, not story order.</p>
${indice
  .map(
    (x) => `<details><summary><code>${x.k}</code> <span class="muted small">(${x.n} lines)</span></summary>
${x.v.map((l) => `<p class="small">${esc(l)}</p>`).join("\n")}</details>`
  )
  .join("\n")}
`,
  },
];
