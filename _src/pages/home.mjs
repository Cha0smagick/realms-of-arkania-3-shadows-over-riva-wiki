export default [
  {
    path: "/",
    section: "home",
    title: "La Sombra sobre Riva",
    tagline: "The definitive wiki for <em>Realms of Arkania III: Shadows over Riva</em>: lore, walkthrough, secrets, mods and the rescued Spanish release.",
    description: "Complete wiki for Realms of Arkania III: Shadows over Riva (Attic, 1996): guide, characters, Riva, dungeons, gear, combat, secrets, documented bugs and mods.",
    keywords: ["Realms of Arkania", "Shadows over Riva", "Sombra sobre Riva", "DSA", "Attic", "RPG", "wiki", "guide"],
    toc: false,
    body: `
<p class="kicker">Attic Entertainment · 1996 · Das Schwarze Auge</p>
<p class="lead">A harbour city under siege by orcs that have learned to move at night. A magistrate who would
rather hang you than listen to you. And a worm that comes in through your nose while you sleep.</p>

<p>That is the third Arkania game, and the one nobody wrote down properly. Its rules sat in a German boxed set, its
maps on a fan page that died, its bugs in a mail archive, and the Spanish version in a zip file nobody could
install. This wiki puts the pieces back together, and where a piece was missing it says so.</p>

<div class="grid" style="margin:26px 0">
  <a class="card" href="/guia/"><img class="cardicon" src="/assets/img/anim/spinne_s21.gif" alt="" loading="lazy"><h3>Progress guide</h3><p>Prologue, five acts and the finale, with objectives and warnings.</p></a>
  <a class="card" href="/personajes/"><img class="cardicon" src="/assets/img/anim/golem_s20.gif" alt="" loading="lazy"><h3>Build a party</h3><p>Races, professions, attributes, talents and spells.</p></a>
  <a class="card" href="/bestiario/"><img class="cardicon" src="/assets/img/anim/ghul_s21.gif" alt="" loading="lazy"><h3>Bestiary</h3><p>65 monsters, drawn from the game's own artwork.</p></a>
  <a class="card" href="/ciudad/"><img class="cardicon" src="/assets/img/anim/kaufmann_s21.gif" alt="" loading="lazy"><h3>Riva</h3><p>Districts, shops, temples and who lives where.</p></a>
  <a class="card" href="/fixes/"><img class="cardicon" src="/assets/img/anim/golem_s20.gif" alt="" loading="lazy"><h3>Fixes</h3><p>The final-boss crash, solved. The 52 documented engine bugs.</p></a>
  <a class="card" href="/mods/"><img class="cardicon" src="/assets/img/anim/zwerg_s22.gif" alt="" loading="lazy"><h3>Mods</h3><p>Borderless + controller, and the rescued Spanish translation.</p></a>
</div>

<h2 id="what">The game</h2>
<p><strong>Realms of Arkania III: Shadows over Riva</strong> (<em>Das Schwarze Auge: Schatten über Riva</em>) came
out in December 1996 from <strong>Attic Entertainment Software</strong>, on CD-ROM only. It runs on <em>Das Schwarze
Auge</em>, the German tabletop system, and it was the last of the trilogy. TopWare published it in Germany; Sir-Tech
brought the English build to North America in May 1997.</p>
<p>The first two games sent you across a continent. This one keeps you in <strong>Riva</strong>, a port city built
denser than anything in <em>Blade of Destiny</em> or <em>Star Trail</em>: every shop has a name, every name has a
schedule, and the plot lives in conversations rather than in corridors.</p>

<h2 id="why">What is in here, and why</h2>
<p>Four things made this worth the work.</p>
<ul>
  <li><strong>The bugs.</strong> Fifty-two of them, each with the registry number the community gave it. Some cost you
  a fight. <code>R010</code> costs you Artherion's sword, permanently, if you visit the wrong smith.</li>
  <li><strong>The final boss crash.</strong> The game dies at the hive queen on many modern machines. The fix is a
  DOS memory-manager swap, and it is on the <a href="/fixes/">fix page</a> with the steps the speedrunners use.</li>
  <li><strong>The numbers.</strong> 477 items with the price and weight the game actually charges, 84 spells with the
  three attributes each one is rolled against, 65 creatures, 31 places in the city with engine coordinates.</li>
  <li><strong>The two mods.</strong> Borderless 1920×1080 with an Xbox controller, and the Spanish translation that
  shipped with the game and then vanished from every download.</li>
</ul>
<p>And because the game is old enough that nobody films it, the <a href="/walkthrough/">walkthrough</a> carries
screenshots taken from AmenAnthem's Any% and 100% runs: 580 frames of the game as it actually looks, credited on
every page that uses them.</p>

<h2 id="status">Where it stands</h2>
<p>The plan and the open gaps live in
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/PLAN.md">PLAN.md</a>.
Pages that are still partial say so where the gap is, not in a banner at the top.</p>

<h2 id="factsheet">Fact sheet</h2>
<table>
<tr><th>Developer</th><td>Attic Entertainment Software</td></tr>
<tr><th>Publishers</th><td>TopWare (Germany, 1996) · Sir-Tech (US, 1997) · U.S. Gold (UK)</td></tr>
<tr><th>Design</th><td>Guido Henkel, Hans-Jürgen Brändle, Horst Weidle</td></tr>
<tr><th>Music</th><td>Guido Henkel</td></tr>
<tr><th>Platform</th><td>MS-DOS (CD-ROM), 640×480 SVGA</td></tr>
<tr><th>Genre</th><td>Turn-based RPG, first person + isometric combat</td></tr>
<tr><th>Series</th><td><em>Blade of Destiny</em> (1992) · <em>Star Trail</em> (1994) · <em>Shadows over Riva</em> (1996)</td></tr>
<tr><th>Where to buy</th><td><a href="https://store.steampowered.com/app/270760/" rel="noopener"><strong>Steam — Realms of Arkania 3: Shadows over Riva Classic</strong></a></td></tr>
</table>

<div class="note"><strong>Buy the game.</strong> Everything here was pulled out of a legitimate copy, and it is still
on sale. <a href="https://store.steampowered.com/app/270760/" rel="noopener">Realms of Arkania 3 on Steam</a>.</div>

<figure>
  <img src="/assets/img/menu.jpg" alt="Main screen of Shadows over Riva at the harbour" loading="lazy">
  <figcaption>The harbour of Riva, first screen of a new game. Own capture, 1920×1080 borderless.</figcaption>
</figure>
`,
  },
];
