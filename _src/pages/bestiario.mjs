import { readFileSync } from "node:fs";

const nombres = JSON.parse(
  readFileSync(new URL("../data/nombres.json", import.meta.url), "utf8")
);

// Etiquetas verificadas a ojo sobre la hoja de contactos de MONPICS (32x40 cada sprite).
const VISTOS = [
  [0, "Ogre", "Bare-chested brute, the classic ogre silhouette."],
  [4, "Sabre-toothed tiger", "Big cat with pronounced fangs."],
  [5, "Skeleton", "Clean bone figure, no flesh."],
  [7, "Mummy", "Bandaged humanoid."],
  [8, "Harpy", "Winged woman, bird legs."],
  [9, "Forest spider", "Small eight-legged sprite."],
  [16, "Lion", "Maned quadruped."],
  [22, "Lizard / small dragon", "Green reptilian quadruped."],
  [23, "Elemental figure", "Humanoid of flame-like colours."],
  [30, "Troll", "Huge hunched humanoid."],
  [33, "Wolf", "Grey quadruped, tail down."],
  [34, "Wolf (second pose)", "Same animal, different stride."],
  [52, "Fire / water spirit", "Glowing blue humanoid silhouette."],
  [55, "Worm (purple)", "Segmented larva, the plot's creature."],
  [56, "Worm (green)", "Segmented larva, second variant."],
  [57, "Worm (pale)", "Segmented larva, pale variant."],
  [58, "Worm (red)", "Segmented larva, red variant."],
  [59, "Praying mantis", "Insect with raptorial forelegs."],
  [60, "Praying mantis (variant)", "Same insect, second pose."],
  [61, "Praying mantis (variant)", "Same insect, third pose."],
];

const atlas = Array.from({ length: 65 }, (_, i) => i);
const corrupt = [63, 64];

const sprite = (i) =>
  `<figure class="mon">
    <img src="/assets/img/game/monpics_${String(i).padStart(3, "0")}.png" alt="Creature sprite ${i}" loading="lazy">
    <figcaption><span class="muted small">#${i}</span></figcaption>
  </figure>`;

const visto = ([i, n, d]) =>
  `<figure class="mon">
    <img src="/assets/img/game/monpics_${String(i).padStart(3, "0")}.png" alt="${n}" loading="lazy">
    <figcaption><strong>${n}</strong><br><span class="muted small">#${i} · ${d}</span></figcaption>
  </figure>`;

export default [
  {
    path: "/bestiario",
    section: "bestiario",
    title: "Bestiary",
    tagline: "Every creature sprite extracted from the game, with an honest account of what can and cannot be named.",
    description: "Bestiary of Shadows over Riva: 65 combat sprites decoded from RIVA.ALF, verified labels, the full 164-name table, and the corrupted sprites.",
    keywords: ["bestiary", "monsters", "creatures", "sprites", "MONPICS", "names", "atlas"],
    body: `
<p class="lead">All 65 creature sprites in this page come from the game's own <code>MONPICS.NVF</code>,
decompressed (PP20) and scaled 4× with nearest-neighbour. No fan art, nothing generated.</p>

<div class="warn"><strong>Correction of an earlier claim.</strong> This page used to pair every sprite with a
creature name by table position. That was wrong, and the mistake is worth documenting: <code>MONPICS</code>
is a <strong>sprite atlas</strong> (with pose and colour variants of the same creature), while
<code>MONNAMES.LXT</code> is a separate list of 164 name entries. The two do not share an index. Labels
below are either <strong>verified by eye</strong> on the sprite or replaced by the sprite number.</div>

<h2 id="verified">Verified sprites</h2>
<p>Identified by looking at them, not by assuming a table. If a silhouette was ambiguous, it is not here.</p>
<div class="bestiario">
${VISTOS.map(visto).join("\n")}
</div>

<h2 id="atlas">Full atlas (65 sprites)</h2>
<p>Everything the game ships, numbered. Several numbers are poses of the same creature: the mantis
appears three times, the worms four, the wolves twice.</p>
<div class="bestiario">
${atlas.map(sprite).join("\n")}
</div>

<h2 id="paginas">Every sprite, one page</h2>
<div class="grid">
${atlas
  .map(
    (i) => `<a class="card" href="/bestiario/criatura-${String(i).padStart(2, "0")}/"><img class="cardicon" src="/assets/img/anim/ghul_s21.gif" alt="" loading="lazy"><h3>Sprite #${i}</h3><p>${VISTOS.some(([k]) => k === i) ? VISTOS.find(([k]) => k === i)[1] : "unidentified"}</p></a>`
  )
  .join("\n")}
</div>

<h2 id="corrupt">The two broken sprites</h2>
<p>Numbers <strong>63</strong> and <strong>64</strong> decode to magenta noise. Two candidate causes, both
checkable:</p>
<ul>
  <li><strong>Decode:</strong> the PP20 block is fine (the stream length matches the image size), so it is
  not a truncated read. It could be an unrecognised sub-format inside the same NVF type.</li>
  <li><strong>Original data:</strong> the game may ship placeholder or damaged frames that are simply never
  shown in normal play.</li>
</ul>
<p>They are shown here as they decode, without retouching, because a wiki that hides its artefacts is
lying by omission.</p>

<h2 id="names">The name table (164 entries)</h2>
<p>These are the creature names the game declares, in the official Spanish localisation. They are listed
without images on purpose: the link between a name and a sprite is a table we have not recovered yet.</p>
<div class="cols2">
<ol>${nombres.map((n) => `<li>${n}</li>`).join("")}</ol>
</div>

<h2 id="method">How this was extracted</h2>
<ol>
  <li><code>RIVA.ALF</code> is an Attic container: file table at <code>0x0A</code>, entries of 28 bytes
      (name, size, offset+0x30).</li>
  <li><code>MONPICS.NVF</code> is an image container, type 2: per-image compressed sizes, one palette,
      blocks compressed with <strong>PP20</strong>.</li>
  <li>The PP20 decompressor is a port of the one used by OpenShadows (OpenMPT-derived).</li>
  <li>Palette entries are 6-bit VGA values: <code>(byte &amp; 0x3F) * 4</code>.</li>
</ol>
<p class="muted small">Tools: <code>tools/ndp.py</code>, <code>tools/scan_sites.py</code> and the extraction
scripts documented in <a href="/fuentes/">Sources</a>.</p>

<h2 id="next">Next step for this page</h2>
<p>The correct join is almost certainly one byte per creature in the fight/monster tables. When it is
found, the atlas collapses into a proper bestiary with one entry per creature, poses included. Until then,
this page says what it knows.</p>
`,
  },
];
