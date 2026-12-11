import { readFileSync } from "node:fs";

const walk = JSON.parse(readFileSync(new URL("../data/walk.json", import.meta.url), "utf8"));

const byAct = {};
for (const f of walk) (byAct[f.act] = byAct[f.act] || []).push(f);

// reparte las capturas de un acto: todas las que hay, o una seleccion si son muchas
const strip = (act, max = 12) => {
  const list = (byAct[act] || []).slice().sort((a, b) => a.secs - b.secs);
  if (!list.length) return "";
  const step = Math.max(1, Math.floor(list.length / max));
  const pick = [];
  for (let i = 0; i < list.length && pick.length < max; i += step) pick.push(list[i]);
  return `<div class="shots">
${pick
  .map(
    (f) => `<figure><a href="/assets/img/walk/${f.file}" title="Open full size"><img src="/assets/img/walk/${f.file}"
alt="${act} — ${f.source} run at ${f.t}"></a>
<figcaption class="small muted">${f.source} · ${f.t}</figcaption></figure>`
  )
  .join("\n")}
</div>
<p class="small muted">${pick.length} of ${list.length} frames captured in this act.
<a href="/galeria-zonas/#${act}">All of them, with their times →</a></p>`;
};

export default [
  {
    path: "/walkthrough",
    section: "walkthrough",
    title: "Step-by-step walkthrough",
    tagline: "Do this, then this: the campaign as an ordered checklist, act by act.",
    description: "Atomic step-by-step walkthrough for Shadows over Riva: numbered actions for the prologue and the five acts, with saves, items and warnings.",
    keywords: ["walkthrough", "step by step", "guide", "checklist", "acts", "objectives"],
    body: `
<p class="lead">This is the order that works, written as steps you can finish before reading the next line. It
is deliberately blunt: no lore, no detached commentary, just what to do in the game and what will go wrong if you
do it in the wrong order.</p>

<p style="font-size:.95em"><span class="badge">verify</span> marks a step that depends on a fight or a dice roll,
so you may have to try it twice.</p>

<p class="muted small">The screenshots between acts are frames from <strong>AmenAnthem</strong>'s Any% and 100%
runs, with his four split tables taken from the same recordings.</p>

<div class="note"><strong>Before step one.</strong> Party with a healer and a locksmith, antidotes on two heroes, a
light source, and a save in a fresh slot. Controls: <a href="/tecnico/">Tech</a>. Crash fix installed:
<a href="/fixes/">Fixes</a>.</div>

<h2 id="p">Prologue — arrival</h2>
<ol>
  <li><strong>Create or import the party.</strong> Import keeps level and gear; new characters give you control of the build.</li>
  <li><strong>Buy gear at the harbour market</strong> (market coordinates 1535, −65): weapons, arrows, two antidotes.</li>
  <li><strong>Sleep at an inn</strong> and save. <span class="badge">verify</span> if the innkeeper charges per night.</li>
  <li><strong>Visit the temple of Travia</strong> (−1050, 2440). Heal, note the priestess <em>Leta Notjes</em>, buy basic potions.</li>
  <li><strong>Walk the market again</strong> and talk to everyone. Collect three rumours.</li>
  <li><strong>Go to the town hall</strong> (1925, 1240) and present yourself to the magistrate. He refuses; that is the plot.</li>
  <li><strong>Visit the court</strong> (1860, −365) and the guild for a permit or commission that takes you outside the wall.</li>
  <li><strong>Save</strong>, then leave the city toward the dwarven mine.</li>
</ol>

${strip("prologo")}

<h2 id="a1">Act I — Three threads</h2>
<ol>
  <li><strong>Enter the cemetery (Field of Boron)</strong> and walk it fully. Note the missing graves.</li>
  <li><strong>Ask at the temple of Boron</strong> <span class="badge">verify</span> about the disappearances.</li>
  <li><strong>Talk to the guard captain</strong> near the market; the siege is his problem and he says so.</li>
  <li><strong>Visit the taverns</strong> (2285, 1230 · 1195, −45 · −935, 3375): listen, do not buy.</li>
  <li><strong>Check the pawnbrokers</strong> (1495, 225 · 1500, 850) for cheap gear.</li>
  <li><strong>Deliver any weapon to the smith Burian Rodebrecht</strong> (1920, 590) only if you will not visit a second smith — see <code>R010</code>.</li>
  <li><strong>Buy antidotes from Belona Huisdorn</strong> (2075, 1810). Two, minimum.</li>
  <li><strong>Return to the guild</strong> and insist until the mine commission appears <span class="badge">verify</span>.</li>
  <li><strong>Save in a new slot</strong>, then travel to the mine.</li>
</ol>

${strip("acto-1")}

<h2 id="a2">Act II — The mines</h2>
<ol>
  <li><strong>Rest before entering</strong> the mine; the first rooms are dense with enemies.</li>
  <li><strong>Clear the entrance rooms</strong> using corridors: one enemy at a time.</li>
  <li><strong>Take the cart</strong>. Decide now: pass agility with everyone to skip a fight (<code>R052</code>) or fail on purpose for loot.</li>
  <li><strong>Loot the side galleries</strong> before descending. <span class="badge">verify</span> chest contents.</li>
  <li><strong>Save</strong> immediately before the big chamber.</li>
  <li><strong>Fight the orc chieftain.</strong> Antidote on the tank, healing on standby; expect a summon.</li>
  <li><strong>Watch the worm leave the body.</strong> That is the act trigger — do not leave without seeing it.</li>
  <li><strong>Return to Riva</strong> and save.</li>
</ol>

${strip("acto-2")}

<h2 id="a3">Act III — Hoberkians and the tower</h2>
<ol>
  <li><strong>Find the mob scene</strong> in the poor quarter <span class="badge">verify</span> and save the Hoberkian.</li>
  <li><strong>Talk to the Hoberkians twice.</strong> The second conversation is the one with the island lead.</li>
  <li><strong>Prepare</strong> light, curing and perception before the island.</li>
  <li><strong>Enter the tower</strong> and move slowly: traps punish running.</li>
  <li><strong>Keep the leader alive</strong> — if he falls with the party standing, the original can loop (<code>R068</code>).</li>
  <li><strong>Throw every lever twice</strong> and check the party after each one (<code>R051</code>).</li>
  <li><strong>Read the study.</strong> You need the notes about the two queens and the shipwreck.</li>
  <li><strong>Save</strong>, leave the island, return to Riva.</li>
  <li><strong>Talk to the Hoberkians again</strong> with the notes in hand; the dialogue changes.</li>
</ol>

${strip("acto-3")}

<h2 id="a4">Act IV — The wreck</h2>
<ol>
  <li><strong>Ask at the harbour</strong> about the storm and the lost cargo.</li>
  <li><strong>Sell surplus gear</strong> first: a full pack makes shops refund half (<code>R037</code>).</li>
  <li><strong>Buy dive preparation</strong>: light, breathing, healing.</li>
  <li><strong>Save before diving.</strong></li>
  <li><strong>Dive and search the wreck.</strong> Do not fight what you can walk past.</li>
  <li><strong>Recover the proof</strong> and leave before your resources run out.</li>
  <li><strong>Save in a new slot.</strong></li>
  <li><strong>Take the proof to the magistrate.</strong> The accusation scene fires only with both proofs (tower notes + wreck).</li>
  <li><strong>After the scene, move immediately</strong> to the sewers; do not linger in the streets.</li>
</ol>

${strip("acto-4")}

<h2 id="a5">Act V — Castle and hive</h2>
<ol>
  <li><strong>Enter the sewer network</strong> and use it to reach the castle side.</li>
  <li><strong>Open chest <code>0x489</code></strong> knowing the flood timer never arms (<code>R076</code>) — free time.</li>
  <li><strong>Enter the castle</strong> with stealth and a good excuse. Avoid alarms.</li>
  <li><strong>Search the magistrate's rooms</strong> for what he hid.</li>
  <li><strong>Save in a new slot</strong> before the final dungeon.</li>
  <li><strong>Push through the hive corridors</strong>; do not clear them, walk to the queen.</li>
  <li><strong>Save before the mirror chamber.</strong> Mandatory fight in 1.01/1.12.</li>
  <li><strong>Win the mirrors</strong> with sturdy front-liners (<code>R030</code>: uncapped attack).</li>
  <li><strong>Heal fully</strong> before the queen's chamber.</li>
  <li><strong>Kill the queen.</strong> Her children die with her; the fight ends when she does.</li>
  <li><strong>Watch the ending.</strong> The game closes the hive, not the cult.</li>
</ol>

${strip("acto-5")}

<h2 id="rules">Ten rules that keep a run alive</h2>
<ol>
  <li>Save before every door you cannot see through.</li>
  <li>Two antidotes, two healers' worth of potions.</li>
  <li>Never leave gear at two smiths.</li>
  <li>Corridors beat open ground.</li>
  <li>Control spells beat damage spells.</li>
  <li>Let the enemy come to you.</li>
  <li>Flee when the fight is lost; the game continues.</li>
  <li>Spend consumables in the final act, not after it.</li>
  <li>Empty the pack before trading.</li>
  <li>If a scene does not fire, you are missing a dialogue, not a switch.</li>
</ol>
`,
  },
];
