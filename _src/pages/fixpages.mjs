import { readFileSync } from "node:fs";

const v = JSON.parse(readFileSync(new URL("../data/versiones.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const VERD = { identica: "identical", parecida: "similar", distinta: "different", "sin-funcion": "no function" };
const badge = (k, val) =>
  `<span class="${k === "identica" ? "ok" : k === "distinta" ? "bad" : ""}">${VERD[k] || k}</span>${
    typeof val === "number" ? ` <span class="muted small">${val.toFixed(2)}</span>` : ""
  }`;

const row = (f, side) => `<tr>
<td><code>${f.id}</code></td>
<td class="small">${esc(f.mod)}</td>
<td class="muted small">${f.func ? "<code>" + f.func.toString(16) + "</code>" : "—"}</td>
<td>${badge(f["v_" + side], f[side])}</td>
</tr>`;

const table = (side, only) => {
  const rows = v.fix_verdicts.filter((f) => !only || only(f));
  return `<table><tr><th>Fix</th><th>Module</th><th>Function (DE)</th><th>Verdict</th></tr>
${rows.map((f) => row(f, side)).join("\n")}</table>`;
};

const n = (k, side) => v.fix_verdicts.filter((f) => f["v_" + side] === k).length;

export default [
  {
    path: "/fixes/de",
    section: "fixes",
    title: "Fixes — German 1.12",
    tagline: "The 52 known bugs, fixed and compiled: two ready executables, verified against the upstream checksums.",
    description:
      "Downloadable fixed executables for Realms of Arkania 3 (German 1.12): 31 crash and mechanics fixes, or all 52, with checksums, manual install and Vortex install.",
    keywords: ["fixes", "bugs", "patch", "german", "download", "vortex"],
    body: `
<p class="lead">Two patched executables, already built. No compiler, no patching tool: copy one file and play.
They fix the cuelgues and the broken mechanics of the German 1.12 release — the version the code
reconstruction was made from and the only one where the fixes exist as binaries.</p>

<h2 id="download">Download</h2>
<div class="note"><strong>Credit where it belongs.</strong> These two executables are not my work: they come from
the German community reconstruction project <code>riva-src</code>, which rebuilt the C/C++ source of the 1.12
release and published the 52 fixes. This site distributes their builds with the checksums intact.</div>
<table>
<tr><th>File</th><th>Contains</th><th>Size</th><th>MD5 (verified)</th></tr>
<tr><td><a href="/downloads/RoA3-Fix-DE-1.0.zip">RoA3-Fix-DE-1.0.zip</a></td>
<td>both executables + readme + <code>roa3-mod.json</code></td><td>2.2 MB</td><td class="muted small">—</td></tr>
</table>
<table>
<tr><th>Executable</th><th>Fixes</th><th>Bytes</th><th>MD5</th></tr>
<tr><td><code>RIVA_FIX_WICHTIG.EXE</code></td><td>31 — crashes, hangs, broken mechanics (2 exploit fixes optional)</td>
<td>2,507,083</td><td class="muted small"><code>8e1fb73fcf6cad374aa6d4076f13a64d</code></td></tr>
<tr><td><code>RIVA_FIX_ALLES.EXE</code></td><td>52 — the 31 plus 21 logic, display and edge-case fixes</td>
<td>2,507,083</td><td class="muted small"><code>d8dba0e2ecb2ced9b380ea708b8be25f</code></td></tr>
</table>
<p>Both checksums match the ones published by the reconstruction project, so these are their builds
byte for byte — not a rebuild of mine.</p>

<h2 id="install">Installing</h2>
<div class="note"><strong>You need the game first.</strong> These patches modify the original executables, so
they are useless without your own copy — and the game is still on sale:
<a href="https://store.steampowered.com/app/270760/" rel="noopener">Realms of Arkania 3 on Steam</a>.
Buying it there is what keeps it available.</div>
<p><strong>By hand.</strong> Copy the executable you want into <code>DSA3\\</code>, next to the original
<code>RIVA.EXE</code>, without overwriting anything. Either rename it to <code>RIVA.EXE</code> (keep a copy of
the original first) or launch it directly from the DOSBox profile.</p>
<p><strong>With Vortex.</strong> Install the zip as it is: it deploys both executables into
<code>DSA3\\</code> under their long names, and never touches your original. See
<a href="/vortex/">the Vortex page</a> for the extension.</p>

<h2 id="what">What is actually fixed</h2>
<p>The 52 switches are documented in the reconstruction (<code>R_FIX.H</code>), each with the function it
touches. The complete list with module and function address is on <a href="/versions/">Versions</a>, and the
player-facing summary on <a href="/fixes/">Fixes</a>.</p>

<h2 id="other">The English and Spanish builds</h2>
<p>Same code, same bugs: <strong>${n("identica", "en")} of 52</strong> affected functions are instruction-identical
in English and <strong>${n("identica", "es")} of 52</strong> in Spanish. The fixes are valid there — but the German
patch writes at absolute addresses that do not match, so each one has to be re-based. Status and measurements:
<a href="/fixes/en">English</a> · <a href="/fixes/es">Spanish</a>.</p>
`,
  },
  {
    path: "/fixes/en",
    section: "fixes",
    title: "Fixes — English 1.01",
    tagline: "The bugs are there and the repairs are valid. What is missing is the address re-basing, and this page says exactly why.",
    description:
      "State of the 52 bug fixes in the English build of Shadows over Riva: which functions are instruction-identical, which differ, and why a patched executable is not published yet.",
    keywords: ["fixes", "english", "1.01", "bugs", "port"],
    body: `
<p class="lead">The English build is the same program. <strong>${n("identica", "en")} of the 52 functions</strong>
the German fixes repair execute the identical instruction sequence here, so the bugs are present and the
repairs apply. What is missing is mechanical: the German patch writes at absolute offsets, and this build
loads its code elsewhere.</p>

<h2 id="verdict">Verdict, fix by fix</h2>
<p>Instruction-sequence comparison, immediates and displacements ignored (see
<a href="/versions/#functions">the method</a>).</p>
${table("en")}

<h2 id="why">Why there is no patched executable on this page</h2>
<p>Because a byte-level transfer does not work, and that is measured, not assumed. Each German patch was
decomposed into the bytes it modifies and each byte looked up in this build at the aligned position:
<strong>25,365 of 158,179 bytes land</strong> (16%) for the stage-A patch and <strong>25,507 of 167,298</strong>
(15%) for the full one. The rest belong to relocation adjustments and code caves that the patch stream carries
along — data that has no meaning outside the German build.</p>
<p>Publishing those results would be publishing a broken executable. So the honest state is: the logic is
known, the addresses are not.</p>

<h2 id="next">What finishing this needs</h2>
<ol>
  <li>For each of the 52 fixes, take its function in the fixed German build, diff it against the original and
  isolate the <em>instruction-level</em> edit (not the relocation noise).</li>
  <li>Place that edit at the same function-relative offset here, which the anchors already give.</li>
  <li>Verify the result by executing the affected path in DOSBox with a save game at the relevant scene.</li>
</ol>
<p>Step 3 is the one that cannot be skipped, and it is why this is a project and not a script. Tracked as
M13.10 in the plan.</p>
<p class="small"><a href="/fixes/de">← German fixes (available)</a> · <a href="/fixes/es">Spanish</a> ·
<a href="/versions/">measurements</a></p>
`,
  },
  {
    path: "/fixes/es",
    section: "fixes",
    title: "Fixes — Spanish 1997",
    tagline: "48 of 52 repairs are valid here, but this is not the 1.12 build translated: it is a later rebuild from another tree.",
    description:
      "State of the 52 bug fixes in the Spanish 1997 build of Shadows over Riva: 48 functions instruction-identical, two genuinely rewritten, and why no patched executable is published.",
    keywords: ["fixes", "spanish", "1997", "bugs", "port"],
    body: `
<p class="lead">The Spanish release is a later, independently built version: different source tree, no version
field, three and a half months younger. It shares the engine — <strong>${n("identica", "es")} of the 52</strong>
functions the German fixes touch are instruction-identical — but it rewrote more than the English build did.</p>

<h2 id="verdict">Verdict, fix by fix</h2>
${table("es")}

<h2 id="different">The four that are not identical</h2>
<table>
<tr><th>Fix</th><th>Function</th><th>Verdict</th><th>What it means</th></tr>
<tr><td><code>R003</code></td><td><code>cdaudio_t1</code></td>
<td><span class="bad">different</span> <span class="muted small">0.27</span></td>
<td>CD-audio handling was rebuilt here (return value initialisation with the drive closed). Read it by hand
before touching it.</td></tr>
<tr><td><code>R084</code></td><td><code>diary</code></td>
<td><span class="bad">different</span> <span class="muted small">0.58</span></td>
<td>The diary module differs substantially — expected, it is a text module and this build is a translation.</td></tr>
<tr><td><code>R033</code></td><td><code>gz_13bb70_t1</code></td>
<td><span>similar</span> <span class="muted small">0.95</span></td>
<td>A handful of instructions differ; check against the German before porting.</td></tr>
<tr><td><code>R092</code></td><td><code>lang_cze</code></td>
<td><span>similar</span> <span class="muted small">0.74</span></td>
<td>Language module, differs by nature. Low priority for gameplay.</td></tr>
</table>

<h2 id="why">Why no patched executable</h2>
<p>The same reason as the English build, and worse: a byte-level transfer of the German patch lands
<strong>4,885 of 158,179 bytes</strong> (3%) in this build. The Spanish binary moved its data segment one 64 KB
page higher and its code is 28,416 bytes larger, so almost every absolute reference differs. Only a
function-level port is sound, and that is the open work.</p>

<p class="small"><a href="/fixes/de">← German fixes (available)</a> · <a href="/fixes/en">English</a> ·
<a href="/versions/">measurements</a></p>
`,
  },
  {
    path: "/vortex",
    section: "fixes",
    title: "Installing the mods with Vortex",
    tagline: "Vortex does not know this game. One small extension adds it, and then the three mods install like any other.",
    description:
      "Vortex game extension for Realms of Arkania 3 (Steam 270760): how to install it, what each mod deploys, and the roa3-mod.json manifest format.",
    keywords: ["vortex", "mod manager", "install", "extension", "mods"],
    body: `
<p class="lead">Vortex ships support for a fixed catalogue of games, and this one is not in it. A game
extension fixes that: it teaches Vortex where the game lives (Steam app <code>270760</code>), what its folder
is, and how to read the mod archives.</p>

<h2 id="extension">1. Install the extension</h2>
<ol>
  <li>Download <a href="/downloads/RoA3-Vortex-Extension-1.0.zip">RoA3-Vortex-Extension-1.0.zip</a>.</li>
  <li>In Vortex: <em>Extensions</em> → drag the zip onto the window, or <em>Install from file</em>.</li>
  <li>Restart Vortex. The game appears as <strong>Realms of Arkania 3: Shadows over Riva</strong>; point it at
  your install (Vortex finds it through Steam by itself).</li>
</ol>

<h2 id="mods">2. The mods</h2>
<table>
<tr><th>Mod</th><th>Deploys</th><th>Download</th></tr>
<tr><td>Borderless + Xbox gamepad</td>
<td><code>RoA3-Borderless\\</code> — DOSBox Staging profile, launcher, gamepad mapper</td>
<td><a href="/downloads/RoA3-Borderless-1.1-vortex.zip">RoA3-Borderless-1.1-vortex.zip</a></td></tr>
<tr><td>Spanish translation (1997)</td>
<td><code>RIVA.EXE</code> and <code>DATA\\*</code> — the game's own Spanish files</td>
<td><a href="/downloads/Sombra-Sobre-Riva-ES-1.0-vortex.zip">Sombra-Sobre-Riva-ES-1.0-vortex.zip</a></td></tr>
<tr><td>German fixes (52)</td>
<td><code>DSA3\\RIVA_FIX_WICHTIG.EXE</code>, <code>DSA3\\RIVA_FIX_ALLES.EXE</code> — never overwrites your original</td>
<td><a href="/downloads/RoA3-Fix-DE-1.0.zip">RoA3-Fix-DE-1.0.zip</a></td></tr>
</table>
<p>Install the zip with <em>Mod manager download</em> or <em>Install from file</em>. Vortex unpacks it, shows
the files it will place, and lets you disable or purge them later without hunting through the game folder.</p>

<h2 id="manifest">How the archives declare their layout</h2>
<p>Each zip carries a <code>roa3-mod.json</code> at its root. The extension reads it and turns it into deploy
instructions: <code>from</code> is a path or folder prefix inside the archive, <code>to</code> is where it lands
in the game folder.</p>
<pre><code>{
  "id": "roa3-es",
  "name": "Spanish translation (1997 release)",
  "version": "1.0",
  "files": [
    { "from": "Sombra-Sobre-Riva-ES/Datos/DATA",    "to": "DATA" },
    { "from": "Sombra-Sobre-Riva-ES/Datos/RIVA.EXE", "to": "RIVA.EXE" }
  ]
}</code></pre>
<p>Without a manifest the installer falls back to stripping the archive's single root folder and deploying the
rest to the game root, which is what most hand-made zips need anyway.</p>

<h2 id="limits">What was verified and what was not</h2>
<ul>
  <li><strong>Verified:</strong> the extension loads, registers the game with Steam app 270760, and produces the
  right deploy instructions for all three archives — run against the real files with the Vortex API stubbed.</li>
  <li><strong>Not verified:</strong> a full install inside Vortex itself. I did not modify your Vortex profile,
  and I cannot click through its UI. If the game does not appear after restarting, the extension is the first
  thing to look at.</li>
</ul>
<p class="small">Source of the extension: <code>wiki/vortex/game-roa3/</code> in the repository ·
<a href="/mods/">the mods in detail</a></p>
`,
  },
];
