const A = [
  ["R001", "Startup", "Crash on launch from an uninitialised DPMI register structure."],
  ["R002", "Video", "Black screen or broken graphics on VESA cards with two memory windows."],
  ["R003", "CD audio", "Random behaviour of the CD audio query when no drive is open."],
  ["R004", "Memory", "Last 4 payload bytes uninitialised plus table underflow in the heap manager."],
  ["R005", "Files", "Read buffer too small and stale index when loading from .ALF archives."],
  ["R006", "Animation", "Hang from a dangling pointer and array overflow in the ACE animation engine."],
  ["R008", "Video", "Distorted non-square 3D textures and wrong mipmap downscaling."],
  ["R009", "Inventory", "Crash when removing the last item from an inventory list."],
  ["R010", "Smith", "All weapons given to the first smith vanish when you visit the second one (Artherion's Sword!)."],
  ["R011", "Smith", "Finished weapons are not handed over while an earlier order is still in progress."],
  ["R012", "Party", "Crash when cancelling a party split."],
  ["R015", "Import", "The Stirnreif (MR +2) imported from Star Trail lands in the chest slot instead of the head."],
  ["R016", "Automap", "Memory access error when opening the automap with no party on the current map."],
  ["R021", "Missiles", "Poison charges lost when stacking projectiles; wrong plural in item exchange."],
  ["R026", "Spell", "Incurable Dumpfschädel after Windsbraut: Strength and Agility never come back."],
  ["R033", "Alchemy", "Expurgicum damages the caster instead of the target; item 0x17 leaves a glass bottle."],
  ["R040", "Combat", "Crash with missiles at minimum range and overflow with more than 20 combat units."],
  ["R042", "Exploit", "Hexenspeichel heals even without enough astral energy."],
  ["R043", "Exploit", "Armatrutz offers 1 armour point more than the AE can pay for."],
  ["R044", "Spell", "Duplicate error message and wasted turn when Axxeleratus is already active."],
  ["R045", "Spell", "Uninitialised stack value on an item spell without a matching item in the inventory."],
  ["R049", "Spell", "Destructibo destroys the item even when there is not enough AE to cast it."],
  ["R052", "Mine", "The mine cart ride skips a fight and a gate if every hero passes the agility test."],
  ["R054", "Traps", "The Sinnesschärfe warning fires on a failed test instead of a passed one."],
  ["R055", "City", "The 20th street encounter in Riva never triggers or never resets."],
  ["R056", "Castle", "The rope/lever switch in the tower cannot be toggled back and reads index -1."],
  ["R058", "Ship", "Random damage on the ship decreases with every hero hit."],
  ["R068", "Tower", "Infinite loop in the corridor traps when only the leader is still conscious."],
  ["R072", "Calendar", "Calendar overflow miscalculates on month and year rollover."],
  ["R084", "Diary", "Diary entries with keyword numbers 128 and above cannot be found."],
  ["R092", "Text", "Pointless null pointer call (strcat(p2, 0)) in text formatting."],
];

const B = [
  ["R007", "Animation", "Missing capacity check in the ACE variable register."],
  ["R013", "UI", "Double location check in life-energy regeneration and in the talent menu."],
  ["R014", "UI", "Missing lower bound check on portrait slots; one-shot flags not reset in the castle."],
  ["R017", "Automap", "A new automap note overwrites an existing one when all neighbour fields are full."],
  ["R025", "Alchemy", "Brewing time checked in days instead of hours; underflow on cancel; empty party with recipe 0x153."],
  ["R027", "Trade", "The merchant promises more than 30% off in the text and truncates large amounts."],
  ["R028", "Trade", "Haggling difficulty +1 even at 0% discount; no protection against negative prices."],
  ["R029", "Progress", "Manually raising talents or spells at value 18 wastes the attempt."],
  ["R030", "Combat", "Mirror images in the mage tower have an uncapped attack value (2 x hero level)."],
  ["R037", "Exploit", "With a full inventory in a shop only half the purchase price is refunded."],
  ["R038", "Inventory", "Non-stackable items lose their individual properties when merged in chests."],
  ["R039", "Combat", "Two-tile enemies pathfind outside the 24x24 board at the battlefield edge."],
  ["R041", "Exploit", "Variable-cost spells, Karnifilo and undead spells check AE incompletely."],
  ["R047", "Spell", "Duplicate error message when casting Transversalis in forbidden places."],
  ["R051", "Tower", "The subgroup left at the counter lever is not reunited after the fight."],
  ["R053", "Temple", "Stale NPC counter when dismissing several party members in the temple."],
  ["R059", "Endgame", "The one-time event on field 0x385 in the final dungeon never sets its trigger flag."],
  ["R071", "Endgame", "Follow-up event 0x1f41 when a supply (0x322 / 0x182) runs out never fires."],
  ["R074", "Dialogue", "Copy error in dialogue conditions case 42 and case 43."],
  ["R076", "Sewers", "The flood timer after opening chest 0x489 never starts."],
  ["R077", "Party", "Overlapping memcpy and skipped double gaps when closing party ranks."],
];

