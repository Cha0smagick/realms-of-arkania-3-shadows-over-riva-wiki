const A = [
  ["R001", "Startup", "Crash on launch from an uninitialised DPMI register structure."],
  ["R002", "Video", "Black screen or broken graphics on VESA cards with two memory windows."],
  ["R003", "CD", "Random behaviour of the CD audio query with no drive open."],
  ["R004", "Memory", "Last 4 payload bytes uninitialised and table underflow in the heap manager."],
  ["R005", "Files", "Read buffer too small and stale index when loading from .ALF archives."],
  ["R006", "Animation", "Hang from a dangling pointer and array overflow in the ACE animation engine."],
  ["R008", "Video", "Distorted non-square 3D textures and wrong mipmap downscaling."],
  ["R009", "Inventory", "Crash when removing the last item from an inventory list."],
  ["R010", "Smith", "All weapons given to the first smith vanish when you visit the second (Artherion's Sword!)."],
  ["R011", "Smith", "Finished weapons are not handed over while an earlier order is still running."],
  ["R012", "Party", "Crash when cancelling a party split."],
  ["R015", "Import", "The Stirnreif (MR +2) imported from Star Trail lands in the chest slot."],
  ["R016", "Automap", "Memory access error when opening the automap with no party on the current map."],
  ["R021", "Missiles", "Poison charges lost when stacking projectiles; wrong plural in item exchange."],
  ["R026", "Spell", "Incurable Dumpfschädel after Windsbraut: Strength and Agility never return."],
  ["R033", "Alchemy", "Expurgicum damages the caster instead of the target; item 0x17 leaves a glass bottle."],
  ["R040", "Combat", "Crash with missiles at minimum range; overflow above 20 combat units."],
  ["R042", "Exploit", "Hexenspeichel heals without enough astral energy."],
  ["R043", "Exploit", "Armatrutz offers 1 armour point more than the AE can pay for."],
  ["R044", "Spell", "Duplicate error message and wasted turn with Axxeleratus already active."],
  ["R045", "Spell", "Uninitialised stack value on an item spell with no matching item."],
  ["R049", "Spell", "Destructibo destroys the item even without enough AE."],
  ["R052", "Mine", "The cart skips a fight and a gate if every hero passes the agility test."],
  ["R054", "Traps", "The Sinnesschärfe warning fires on a failed test instead of a passed one."],
  ["R055", "City", "The 20th street encounter in Riva never triggers or never resets."],
  ["R056", "Castle", "The tower rope/lever switch cannot be toggled back and reads index -1."],
  ["R058", "Ship", "Random damage on the ship decreases with every hero hit."],
  ["R068", "Tower", "Infinite loop in the corridor traps when only the leader is conscious."],
  ["R072", "Calendar", "Calendar overflow miscalculates on month and year rollover."],
  ["R084", "Diary", "Diary entries with keyword numbers 128 and above cannot be found."],
  ["R092", "Text", "Pointless null pointer call (strcat(p2, 0)) in text formatting."],
];

const B = [
  ["R007", "Animation", "Missing capacity check in the ACE variable register."],
  ["R013", "UI", "Double location check in LE regeneration and in the talent menu."],
  ["R014", "UI", "Missing lower bound check on portrait slots; one-shot flags not reset in the castle."],
  ["R017", "Automap", "A new automap note overwrites an existing one when all neighbours are full."],
  ["R025", "Alchemy", "Brewing time in days instead of hours; underflow on cancel; empty party with recipe 0x153."],
  ["R027", "Trade", "Merchant promises over 30% off and truncates large amounts."],
  ["R028", "Trade", "Haggling difficulty +1 even at 0% discount; no guard against negative prices."],
  ["R029", "Progress", "Raising talents or spells at value 18 wastes the attempt."],
  ["R030", "Combat", "Mirror images have an uncapped attack value (2 x hero level)."],
  ["R037", "Exploit", "With a full inventory, shops refund only half the purchase price."],
  ["R038", "Inventory", "Non-stackable items lose their properties when merged in chests."],
  ["R039", "Combat", "Two-tile enemies pathfind outside the 24x24 board."],
  ["R041", "Exploit", "Variable-cost, Karnifilo and undead spells check AE incompletely."],
  ["R047", "Spell", "Duplicate error message with Transversalis in forbidden places."],
  ["R051", "Tower", "The subgroup at the counter lever is not reunited after the fight."],
  ["R053", "Temple", "Stale NPC counter when dismissing several members in the temple."],
  ["R059", "Endgame", "The one-time event on field 0x385 never sets its trigger flag."],
  ["R071", "Endgame", "Follow-up event 0x1f41 when a supply runs out never fires."],
  ["R074", "Dialogue", "Copy error in dialogue conditions case 42 and case 43."],
  ["R076", "Sewers", "The flood timer after opening chest 0x489 never starts."],
  ["R077", "Party", "Overlapping memcpy and skipped gaps when closing party ranks."],
];

