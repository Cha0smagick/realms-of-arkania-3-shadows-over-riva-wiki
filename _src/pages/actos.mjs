import { shots, actCover } from "../shots.mjs";

const act = (o) => o;

const pages = [
  act({
    path: "/actos",
    section: "actos",
    title: "Acts",
    tagline: "Each act of the campaign on its own page: lore, objectives, places, people, bugs and a checklist.",
    description: "The five acts of Shadows over Riva, each with lore, objectives, locations, NPCs and known bugs.",
    keywords: ["acts", "chapters", "campaign", "prologue", "walkthrough"],
    body: `
<p class="lead">The campaign is a chain of investigations, not a corridor. Each act below has its own
page with the same structure: what the story is doing, what the game asks of you, where it happens, who
is there, what can break, and a checklist to close it.</p>

<div class="grid" style="margin:24px 0">
  <a class="card" href="/actos/prologo/"><img class="cardicon" src="/assets/img/anim/ritter_s21.gif" alt="" loading="lazy"><h3>Prologue — The harbour</h3><p>Arrival, the siege, the first refusal.</p></a>
  <a class="card" href="/actos/acto-1/"><img class="cardicon" src="/assets/img/anim/priester_s21.gif" alt="" loading="lazy"><h3>Act I — Three threads</h3><p>City, cemetery, guild. Learning the board.</p></a>
  <a class="card" href="/actos/acto-2/"><img class="cardicon" src="/assets/img/anim/sailor_s21.gif" alt="" loading="lazy"><h3>Act II — The mines</h3><p>The chieftain, the demon and the worm.</p></a>
  <a class="card" href="/actos/acto-3/"><img class="cardicon" src="/assets/img/anim/grimwolf_s20.gif" alt="" loading="lazy"><h3>Act III — Hoberkians and the tower</h3><p>Scapegoats, an island and Borbarad.</p></a>
  <a class="card" href="/actos/acto-4/"><img class="cardicon" src="/assets/img/anim/troll_s17.gif" alt="" loading="lazy"><h3>Act IV — The wreck</h3><p>The second queen and the accusation.</p></a>
  <a class="card" href="/actos/acto-5/"><img class="cardicon" src="/assets/img/anim/daemon_s21.gif" alt="" loading="lazy"><h3>Act V — Castle and hive</h3><p>Sewers, mirrors, the queen.</p></a>
</div>

<h2 id="structure">How to read an act page</h2>
<table>
<tr><th>Block</th><th>What it gives you</th></tr>
<tr><td>Lore</td><td>What the story is doing and why it matters.</td></tr>
<tr><td>Objectives</td><td>The minimum you must do to advance.</td></tr>
<tr><td>Places</td><td>Where it happens, with coordinates when the game data has them.</td></tr>
<tr><td>People</td><td>NPCs with a role, and shopkeepers with their real names and coordinates.</td></tr>
<tr><td>Bugs</td><td>Documented defects that can bite in this act, with their code.</td></tr>
<tr><td>Checklist</td><td>What must be true before you move on.</td></tr>
</table>

<p class="muted small">Ordering is the game's own chapter structure (four video interludes plus the
ending); the act names are ours, because the game does not label them.</p>
`,
  }),

  act({
    path: "/actos/prologo",
    section: "actos",
    title: "Prologue — The harbour",
    tagline: "You arrive in a city that is already at war and does not want to admit it.",
    description: "Prologue of Shadows over Riva: arrival in Riva, the siege, character creation and the magistrate's first refusal.",
    keywords: ["prologue", "arrival", "harbour", "riva", "magistrate", "creation"],
    body: `
<h2 id="lore">Lore</h2>
<p>Riva is the northernmost port of Aventuria, at the mouth of the Kvill on the Gulf of Riva. It is a free
city grown rich on trade with the Nivesen steppes and the elves, and it has been besieged before: the
settlement it replaced, Hjalmefjord, was burned by orcs in 154 before Boron. The game opens on that
memory without naming it.</p>
<p>The orcs outside the wall are not raiding. They are <em>encamped</em>, organised, waiting. Inside,
the magistrate's office insists nothing is happening, and the city prefers the story that the
half-blood Hoberkians are to blame.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Create or import a party of up to six heroes (see <a href="/personajes/">Characters</a>).</li>
  <li>Get your bearings in the harbour and the market.</li>
  <li>Present yourself at the town hall. The refusal is scripted, not a dead end.</li>
  <li>Secure a first commission that justifies leaving the city.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Coordinates</th><th>Why go</th></tr>
<tr><td>Harbour and market</td><td>market: 1535, −65</td><td>First gear, first rumours</td></tr>
<tr><td>Town hall (<em>Ayuntamiento</em>)</td><td>1925, 1240</td><td>The magistrate</td></tr>
<tr><td>Court (<em>Juzgado</em>)</td><td>1860, −365</td><td>Bureaucracy, permits</td></tr>
<tr><td>Rupert-Knorre well</td><td>1730, 1865</td><td>City landmark; a natural meeting point</td></tr>
<tr><td>Temple of Travia</td><td>−1050, 2440</td><td>Healing and the priestesses</td></tr>
</table>
<p class="muted small">Coordinates are the engine's own, from <code>RIVA.ALF</code>; see the
<a href="/ciudad/">Riva directory</a>. Note the Spanish build spells the well <em>Ruppert</em>-Knorre; the
canon name is Rupert-Knorre.</p>

<h2 id="people">People</h2>
<ul>
  <li><strong>Leta Notjes</strong> — priestess at the Temple of Travia; one of the first faces the party
      meets and a recurring source of temple services.</li>
  <li><strong>Dhana Ghune</strong> — city information office; the game's own flavour source for Riva's
      founding date.</li>
  <li><strong>The magistrate</strong> — the wall between the party and the truth, for four acts.</li>
</ul>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R001</code> — crash on launch from an uninitialised DPMI structure. Fixed by the community
      patch; the memory profile in <a href="/fixes/">Fixes</a> also stabilises startup.</li>
  <li><code>R003</code> — the CD audio query misbehaves if no drive is open: mount the CD image, do not
      launch without it.</li>
  <li><code>R072</code> — calendar overflow at month/year rollover; harmless early, annoying later.</li>
</ul>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Party built, with a healer and a locksmith.</li>
  <li>[ ] Gear bought for two acts.</li>
  <li>[ ] Magistrate visited (refusal logged).</li>
  <li>[ ] At least two of the three threads heard.</li>
  <li>[ ] Save in a fresh slot before leaving the city.</li>
</ul>
`,
  }),

  act({
    path: "/actos/acto-1",
    section: "actos",
    title: "Act I — Three threads",
    tagline: "The city teaches you its three problems, and none of them has a quest marker.",
    description: "Act I of Shadows over Riva: Riva's districts, the Field of Boron, the guild, the first leads.",
    keywords: ["act 1", "city", "cemetery", "field of boron", "guild", "investigation"],
    body: `
<h2 id="lore">Lore</h2>
<p>Riva is a free port with the institutions of one: a council, a court, guilds, temples to Efferd,
Firun, Phex, Tsa and Travia — and, in the game's own Spanish naming, <em>Eferdo</em>, <em>Ferón</em> and
<em>Rhaja</em> for the first three. The city lives off trade and lives in fear; the siege has made the
streets suspicious and the authorities brittle.</p>
<p>The act is built on three questions that turn out to be one: why the orcs are coordinated, why bodies
vanish from the Field of Boron, and why the city needs the Hoberkians to be guilty.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Walk the districts: harbour, market, temple quarter, poor quarter.</li>
  <li>Visit the <strong>Field of Boron</strong> and get the cemetery thread.</li>
  <li>Work the guild and the court for permits and a commission.</li>
  <li>Leave the city for the mines only when you carry antidote and light.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Coordinates</th><th>Why go</th></tr>
<tr><td>Covered market (<em>Mercado cubierto</em>)</td><td>1535, −65</td><td>Gear, prices, rumours</td></tr>
<tr><td>Temples of Phex / Tsa / Efferd / Firun / Rahja</td><td>1720,370 · 3850,710 · 1190,260 · 1465,3410 · 3035,825</td><td>Healing, blessings, information</td></tr>
<tr><td>Inns: <em>Salón de Riva</em>, <em>El Kvill azul</em>, <em>Foso de la orilla</em></td><td>1900,380 · 1900,3425 · 2210,1805</td><td>Rest and rumours</td></tr>
<tr><td>Taverns: <em>El oído feliz</em>, <em>Doncella del puerto</em>, <em>Piel de zorro</em></td><td>2285,1230 · 1195,−45 · −935,3375</td><td>Contacts, gossip</td></tr>
<tr><td>Public baths, brothel, school</td><td>2170,−405 · −725,3255 · 1585,−325</td><td>Social leads, odd scenes</td></tr>
</table>
<p class="muted small">Full directory with all 32 entries in the <a href="/ciudad/">Riva page</a>.</p>

<h2 id="people">People</h2>
<ul>
  <li><strong>Burian Rodebrecht</strong> — helmet smith (1920, 590). Weapons left here are safe only if
      you never visit a second smith (see <code>R010</code>).</li>
  <li><strong>Caya Ascidia</strong> — bowyer (1800, −760).</li>
  <li><strong>Yeto Orbegast</strong> — tailor (2055, 3430).</li>
  <li><strong>Jette Hafgebel</strong> — rope maker (725, 1385).</li>
  <li><strong>Belona Huisdorn</strong> — herbalist (2075, 1810). Antidotes before the mines.</li>
  <li><strong>Quenya Polvo de estrella</strong> — fortune teller (2880, −1190).</li>
  <li><strong>Isida Ingstrok</strong> and <strong>Gorm Doldrecht</strong> — pawnbrokers (1495, 225 ·
      1500, 850).</li>
</ul>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R010</code> — the two-smith weapon loss. The single most expensive mistake in the act.</li>
  <li><code>R055</code> — the 20th street encounter never fires: late-act streets are quieter than
      intended.</li>
  <li><code>R037</code> — buying with a full inventory refunds only half; empty your pack before trading.</li>
  <li><code>R027</code>/<code>R028</code> — haggling text promises more than it gives; do not trust the
      discount line.</li>
</ul>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Three threads heard and noted.</li>
  <li>[ ] Antidote, light and arrows in the pack.</li>
  <li>[ ] Gear collected from any smith before visiting another.</li>
  <li>[ ] Save before leaving for the mines.</li>
</ul>
`,
  }),

  act({
    path: "/actos/acto-2",
    section: "actos",
    title: "Act II — The mines",
    tagline: "The first real dungeon, and the first proof that the orcs have a mind behind them.",
    description: "Act II of Shadows over Riva: the dwarven mines, the cart, the orc chieftain, the demon and the worm.",
    keywords: ["act 2", "mines", "zwergenbinge", "orc", "chieftain", "demon", "worm"],
    body: `
<h2 id="lore">Lore</h2>
<p>The dwarven mine of the region has fallen, and not to a horde: to a plan. Ore still moves, patrols
rotate, and the chieftain at the bottom is a sorcerer. When he dies, a <strong>worm</strong> leaves his
head — the first hard evidence that something else is wearing the orcs as a tool.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Reach the mine and descend through the galleries.</li>
  <li>Survive the mass fights: corridors are your only real advantage.</li>
  <li>Kill the chieftain and witness the demon and the worm.</li>
  <li>Return to Riva with the worm.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Feature</th><th>Note</th></tr>
<tr><td>Mine entrance</td><td>Checkpoint</td><td>Save and rest before entering</td></tr>
<tr><td>Cart rails</td><td>Agility test</td><td>If all pass, a fight and a barrier are skipped (<code>R052</code>)</td></tr>
<tr><td>Deep galleries</td><td>Mass combat</td><td>Watch <code>R040</code>: &gt;20 units can overflow</td></tr>
<tr><td>Chieftain's chamber</td><td>Boss + summon</td><td>Long fight; antidotes ready</td></tr>
</table>

<h2 id="people">People</h2>
<ul>
  <li><strong>The orc chieftain</strong> — sorcerer, summoner, host of the first worm.</li>
  <li><strong>The demon</strong> — summoned in the chieftain's last phase.</li>
  <li><strong>The worm</strong> — not an enemy; the clue. It escapes and sets the whole plot.</li>
</ul>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R052</code> — the cart skip: free time, lost loot.</li>
  <li><code>R040</code> — missiles at minimum range and large battles can crash the engine. Save before
      big rooms.</li>
  <li><code>R026</code> — if you use <em>Windsbraut</em> here, a failed cast can permanently cripple a
      hero. Avoid it in a dungeon.</li>
  <li><code>R021</code> — stack arrows before poisoning them, not after.</li>
</ul>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Antidote on two heroes.</li>
  <li>[ ] Light source and spare oil/torches.</li>
  <li>[ ] Save before the chieftain's chamber.</li>
  <li>[ ] Worm seen (act trigger).</li>
</ul>
`,
  }),

  act({
    path: "/actos/acto-3",
    section: "actos",
    title: "Act III — Hoberkians and the tower",
    tagline: "The city's scapegoats hold the key, and an island holds the notes.",
    description: "Act III of Shadows over Riva: the Hoberkian community, the swamp island, the mage tower and the name Borbarad.",
    keywords: ["act 3", "hoberkians", "island", "mage tower", "magierturm", "borbarad"],
    body: `
<h2 id="lore">Lore</h2>
<p>The Hoberkians are the game's invention and its conscience: a mixed-blood community the city blames
for the siege. They know the orcs, they read the change in them, and they point to a vanished sorcerer
who lived on an island in the swamp. His tower holds the plot: notes about <strong>Borbarad</strong>, two
worm queens, a lost cargo and a shipwreck in Riva's harbour.</p>
<p>Note the spelling: the game's own text says <strong>Borbarad</strong> (a character defines himself as
"rival of borbaradism"), not the "Borborad" some summaries use. See the <a href="/auditoria/">audit</a>.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Save the Hoberkian from the mob — that opens the community.</li>
  <li>Hear their account and the island lead.</li>
  <li>Travel to the island and search the tower: notes, letters, experiments.</li>
  <li>Come back knowing about the two queens and the harbour wreck.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Feature</th><th>Note</th></tr>
<tr><td>Hoberkian quarter</td><td>Social hub</td><td>Opens only after the rescue</td></tr>
<tr><td>Swamp island</td><td>Travel</td><td>Prepare light and curing</td></tr>
<tr><td>Tower corridors</td><td>Traps</td><td><code>R068</code>: leader down + traps = infinite loop</td></tr>
<tr><td>Tower study</td><td>Documents</td><td>The plot's core evidence</td></tr>
<tr><td>Lever doors</td><td>Puzzle</td><td>Counter-lever mechanic splits the party (<code>R051</code>)</td></tr>
</table>

<h2 id="people">People</h2>
<ul>
  <li><strong>The Hoberkian</strong> — the rescue that unlocks a whole act.</li>
  <li><strong>Rohezal de Amboß</strong> — scholar of anti-magic, self-described rival of borbaradism;
      the game's own link between the plot and the wider DSA world.</li>
  <li><strong>The vanished sorcerer</strong> — owner of the tower; his notes are the antagonist's paper
      trail.</li>
</ul>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R068</code> — the tower loop. Keep the leader alive or keep the party together.</li>
  <li><code>R047</code> — Transversalis in forbidden places duplicates the error; harmless but noisy.</li>
  <li><code>R051</code> — the subgroup at the counter lever is not reunited after the fight: check the
      party before moving on.</li>
  <li><code>R056</code> — the rope/lever switch cannot be toggled back (castle, same mechanic family).</li>
</ul>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Hoberkian saved.</li>
  <li>[ ] Tower searched: notes on Borbarad and the queens.</li>
  <li>[ ] Party reunited after every lever.</li>
  <li>[ ] Save before re-entering the tower corridors.</li>
</ul>
`,
  }),

  act({
    path: "/actos/acto-4",
    section: "actos",
    title: "Act IV — The wreck and the accusation",
    tagline: "The proof is under water; the trap is on dry land.",
    description: "Act IV of Shadows over Riva: the harbour wreck, the second worm queen and the murder accusation.",
    keywords: ["act 4", "wreck", "harbour", "queen", "accusation", "murder"],
    body: `
<h2 id="lore">Lore</h2>
<p>One queen reached the orcs. The second went down with a ship in Riva's harbour during a storm, and
that cargo is the missing half of the proof. Recovering it is the physical objective. The political one
is what follows: the city does not want the proof, it wants a culprit, and the party is convenient.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Locate the wreck in the harbour and dive.</li>
  <li>Recover the queen / the cargo manifest that proves the shipment.</li>
  <li>Take it to the magistrate and survive the accusation scene.</li>
  <li>Switch from investigation to movement: sewers, safe houses, the castle.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Feature</th><th>Note</th></tr>
<tr><td>Harbour</td><td>Dive point</td><td>Light, breathing, counted turns</td></tr>
<tr><td>Wreck interior</td><td>Underwater dungeon</td><td><code>R058</code>: random ship damage decreases per hero hit</td></tr>
<tr><td>Town hall / court</td><td>Accusation</td><td>The scene requires both proofs; see the stall below</td></tr>
<tr><td>Sewer entrances</td><td>Escape routes</td><td>Become the main road in Act V</td></tr>
</table>

<h2 id="people">People</h2>
<ul>
  <li><strong>The magistrate</strong> — denies the evidence, then weaponises it.</li>
  <li><strong>The harbour crews</strong> — sailors and dockers who remember the storm and the cargo.</li>
  <li><strong>The second queen</strong> — not a character but an object with consequences.</li>
</ul>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R058</code> — ship damage scales down as heroes get hit; counter-intuitive but exploitable
      for a safer dive.</li>
  <li><code>R037</code> — with a full pack, shops refund half; sell before buying dive gear.</li>
  <li><code>R055</code> — street encounters stop firing late in the game, which makes the escape easier.</li>
</ul>

<h3 id="stall">If the accusation never fires</h3>
<p>You are missing one of the two proofs. The usual gap is the tower notes or the cemetery thread. Talk to
the Hoberkians again; their dialogue changes once you hold both.</p>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Wreck searched, cargo recovered.</li>
  <li>[ ] Both proofs in hand before visiting the magistrate.</li>
  <li>[ ] Pack light for the escape.</li>
  <li>[ ] Save immediately after the accusation scene.</li>
</ul>
`,
  }),

  act({
    path: "/actos/acto-5",
    section: "actos",
    title: "Act V — Castle, sewers and the hive",
    tagline: "The last act is a corridor of systems: switches, water, mirrors and a queen.",
    description: "Act V of Shadows over Riva: the castle, the sewer route, the mirror fight and the final hive queen.",
    keywords: ["act 5", "castle", "sewers", "mirror fight", "hive", "queen", "ending"],
    body: `
<h2 id="lore">Lore</h2>
<p>The city has chosen its story and the party is outside it. What remains is to break into the
institutions that lied — the castle — and then into the organism that made the lie possible. The hive is
not a dungeon in the architectural sense: it is a body, with a queen whose death kills every child at
once.</p>

<h2 id="objectives">Objectives</h2>
<ul>
  <li>Enter the castle and find what the magistrate is hiding.</li>
  <li>Use the sewers to move without being seen.</li>
  <li>Win the mirror fight (mandatory in 1.01/1.12).</li>
  <li>Reach the queen and kill her. Everything else ends with her.</li>
</ul>

<h2 id="places">Places</h2>
<table>
<tr><th>Place</th><th>Feature</th><th>Note</th></tr>
<tr><td>Castle</td><td>Stealth + alarms</td><td>Rope/lever switch cannot be toggled back (<code>R056</code>)</td></tr>
<tr><td>Sewers</td><td>Route</td><td>Chest 0x489 never arms the flood timer (<code>R076</code>)</td></tr>
<tr><td>Final dungeon</td><td>One-shot events</td><td>Field 0x385 never sets its flag (<code>R059</code>); supply event never fires (<code>R071</code>)</td></tr>
<tr><td>Mirror chamber</td><td>Mandatory fight</td><td>Uncapped mirror attack (<code>R030</code>) + the famous crash</td></tr>
<tr><td>Queen's chamber</td><td>Boss</td><td>Children die with her</td></tr>
</table>

<h2 id="people">People</h2>
<ul>
  <li><strong>The magistrate</strong> — the last institutional obstacle.</li>
  <li><strong>The mirror images</strong> — copies of the party, including the odd seventh figure bug.</li>
  <li><strong>The hive queen</strong> — the end of the chain.</li>
</ul>

<h2 id="boss">The mirror fight and the crash</h2>
<div class="warn"><strong>This is the crash.</strong> The fight dies on a memory-layout bug (DPMI/XMS/EMS),
sometimes leaving an invincible phantom figure behind. The fix — 64 MB, XMS/EMS/UMB off,
<code>DSA3\\JEMMEX.EXE load noems</code> — is documented and shipped in the
<a href="/mods/borderless/">Borderless + Controller mod</a>. Full detail in <a href="/fixes/">Fixes</a>.</div>
<p>In the English 1.01 and German 1.12 builds the fight <strong>cannot be skipped</strong>; only the
bug-ridden German 1.00 allows <em>Visibili</em>/<em>Transversalis</em> bypasses. Save before entering.</p>

<h2 id="bugs">Bugs and warnings</h2>
<ul>
  <li><code>R030</code> — mirrors hit at 2× hero level, uncapped.</li>
  <li><code>R068</code> — the same trap loop can appear in tower-like corridors if the leader falls.</li>
  <li><code>R059</code>/<code>R071</code> — final-dungeon events that never fire or never reset.</li>
  <li><code>R076</code> — the flood timer never starts, removing the sewer pressure.</li>
</ul>

<h2 id="checklist">Checklist</h2>
<ul>
  <li>[ ] Memory fix active (JEMMEX + 64 MB).</li>
  <li>[ ] Save immediately before the mirror chamber.</li>
  <li>[ ] Party healed, antidotes and potions spent-free.</li>
  <li>[ ] Queen dead → ending.</li>
</ul>
`,
  }),
];

