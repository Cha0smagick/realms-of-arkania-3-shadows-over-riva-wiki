export default [
  {
    path: "/legal",
    section: "fuentes",
    title: "Study, preservation and fair use",
    tagline: "What this site is, what it publishes, what it deliberately does not, and who owns what.",
    description:
      "Legal framing of the Shadows over Riva wiki: non-commercial study and preservation, credits to Attic, TopWare, Sir-Tech, U.S. Gold, Ulisses Spiele and the German riva-src reconstruction, and a takedown route.",
    keywords: ["legal", "fair use", "preservation", "copyright", "credits", "licence"],
    body: `
<p class="lead">This is a <strong>non-commercial study, documentation and preservation project</strong> about a
game published in 1996. It exists to explain how the program works and to keep that knowledge available, not to
replace the product. Nothing here is sold, and nothing here is affiliated with the rights holders.</p>

<h2 id="what">What we publish, and why</h2>
<table>
<tr><th>Content</th><th>Why it is here</th></tr>
<tr><td>Documentation of file formats, engine tables and executable behaviour</td>
<td>Interoperability and software archaeology: the only way to keep a 1996 DOS program readable and repairable.</td></tr>
<tr><td>Extracted art, sound and text (palettes, sprites, animations, item and place names)</td>
<td>Illustration of the documentation. The assets stay the property of their owners.</td></tr>
<tr><td>Bug analysis and patch descriptions for the three language builds</td>
<td>Preservation of a playable copy. The patches modify <em>your</em> executables; they are useless without them.</td></tr>
<tr><td>Tools and scripts</td>
<td>Our own work, published so the result can be reproduced and checked.</td></tr>
</table>

<h2 id="what-not">What we do not publish</h2>
<ul>
  <li>No full game image, no CD image, no music or video dump.</li>
  <li>No compiler, no DOSBox binary, no key, no crack.</li>
  <li>Nothing that would let someone play without buying the game. The
  <a href="https://store.steampowered.com/app/270760/" rel="noopener">Steam release</a> is the way in.</li>
</ul>

<h2 id="exception">The one exception, stated plainly</h2>
<p>The <strong>Spanish translation package</strong> (<code>Sombra-Sobre-Riva-ES-1.0.zip</code>) contains the
Spanish release's own <code>RIVA.EXE</code> and <code>RIVA.ALF</code>. That is a redistribution of original game
data, and no amount of documentation framing changes it: the 1997 Spanish edition is not sold separately, and
without those files a player who owns the German or English release cannot see the Spanish one.</p>
<p>It is offered on that basis — owners only, no charge — and it will be removed on request from the rights
holders. If that is you, open an issue on the repository and it comes down the same day.</p>

<h2 id="credits">Credits</h2>
<ul>
  <li><strong>Attic Entertainment Software</strong> — developed the game, 1996. Guido Henkel, Hans-Jürgen
  Brändle, Horst Weidle and the rest of the team.</li>
  <li><strong>TopWare</strong> (Germany, 1996), <strong>Sir-Tech</strong> (US, 1997) and
  <strong>U.S. Gold</strong> (UK) — published it.</li>
  <li><strong>Ulisses Spiele GmbH</strong> — holds the <em>Das Schwarze Auge</em> trademark.</li>
  <li><strong>The German reconstruction project (<code>riva-src</code>)</strong> — the clean-room C/C++
  reconstruction of <em>Schatten über Riva</code> 1.12, its tooling (MIT), and above all the
  <strong>52 bug fixes</strong> published on <a href="/fixes/de">/fixes/de</a>. Every fix on that page is
  theirs; this site only documents and measures them, and the executables are distributed with their
  checksums intact (<code>8e1fb73f…</code> and <code>d8dba0e2…</code>).</li>
  <li><strong>DOSBox Staging</strong> — the runtime the borderless profile is built on.</li>
  <li><strong>The translators of the Spanish edition</strong> (1997) and the fans who kept the files alive.</li>
</ul>

<h2 id="ours">What is ours</h2>
<p>The writing, the extraction tools, the analysis and the site code: CC BY-SA 4.0. Attribute it to
"Adeptus Vinictus II / Shadows over Riva wiki". The upstream tools we reuse keep their own licences
(<code>riva-src</code> tooling is MIT).</p>

<p class="small"><a href="/descargas/">Downloads and checksums</a> · <a href="/fuentes/">Sources</a></p>
`,
  },
];
