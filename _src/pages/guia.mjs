import { shots } from "../shots.mjs";

export default [
  {
    path: "/guia",
    section: "guia",
    title: "Progress guide",
    tagline: "The order of the acts, what each one expects from you, and the points where the game really gets stuck.",
    description: "Realms of Arkania III guide by acts: arrival in Riva, the mines, the Hoberkians, the mage tower, the wreck, the castle and the final hive.",
    keywords: ["guide", "walkthrough", "acts", "mines", "hoberkians", "tower", "wreck", "castle", "ending"],
    body: `
<p class="lead">Shadows over Riva is not explored through corridors: it is investigated. The structure is
a list of threads that open and close, and the game expects you to carry several at once. This guide
orders those threads without spoiling what is better discovered.</p>

<div class="warn"><strong>Stuck-point warning:</strong> three places stop most players, and not through
their own fault — the city guild (if you miss the right person), the harbour wreck, and the castle
door. Each has its own section below.</div>

<h2 id="before">Before you start</h2>
<ul>
  <li><strong>Save often, in different slots.</strong> The game allows few mistakes and some decisions
      close doors.</li>
  <li><strong>Bring a locksmith and a healer.</strong> Without lockpicking and healing, this is a
      different (and worse) game.</li>
  <li><strong>Talk to everyone twice.</strong> NPCs change their conversation with progress. A topic
      only appears after you have heard another.</li>
  <li><strong>Take notes.</strong> The automatic diary records little; the real leads are remembered or
      written down.</li>
</ul>

${shots(["prologo", "acto-1"], 14, "the prologue and Act I")}

<h2 id="act-1">Act I — Arrival in a besieged city</h2>
<p>The party enters Riva. The city is the hub: market, temples, inns, guilds and the magistrate's
palace. The act's objective is not to kill anything, but to <strong>understand the board</strong>.</p>
<h3>Objectives</h3>
<ul>
  <li>Settle in: lodging, basic gear and supplies.</li>
  <li>Hear all three versions of the problem: the orc siege, the cemetery disappearances, and the
      resentment against the Hoberkians.</li>
  <li>Present yourself to the magistrate. His refusal is not a bug: it is the plot.</li>
  <li>Get the first permit or commission that takes you outside the wall: the <strong>dwarven
      mines</strong>.</li>
</ul>
<h3>Do not skip</h3>
<ul>
  <li>The <strong>Field of Boron</strong> (cemetery). It gates several leads and a night scene many
      players miss.</li>
  <li>The equipment shops: here you buy what must last the first two acts.</li>
</ul>

${shots("acto-2", 12, "Act II")}

<h2 id="act-2">Act II — The dwarven mines</h2>
<p>The first serious trip out of the city. The mines are occupied and the orc chieftain is no brute:
coordinated patrols, traps and a hierarchy.</p>
<h3>Objectives</h3>
<ul>
  <li>Enter the mine and push to the bottom.</li>
  <li>Face the chieftain. Bring antidote, healing and ammunition: it is a long fight.</li>
  <li>Witness the act's ending: the summoned demon and the worm that leaves the dead chieftain.</li>
</ul>
<h3>Warnings</h3>
<ul>
  <li>The mine <strong>cart</strong> has an agility-test stretch. If the whole party passes, the
      original game skips a fight and a gate opening; documented as bug <code>R052</code>
      (<a href="/secretos/">see fixes</a>).</li>
  <li>Fights against large groups are where the original engine strains: save first.</li>
</ul>

${shots("acto-3", 12, "Act III")}

<h2 id="act-3">Act III — Hoberkians and the mage's tower</h2>
<p>Back in the city with uncomfortable evidence: a worm. The only people who can read it are the
Hoberkians, and they are about to be lynched.</p>
<h3>Objectives</h3>
<ul>
  <li>Save the Hoberkian from the mob. That switch opens their quarter and their trust.</li>
  <li>Hear their account of the orc change and the name of the <strong>sorcerer on the island</strong>.</li>
  <li>Travel to the swamp island and search his <strong>tower</strong>: notes, letters, the name
      Borbarad.</li>
  <li>Return with the information about the two <strong>worm queens</strong>.</li>
</ul>
<h3>Warnings</h3>
<ul>
  <li>The tower has corridor traps and a lever-door stretch. If the party is left with only the leader
      conscious, the original can loop forever (<code>R068</code>).</li>
  <li><strong>Transversalis</strong> (teleport) does not work in certain places: the game warns you, and
      a bug duplicated the message (<code>R047</code>).</li>
</ul>

${shots("acto-4", 12, "Act IV")}

<h2 id="act-4">Act IV — The wreck and the accusation</h2>
<p>The second queen went down with a ship in the harbour. Recovering it is the physical objective;
surviving what follows is the political one.</p>
<h3>Objectives</h3>
<ul>
  <li>Locate the wreck and dive. Water, darkness and limited turns are the enemy.</li>
  <li>Recover the missing proof.</li>
  <li>Take it to the magistrate… and discover the murder charge.</li>
</ul>
<h3>The classic stall</h3>
<p>If the magistrate does not react to the evidence, the missing thread is usually in the <strong>tower</strong>
or in the <strong>cemetery</strong>: the game requires <em>both</em> pieces before the accusation scene
fires. Talk to the Hoberkians again — their dialogue changes.</p>

${shots("acto-5", 12, "Act V")}

<h2 id="act-5">Act V — Castle, sewers and hive</h2>
<p>The party moves from investigating to fleeing. The city is played differently: locked doors, guards,
and the sewers as a highway.</p>
<h3>Objectives</h3>
<ul>
  <li>Enter the <strong>castle</strong> and find what the magistrate is hiding.</li>
  <li>Use the <strong>sewers</strong> to move unseen.</li>
  <li>Reach the <strong>hive</strong> and kill the queen. Without a queen, her children die.</li>
</ul>
<h3>Warnings</h3>
<ul>
  <li>The final dungeon has one-shot events and a flood timer: open the wrong chamber early and it gets
      worse (<code>R059</code>, <code>R076</code>).</li>
  <li>The mage's mirrors have an uncapped attack in the original (<code>R030</code>): fight with sturdy
      front-liners.</li>
</ul>

<h2 id="ending">The ending</h2>
<p>The final fight is a race: the queen, her children and the clock. The game does not ask for a perfect
party, it asks for an <strong>intact</strong> one: arrive with healing, antidotes and everyone alive.</p>
<p class="muted small">There is a scene before the final battle (the mirrors) that can block the original
game. In practice it is avoided by not triggering the encounter; documented in
<a href="/secretos/">secrets</a> and fixed in <a href="/fixes/">Fixes</a>.</p>

<h2 id="classic-errors">Classic errors that cost a run</h2>
<table>
<tr><th>Symptom</th><th>Cause</th><th>Solution</th></tr>
<tr><td>The smith loses your weapons</td><td>Original bug with the second smith (<code>R010</code>)</td><td>Never leave gear at two smiths; collect before switching</td></tr>
<tr><td>A hero is permanently "dull"</td><td><em>Windsbraut</em> and the <em>Dumpfschädel</em> (<code>R026</code>)</td><td>Avoid the spell or use the patched build</td></tr>
<tr><td>I cannot find the next lead</td><td>An unread dialogue with an NPC</td><td>Talk twice to everyone involved in the act</td></tr>
<tr><td>The party cannot rest</td><td>Danger zone or active event</td><td>Leave for an inn or a safe area</td></tr>
<tr><td>Crash at the mirror fight</td><td>Memory layout (DPMI/XMS/EMS)</td><td>See <a href="/fixes/">Fixes</a></td></tr>
</table>
`,
  },
];
