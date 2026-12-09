import { readFileSync } from "node:fs";

const files = JSON.parse(readFileSync(new URL("../data/descargas.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const mb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : (n / 1024).toFixed(1) + " KB");

const rows = files
  .map(
    (f) => `<tr>
<td><a href="/downloads/${f.name}"><code>${esc(f.name)}</code></a></td>
<td class="muted">${mb(f.bytes)}</td>
<td class="small" style="font-family:ui-monospace,monospace;word-break:break-all">${f.sha256}</td>
</tr>`
  )
  .join("\n");

export default [
  {
    path: "/descargas",
    section: "mods",
    title: "Downloads",
    tagline: "Every file this site serves, with its size and SHA-256 so you can check what you got.",
    description:
      "All downloads from the Shadows over Riva wiki — fixes, mods, animation frames, sound — with sizes and SHA-256 checksums.",
    keywords: ["downloads", "descargas", "sha256", "checksums", "integrity"],
    body: `
<p class="lead">${files.length} files: the German fixes, the two mods, the Vortex extension, the animation
archive and the sound set. Each with its <strong>SHA-256</strong>, computed from the file sitting in the
repository.</p>

<h2 id="files">Files</h2>
<div style="overflow-x:auto">
<table>
<tr><th>File</th><th>Size</th><th>SHA-256</th></tr>
${rows}
</table>
</div>

<h2 id="verify">Checking a download</h2>
<pre><code>certutil -hashfile RoA3-Fix-DE-1.0.zip SHA256      :: Windows
sha256sum RoA3-Fix-DE-1.0.zip                      # Linux</code></pre>
<p>If the output does not match the row above, the file was modified in transit or on disk. Nothing here is
signed; a hash only tells you the copy matches the one this site published.</p>

<h2 id="licence">Licence and provenance</h2>
<ul>
  <li><strong>The game</strong> and everything extracted from it (art, sound, text, tables) belongs to
  Attic Entertainment Software and its publishers. It is published here for study and preservation, not as a
  substitute: <a href="https://store.steampowered.com/app/270760/" rel="noopener">buy the game</a>.</li>
  <li><strong>This site's own writing and code</strong> is under CC BY-SA 4.0.</li>
  <li><strong>The German fixes</strong> come from the community reconstruction project that patches the
  original executables; the checksums published there match the copies here.</li>
</ul>
<p class="small"><a href="/fuentes/">Sources and credits</a> · <a href="/mods/">Mods</a> ·
<a href="/fixes/de">Fixes</a></p>
`,
  },
];
