import { readFileSync } from "node:fs";

const hechizos = JSON.parse(
  readFileSync(new URL("../data/hechizos.json", import.meta.url), "utf8")
);

const ATTR = {
  VA: "Courage",
  IT: "Intelligence",
  IN: "Intuition",
  CA: "Charisma",
  HA: "Dexterity",
  PO: "Agility",
  FO: "Strength",
};

const TRAD = { M: "Magicians", E: "Elves", H: "Witches", D: "Druids" };

function spellTable(letter) {
  const rows = hechizos
    .filter((h) => h.t === letter)
    .map(
      (h) =>
        `<tr><td>${h.n}</td><td>${h.a
          .map((c) => `<span title="${ATTR[c] || c}">${ATTR[c] || c}</span>`)
          .join(" / ")}</td></tr>`
    )
    .join("\n");
  return `<table><tr><th>Spell</th><th>Test (attributes)</th></tr>${rows}</table>`;
}

export default [
  {
    path: "/personajes",
    section: "personajes",
    title: "Building the party",
    tagline: "Races, professions and points: how to build a party that reaches the end alive.",
    description: "Character creation in Realms of Arkania 3: races, professions, attributes, talents and a recommended party composition.",
    keywords: ["characters", "creation", "races", "professions", "attributes", "talents", "party"],
    body: `
<p class="lead">The game lets you field up to six heroes. There is no single "right" combination, but
there are combinations that suffer and combinations that enjoy themselves. This page is about the
latter.</p>

<h2 id="races">Races</h2>
<table>
<tr><th>Race</th><th>Strengths</th><th>Weaknesses</th><th>Natural role</th></tr>
<tr><td>Humans</td><td>Versatile, no hard penalties, good at social skills</td><td>No standout bonus</td><td>Anything; the party's wildcard</td></tr>
<tr><td>Elves</td><td>Agility, perception, innate magic, bows</td><td>Fragile; elven magic spends AE differently</td><td>Archer, scout, healing</td></tr>
<tr><td>Dwarves</td><td>Resistance, strength, magic resistance, dark vision</td><td>Slow; little magic</td><td>Tank, locksmith, smith</td></tr>
<tr><td>Halflings</td><td>Luck, stealth, manual dexterity</td><td>Low damage, low toughness</td><td>Thief, locksmith, support</td></tr>
</table>
<p class="muted small">The exact cultures and professions depend on the version, but the four races are
always there.</p>

<h2 id="professions">Professions</h2>
<p>A profession sets the starting package of talents and spells. In practice they fall into five roles:</p>
<table>
<tr><th>Role</th><th>Typical professions</th><th>What it brings</th></tr>
<tr><td>Wall</td><td>Warrior, mercenary, dwarven fighter</td><td>Holds the front line and protects the fragile</td></tr>
<tr><td>Damage</td><td>Warrior, barbarian, archer</td><td>Kills fast; fights end sooner</td></tr>
<tr><td>Magic</td><td>Magician, elf, witch, druid</td><td>Control, ranged damage, utilities (light, unlock, detect)</td></tr>
<tr><td>Support</td><td>Healer, blessed, druid</td><td>Heals, poisons, revives, dispels</td></tr>
<tr><td>Skills</td><td>Thief, hunter, bard, acrobat</td><td>Locks, traps, stealth, social, orientation</td></tr>
</table>

<h2 id="party">Suggested party (6 heroes)</h2>
<ol>
  <li><strong>A wall</strong> in heavy armour with a shield. Dwarf or human warrior.</li>
  <li><strong>A second fighter</strong> with a two-hander or a bow.</li>
  <li><strong>A magician</strong>: utilities and damage. Essential for the tower and the sewers.</li>
  <li><strong>A healer</strong>: the game punishes you without one. Elf or blessed.</li>
  <li><strong>A locksmith</strong>: thief or dwarf. Without it you lose doors and chests.</li>
  <li><strong>A wildcard</strong> with charisma and orientation: bard, hunter or elf.</li>
</ol>

<h2 id="attributes">Spending attributes</h2>
<p>Do not raise everything to average. One specialist beats six mediocre heroes. Rule of thumb:</p>
<ul>
  <li>Push to <strong>13–14</strong> the two attributes your specialty uses (Strength and Courage for a
      warrior; Intelligence and Charisma for a magician).</li>
  <li>Leave the rest at <strong>10–11</strong>. An 8 hurts on three-dice tests.</li>
  <li><strong>Agility</strong> and <strong>Dexterity</strong> are the ones that solve the tests that
      actually matter: locks, traps, climbing, swimming.</li>
</ul>

<h2 id="talents">Talents that pay off</h2>
<div class="cols2">
<ul>
  <li>Lockpicking</li>
  <li>Perception / search</li>
  <li>Climbing and swimming</li>
  <li>Orientation</li>
  <li>Healing wounds (and poison)</li>
  <li>Animal handling</li>
  <li>Persuasion / deception</li>
  <li>Herb lore</li>
  <li>Alchemy (if you have a magician)</li>
  <li>Stealth</li>
</ul>
</div>

<h2 id="mistakes">Creation mistakes that hurt</h2>
<ul>
  <li>No locksmith: half the city is closed to you.</li>
  <li>No healing: the first long act ends in a wipe.</li>
  <li>All blades and no blunt weapons: some enemies laugh at edges.</li>
  <li>Nobody with charisma: negotiations and interrogations stall.</li>
</ul>
`,
  },
  {
    path: "/personajes/hechizos",
    section: "personajes",
    title: "Grimoire",
    tagline: "All 84 spells, extracted from the game's own data file, with their attribute tests.",
    description: "Complete spell list for Shadows over Riva, extracted from RIVA.ALF, grouped by magical tradition, with each spell's test attributes.",
    keywords: ["spells", "grimoire", "magic", "AE", "armatrutz", "transversalis", "balsam", "witch", "druid"],
    body: `
<p class="lead">This list is not copied from a manual: it comes from the game's <code>RIVA.ALF</code>,
from the spell table the character-creation screen uses. The names are the official Spanish ones.</p>

<div class="note"><strong>How to read it.</strong> Every spell has three test attributes. The table shows
them as the game names them in Spanish: <strong>Valor</strong> (Courage), <strong>Inteligencia</strong>
(Intelligence), <strong>Intuición</strong> (Intuition), <strong>Carisma</strong> (Charisma),
<strong>Habilidad</strong> (Dexterity), <strong>Porte</strong> (Agility), <strong>Fortaleza</strong>
(Strength). The higher the spell talent, the more points you have to cover failed dice.</div>

<h2 id="mages">Magicians (${hechizos.filter((h) => h.t === "M").length})</h2>
<p>The broadest tradition: damage, control, utilities and the occasional outrage.</p>
${spellTable("M")}

<h2 id="elves">Elves (${hechizos.filter((h) => h.t === "E").length})</h2>
<p>Natural magic: movement, perception, healing and camouflage. Less pyrotechnic, more useful.</p>
${spellTable("E")}

<h2 id="witches">Witches (${hechizos.filter((h) => h.t === "H").length})</h2>
<p>Spells of will, luck and curse. Several are among the most cost-effective in the game.</p>
${spellTable("H")}

<h2 id="druids">Druids (${hechizos.filter((h) => h.t === "D").length})</h2>
<p>Few but decisive: spirits, elements and control of what is not human.</p>
${spellTable("D")}

<h2 id="traps">Spells with a catch</h2>
<ul>
  <li><strong>Windsbraut</strong> (Vientos fuertes): in the original it can leave the target with a
      permanent <em>Dumpfschädel</em> — Strength and Agility never return. Documented as
      <code>R026</code>; fixed in the community patches.</li>
  <li><strong>Transversalis</strong>: does not work in certain places; the original showed the warning
      twice (<code>R047</code>).</li>
  <li><strong>Hexenspeichel</strong> (Esputo de bruja): healed without enough astral energy
      (<code>R042</code>).</li>
  <li><strong>Destructibo</strong>: destroyed the item even when you lacked the AE to cast it
      (<code>R049</code>).</li>
</ul>

<h2 id="paginas">Every spell, one page</h2>
<div class="grid">
${hechizos
  .map(
    (h) =>
      `<a class="card" href="/personajes/hechizos/${h.n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}/"><img class="cardicon" src="/assets/img/anim/feuergei_s17.gif" alt="" loading="lazy"><h3>${h.n}</h3><p>${TRAD[h.t]}</p></a>`
  )
  .join("\n")}
</div>

<p class="muted small">Pending (see <a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/PLAN.md">PLAN.md</a>):
exact AE cost, duration and full effect per spell, mined from the effect table.</p>
`,
  },
];
