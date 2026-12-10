import { readFileSync } from "node:fs";

const clases = JSON.parse(readFileSync(new URL("../data/clases.json", import.meta.url), "utf8"));
const anim = JSON.parse(readFileSync(new URL("../data/anim.json", import.meta.url), "utf8"));

// primera secuencia animada de cada fichero (la 0 puede ser un pose fijo sin GIF)
const firstGif = {};
for (const a of anim) {
  const k = a.file.replace(".ACE", "").toLowerCase();
  if (!(k in firstGif) || a.seq < firstGif[k]) firstGif[k] = a.seq;
}
const gifOf = (stem) =>
  stem in firstGif ? `/assets/img/anim/${stem}_s${String(firstGif[stem]).padStart(2, "0")}.gif` : null;

// todas las secuencias de un fichero, en orden
const seqsOf = (stem) =>
  anim.filter((a) => a.file.replace(".ACE", "").toLowerCase() === stem).sort((a, b) => a.seq - b.seq);

const poseStrip = (stem, max = 8) => {
  const list = seqsOf(stem);
  const shown = list.slice(0, max);
  return `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start">
${shown
  .map((a) => {
    const src = `/assets/img/anim/${stem}_s${String(a.seq).padStart(2, "0")}.gif`;
    return `<figure style="margin:0;text-align:center">
<a href="${src}" title="Open this GIF"><img src="${src}" alt="sequence ${a.seq}" loading="lazy"
  style="image-rendering:pixelated;background:#120a0b;border:1px solid rgba(201,162,74,.25)"></a>
<figcaption class="small muted">seq ${a.seq}${a.frames ? ` · ${a.frames} f` : ""}</figcaption></figure>`;
  })
  .join("\n")}
</div>
<p class="small muted">${shown.length} of ${list.length} sequences, in file order. Each is a different pose.</p>`;
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const pages = clases.map((c) => ({
  path: `/clases/${slug(c.de_m)}`,
  section: "personajes",
  title: `${c.de_m} / ${c.es_m}`,
  tagline: `Combat sprite set of the ${c.de_m} class, male and female.`,
  description: `${c.es_m} (${c.de_m}) in Shadows over Riva: the class's combat animations, male and female, extracted from ${c.ace}.ACE.`,
  keywords: ["clase", "class", c.de_m, c.es_m, "sprite", "ace"],
  body: `
<p class="lead">The game gives every class its own combat sprite set per sex. This one lives in
<code>M_${c.ace}.ACE</code> and <code>W_${c.ace}.ACE</code>, and both are already decoded frame by frame.</p>

<table>
<tr><th></th><th>German</th><th>Spanish</th></tr>
<tr><td>Male</td><td><strong>${esc(c.de_m)}</strong></td><td>${esc(c.es_m)}</td></tr>
<tr><td>Female</td><td><strong>${esc(c.de_f)}</strong></td><td>${esc(c.es_f)}</td></tr>
<tr><td>Files</td><td colspan="2"><code>M_${c.ace}.ACE</code> · <code>W_${c.ace}.ACE</code></td></tr>
</table>

${c.ace === "ELF" ? `<div class="note">The three elven peoples (<em>Auelf, Firnelf, Waldelf</em>) share the same
sprite set: there is no separate <code>M_AUELF.ACE</code>. Only the class list distinguishes them.</div>` : ""}

<h2 id="male">Male</h2>
<figure><a href="/assets/img/ace/m_${c.ace.toLowerCase()}.png">
  <img src="/assets/img/ace/m_${c.ace.toLowerCase()}.png" alt="${esc(c.de_m)} combat frames" loading="lazy"></a>
  <figcaption>Sprite sheet (static), first frame of every sequence in <code>M_${c.ace}.ACE</code>. Click to open full size.</figcaption>
</figure>

<h2 id="anim">Animation</h2>
<p>Every sequence of the file is an animated GIF: the same figures moving, one pose per sequence.
Each file has dozens — ${seqsOf("m_" + c.ace.toLowerCase()).length} for the male set here.</p>

<h3 id="male-anim">Male — every pose</h3>
${poseStrip("m_" + c.ace.toLowerCase(), 8)}
<p class="small"><a href="/animaciones/m_${c.ace.toLowerCase()}/">all ${seqsOf("m_" + c.ace.toLowerCase()).length} sequences, moving</a></p>

<h3 id="female-anim">Female — every pose</h3>
${poseStrip("w_" + c.ace.toLowerCase(), 8)}
<p class="small"><a href="/animaciones/w_${c.ace.toLowerCase()}/">all ${seqsOf("w_" + c.ace.toLowerCase()).length} sequences, moving</a></p>

<h2 id="female">Female</h2>
<figure><a href="/assets/img/ace/w_${c.ace.toLowerCase()}.png">
  <img src="/assets/img/ace/w_${c.ace.toLowerCase()}.png" alt="${esc(c.de_f)} combat frames" loading="lazy"></a>
  <figcaption>Sprite sheet (static), first frame of every sequence in <code>W_${c.ace}.ACE</code>. Click to open full size.</figcaption>
</figure>

<p class="muted small">Every individual frame is in the <a href="/ace/">animation archive</a> (16,610 PNG).</p>
<p class="small"><a href="/clases/">← all classes</a></p>
`,
}));

const cards = clases
  .map(
    (c) => `<a class="card" href="/clases/${slug(c.de_m)}/">
<img src="${gifOf("m_" + c.ace.toLowerCase()) || "/assets/img/ace/m_" + c.ace.toLowerCase() + ".png"}" alt="${esc(c.de_m)}" loading="lazy"
     style="width:100%;height:auto;background:#120a0b;border:1px solid rgba(201,162,74,.25)">
<h3>${esc(c.de_m)}</h3><p>${esc(c.es_m)}</p></a>`
  )
  .join("\n");

pages.unshift({
  path: "/clases",
  section: "personajes",
  title: "Classes",
  tagline: "Ten classes, each with its own combat sprite set per sex, taken from the game's animation files.",
  description:
    "Character classes of Shadows over Riva with their combat animations: ten classes, male and female sprite sets from the ACE files.",
  keywords: ["clases", "classes", "personajes", "krieger", "magier", "sprite"],
  body: `
<p class="lead">The game ships <strong>ten classes</strong>, each with a separate male and female combat sprite
set. The names come from the class list in each release's <code>RIVA.ALF</code>; the animations from the
<code>M_*</code> / <code>W_*</code> ACE files.</p>
<div class="grid">
${cards}
</div>
<p class="small"><a href="/personajes/">← characters</a> · <a href="/ace/">all animations</a></p>
`,
});

export default pages;
