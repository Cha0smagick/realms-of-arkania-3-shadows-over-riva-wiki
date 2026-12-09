import { readFileSync } from "node:fs";

const ace = JSON.parse(readFileSync(new URL("../data/ace.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const totalFrames = ace.reduce((a, x) => a + x.ok, 0);

const cards = ace
  .map(
    (f) => `<a class="card" href="/assets/img/ace/${f.sheet}.png" style="display:block">
<img src="/assets/img/ace/${f.sheet}.png" alt="${esc(f.name)}" loading="lazy" style="width:100%;height:auto;background:#120a0b;border:1px solid rgba(201,162,74,.25)">
<h3>${esc(f.name.replace(".ACE", ""))}</h3>
<p>${f.seqs} sequences · ${f.ok} frames</p></a>`
  )
  .join("\n");

const rows = ace
  .map(
    (f) => `<tr><td><code>${esc(f.name)}</code></td><td>${f.seqs}</td><td>${f.ok}</td><td class="muted">${f.skip || "—"}</td></tr>`
  )
  .join("\n");

export default [
  {
    path: "/ace",
    section: "art",
    title: "Animations (.ACE)",
    tagline:
      "The game's animation container, decoded: 1,476 frames extracted from 51 files, and the one compressor that blocks the other 15,134.",
    description:
      "ACE animation format of Shadows over Riva: container layout, the three compression modes with their algorithms, extracted frames, and the LZW decoder still missing.",
    keywords: ["ace", "animation", "sprites", "format", "reverse engineering"],
    body: `
<p class="lead">128 <code>.ACE</code> files hold 4,126 sequences and 16,610 frames: combat animations, cutscenes,
equipment and location effects. ${totalFrames} frames are decoded and published here. The rest are behind one
compressor, and that is the single most valuable target left in the whole format set.</p>

<h2 id="format">The container</h2>
<pre><code>0x00  char tag[4]      "ACE\\0"
0x04  u16  version     1
0x06  u8   sequences   count
0x07  i8   speed
0x08  sequences × 16 bytes          (only when count > 1)
      i32  frame_table_offset
      i16  width
      i8   height
      5 B  padding
      u8   frames
      i8   mode
      ── when count == 1: a 6-byte header instead, frames start at 0x0E ──

frame table: frames × 14 bytes
      i32  data_size
      i16  x, y, width, height     ← the frame is a rectangle on the canvas
      u8   flags
      u8   compression             ← 1, 2, 50 or raw

last 768 bytes of the file: 256-colour palette, 6-bit VGA values
</code></pre>
<p>A frame is <strong>not</strong> a full picture: it is a rectangle with an offset into the sequence's canvas.
Palette index 0 is the transparent key (a green that never appears in the artwork).</p>

<h2 id="modes">The three compressors</h2>
<table>
<tr><th>Mode</th><th>Algorithm</th><th>Frames</th></tr>
<tr><td><code>1</code></td><td>Row-wise RLE with escape <code>0x7F</code>: <code>7F count value</code> repeats, any other byte is a literal pixel.</td><td>1,472</td></tr>
<tr><td><code>2</code></td><td>PackBits: control byte with <code>0x80</code> set repeats the next byte <code>1 − value</code> times; otherwise copies <code>value + 1</code> literals.</td><td>4</td></tr>
<tr><td><code>50</code></td><td>LZW through <code>f_147ef0</code> — <strong>not decoded</strong>.</td><td>15,134</td></tr>
<tr><td>other</td><td>Uncompressed copy of <code>size</code> bytes.</td><td>0</td></tr>
</table>

<div class="note"><strong>The wall.</strong> 91% of all animation frames, and every large portrait
(<code>.BOB</code>), go through the same routine at <code>0x147EF0</code>. It is not in the reconstructed source,
so it has to be read out of the binary. Decoding it once unlocks both: 15,134 animation frames and the
portrait set.</div>

<h2 id="gallery">Extracted: ${totalFrames} frames, 51 files</h2>
<p>Each sheet is the first decodable frame of every sequence in that file. Click a sheet to open it full size;
the frames themselves are in the download.</p>
<div class="grid">
${cards}
</div>

<h2 id="download">Download</h2>
<p><a class="card" style="display:inline-block" href="/downloads/RoA3-ACE-frames-1476.zip"><span class="icon">⬇</span>
<h3>RoA3-ACE-frames-1476.zip</h3><p>${totalFrames} PNG, one folder per ACE file, named <code>s&lt;seq&gt;_f&lt;frame&gt;.png</code> · 3.9 MB</p></a></p>

<h2 id="table">Per file</h2>
<table>
<tr><th>File</th><th>Sequences</th><th>Frames decoded</th><th>Blocked (LZW)</th></tr>
${rows}
</table>
<p class="muted small">77 of the 128 files are entirely LZW, so they have no row here. The counts are frames, not
sequences: a file with 38 sequences can hold 216 frames.</p>

<p class="small"><a href="/art/">← extracted art</a> · <a href="/versions/">the three builds</a></p>
`,
  },
];
