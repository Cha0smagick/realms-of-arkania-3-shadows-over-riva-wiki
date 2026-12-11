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
<p class="lead">You will spend most of this game walking a city and asking questions. There are dungeons, and
some of them are long, but the thing that stops people is almost never a fight. It is not knowing which of the
twelve conversations in front of them was the one that mattered.</p>

<p>What follows is the order that works. It names the three places that stall most players and the bugs that make
those places worse, because a 1996 game will happily let you walk into both.</p>

<h2 id="before">Before you start</h2>
<p>Four things, and the first one is not optional.</p>
<ul>
  <li><strong>Save in rotation.</strong> Not one slot, not two. Some decisions close doors and the game does not
  warn you when you make them.</li>
  <li><strong>Bring a locksmith and a healer.</strong> Without lockpicking you skip content; without healing the
  mines will kill you on the way back.</li>
  <li><strong>Talk to people twice.</strong> NPCs rewrite their conversations as the acts advance. A topic often
  appears only after you have heard a different one, sometimes from a different person.</li>
  <li><strong>Keep notes outside the game.</strong> The diary records almost nothing.</li>
</ul>

${shots(["prologo", "acto-1"], 14, "the prologue and Act I")}

<h2 id="act-1">Act I: arrival in a besieged city</h2>
<p>The party walks into Riva and stays there for a while. Market, temples, inns, the guild, the magistrate's
palace. Nothing in this act needs killing; what it needs is that you understand who is lying to whom.</p>
<p>Hear the three versions of the problem before you commit to any of them: the orcs at the wall, the bodies
disappearing from the cemetery, and the city's grudge against the Hoberkians. Present yourself to the magistrate
and let him refuse you. That refusal is the plot, not a dead end.</p>
<p>Then go to the cemetery. The Field of Boron gates several leads and one night scene that most players never
see, and the equipment shops are where you buy the gear that has to last two acts. Finish by getting the
commission that takes you outside the wall: the dwarven mines.</p>

${shots("acto-2", 12, "Act II")}

<h2 id="act-2">Act II: the dwarven mines</h2>
<p>First real trip out of the city. The mine is occupied, and the orcs in it are not a rabble: patrols, traps,
a chain of command. Take antidotes, take ammunition, and rest before you go in.</p>
<p>About halfway down there is a stretch of mine cart. If the whole party passes the agility test, the original
game skips a fight and a gate (bug <code>R052</code>). If you want the loot, fail it on purpose.</p>
<p>Fights with large groups are where the engine starts to strain. Save before the big chamber, not after. The act
ends with the chieftain, a summoned demon, and a worm that leaves the body.</p>

${shots("acto-3", 12, "Act III")}

<h2 id="act-3">Act III: Hoberkians and the mage's tower</h2>
<p>You come back with a worm nobody can read. The only people who can are the Hoberkians, and the city is about to
lynch them. Step in. That single decision opens their quarter, their trust and the name of the sorcerer on the
island.</p>
<p>Then the tower. It has corridor traps and a lever-door stretch, and if the party ends up with only the leader
standing, the original game can loop forever (<code>R068</code>). Keep everyone upright, or keep them together.
<em>Transversalis</em> does not work in some rooms and the game says so twice (<code>R047</code>).</p>
<p>What you are looking for is paper: notes, letters, and the name Borbarad. Bring back the count of queens.</p>

${shots("acto-4", 12, "Act IV")}

<h2 id="act-4">Act IV: the wreck and the accusation</h2>
<p>The second queen went down with a ship in the harbour. Diving for it is the physical part: water, darkness,
limited turns. Surviving the magistrate afterwards is the other part.</p>
<p>If he does not react to the evidence, you are missing a piece, and it is almost always in the tower or the
cemetery. The game wants both before the accusation scene fires. Talk to the Hoberkians again; their dialogue
changes once you have the second thread.</p>

${shots("acto-5", 12, "Act V")}

<h2 id="act-5">Act V: castle, sewers and hive</h2>
<p>The party stops investigating and starts running. Riva plays differently now: locked doors, guards, and the
sewers as a road. Get into the castle, find what the magistrate buried, and use the tunnels to move without being
seen.</p>
<p>In the hive, two things will hurt you. The flood timer and the one-shot events are easy to trigger early
(<code>R059</code>, <code>R076</code>), and the mirrors hit harder than anything else in the game because their
attack is not capped (<code>R030</code>). Put your sturdiest fighters in front and leave the mage at the back.</p>

<h2 id="ending">The ending</h2>
<p>The last fight is a race against the queen and her brood. You do not need a perfect party, you need an intact
one: healing, antidotes, everybody alive when the door opens.</p>
<p class="muted small">The mirror scene before it can block the original game outright. You can walk around it by
not triggering the encounter; it is listed in <a href="/secretos/">secrets</a> and solved in
<a href="/fixes/">Fixes</a>.</p>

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
