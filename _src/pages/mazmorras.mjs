export default [
  {
    path: "/mazmorras",
    section: "mazmorras",
    title: "Dungeons and locations",
    tagline: "Mines, sewers, tower, wreck, castle and hive: what to expect from each one.",
    description: "Locations in Realms of Arkania 3: dwarven mines, Riva sewers, mage tower, harbour wreck, castle and final hive.",
    keywords: ["dungeons", "mines", "sewers", "tower", "wreck", "castle", "hive"],
    body: `
<p class="lead">The game alternates the city with six closed locations. Each has its own mechanic and its
own favourite way to kill you. Here they are in order of appearance, with what to bring.</p>

<h2 id="mines">The dwarven mines (Zwergenbinge)</h2>
<p>First big location outside the wall. Galleries with mine-cart rails and an organised orc garrison.</p>
<ul>
  <li><strong>Bring:</strong> antidote, bandages, ammunition, a light source.</li>
  <li><strong>Watch for:</strong> pit traps, crossing patrols, and the cart: one stretch requires an
      agility test, and if the whole party passes, the original skips content (<code>R052</code>).</li>
  <li><strong>Boss:</strong> the orc chieftain. A long fight with a summon. Save first.</li>
</ul>

<h2 id="sewers">The sewers of Riva (Kanalisation)</h2>
<p>The city below. Wet corridors, rats, smugglers and a lever-operated door.</p>
<ul>
  <li><strong>Bring:</strong> light, healing, something blunt for what does not bleed.</li>
  <li><strong>Watch for:</strong> the sluice system. One chamber has a flood timer: open it too early and
      the water eats your turns (<code>R076</code>).</li>
  <li><strong>Shortcut:</strong> the way to cross the city when the streets are watched.</li>
</ul>

<h2 id="tower">The mage's tower (Magierturm)</h2>
<p>The swamp island. You do not come here to fight: you come to read. But the mage left traps.</p>
<ul>
  <li><strong>Bring:</strong> high perception, a locksmith, and patience for levers.</li>
  <li><strong>Watch for:</strong> corridor traps and the lever-door stretch. If the leader falls while
      the party lives, the original can loop forever (<code>R068</code>).</li>
  <li><strong>What you find:</strong> the notes about <strong>Borbarad</strong>, the two queens and the
      harbour shipwreck.</li>
</ul>

<h2 id="wreck">The harbour wreck</h2>
<p>Underwater, in the harbour. The shortest location and the tensest: darkness, water and counted turns.</p>
<ul>
  <li><strong>Bring:</strong> light, breathing (or the right spell), healing.</li>
  <li><strong>Watch for:</strong> running out of air or light; underwater combat is miserable without
      preparation.</li>
  <li><strong>What you find:</strong> the second queen and the proof that breaks the official story.</li>
</ul>

<h2 id="castle">The castle (Schloss)</h2>
<p>The political scenario turned maze. Guards, locked doors and a service stair almost nobody finds.</p>
<ul>
  <li><strong>Bring:</strong> stealth, charisma (for excuses) and lockpicking.</li>
  <li><strong>Watch for:</strong> alarms; a fight in the wrong corridor fills the castle with enemies.</li>
  <li><strong>Switches:</strong> the rope/lever mechanism in the tower has a broken index in the
      original (<code>R056</code>).</li>
</ul>

<h2 id="hive">The hive (Enddungeon)</h2>
<p>The close. An organism, not a building: tunnels, eggs, children and the queen.</p>
<ul>
  <li><strong>Bring:</strong> everything. This is the moment to spend potions and scrolls.</li>
  <li><strong>Watch for:</strong> one-shot events. One trigger never resets (<code>R059</code>) and one
      supply event never fires when depleted (<code>R071</code>).</li>
  <li><strong>The rule:</strong> the children die with the queen. The fight is not won by killing bugs:
      it is won by reaching her with the party intact.</li>
</ul>

<h2 id="table">Summary</h2>
<table>
<tr><th>Location</th><th>Main danger</th><th>Key</th></tr>
<tr><td>Mines</td><td>Combat volume</td><td>Antidote and a prior save</td></tr>
<tr><td>Sewers</td><td>Sluices and flooding</td><td>Lever order</td></tr>
<tr><td>Tower</td><td>Traps and the door loop</td><td>Perception and a living leader</td></tr>
<tr><td>Wreck</td><td>Air, light and turns</td><td>Magical preparation</td></tr>
<tr><td>Castle</td><td>Alarms</td><td>Stealth and a good excuse</td></tr>
<tr><td>Hive</td><td>Attrition</td><td>Reserves, and reaching the queen</td></tr>
</table>

<p class="muted small">Pending (see PLAN.md): maps of each dungeon with traps, chests and levers marked.</p>
`,
  },
];
