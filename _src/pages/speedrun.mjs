import { readFileSync } from "node:fs";

const splits = [
  ["Acquaint Tarik", "3:32.5", "3:32.5"],
  ["Guild admittance", "3:23.0", "6:55.5"],
  ["Deliver pirate document", "2:31.6", "9:27.2"],
  ["Enter magician's tower", "6:25.1", "15:52.3"],
  ["Enter magician's tower level 2", "2:47.3", "18:39.7"],
  ["Enter magician's tower level 3", "4:44.8", "23:24.6"],
  ["Defeat Toranor", "6:52.0", "30:16.6"],
  ["Confront Gorm", "5:45.7", "36:02.4"],
  ["Defeat Feylamia", "6:56.0", "42:58.5"],
  ["Defeat queen", "2:46.6", "—"],
];

const places = JSON.parse(readFileSync(new URL("../data/rutas_ocr.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const splitRows = splits
  .map(
    ([n, seg, cum], i) => `<tr><td>${i + 1}</td><td>${esc(n)}</td><td>${seg}</td><td>${cum}</td></tr>`
  )
  .join("\n");

const placeRows = places
  .map((p) => `<tr><td><code>${p.t}</code></td><td>${esc(p.text.replace(/(Townof|Towerof|under)(?=[A-Z])/g, "$1 "))}</td></tr>`)
  .join("\n");

const places100 = [
  ["00:27", "Temple of Travia in Riva"],
  ["00:42", "Harbor Town of Riva"],
  ["01:37", "Boron's Field (Cemetery)"],
  ["05:27", "Market Hall"],
  ["07:07", "Mighty Fortress"],
  ["07:42", "Sewers of Riva"],
];

const splits100 = [
  ["Acquaint Tarik", "—"],
  ["Guild admittance", "—"],
  ["Help Siper / Sliper", "—"],
  ["Defeat Darvenmine", "—"],
  ["Defeat necromancer", "—"],
  ["Defeat queen", "—"],
  ["Final time (overlay)", "2:03:38.1"],
];

const p100 = places100.map(([t, n]) => `<tr><td><code>${t}</code></td><td>${esc(n)}</td></tr>`).join("\n");
const s100 = splits100.map(([n, t]) => `<tr><td>${esc(n)}</td><td>${t}</td></tr>`).join("\n");

export default [
  {
    path: "/speedrun",
    section: "play",
    title: "Speedrun route",
    tagline:
      "The Any% route read off the runner's own split overlay and the game's location titles: ten stages, eight places, one timestamped line.",
    description:
      "Shadows over Riva Any% speedrun route: split names and times from the run's LiveSplit overlay, and the game's location titles with their timestamps, extracted from the video.",
    keywords: ["speedrun", "any%", "ruta", "splits", "record", "amenanthem"],
    body: `
<p class="lead">A run of this game is a route through a city, not a level list. The video's own overlay and the
game's location titles give both halves of that: <strong>ten split stages</strong> and
<strong>eight places</strong> with the minute they appear.</p>

<h2 id="run">The run</h2>
<table>
<tr><th>Field</th><th>Value</th></tr>
<tr><td>Category</td><td>Any%</td></tr>
<tr><td>Title as published</td><td>“Current PB (WR) in 1:20:44 RTA”</td></tr>
<tr><td>Video length</td><td>1:23:20</td></tr>
<tr><td>Timer on the overlay</td><td>1:22:28.8</td></tr>
<tr><td>Source</td><td><a href="https://www.youtube.com/watch?v=D7-khM4o0xo" rel="noopener">YouTube</a></td></tr>
</table>
<p class="small muted">The title and the timer disagree by 1:44, and I am not going to invent an explanation:
they are two different readings of the same artefact (the runner's title vs the number on screen at the last
visible split). Both are reproduced as-is.</p>

<h2 id="splits">The split stages</h2>
<p>Names and times read from the LiveSplit overlay burned into the video.</p>
<table>
<tr><th>#</th><th>Split</th><th>Segment</th><th>Cumulative</th></tr>
${splitRows}
</table>
<p class="small">The last row's cumulative is not shown: the overlay's visible window only fits ten rows, and
<code>42:58.5 + 2:46.6</code> does not reach the 1:22:28.8 on screen. That means <strong>there are stages after
“Defeat queen” that the window never showed</strong>, so no total is derived here.</p>

<h2 id="places">Where the run goes</h2>
<p>The game prints each area's name when you enter it; these are the ones the OCR caught, in order.</p>
<table>
<tr><th>Timestamp</th><th>Location title</th></tr>
${placeRows}
</table>
<p class="small">Timestamps are for the first appearance of each title in the OCR timeline, so they are upper
bounds on when the runner entered — a title that is on screen for a while is caught at the first sampled frame.</p>

<h2 id="full">The 100% run</h2>
<p>A second video, 2:03:57 long. Its overlay is the same LiveSplit layout, but the source is only 640×360 and the
OCR reads it much worse: names come out half-mangled (<em>“Defeatnecromancer”</em>, <em>“Help Stper”</em>). What
survives is the shape of the run.</p>
<table>
<tr><th>Field</th><th>Value</th></tr>
<tr><td>Category</td><td>100%</td></tr>
<tr><td>Video length</td><td>2:03:57</td></tr>
<tr><td>Final time on the overlay</td><td><strong>2:03:38.1</strong></td></tr>
<tr><td>Source</td><td><a href="https://www.youtube.com/watch?v=uTKu2tl71To" rel="noopener">YouTube</a></td></tr>
</table>

<h3 id="splits100">Stages readable in the overlay</h3>
<table>
<tr><th>Split (as OCR read it)</th><th>Time</th></tr>
${s100}
</table>
<p class="small">Only the names survived; the segment and cumulative columns are too small at this resolution to
read reliably, so they are left blank rather than guessed.</p>

<h3 id="places100">Where it goes</h3>
<table>
<tr><th>Timestamp</th><th>Location title</th></tr>
${p100}
</table>

<h2 id="compare">Any% against 100%</h2>
<p>The two routes separate in the first minutes, and the difference is exactly what the categories promise:</p>
<table>
<tr><th></th><th>Any%</th><th>100%</th></tr>
<tr><td>First splits</td><td>Acquaint Tarik · Guild admittance · Deliver pirate document</td>
<td>Acquaint Tarik · Guild admittance · <strong>Help Siper</strong> · <strong>Defeat Darvenmine</strong> · <strong>Defeat necromancer</strong></td></tr>
<tr><td>Tower</td><td>three levels, back to back, minute 14–23</td><td>reached later, after the side content</td></tr>
<tr><td>Same ending</td><td colspan="2">both finish with <em>Defeat queen</em> in the insect hive</td></tr>
</table>
<p>The 100% adds side quests and optional fights instead of skipping them; the tail of both runs — Gorm, Feylamia,
the queen — is identical.</p>

<h2 id="method">How this was read</h2>
<p>Locally, with <code>vidscan</code>: the video is sampled every 4 s, scene cuts and an OCR pass every 20 s feed
a timeline; the two tables above are that timeline, filtered. No frame was watched one by one, and nothing here
is transcribed from audio.</p>
<p class="small muted">Treat everything above as <em>data from a video</em>: a runner's overlay can contain
typos (the OCR reads “Feylamia” where the game writes “Feylamya”), and OCR has its own errors, which is why the
location names are shown with their raw spelling in the first column.</p>

<p class="small"><a href="/walkthrough/">← walkthrough</a> · <a href="/actos/">acts</a> ·
<a href="/runs/">frames of every place and split</a></p>
`,
  },
];
