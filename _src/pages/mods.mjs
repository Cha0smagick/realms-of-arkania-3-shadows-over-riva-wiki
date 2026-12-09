export default [
  {
    path: "/mods",
    section: "mods",
    title: "Mods",
    tagline: "Two pieces to play it today: borderless with a controller, and the rescued official Spanish localisation.",
    description: "Mods for Realms of Arkania 3: borderless patch with Xbox controller support, and the rescued official Spanish translation.",
    keywords: ["mods", "borderless", "controller", "xbox", "spanish", "translation", "download", "dosbox"],
    body: `
<p class="lead">Shadows over Riva runs today, but it runs <em>badly</em> out of the box: fullscreen breaks
on alt-tab, and the Spanish version was never released digitally. These two mods fix each problem
separately.</p>

<div class="grid" style="margin:26px 0">
  <a class="card" href="/mods/borderless/"><img class="cardicon" src="/assets/img/anim/nixe_s21.gif" alt="" loading="lazy"><h3>Borderless + controller</h3><p>Fullscreen that survives alt-tab, a stable profile, the final-boss crash fix, and an Xbox pad for a mouse-only game.</p></a>
  <a class="card" href="/mods/espanol/"><img class="cardicon" src="/assets/img/anim/adeliger_s21.gif" alt="" loading="lazy"><h3>Spanish translation</h3><p>TopWare's official localisation, rescued from a magazine cover CD.</p></a>
</div>

<h2 id="why">Why they exist</h2>
<table>
<tr><th>Problem</th><th>Cause</th><th>Mod</th></tr>
<tr><td>Black or tiny window on launch</td><td>DOSBox 0.74 with <code>output=ddraw</code> on Windows 10/11</td><td>Borderless</td></tr>
<tr><td>The window shrinks when you come back</td><td>Exclusive fullscreen never restores the mode</td><td>Borderless</td></tr>
<tr><td>Crash at the mirror fight / final queen</td><td>DPMI and memory layout</td><td>Borderless (v1.1)</td></tr>
<tr><td>No controller support</td><td>The game is 100% mouse</td><td>Borderless + controller</td></tr>
<tr><td>Everything in English</td><td>The digital edition only ships English</td><td>Spanish</td></tr>
</table>

<h2 id="legal">Legal note</h2>
<p>Neither mod includes the game. The first does not include game data at all: it downloads DOSBox
Staging (GPL) from its official repository. The second contains only the localisation's text files and
executable, and requires a legitimate copy of the game. Voices and music are not distributed: they are
read from the CD you already own.</p>

<h2 id="install">Install, in two steps</h2>
<ol>
  <li>Install the <a href="/mods/borderless/">borderless mod</a> (it is the one that fixes the screen and the crash).</li>
  <li>If you want it in Spanish, install the <a href="/mods/espanol/">translation</a> on top.</li>
</ol>
<p>Both installers back up whatever they touch, and can be undone by copying the backup back.</p>

<h2 id="fixes">About the 52 bug fixes</h2>
<p>The community bugfix patches are a third thing, and they only exist for the German executable. Why,
and what it would take to port them to English or Spanish, is documented in <a href="/porting/">Porting
the fixes</a>. The crash fix, by contrast, is version-independent and is included here.</p>
`,
  },
  {
    path: "/mods/borderless",
    section: "mods",
    title: "Borderless + Xbox controller",
    tagline: "Real fullscreen, a stable profile, the final-boss crash fix, and a pad for a mouse-driven RPG.",
    description: "Borderless mod for Realms of Arkania 3: DOSBox Staging, alt-tab-proof fullscreen, audio and CPU fixes, JEMMEX crash fix and an Xbox controller mapper.",
    keywords: ["borderless", "fullscreen", "dosbox staging", "controller", "xbox", "alt-tab", "fix", "jemmex"],
    body: `
<p class="lead">Replaces the digital edition's DOSBox 0.74 with DOSBox Staging in forced borderless mode,
adds a mapper that turns an Xbox pad into mouse and keys, and applies the memory fix that stops the
final-boss crash.</p>

<p><a class="card" style="display:inline-block" href="/downloads/RoA3-Borderless-1.1.zip"><img class="cardicon" src="/assets/img/anim/buettel_s21.gif" alt="" loading="lazy"><h3>RoA3-Borderless-1.1.zip</h3><p>v1.1 · 10 KB · PowerShell installer</p></a></p>

<h2 id="what">What it changes</h2>
<table>
<tr><th>Change</th><th>Why</th></tr>
<tr><td>Portable DOSBox Staging 0.83.1</td><td>0.74 cannot do borderless and its fullscreen breaks</td></tr>
<tr><td><code>fullscreen_mode = forced-borderless</code></td><td>No video-mode switch, so alt-tab never changes resolution</td></tr>
<tr><td><code>cpu_cycles = 50000</code></td><td>Replaces <code>max</code>, which speeds up animations and destabilises</td></tr>
<tr><td><code>irq = 5</code></td><td>Match the game's <code>HMISET.CFG</code> (SB16, 220, IRQ 5, DMA 1)</td></tr>
<tr><td><code>mpu401/mididevice = none</code></td><td>Removes a device that can fail to open</td></tr>
<tr><td><code>imgmount ... -t cdrom</code></td><td>Mounts the CD's audio tracks too (music)</td></tr>
<tr><td><code>mouse_raw_input = off</code></td><td>Lets DOSBox accept the mapper's synthetic mouse</td></tr>
<tr><td><code>memsize = 64</code> + <code>DSA3\\JEMMEX.EXE load noems</code></td><td><strong>The mirror-fight and final-queen crash fix</strong> (see <a href="/fixes/">Fixes</a>)</td></tr>
<tr><td><code>mando-xbox.ps1</code></td><td>XInput → mouse and keys, nothing to install</td></tr>
</table>

<h2 id="install">Installation</h2>
<ol>
  <li>Extract the zip <strong>inside the game folder</strong>, so you get <code>&lt;game&gt;\\RoA3-Borderless\\</code>.</li>
  <li>Close the game.</li>
  <li>Right-click <code>RoA3-Borderless\\Instalar.ps1</code> → <em>Run with PowerShell</em>.</li>
  <li>Launch from Steam or with <code>RoA3-Borderless\\Jugar RoA3.bat</code>.</li>
</ol>
<p>The installer downloads DOSBox Staging (36 MB) and points <code>start.bat</code> at the launcher,
keeping <code>start.bat.original</code>. It does not modify game data.</p>

<h2 id="pad">Controller layout</h2>
<table>
<tr><th>Pad</th><th>Action</th></tr>
<tr><td>Left stick</td><td>Mouse (accelerates towards the edge)</td></tr>
<tr><td>A / LB</td><td>Left click</td></tr>
<tr><td>B / RB</td><td>Right click</td></tr>
<tr><td>X / Start</td><td>Enter</td></tr>
<tr><td>Y</td><td>Escape</td></tr>
<tr><td>Back</td><td>Tab</td></tr>
<tr><td>D-pad</td><td>Arrow keys</td></tr>
<tr><td>Back + Start</td><td>Quit the mapper</td></tr>
</table>
<p>Tune it in <code>mando-xbox.ps1</code>: the <code>botones</code>/<code>acciones</code> tables and the
final line <code>[MandoXbox]::Iniciar(0, 12, 0.18, 1.8)</code> (max step, dead zone, curve).</p>

<h2 id="verified">What is verified</h2>
<ul>
  <li>The game runs in borderless 1920×1080, 4:3 centred.</li>
  <li>Alt-tab out and back: the window stays 1921×1080 and the game continues.</li>
  <li>The mapper's synthetic mouse reaches the game while the mouse is captured.</li>
  <li>The launcher starts game and mapper, and kills the mapper on exit.</li>
  <li>The memory fix is active: <code>JemmEx loaded</code>, 64 MB XMS, no EMS, no UMB.</li>
</ul>
<p class="muted small">Not verified: physical pad presses in play (needs a hand on the controller).</p>

<h2 id="trouble">If something fails</h2>
<ul>
  <li><strong>The mouse is trapped:</strong> Ctrl+F10 or middle-click in DOSBox.</li>
  <li><strong>The pad does nothing from Steam:</strong> disable Steam Input for this game.</li>
  <li><strong>Too fast or too slow:</strong> adjust <code>cpu_cycles</code> in <code>riva-borderless.conf</code>.</li>
  <li><strong>Undo:</strong> restore <code>start.bat.original</code> and delete <code>RoA3-Borderless\\</code>.</li>
</ul>
`,
  },
  {
    path: "/mods/espanol",
    section: "mods",
    title: "Official Spanish translation",
    tagline: "TopWare's localisation, rescued from the cover CD of Computer Gaming World Spain.",
    description: "Official Spanish translation mod for Shadows over Riva: Spanish RIVA.EXE, text and help, with installation notes and legal caveats.",
    keywords: ["spanish", "translation", "localisation", "topware", "download", "riva.exe"],
    body: `
<p class="lead">Spain only ever saw this game on a magazine cover CD. That edition exists, it is in
Spanish, and it can be played again. This mod applies it on top of the English digital install.</p>

<p><a class="card" style="display:inline-block" href="/downloads/Sombra-Sobre-Riva-ES-1.0.zip"><img class="cardicon" src="/assets/img/anim/buettel_s21.gif" alt="" loading="lazy"><h3>Sombra-Sobre-Riva-ES-1.0.zip</h3><p>24 MB · executable + text</p></a></p>

<h2 id="story">How it was rescued</h2>
<p>The Spanish version was translated by <strong>TopWare</strong> in 1997 and distributed on the cover CD
of <em>Computer Gaming World Spain</em>. There was never a digital edition. The CD survived in abandonware
archives, and that is where it came from.</p>
<p>Comparing that CD with the English one, file by file, reveals the important part: <strong>the
executable changes too</strong>. The Spanish <code>RIVA.EXE</code> is 2,511,703 bytes against the English
2,464,255. And that difference is not cosmetic.</p>

<div class="warn"><strong>The bug almost nobody documents.</strong> If you apply only the Spanish text
files over the English executable, the opening temple loads fine… and when you leave for the city, the
city does not load. The internal offsets of <code>RIVA.ALF</code> do not match what the English engine
expects. This mod ships the Spanish executable precisely for that reason.</div>

<h2 id="contents">What it contains</h2>
<table>
<tr><th>File</th><th>Content</th></tr>
<tr><td><code>RIVA.EXE</code> (root)</td><td>Spanish engine. Mandatory.</td></tr>
<tr><td><code>DATA\\RIVA.ALF</code></td><td>Text: dialogue, descriptions, items, spells, enemies</td></tr>
<tr><td><code>DATA\\RIVAHELP.ALF</code> + <code>RIVAHELP.EXE</code></td><td>In-game help</td></tr>
<tr><td><code>DATA\\LANG.CFG</code></td><td>Language identifier</td></tr>
<tr><td><code>DATA\\ERROR.LXT</code>, <code>SETUP.LXT</code>, <code>UNINTEXT.LXT</code>, <code>RIVA_WIN.LXT</code></td><td>Errors, installer and misc text</td></tr>
</table>

<h2 id="missing">What it does NOT contain</h2>
<ul>
  <li><strong>Voices and music:</strong> they live on the CD (<code>SEQS.ALF</code>, <code>RAW*.ALF</code>,
      <code>SPEX.ALF</code> and the audio tracks). If you have the Spanish CD image, the borderless
      installer can mount it and you get Spanish voices and music.</li>
  <li>The distributor videos (<code>*_VERT.SMK</code>).</li>
</ul>

<h2 id="install">Installation</h2>
<ol>
  <li>Close the game.</li>
  <li>Right-click <code>Instalar.ps1</code> → <em>Run with PowerShell</em>.</li>
  <li>Launch the game.</li>
</ol>
<p>Originals are backed up in <code>&lt;game&gt;\\ES-backup\\</code>. With a Spanish CD:</p>
<pre style="overflow:auto;background:#0b0607;border:1px solid rgba(201,162,74,.3);padding:10px"><code>powershell -ExecutionPolicy Bypass -File Instalar.ps1 -CdEspanol "D:\\cd\\LSSR.cue"</code></pre>

<h2 id="verified">Verified</h2>
<ul>
  <li>The installed <code>RIVA.ALF</code> contains Spanish strings (<em>soldado de la guardia</em>)
      against the English original's <em>Guardsman</em>.</li>
  <li>With the mod applied, the game boots, loads a save and shows the interface in Spanish:
      <strong>"Templo de Travia en Riva"</strong>.</li>
  <li>Entering the city works with the Spanish executable: the loading bug is fixed.</li>
</ul>

<figure>
  <img src="/assets/img/es-templo.jpg" alt="Spanish interface inside the Temple of Travia" loading="lazy">
  <figcaption>"Templo de Travia en Riva". Own capture of the rescued Spanish version.</figcaption>
</figure>

<h2 id="spells">Bonus: the Spanish grimoire</h2>
<p>The Spanish text file contains the game's spell table. It is dumped in <a href="/personajes/hechizos/">the
grimoire</a>: 84 spells with their attribute tests, exactly as the official translation names them.</p>

<h2 id="fixes">About the bug fixes in Spanish</h2>
<p>The 52 binary fixes do not exist for this build: the Spanish executable is a third, separate binary.
What works is the crash fix in the borderless mod. Details in <a href="/porting/">Porting the fixes</a>.</p>

<h2 id="source">Rescue source</h2>
<p>The Spanish CD image is preserved on the Internet Archive
(<code>la-sombra-sobre-riva_shadows-over-riva_sir-tech_spanish</code>). Own comparison against the English
CD of the digital edition. Requires a legitimate copy of the game.</p>
`,
  },
];
