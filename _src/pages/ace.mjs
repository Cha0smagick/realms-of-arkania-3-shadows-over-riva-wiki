import { readFileSync } from "node:fs";

const ace = JSON.parse(readFileSync(new URL("../data/ace.json", import.meta.url), "utf8"));
const animList = JSON.parse(readFileSync(new URL("../data/anim.json", import.meta.url), "utf8"));
const animCount = animList.length;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const totalFrames = ace.reduce((a, x) => a + x.ok, 0);

const gif = (f) => {
  const stem = f.replace(".ACE", "").toLowerCase();
  const first = animList.filter((a) => a.file === f).sort((a, b) => a.seq - b.seq)[0];
  return first ? `/assets/img/anim/${stem}_s${String(first.seq).padStart(2, "0")}.gif` : null;
};

const cards = ace
  .map((f) => {
    const g = gif(f.name);
    const stem = f.name.replace(".ACE", "").toLowerCase();
    return `<div class="card" style="display:block">
<a href="${g || `/assets/img/ace/${f.sheet}.png`}" title="Open the animated GIF">
<img src="${g || `/assets/img/ace/${f.sheet}.png`}" alt="${esc(f.name)}" loading="lazy" style="width:100%;height:auto;background:#120a0b;border:1px solid rgba(201,162,74,.25)"></a>
<h3>${esc(f.name.replace(".ACE", ""))}</h3>
<p>${f.seqs} sequences · ${f.ok} frames</p>
<p class="small muted">${g ? `<a href="/animaciones/${stem}/">all sequences moving</a> · ` : ""}<a href="/assets/img/ace/${f.sheet}.png">sprite sheet</a></p>
</div>`;
  })
  .join("\n");

const rows = ace
  .map((f) => `<tr><td><code>${esc(f.name)}</code></td><td>${f.seqs}</td><td>${f.ok}</td></tr>`)
  .join("\n");

export default [
  {
    path: "/ace",
    section: "art",
    title: "Animations (.ACE)",
    tagline: `The game's animation container, fully decoded: all ${totalFrames.toLocaleString("en-US")} frames from 128 files, including the LZ compressor that used to block 91% of them.`,
    description:
      "ACE animation format of Shadows over Riva, decoded end to end: container layout, the three compressors with their algorithms reconstructed from the binary, and every frame extracted.",
    keywords: ["ace", "animation", "sprites", "format", "reverse engineering", "lz"],
    body: `
<p class="lead">128 <code>.ACE</code> files hold 4,126 sequences and 16,610 frames: combat animations, cutscenes,
equipment and location effects. <strong>All of them are decoded here</strong> — the last barrier was a custom
LZ compressor, read out of the executable because it was missing from the reconstructed source.</p>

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
Palette index 0 is the transparent key.</p>

<h2 id="modes">The three compressors</h2>
<table>
<tr><th>Mode</th><th>Algorithm</th><th>Frames</th></tr>
<tr><td><code>1</code></td><td>Row-wise RLE with escape <code>0x7F</code>: <code>7F count value</code> repeats, any other byte is a literal pixel.</td><td>1,472</td></tr>
<tr><td><code>2</code></td><td>PackBits: control byte with <code>0x80</code> set repeats the next byte <code>1 − value</code> times; otherwise copies <code>value + 1</code> literals.</td><td>4</td></tr>
<tr><td><code>50</code></td><td>Custom LZ with a backwards bitstream (see below).</td><td>15,134</td></tr>
</table>

<h2 id="lz">The LZ compressor, reconstructed from the binary</h2>
<p><code>f_147ef0</code> is only a thunk; the code lives at <code>0x169A33</code>. The block it consumes is:</p>
<pre><code>u32 LE   block size (= the same value stored in the frame header)
u8[4]    bit widths for the four offset codes (typically 9, 10, 12, 13)
...      bitstream
u32 BE   (unpacked_size &lt;&lt; 8) | initial_skip_bits
</code></pre>
<p>Everything runs backwards. The bitstream is read as 32-bit big-endian words taken from the end of the
block towards the front, one bit at a time from the low end, with bit 31 used as a refill sentinel. The output
buffer is filled from its end to its start, so a back-reference reads <em>ahead</em> in memory.</p>
<pre><code>item:
  bit ? match : literals

literals:
  n = 0
  do { g = 2 bits; n += g } while (g == 3)
  n+1 literal bytes, 8 bits each          (a fresh byte per position)

match:
  i = 2 bits                              (0,1,2 → offset width from the table)
  if i == 3:
     w = (bit == 0) ? 7 : widths[3]
     off = w bits
     do { g = 3 bits; len += g } while (g == 7)
  else:
     off = widths[i] bits
  copy len+2 bytes from (pos + off) to (pos - 1), one at a time
</code></pre>
<p>The block ends when the write pointer reaches the start of the buffer. Verified on
<strong>15,134 of 15,134</strong> compressed frames: every one decodes to exactly <code>width × height</code> bytes
with the pointer landing on zero.</p>

<div class="note"><strong>Same compressor as the portraits.</strong> The <code>.BOB</code> portrait files use
these routines too — <code>f_014710</code> is the same family. The LZ is no longer the obstacle there; what is
left is their own container header.</div>

<h2 id="gallery">Extracted: ${totalFrames.toLocaleString("en-US")} frames, 128 files</h2>
<p>Each sheet is the first frame of every sequence in that file. Click a sheet to open it full size; the frames
themselves are in the download.</p>
<div class="grid">
${cards}
</div>

<h2 id="download">Download</h2>
<p><a class="card" style="display:inline-block" href="/downloads/RoA3-ACE-frames-16610.zip"><img class="cardicon" src="/assets/img/anim/buettel_s21.gif" alt="" loading="lazy">
<h3>RoA3-ACE-frames-16610.zip</h3><p>${totalFrames.toLocaleString("en-US")} PNG, one folder per ACE file, named <code>s&lt;seq&gt;_f&lt;frame&gt;.png</code> · 16.1 MB</p></a></p>

<h2 id="table">Per file</h2>
<table>
<tr><th>File</th><th>Sequences</th><th>Frames</th></tr>
${rows}
</table>

<h2 id="moving">They move</h2>
<p>The same ${totalFrames.toLocaleString("en-US")} frames, played: every multi-frame sequence rendered as a GIF,
one page per ACE file.</p>
<p><a class="card" style="display:inline-block" href="/animaciones/"><img class="cardicon" src="/assets/img/anim/spinne_s21.gif" alt="" loading="lazy">
<h3>Animations, moving</h3><p>${animCount.toLocaleString("en-US")} animated sequences</p></a></p>

<p class="small"><a href="/art/">extracted art</a> · <a href="/versions/">the three builds</a></p>
`,
  },
];