const row = ([c, area, txt]) =>
  `<tr id="${c}"><td><a href="#${c}"><code>${c}</code></a></td><td><span class="badge">${area}</span></td><td>${txt}</td></tr>`;

export default [
  {
    path: "/secretos",
    section: "secretos",
    title: "Secrets, bugs and oddities",
    tagline: "The 52 documented defects of the original engine, the exploits they enable, and what the source reconstruction revealed.",
    description: "All 52 documented bugs in Realms of Arkania 3 (riva project), the exploits, engine oddities and internal details.",
    keywords: ["secrets", "bugs", "exploits", "errors", "riva-fix", "source", "reconstruction"],
    body: `
<p class="lead">In 2026 a <em>byte-exact</em> reconstruction of the <code>RIVA.EXE</code> source was
published: the rebuilt binary matches the German original v1.12 byte for byte. That made it possible to
list, with registry numbers, the bugs players had suffered for decades without knowing why. There are 52,
and all of them are here.</p>

<div class="warn"><strong>Version warning.</strong> The riva project's binary patches target the
<strong>German v1.12 executable</strong>. They cannot be applied to the English or Spanish
<code>RIVA.EXE</code>: each localisation is a different binary (measured overlap with the German code:
35.8% EN, 28.1% ES). This page documents the defects; the binary fix exists, so far, only for German.</div>

<p>Looking for how to <em>abuse</em> these? That is a separate page:
<a href="/exploits/">Exploits and speedrun notes</a>.</p>

<h2 id="a">Stage A — 31 safe fixes</h2>
<p>Crashes, hangs and data loss. These are what the "important" build fixes.</p>
<table>
<tr><th>Code</th><th>Area</th><th>What happens</th></tr>
${A.map(row).join("\n")}
</table>

<h2 id="b">Stage B — 21 detail fixes</h2>
<p>Rules accuracy, text, trade and edge cases. Five are exploits the patch can leave enabled.</p>
<table>
<tr><th>Code</th><th>Area</th><th>What happens</th></tr>
${B.map(row).join("\n")}
</table>

<h2 id="worst">The five that hurt most</h2>
<ol>
  <li><strong>R010 — the smith who keeps your weapons.</strong> Hand gear to one smith, visit the second,
      and the first lot disappears. With Artherion's Sword in play, that is a run.</li>
  <li><strong>R026 — the eternal Dumpfschädel.</strong> A mis-timed <em>Windsbraut</em> permanently wrecks
      Strength and Agility. The original has no cure.</li>
  <li><strong>R068 — the tower loop.</strong> Leader down, party alive, corridor traps: the game can spin
      forever.</li>
  <li><strong>R052 — the cart that skips the mine.</strong> Everyone passes agility and the engine skips a
      fight and a barrier: content silently lost.</li>
  <li><strong>R076 — the flood that never comes.</strong> The sewer timer never starts, so a scene built
      around pressure becomes a stroll.</li>
</ol>

<h2 id="engine">Engine oddities</h2>
<table>
<tr><th>Fact</th><th>Value</th></tr>
<tr><td>Original compiler</td><td>Watcom C/C++ 10.6, register calling convention (watcall)</td></tr>
<tr><td>DOS extender</td><td>DOS/4GW Professional 2.00</td></tr>
<tr><td>Translation units</td><td>579 (571 C/C++ + 8 assembly anchors)</td></tr>
<tr><td>Functions</td><td>6,834, all annotated in the reconstruction</td></tr>
<tr><td>Code segments</td><td>4 (_TEXT to _TEXT3)</td></tr>
<tr><td>Executable size</td><td>2,477,899 bytes (German v1.12)</td></tr>
</table>
<p>That a 1996 game can be recompiled today and come out <em>identical</em> is a historical oddity. It is
also why this wiki can say "bug R010" instead of "something I read on a forum".</p>

<h2 id="cut">Cut content</h2>
<p>With the source in hand it is possible to look for remnants of systems that never shipped: orphan
dialogue, unused modules, dead table entries. That research is open. This wiki will publish findings
<strong>only when verified</strong>; there is no reliable list of cut content yet, and we prefer not to
invent one.</p>

<h2 id="source">Source</h2>
<p><a href="https://github.com/MeowMuhMuhCow/riva">MeowMuhMuhCow/riva</a> — source reconstruction,
<code>BUGFIXES.md</code> and binary patches for the German build. The text here is our own translation
and synthesis, not a copy.</p>
`,
  },
];
