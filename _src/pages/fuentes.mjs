export default [
  {
    path: "/galeria",
    section: "galeria",
    title: "Gallery",
    tagline: "Own captures: the game running today, in English and in the rescued Spanish version.",
    description: "Screenshots of Realms of Arkania 3: Shadows over Riva, including the rescued Spanish version.",
    keywords: ["gallery", "screenshots", "images", "spanish"],
    toc: false,
    body: `
<p class="lead">Every capture is from this house's install, at 1920×1080 borderless. No third-party
images.</p>

<div class="gallery">
  <figure>
    <img src="/assets/img/menu.jpg" alt="Harbour of Riva at the start of the game" loading="lazy">
    <figcaption>The harbour of Riva, first screen.</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/dialogo.jpg" alt="Dialogue with the priestess in the temple" loading="lazy">
    <figcaption>NPC dialogue: portraits and text, half the game.</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/es-templo.jpg" alt="Temple of Travia in the Spanish version" loading="lazy">
    <figcaption>The rescued Spanish version: "Templo de Travia en Riva".</figcaption>
  </figure>
  <figure>
    <img src="/assets/img/intro.jpg" alt="Intro cinematic" loading="lazy">
    <figcaption>One of the opening video sequences.</figcaption>
  </figure>
</div>

<h2 id="extracted">Art extracted from the game files</h2>
<p>Beyond screenshots, the <a href="/bestiario/">bestiary</a> uses the real monster portraits decoded from
<code>RIVA.ALF</code> (NVF container, PP20 compression). 65 figures at 32×40 pixels, shown at 4× with
nearest-neighbour scaling.</p>

<h2 id="pending">What is missing</h2>
<p>The gallery will grow with captures of isometric combat, character creation, inventory, Riva's automap
and the dungeons. It is on the <a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/blob/main/PLAN.md">PLAN.md</a> backlog.</p>
`,
  },
  {
    path: "/fuentes",
    section: "fuentes",
    title: "Sources and credits",
    tagline: "Where every fact comes from, and who to thank.",
    description: "Sources used in the Shadows over Riva wiki, and credits for the game and the community.",
    keywords: ["sources", "credits", "bibliography", "attribution"],
    body: `
<h2 id="game">The game</h2>
<p><em>Das Schwarze Auge: Schatten über Riva</em> / <em>Realms of Arkania III: Shadows over Riva</em>.
Developed by <strong>Attic Entertainment Software</strong> (1996). Published by TopWare (Germany, 1996),
Sir-Tech (US, 1997) and U.S. Gold (UK). Design: Guido Henkel, Hans-Jürgen Brändle, Horst Weidle.
Music: Guido Henkel. Cover art: Ugurcan Yüce. <i>Das Schwarze Auge</i> is the property of Ulisses Spiele.

<h2 id="own-data">Own data</h2>
<ul>
  <li><strong>Grimoire and Riva directory:</strong> extracted from the Spanish build's <code>RIVA.ALF</code>
      (spell table and the engine's location table with map coordinates).</li>
  <li><strong>Bestiary:</strong> monster portraits decoded from <code>MONPICS.NVF</code> (NVF + PP20) and
      names from <code>MONNAMES.LXT</code>, from the same archive.</li>
  <li><strong>Controls:</strong> the German manual shipped with the digital edition
      (<code>DOKUMENTE/Schatten_ueber_Riva.pdf</code>).</li>
  <li><strong>Captures:</strong> own install, 1920×1080 borderless.</li>
  <li><strong>Version comparison:</strong> English CD of the digital edition against the Spanish Computer
      Gaming World CD; executable overlap measured by byte-window hashing.</li>
</ul>

<h2 id="community">Community and preservation</h2>
<ul>
  <li><strong>MeowMuhMuhCow/riva</strong> — byte-exact source reconstruction and <code>BUGFIXES.md</code>
      with the 52 documented defects (base of the <a href="/secretos/">secrets</a> page).</li>
  <li><strong>romatthe/OpenShadows</strong> — engine reimplementation; the ALF and NVF decoders came from
      here.</li>
  <li><strong>Wiki Aventurica</strong> — DSA canon: Riva's founding, temples, geography.</li>
  <li><strong>crystals-dsa-foren.de</strong> — mirror-fight crash, JEMMEX and CSDPMI threads.</li>
  <li><strong>speedrun.com</strong> — Steam version notes and the loading-screen behaviour.</li>
  <li><strong>Stefan Schatzl</strong> — the 1997 FAQ, context of the era.</li>
  <li><strong>PCGamingWiki</strong> — technical and release data.</li>
  <li><strong>Abandonsocios</strong> and <strong>Internet Archive</strong> — preservation of the Spanish
      edition.</li>
</ul>

<h2 id="policy">Content policy</h2>
<p>This wiki hosts neither the game nor its audio data. The mods include only what is needed to apply the
described changes, and require a legitimate copy. Captures are our own. Texts are original writing from
the cited sources; translations of German material are our own.</p>

<h2 id="contact">Corrections</h2>
<p>If you find an error — a fact, a name, a price, a coordinate — open an
<a href="https://github.com/Cha0smagick/realms-of-arkania-3-shadows-over-riva-wiki/issues">issue</a> in the
repository. The wiki is corrected with sources, not with memory.</p>
`,
  },
];
