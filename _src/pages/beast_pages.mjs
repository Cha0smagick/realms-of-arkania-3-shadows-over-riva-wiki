import { readFileSync } from "node:fs";

const nombres = JSON.parse(
  readFileSync(new URL("../data/nombres.json", import.meta.url), "utf8")
);

// Identificación visual verificada sobre la hoja de contactos (ver /bestiario).
const VISTOS = {
  0: "Ogre — bare-chested brute",
  4: "Sabre-toothed tiger",
  5: "Skeleton",
  7: "Mummy",
  8: "Harpy",
  9: "Forest spider",
  16: "Lion",
  22: "Lizard / small dragon",
  23: "Elemental figure",
  30: "Troll",
  33: "Wolf",
  34: "Wolf (second pose)",
  52: "Fire / water spirit",
  55: "Worm (purple)",
  56: "Worm (green)",
  57: "Worm (pale)",
  58: "Worm (red)",
  59: "Praying mantis",
  60: "Praying mantis (variant)",
  61: "Praying mantis (variant)",
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default Array.from({ length: 65 }, (_, i) => {
  const visual = VISTOS[i] || "";
  const probable = nombres[i + 1] || "";
  const nombre = visual ? visual.split(" — ")[0] : probable || `Creature sprite ${i}`;
  return {
    path: `/bestiario/criatura-${String(i).padStart(2, "0")}`,
    section: "bestiario",
    title: `${nombre} (#${i})`,
    tagline: `Combat sprite #${i} from the game's creature atlas.`,
    description: `Creature sprite #${i} in Shadows over Riva: portrait, visual identification and the table-order candidate name.`,
    keywords: ["criatura", "sprite", nombre, probable],
    body: `
<div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap;margin-bottom:18px">
  <img src="/assets/img/game/monpics_${String(i).padStart(3, "0")}.png" alt="Creature sprite ${i}" style="width:256px;height:320px;image-rendering:pixelated;border:1px solid rgba(201,162,74,.35);background:#120a0b">
  <div>
    <p class="kicker">Sprite index</p>
    <p style="font-size:40px;margin:0;color:var(--gold-bright);font-family:'Cinzel',serif">#${i}</p>
    <p class="kicker" style="margin-top:14px">Visual identification</p>
    <p>${visual ? esc(visual) : "not identified by eye"}</p>
    <p class="kicker" style="margin-top:14px">Candidate name (table order)</p>
    <p>${probable ? `<strong>${esc(probable)}</strong> — names[${i + 1}]` : "none"}</p>
  </div>
</div>

<h2 id="nota">How to read this page</h2>
<ul>
  <li><strong>Visual identification</strong> is what the sprite looks like. It is evidence, not a guess from a table.</li>
  <li><strong>Candidate name</strong> is the entry at the same position in <code>MONNAMES.LXT</code>, shifted by one
  because the name table starts with an empty entry. For the first ten sprites the visual check supports the
  shift (ogre, tiger, skeleton, satyr, mummy, harpy, spider); further on the atlas has <em>poses</em> of the
  same creature, so the alignment drifts.</li>
  <li>This page exists per sprite because the sprite is the ground truth. When the name↔sprite byte is found
  in the engine tables, pages will be per creature instead.</li>
</ul>

<p class="small"><a href="/bestiario/">← full atlas</a> · <a href="/art/">extracted art</a></p>
`,
  };
});
