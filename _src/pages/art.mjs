export default [
  {
    path: "/art",
    section: "art",
    title: "Extracted game art",
    tagline: "Everything decodable from the game files: combat sprites, character heads, scene backdrops and the hint CD artwork.",
    description: "All art extracted from Realms of Arkania 3 files: 65 combat sprites, 48 character heads, 16 scene backdrops and 8 hint-CD artworks, with the extraction method.",
    keywords: ["art", "extraction", "sprites", "heads", "backdrops", "bmp", "ALF", "NVF", "PP20"],
    body: `
<p class="lead">No generated images. Everything here was decoded from the retail files: the ALF archive,
the NVF image containers and the hint CD's bitmaps.</p>

<h2 id="pipeline">The pipeline</h2>
<table>
<tr><th>Step</th><th>What happens</th></tr>
<tr><td><code>RIVA.ALF</code></td><td>Container: 1,304 entries, 28-byte file table (name, size, offset+0x30)</td></tr>
<tr><td>NVF</td><td>Image container. Types 0/1 raw, 2/3 PP20, 4/5 RLE; one palette per file</td></tr>
<tr><td>PP20</td><td>Backwards bit-stream compression; decompressor ported from OpenShadows</td></tr>
<tr><td>Palette</td><td>6-bit VGA entries: <code>(byte &amp; 0x3F) * 4</code></td></tr>
<tr><td>AIF</td><td>Background format: header, palette at the end, PP20 body</td></tr>
<tr><td>BMP</td><td>The hint CD ships plain Windows bitmaps — no decoding needed</td></tr>
</table>

<h2 id="sprites">Combat sprites (65)</h2>
<p>The full creature atlas, numbered. See <a href="/bestiario/">Bestiary</a> for the verified labels and
the two corrupted frames.</p>
<div class="bestiario">
${Array.from({ length: 65 }, (_, i) =>
  `<figure class="mon"><img src="/assets/img/game/monpics_${String(i).padStart(3, "0")}.png" alt="Creature sprite ${i}" loading="lazy"><figcaption><span class="muted small">#${i}</span></figcaption></figure>`
).join("\n")}
</div>

<h2 id="heads">Character heads (48 of 135)</h2>
<p>32×32 portraits from <code>CHEADS.NVF</code>, scaled 3×. A sample: the file contains 135 of them.</p>
<div class="bestiario">
${Array.from({ length: 48 }, (_, i) =>
  `<figure class="mon"><img src="/assets/img/art/head_${String(i).padStart(2, "0")}.png" alt="Character head ${i}" loading="lazy"><figcaption><span class="muted small">head ${i}</span></figcaption></figure>`
).join("\n")}
</div>

<h2 id="scenes">Scene backdrops (16 of 119)</h2>
<p>The game's own environment plates from the <code>.AIF</code> files, at 2× with nearest-neighbour. The
names are the internal file names — no invented locations.</p>
<div class="gallery">
${["ri_bck","zw_back1","zw2_bck","ma_bck1","ma2_bck1","ka1_back","sc1_bck","na1_back","fe_back","ab1_back","playcity","playdung","talkmask","options","id_mask","poolmask"]
  .map((n) => `<figure><img src="/assets/img/art/scene_${n}.jpg" alt="Backdrop ${n}" loading="lazy"><figcaption>${n}</figcaption></figure>`)
  .join("\n")}
</div>

<h2 id="bmp">Hint CD artwork (8)</h2>
<p>These are real bitmaps shipped on the hint CD — the only art in the package that needs no decoder at
all.</p>
<div class="gallery">
${["attic","fanpro","halle","magic","riva01","riva02","tisch","vorgartn"]
  .map((n) => `<figure><img src="/assets/img/art/bmp_${n}.jpg" alt="${n} artwork" loading="lazy"><figcaption>${n.toUpperCase()}.BMP</figcaption></figure>`)
  .join("\n")}
</div>

<h2 id="brand">The official cover</h2>
<p>The game ships its own cover art as <code>game.ico</code> in the installation folder — the GOG release's
icon, 171×241. It is the only official brand art that comes with the files we have, so it is the one used in
the header, unmodified.</p>
<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">
  <figure style="margin:0"><img src="/assets/img/brand/cover.png" alt="Official cover of Realms of Arkania 3" style="height:300px;border:1px solid rgba(201,162,74,.35)"><figcaption class="small muted">cover.png · 171×241</figcaption></figure>
  <figure style="margin:0"><img src="/assets/img/brand/logo.png" alt="Official logo, cropped from the cover" style="height:140px;border:1px solid rgba(201,162,74,.35);background:#120a0b"><figcaption class="small muted">logo.png · top of the cover, used in the header</figcaption></figure>
  <figure style="margin:0"><img src="/assets/img/brand/emblem.png" alt="Emblem cropped from the cover" style="height:140px;border:1px solid rgba(201,162,74,.35)"><figcaption class="small muted">emblem.png · the queen</figcaption></figure>
</div>
<p class="small muted">Artwork © Attic Entertainment Software / the rights holders. Shown for identification and
study, at the size it ships in; not redrawn, upscaled or recoloured.</p>

<h2 id="pending">What is still locked</h2>
<ul>
  <li><strong>Large dialogue portraits:</strong> not in the NVF or AIF sets. They live in the <code>.BOB</code>
  files: the compressor is decoded (the same LZ as <code>.ACE</code>, plus a recovered VC unpacker), but the file
  wrapper that says how many frames there are is not. Reasoning on <a href="/npcs/#porque">the NPC page</a>.</li>
  <li><strong>Animation frames:</strong> they are not missing — the 2,725 animated GIFs are in
  <a href="/ace/">Animations</a>. What the still plates here do not show is motion.</li>
  <li><strong>The 71 remaining heads</strong> and the 103 remaining AIF plates: decoded and on disk, just
  not published yet.</li>
</ul>
<p class="muted small">Extraction scripts and format notes: see <a href="/fuentes/">Sources</a> and
<code>tools/</code> in the repository.</p>
`,
  },
];
