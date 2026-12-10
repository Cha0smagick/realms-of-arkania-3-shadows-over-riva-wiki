import { readFileSync } from "node:fs";

const tipos = JSON.parse(readFileSync(new URL("../data/tipos.json", import.meta.url), "utf8"));

const typeCards = tipos.order
  .map(
    (k) => `<a class="card" href="/objetos/lista#tipo-${k}" style="display:inline-block;width:200px;vertical-align:top;margin:0 10px 10px 0">
<h3>${tipos.labels[k]}</h3><p>${tipos.groups[k].length} items</p></a>`
  )
  .join("\n");

export default [
  {
    path: "/objetos",
    section: "objetos",
    title: "Gear, items and alchemy",
    tagline: "What to buy, what to keep, and which key items you cannot afford to lose.",
    description: "Gear and items in Shadows over Riva: weapons, armour, quest items, alchemy and poisons.",
    keywords: ["items", "gear", "weapons", "armour", "alchemy", "poison", "potions", "artherion"],
    body: `
<p class="lead">The inventory is that of a 1996 RPG: little weight, few slots, and items that matter more
for what they open than for what they add.</p>

<h2 id="weapons">Weapons</h2>
<table>
<tr><th>Family</th><th>Advantage</th><th>Problem</th></tr>
<tr><td>Swords</td><td>Balanced, plenty of variety</td><td>Useless against skeletons and golems</td></tr>
<tr><td>Axes</td><td>High damage</td><td>Slower, worse parry</td></tr>
<tr><td>Blunt</td><td>The answer to the undead</td><td>Heavy, fills the inventory</td></tr>
<tr><td>Spears</td><td>Reach: hit from the second rank</td><td>Formation-dependent</td></tr>
<tr><td>Bows</td><td>Damage before contact</td><td>Ammunition and line of sight</td></tr>
<tr><td>Daggers</td><td>Fast, concealable</td><td>Low damage</td></tr>
</table>
<p><strong>Rule of gold:</strong> carry at least one blunt weapon. The undead are frequent and edges
tickle them.</p>

<h2 id="armour">Armour</h2>
<p>Protection (RS) reduces damage but weighs you down: heavy armour lowers effective agility and
penalises physical talents. An archer in chain mail is an archer who misses.</p>
<ul>
  <li><strong>Front line:</strong> the heaviest they can wear without being immobile.</li>
  <li><strong>Magicians and archers:</strong> light clothes. Their defence is distance.</li>
  <li><strong>Shields:</strong> raise parry; in the original they also get in the way of two-handed
      casting.</li>
</ul>

<h2 id="key">Key items</h2>
<table>
<tr><th>Item</th><th>What for</th><th>Warning</th></tr>
<tr><td>Artherion's Sword (<em>Schwert des Artherion</em>)</td><td>A smithing commission with a reward</td><td>Original bug: leave gear at two smiths and you lose it (<code>R010</code>). Collect before switching.</td></tr>
<tr><td>Stirnreif (headband)</td><td>Imported item from <em>Star Trail</em></td><td>In the original it lands in the chest slot instead of the head (<code>R015</code>)</td></tr>
<tr><td>Urn / worm queen</td><td>Proof for the wreck act</td><td>Never sell it. Ever.</td></tr>
<tr><td>Borbarad's notes</td><td>Open the tower and harbour threads</td><td>Re-readable from the diary</td></tr>
<tr><td>City keys</td><td>Castle and sewer doors</td><td>Some are lost if you change chapter without using them</td></tr>
</table>

<h2 id="alchemy">Alchemy</h2>
<p>With herbs and a laboratory (or the right talent) you brew potions. The useful families:</p>
<ul>
  <li><strong>Healing:</strong> restores LE. The most used in the game.</li>
  <li><strong>Antidote:</strong> neutralises poison. Without it, the mines are a trap.</li>
  <li><strong>Astral energy:</strong> restores AE. Expensive, but it saves an act.</li>
  <li><strong>Stimulants:</strong> temporarily raise an attribute or morale.</li>
</ul>
<div class="warn">The original checked brewing duration in days instead of hours, and could break the
inventory when cancelling a recipe (<code>R025</code>). Save before brewing.</div>

<h2 id="poison">Poisons</h2>
<p>Poisons deal damage per turn and can be applied to weapons and missiles. The original's rule: stacking
projectiles could lose the poison charges (<code>R021</code>). If you poison arrows, do not stack them
afterwards.</p>

<h2 id="economy">Economy</h2>
<ul>
  <li>Money comes from commissions, looting and selling gear.</li>
  <li>Haggling works: charisma and the bargaining talent lower prices.</li>
  <li>The original promised over 30% discounts and rounded large amounts badly (<code>R027</code>);
      with a full inventory it refunded only half (<code>R037</code>).</li>
</ul>

<h2 id="types">By type</h2>
<p>Twenty groups, ${Object.values(tipos.groups).reduce((s, g) => s + g.length, 0)} items, none left over.
Potions, swords, keys, jewellery, documents — each group has its own section on the table page.</p>
<div>${typeCards}</div>

<h2 id="all">All 477 items, with their real numbers</h2>
<p>The engine's item table is decoded: <strong>477 records</strong> in <code>ITEMS.DAT</code>, joined index by
index to the <strong>477 names</strong> in <code>ITEMNAME.LXT</code>. Each record carries its icon id, flags,
equipment slot, item class, weight in ounces, base price and the coin multiplier. Every one has its own page.</p>
<p><a class="card" style="display:inline-block" href="/objetos/lista/"><img class="cardicon" src="/assets/img/anim/ritter_s21.gif" alt="" loading="lazy">
<h3>All 477 items, grouped by type, with search</h3><p>Filter by name, German name, price or weight</p></a></p>
<p>Two that people look for and rarely find: <a href="/objetos/morral-de-pan-magico/">morral de pan (mágico)</a>
— the bread bag that never empties — and <a href="/objetos/cantimplora-de-agua-magica/">cantimplora de agua
(mágica)</a>, the water skin behind it. Records <code>#184</code> and <code>#185</code>.</p>
<p class="muted small">The field meanings come from the reconstructed source's own accessors, not from
guesswork: <code>sa</code> weight in ounces, <code>sc</code> base price, <code>ce</code> coin multiplier.
See <a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/docs/items.md">docs/items.md</a>.</p>
`,
  },
  {
    path: "/combate",
    section: "combate",
    title: "Turn-based combat",
    tagline: "How fights actually work: initiative, parry, formation and the terrain almost nobody uses.",
    description: "Combat system in Shadows over Riva: turns, AT/PA, armour, formations and magic in combat.",
    keywords: ["combat", "turns", "initiative", "AT", "PA", "armour", "formation", "isometric"],
    body: `
<p class="lead">When a fight starts the game switches from first person to an isometric turn-based
board. It is the same DSA system with a tactical layer on top.</p>

<h2 id="flow">The turn</h2>
<ol>
  <li><strong>Initiative:</strong> each participant acts in order, not the player first.</li>
  <li><strong>Movement:</strong> each unit has a reach per turn. Moving and attacking compete for the
      same turn.</li>
  <li><strong>Attack:</strong> an AT roll against the defender's PA. On a hit, armour applies.</li>
  <li><strong>Damage:</strong> subtract protection (RS). What remains comes off LE.</li>
</ol>
<p>A hero at 0 LE falls and must be stabilised; if the whole party falls, the run ends.</p>

<h2 id="formation">Formation</h2>
<ul>
  <li><strong>Front rank:</strong> walls with shields. They take and they hold.</li>
  <li><strong>Second rank:</strong> spears and magicians. A spear attacks from behind; a magician should
      never be in front.</li>
  <li><strong>Archers:</strong> flanks, with line of sight. A surrounded archer is a corpse.</li>
</ul>

<h2 id="terrain">Terrain and cover</h2>
<p>The board uses the location's own artwork. Obstacles cut charge lines and some give cover. Two things
almost nobody exploits:</p>
<ul>
  <li><strong>Corridors:</strong> force the enemy to come at you one at a time. It is the best weapon in
      the game and it is free.</li>
  <li><strong>Retreat:</strong> sometimes leaving the board beats winning. The game punishes fleeing far
      less than dying.</li>
</ul>

<h2 id="magic">Magic in combat</h2>
<ul>
  <li>It costs AE: a magician without AE is a civilian with a stick.</li>
  <li>Area spells hit your own: place before casting.</li>
  <li>Against the undead, a blunt weapon and the right spell beat raw level.</li>
  <li>Control spells (sleep, paralysis, fear) win fights that damage loses.</li>
</ul>

<h2 id="bugs">Combat bugs in the original</h2>
<ul>
  <li>Missiles at minimum range could bring the engine down (<code>R040</code>).</li>
  <li>With more than 20 units on the board, pathfinding overflows (<code>R039</code>).</li>
  <li>The mage's mirrors had an uncapped attack (<code>R030</code>).</li>
</ul>
<p>All documented in <a href="/secretos/">secrets</a> and <a href="/fixes/">fixes</a>.</p>

<h2 id="rules">Ten practical rules</h2>
<ol>
  <li>Save before every big fight.</li>
  <li>Antidote in two inventories, not one.</li>
  <li>Never put the magician in the front rank.</li>
  <li>In corridors, put the wall first and let them come.</li>
  <li>Use the terrain: never fight in the open if you can avoid it.</li>
  <li>Enemies fail too; surviving a turn can be the play.</li>
  <li>Morale matters: a frightened party fights worse.</li>
  <li>Do not waste AE on one-hit enemies.</li>
  <li>Healing items are for the fight, not after it.</li>
  <li>If the fight is lost, flee. The game continues.</li>
</ol>
`,
  },
];
