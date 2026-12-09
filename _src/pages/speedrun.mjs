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

<h2 id="method">How this was read</h2>
<p>Locally, with <code>vidscan</code>: the video is sampled every 4 s, scene cuts and an OCR pass every 20 s feed
a timeline; the two tables above are that timeline, filtered. No frame was watched one by one, and nothing here
is transcribed from audio.</p>
<p class="small muted">Treat everything above as <em>data from a video</em>: a runner's overlay can contain
typos (the OCR reads “Feylamia” where the game writes “Feylamya”), and OCR has its own errors, which is why the
location names are shown with their raw spelling in the first column.</p>

<p class="small"><a href="/walkthrough/">← walkthrough</a> · <a href="/actos/">acts</a></p>
`,
  },
];