export default pages.map((p) => {
  const m = p.path.match(/^\/actos\/(prologo|acto-[1-5])$/);
  if (m) {
    const label = m[1] === "prologo" ? "the prologue" : "act " + m[1].split("-")[1];
    return { ...p, body: p.body + shots(m[1], 18, label) };
  }
  if (p.path === "/actos") {
    const covers = [
      ["prologo", "Prologue - The harbour", "/actos/prologo/"],
      ["acto-1", "Act I - Three threads", "/actos/acto-1/"],
      ["acto-2", "Act II - The mines", "/actos/acto-2/"],
      ["acto-3", "Act III - Hoberkians and the tower", "/actos/acto-3/"],
      ["acto-4", "Act IV - The wreck and the accusation", "/actos/acto-4/"],
      ["acto-5", "Act V - Castle, sewers and hive", "/actos/acto-5/"],
    ]
      .map(([k, l, h]) => actCover(k, l, h))
      .join("\n");
    return {
      ...p,
      body:
        p.body +
        `\n<h2 id="pictures">The acts, in pictures</h2>\n<p>One frame per act, from the recorded runs; each one opens that act's page.</p>\n<div class="shotgrid">\n${covers}\n</div>\n<p class="small muted">Every captured frame, act by act: <a href="/galeria-zonas/">the zone gallery</a>.</p>\n`,
    };
  }
  return p;
});