const row = ([c, area, txt], extra = "") =>
  `<tr id="${c}"><td><a href="#${c}"><code>${c}</code></a></td><td><span class="badge">${area}</span></td><td>${txt}${extra}</td></tr>`;

export default [
  {
    path: "/fixes",
    section: "fixes",
    title: "Fixes",
    tagline: "The two crashes everyone hits, the 52 documented engine bugs, and what this project actually changes.",
    description: "Realms of Arkania 3 fixes: mirror-fight and final-boss crashes solved with JEMMEX and memory settings, plus the 52 documented engine bugs.",
    keywords: ["fixes", "crash", "bugs", "jemmex", "mirror fight", "queen", "r030", "r010", "memory"],
    body: `
<p class="lead">There are two different things people call "bugs" in this game: the <strong>crashes</strong>
that stop a playthrough, and the <strong>engine defects</strong> catalogued in 2026 when the original
executable was reconstructed byte for byte. This page separates them, fixes the first, and documents
the second one by one.</p>

<h2 id="crash">The crash before the final boss</h2>
<div class="warn"><strong>Symptom.</strong> You enter the mirror fight in the queen's hive (and, in some
runs, the queen's chamber itself) and the game dies instantly after the message box, or freezes.
Sometimes a phantom seventh figure appears — an invincible dwarf or ogre that cannot be killed.</div>

<p>It is not a corrupted save and it is not your party. It is a memory-layout bug: the fight assumes a
DPMI/extended-memory arrangement that the bundled DOSBox does not provide by default. The community fix
is well documented:</p>
<ol>
  <li>Give the emulated machine <strong>64 MB</strong> instead of 16.</li>
  <li>Turn <strong>XMS, EMS and UMB off</strong> in the DOSBox config.</li>
  <li>Load <strong>JEMMEX</strong> before the game: <code>DSA3\\JEMMEX.EXE load noems</code>.</li>
  <li>Then start <code>RIVA</code>.</li>
</ol>
<p><code>JEMMEX.EXE</code> already ships with the GOG/Steam release, inside the <code>DSA3</code> folder.
No download needed.</p>

<p><strong>This is implemented in the <a href="/mods/borderless/">Borderless + Controller mod</a> since
v1.1</strong>, and verified: the emulated machine reports <code>JemmEx loaded</code> and 64 MB of XMS
with no EMS and no UMB.</p>

<figure>
  <pre style="overflow:auto;background:#0b0607;border:1px solid rgba(201,162,74,.3);padding:12px"><code>JemmEx loaded
Memory Type           Total        Used         Free
Conventional            640K           8K         632K
High (HMA)               64K          64K           0K
Extended (XMS)       64,448K         164K      64,284K</code></pre>
  <figcaption>Output of <code>mem</code> inside the fixed profile: no EMS, no UMB, 64 MB XMS.</figcaption>
</figure>

<h3 id="fallback">If it still crashes</h3>
<ul>
  <li><strong>Save before entering the hive.</strong> The fight is the last hard checkpoint of the game.</li>
  <li>Some players report that loading <strong>CSDPMI</strong> instead of JEMMEX also works; JEMMEX is
      the option the community settled on as more stable.</li>
  <li><strong>Do not</strong> try to skip the mirror fight with <em>Visibili</em> or <em>Transversalis</em>:
      in the English 1.01 and German 1.12 builds the fight is mandatory to reach the queen. Skipping is
      only possible in the bug-ridden German 1.00.</li>
  <li>Version matters: the German 1.00 is plagued by game-stopping bugs; 1.12 is mandatory. The English
      releases are 1.01.</li>
</ul>

<h2 id="patched">What the 52 fixes are — and are not</h2>
<p>In 2026 the <a href="https://github.com/MeowMuhMuhCow/riva">riva project</a> reconstructed the full
C/C++ source of the German <code>RIVA.EXE</code> v1.12 and rebuilt it byte-identically. From that source
they produced two patched executables: <strong>Stage A</strong> (31 safe fixes) and <strong>Stage B</strong>
(all 52).</p>
<div class="warn"><strong>They only exist for the German 1.12 executable.</strong> The English (1.01) and
Spanish builds are different binaries: the patches do not apply and there is no equivalent yet. This
wiki documents the defects for everyone; the binary fix is German-only.</div>

<h2 id="stage-a">Stage A — 31 safe fixes</h2>
<p>Crashes, hangs, data loss. Patches these in the "important" build.</p>
<table>
<tr><th>Code</th><th>Area</th><th>Defect</th></tr>
${A.map((f) => row(f)).join("\n")}
</table>

<h2 id="stage-b">Stage B — 21 detail fixes</h2>
<p>Rules accuracy, text, trade and edge cases. Five of them are exploits the patch can leave enabled.</p>
<table>
<tr><th>Code</th><th>Area</th><th>Defect</th></tr>
${B.map((f) => row(f)).join("\n")}
</table>

<h2 id="worst">The five that hurt a playthrough most</h2>
<ol>
  <li><strong>R010 — the smith that keeps your weapons.</strong> Hand gear to one smith, visit the second,
      and the first lot is gone. With Artherion's Sword in the mix, that is a run.</li>
  <li><strong>R026 — the eternal Dumpfschädel.</strong> A mis-timed <em>Windsbraut</em> permanently wrecks
      Strength and Agility. The original has no cure.</li>
  <li><strong>R068 — the tower loop.</strong> Leader down, party alive, corridor traps: the game can spin
      forever.</li>
  <li><strong>R052 — the cart that skips the mine.</strong> Everyone passes the agility test and the
      engine skips a fight and a gate: content silently lost.</li>
  <li><strong>R076 — the flood that never comes.</strong> The sewer timer never starts, so a scene built
      around pressure becomes a stroll.</li>
</ol>

<h2 id="exploits">The exploits</h2>
<ul>
  <li><strong>R042:</strong> heal with Hexenspeichel without enough AE.</li>
  <li><strong>R043:</strong> Armatrutz giving more armour than you pay for.</li>
  <li><strong>R025:</strong> alchemy recipes with an empty party.</li>
  <li><strong>R037:</strong> full refund when buying with a full inventory.</li>
  <li><strong>R041:</strong> variable-cost spells not checking AE properly.</li>
</ul>
<p>For many players these are features. The patched build lets you keep them.</p>

<h2 id="install">How to get the fixes</h2>
<table>
<tr><th>Version</th><th>What you can do</th></tr>
<tr><td>German 1.12</td><td>Apply the community patch (Stage A or B) from the riva project releases.
    Follow their README; it verifies the MD5 of your executable and never touches saves.</td></tr>
<tr><td>English 1.01</td><td>Use the <a href="/mods/borderless/">Borderless + Controller mod</a> for the
    crash fix (JEMMEX + memory). The 52 binary fixes do not exist for this build.</td></tr>
<tr><td>Spanish 1997</td><td>Same as English: crash fix via the mod, no binary patch. The Spanish engine
    is a third, separate binary.</td></tr>
</table>

<p class="muted small">Sources: riva project (BUGFIXES.md), crystals-dsa-foren.de threads on the mirror
fight and JEMMEX, speedrun.com notes, Steam discussions. Translations and synthesis are our own.</p>
`,
  },
];
