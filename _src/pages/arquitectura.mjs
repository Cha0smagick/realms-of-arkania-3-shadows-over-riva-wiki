export default [
  {
    path: "/arquitectura",
    section: "codigo",
    title: "How the game is built — and how to clone it",
    tagline:
      "The engine's own module map, the record layout of every decoded table, and the rules as the data stores them: a blueprint for a clone with the same structure.",
    description:
      "Architecture of Shadows over Riva for cloning: overlay module map, .ALF container, DAT record layouts, item/spell/talent/creature tables, map projection, rules constants and what remains unknown.",
    keywords: ["arquitectura", "clon", "motor", "formato", "datos", "ingeniería inversa", "clone"],
    body: `
<p class="lead">Everything below comes from the game itself: the module map recovered from the reconstructed source, the
record layouts taken from the decoded tables, and the rules read off the data. It is the specification a clone would be
built from — not a copy of the original's code, but the structure it implements.</p>

<p><a class="card" style="display:inline-block" href="/downloads/roa3-clone-spec.json"><span class="icon">⬇</span>
<h3>roa3-clone-spec.json</h3><p>Machine-readable: formats, table fields, module families, constants, unknowns · 10 KB</p></a></p>

<h2 id="motor">The shape of the engine</h2>
<p>A DOS 32-bit protected-mode program, built out of <strong>overlays</strong>: a resident core that swaps a module in
when a scene needs it. That is why the same address space holds the fight code, the tower, the mine and the ship — they
are never resident at the same time.</p>

<table>
<tr><th>Metric</th><th>Value</th></tr>
<tr><td>Paged image</td><td>1,627,696 bytes</td></tr>
<tr><td>Addresses with a named module</td><td>1,261,581 · <strong>77.5 %</strong></td></tr>
<tr><td>Disassembled instructions</td><td>547,437</td></tr>
<tr><td>Known function starts</td><td>6,136</td></tr>
<tr><td>Analysed build</td><td>German 1.12 (English 1.01; 1.00 is the broken original)</td></tr>
</table>

<h3 id="familias">The module families</h3>
<p>The names are the reconstructed source's own. They are the best map of the game's systems that exists:</p>

<table>
<tr><th>Family</th><th>What it is</th><th>Modules</th></tr>
<tr><td><code>fi_*</code>, <code>fight_t1..t4</code>, <code>board</code>, <code>mirror</code></td>
<td>Turn-based board: isometric render, movement, combat resolution, the mirror fight</td><td>25</td></tr>
<tr><td><code>ch_*</code>, <code>charact1</code>, <code>charac2</code>, <code>equip</code>, <code>gen</code>, <code>import</code></td>
<td>Character sheet: attributes, level-ups, skills, spells, inventory, generation, import from the previous games</td><td>15</td></tr>
<tr><td><code>spell</code>, <code>spell3</code>, <code>spell5</code>, <code>mo_spell</code>, <code>exposami</code></td>
<td>Spell casting, spell effects, the detection spells</td><td>6</td></tr>
<tr><td><code>item</code>, <code>itemdist</code>, <code>dealitem</code>, <code>shop</code>, <code>smith</code>, <code>tavern</code>, <code>healer</code></td>
<td>Items, distribution tables, trade, smithing, inns, healing</td><td>10</td></tr>
<tr><td><code>loc_entr</code>, <code>loc_ent2</code>, <code>loc_acti</code>, <code>location</code>, <code>chapter</code>, <code>door</code>, <code>chest</code></td>
<td>Scene loading, triggers, transitions, chapter state, doors and containers</td><td>8</td></tr>
<tr><td><code>amap*</code>, <code>tdm*</code>, <code>mask</code>, <code>cmask*</code>, <code>cityriva</code></td>
<td>Automap, terrain system and walkability masks for Riva</td><td>12</td></tr>
<tr><td><code>ace*</code>, <code>ani_*</code>, <code>gfx</code>, <code>icon</code>, <code>poolgfx</code>, <code>screensa</code></td>
<td>Animation container, playback, graphics primitives, sprites, screen layout</td><td>12</td></tr>
<tr><td><code>dialog_t2</code>, <code>xdialog</code>, <code>speech</code>, <code>printer</code>, <code>textstub</code>, <code>lxtread</code></td>
<td>Dialogue trees, text printing, string tables</td><td>7</td></tr>
<tr><td><code>time</code>, <code>timeovl</code>, <code>deity</code>, <code>temple</code>, <code>diary</code></td>
<td>Calendar and day/night, temples, the diary</td><td>6</td></tr>
<tr><td><code>tower0..4</code>, <code>mine1..3</code>, <code>ship_t1</code>, <code>ship1</code>, <code>ship3</code>, <code>castle*</code></td>
<td>One overlay per dungeon — the level data lives with the level's code</td><td>15</td></tr>
<tr><td><code>menu</code>, <code>options</code>, <code>shop*</code>, <code>selector</code>, <code>numinput</code>, <code>popup</code></td>
<td>UI: menus, options, list selectors, number entry, popups</td><td>8</td></tr>
<tr><td><code>tdmkey</code>, <code>mouse</code>, <code>interupt</code>, <code>startup</code>, <code>zmain</code></td>
<td>Input, interrupts, the entry point</td><td>5</td></tr>
<tr><td><code>lang_cze</code>, <code>lang_dan</code>, <code>lang_fin</code>, <code>lang_nor</code>, <code>lang_spa</code>, <code>lang_swe</code></td>
<td>Localisation — the game shipped in several languages and the text tables are data</td><td>8</td></tr>
</table>

<p class="small muted">217 of the addresses still have a generated name (<code>gz_*</code>) and 39 belong to unnamed
overlays (<code>fz_*</code>): they are code without a documented purpose, not code that is missing. The full list is in
the <a href="/codigo/">code map</a> and in the disassembly.</p>

<h2 id="datos">The data layer</h2>
<p>One container, one table convention. Everything the game knows — items, spells, talents, monsters, dialogue, maps —
is either a fixed-size record in a <code>.DAT</code> or a string table in a <code>.LXT</code>, inside a single archive.</p>

<h3 id="alf">RIVA.ALF</h3>
<pre><code>0x0A  i32  offset de la tabla
0x0E  i16  numero de entradas
entrada (28 B):
  0..12  nombre ASCIIz
  +14    tamaño (i32)
  +24    offset del blob (i32)
blob: 0x30 bytes de cabecera + datos</code></pre>
<p>1,304 entries, 21 file types. See <a href="/inventario/">the archive inventory</a> for the full list with magic
bytes.</p>

<h3 id="registros">The record that matters</h3>
<p>The item table is the model every other table follows: <strong>16 bytes, eight 16-bit words</strong>, read with the
engine's own accessors rather than guessed:</p>

<table>
<tr><th>Offset</th><th>Type</th><th>Meaning</th><th>Status</th></tr>
<tr><td>+4</td><td>u8</td><td>Icon id in <code>ITEMS.NVF</code></td><td>verified</td></tr>
<tr><td>+6</td><td>u16</td><td>Flags word</td><td>verified</td></tr>
<tr><td>+8</td><td>u8</td><td>Equipment slot (0–14)</td><td>verified</td></tr>
<tr><td>+9</td><td>u8</td><td>Item class</td><td>verified</td></tr>
<tr><td>+10</td><td>u16</td><td>Weight in <strong>ounces</strong></td><td>verified</td></tr>
<tr><td>+12</td><td>u16</td><td>Base price</td><td>verified</td></tr>
<tr><td>+14</td><td>u8</td><td>Coin multiplier: 1 copper, 10 silver, 100 gold</td><td>verified</td></tr>
<tr><td>+15</td><td>u8</td><td>Row in the weapon/armour table</td><td>verified</td></tr>
</table>

<table>
<tr><th>Table</th><th>Records</th><th>Layout</th></tr>
<tr><td>Items</td><td>477</td><td>16 B per record + the name rule of <code>ITEMNAME.LXT</code>
(<code>base.singular.plural</code>)</td></tr>
<tr><td>Spells</td><td>84</td><td>name · group (E 32, M 31, H 11, D 10) · <strong>three attributes</strong> the cast is
tested against</td></tr>
<tr><td>Talents</td><td>25</td><td>name (ES/DE) · group: body, social, nature, knowledge…</td></tr>
<tr><td>Creatures</td><td>65</td><td>name + the sprite extracted from the game</td></tr>
<tr><td>NPC names</td><td>90</td><td>the <code>.NPC</code> files themselves (8) still have no reader</td></tr>
<tr><td>Places</td><td>31</td><td>name + engine <code>x, y</code></td></tr>
<tr><td>Dialogue</td><td>103 files</td><td>2,257 lines from <code>.XDF</code></td></tr>
<tr><td>Animations</td><td>128 files</td><td>2,725 sequences, 16,610 frames</td></tr>
<tr><td>Sound</td><td>294</td><td>8-bit unsigned mono PCM at 22,050 Hz, inside <code>.ASF</code></td></tr>
</table>

<h2 id="reglas">The rules, as the data stores them</h2>
<table>
<tr><th>System</th><th>What the data and the code show</th></tr>
<tr><td>Attributes</td><td>Seven: <strong>Valor, Inteligencia, Intuición, Carisma, Habilidad, Porte, Fortaleza</strong></td></tr>
<tr><td>Spell test</td><td>Three rolls, one per attribute; the difference is what the caster has to absorb. The triple is
stored per spell, so the table <em>is</em> the rule</td></tr>
<tr><td>Combat</td><td>Attack against parry, then armour reduces damage. Initiative order, and movement competes with the
attack for the same turn</td></tr>
<tr><td>Money</td><td>Three coins in one integer: 1 / 10 / 100</td></tr>
<tr><td>Weight</td><td>Ounces, in a 16-bit field</td></tr>
<tr><td>Map</td><td><code>(world − (−1700, −2195)) / 5</code>; city map 1272 px; masks in 3×3 px cells</td></tr>
<tr><td>Time</td><td>Calendar and day/night in <code>time</code> / <code>timeovl</code>; sleep advances the clock</td></tr>
</table>

<h2 id="clon">A clone with the same structure</h2>
<p>The original's constraints are historical (overlays, 16-bit tables, VGA). A clone needs the same
<em>systems</em>, not the same machine:</p>

<table>
<tr><th>Layer</th><th>What it holds</th><th>Source in the original</th></tr>
<tr><td><code>data/</code></td><td>The tables as JSON or SQLite: items, spells, talents, creatures, places, dialogue,
masks</td><td><code>.DAT</code>, <code>.LXT</code>, <code>.MST</code>, <code>.XDF</code></td></tr>
<tr><td><code>rules/</code></td><td>Attributes, talent tests, spell tests, level-ups, XP</td><td><code>ch_*</code>,
<code>gen</code>, <code>spell</code></td></tr>
<tr><td><code>combat/</code></td><td>Board, initiative, AT/PA, armour, formations, AI</td><td><code>fi_*</code>,
<code>fight*</code>, <code>board</code></td></tr>
<tr><td><code>world/</code></td><td>Scenes, doors, chests, triggers, chapter state, calendar</td>
<td><code>loc_*</code>, <code>door</code>, <code>chest</code>, <code>chapter</code>, <code>time</code></td></tr>
<tr><td><code>trade/</code></td><td>Shops, prices, smithing, inns, healing</td><td><code>shop</code>, <code>smith</code>,
<code>tavern</code>, <code>healer</code></td></tr>
<tr><td><code>dialogue/</code></td><td>Dialogue trees and quest flags</td><td><code>dialog_t2</code>,
<code>xdialog</code></td></tr>
<tr><td><code>render/</code></td><td>Isometric board, sprites, animation playback, palette</td><td><code>fi_*</code>,
<code>ace*</code>, <code>gfx</code></td></tr>
<tr><td><code>map/</code></td><td>Automap, projection, walkability</td><td><code>amap*</code>, <code>tdm*</code>,
<code>cmask</code></td></tr>
</table>

<h3 id="fases">The order to build it in</h3>
<ol>
  <li><strong>Tables first.</strong> Load the 477 items, 84 spells and 25 talents into the clone's store and render a
  character sheet from them. If the sheet is right, the data pipeline is right.</li>
  <li><strong>Rules without graphics.</strong> Talent and spell tests, XP, level-ups, prices — console output is
  enough, and it is where the balance lives.</li>
  <li><strong>Combat board.</strong> The largest single system, and the one that needs the sprite pipeline
  (<code>.ACE</code>) to look like the game.</li>
  <li><strong>World.</strong> Scenes, doors, chests, triggers, and the automap with its masks.</li>
  <li><strong>Content.</strong> The dialogue tables and the map objects; this is where the work stops being
  engineering.</li>
</ol>

<h2 id="muros">What is still unknown, and how a clone gets past it</h2>
<table>
<tr><th>Wall</th><th>State</th><th>Workaround for a clone</th></tr>
<tr><td><code>.BOB</code> portraits</td><td>The <strong>VC unpacker is recovered</strong> (<code>f_15ed20</code>: types 0–5,
row RLE with escape 127, mirroring) and the LZ is the same as <code>.ACE</code>. Missing: the file wrapper — the
byte that says how many frames and where the table starts. The 90 files show a <code>BOB</code> magic, an
<code>N/M</code> pair at <code>0x10</code> and an N-entry <code>(image, duration)</code> table at <code>0x14</code>,
but no offset matches the unpacker's expected header</td><td>Use the 2,592 <code>.NVF</code> images already
extracted, or define a new portrait format</td></tr>
<tr><td><code>.MOF</code>/<code>.MOV</code> map objects</td><td>68-byte records, semantics unknown</td><td>Author maps in
a modern editor; the original layout is not needed to reproduce the game's <em>rules</em></td></tr>
<tr><td><code>.MST</code>/<code>.APA</code></td><td>Geometry decoded, the four 2-bit codes unproven</td><td>Re-derive
walkability from the rendered map, which is what the masks encode</td></tr>
<tr><td>Talent values per class</td><td>The byte triple was ruled out by testing</td><td>Reconstruct from the game's
character sheet, or publish a house table</td></tr>
<tr><td><code>.NPC</code> (8 files), <code>.RAW</code> (18)</td><td>No reader</td><td>NPCs are 90 names + dialogue
already extracted; the binary blobs add nothing a clone needs</td></tr>
</table>

<p class="small muted">None of these blocks a clone: the only one that would change how the game <em>looks</em> is the
portrait container, and the sprite set for it is already on disk.</p>

<p class="small"><a href="/codigo/">← code map</a> · <a href="/inventario/">archive inventory</a> ·
<a href="/ace/">animations</a> · <a href="/maskas/">terrain masks</a></p>
`,
  },
];
