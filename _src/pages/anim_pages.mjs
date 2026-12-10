import { readFileSync } from "node:fs";
import { readdirSync } from "node:fs";

const anim = JSON.parse(readFileSync(new URL("../data/anim.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const byFile = {};
for (const a of anim) {
  (byFile[a.file] = byFile[a.file] || []).push(a);
}
const files = Object.keys(byFile).sort();
const totalGifs = anim.length;
const totalFrames = anim.reduce((s, a) => s + a.frames, 0);
const base = (f) => f.replace(".ACE", "").toLowerCase();

const pages = files.map((f) => {
  const list = byFile[f].sort((a, b) => a.seq - b.seq);
  const cards = list
    .map(
      (a) => `<figure style="margin:0 0 18px">
  <a href="/assets/img/anim/${base(f)}_s${String(a.seq).padStart(2, "0")}.gif" title="Open this GIF">
  <img src="/assets/img/anim/${base(f)}_s${String(a.seq).padStart(2, "0")}.gif" alt="sequence ${a.seq}"
       width="${a.w}" height="${a.h}" loading="lazy" style="image-rendering:pixelated;background:#120a0b;border:1px solid rgba(201,162,74,.25)"></a>
  <figcaption class="small muted">Sequence ${a.seq} · ${a.w}×${a.h} · ${a.frames} frames</figcaption>
</figure>`
    )
    .join("\n");

  return {
    path: `/animaciones/${base(f)}`,
    section: "art",
    title: f.replace(".ACE", ""),
    tagline: `${list.length} animated sequences from ${f}.`,
    description: `Animated frames of ${f} in Shadows over Riva: ${list.length} sequences, ${list.reduce(
      (s, a) => s + a.frames,
      0
    )} frames total, playing in the page.`,
    keywords: ["animacion", "ace", f, "sprite"],
    body: `
<p class="lead">Every multi-frame sequence of <code>${esc(f)}</code>, composited frame by frame on the
sequence's canvas and played as a GIF. ${list.length} sequences,
${list.reduce((s, a) => s + a.frames, 0)} frames.</p>
<p class="small muted">Frames are drawn at their own offset inside the sequence canvas, which is what the
engine does; single-frame sequences are poses, not animations, and are not shown here.</p>

<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end">
${cards}
</div>

<p class="small"><a href="/animaciones/">← all animation sets</a> · <a href="/ace/">the .ACE format</a></p>
`,
  };
});

const cards = files
  .map(
    (f) => `<a class="card" href="/animaciones/${base(f)}/">
<img src="/assets/img/anim/${base(f)}_s${String(byFile[f][0].seq).padStart(2, "0")}.gif" alt="${esc(f)}"
     loading="lazy" style="max-width:100%;height:96px;image-rendering:pixelated;background:#120a0b">
<h3>${esc(f.replace(".ACE", ""))}</h3><p>${byFile[f].length} sequences</p></a>`
  )
  .join("\n");

pages.unshift({
  path: "/animaciones",
  section: "art",
  title: "Animations, moving",
  tagline: `${totalGifs.toLocaleString("en-US")} animated sequences from the 128 ACE files, played as GIFs.`,
  description:
    "Every animated sequence of Shadows over Riva extracted and played on the page: 2,725 animations, one page per ACE file.",
  keywords: ["animaciones", "gif", "ace", "sprites", "animado"],
  body: `
<p class="lead">The game's animations are not still pictures: they are sequences of frames composited on a
canvas. Here they move. <strong>${totalGifs.toLocaleString("en-US")} sequences</strong> from 128 files,
one page each, every frame drawn at its own offset.</p>
<div class="grid">
${cards}
</div>
<p class="small"><a href="/ace/">← the .ACE format</a> · <a href="/art/">extracted art</a></p>
`,
});

export default pages;
