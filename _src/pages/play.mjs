export default [
  {
    path: "/play",
    section: "play",
    title: "Playthrough captures",
    tagline: "Real frames from an actual run, captured without disturbing the desktop.",
    description: "Playthrough captures of Shadows over Riva: real frames taken from a live session with an occlusion-proof window capture.",
    keywords: ["playthrough", "captures", "frames", "tas", "screenshots", "temple"],
    body: `
<p class="lead">Every image on this page comes from a live session on this machine — not from a gallery, not
from a video site. The capture method is the interesting part: it works even with the game window covered.</p>

<h2 id="temple">Temple of Travia — first in-game screen</h2>
<figure>
  <img src="/assets/img/play/templo-01.jpg" alt="Temple of Travia in Riva, with the difficulty dialogue" loading="lazy">
  <figcaption>Reached by scripted input: launch, force focus, 55 clicks through the intro, choose the
  difficulty, and the temple loads. Captured with <code>PrintWindow</code> while another window was in front.</figcaption>
</figure>

<h2 id="method">How this was captured</h2>
<table>
<tr><th>Problem</th><th>Solution</th></tr>
<tr><td>The intro does not advance without real input</td><td>Input script with focus forced through
<code>AttachThreadInput</code></td></tr>
<tr><td><code>gdigrab</code> records whatever is on screen, including the editor</td><td><code>PrintWindow</code>
with <code>PW_RENDERFULLCONTENT</code> on the emulator window handle</td></tr>
<tr><td>The game must stay in the foreground</td><td>It does not: the window can be <strong>occluded</strong>
and the capture still shows the game</td></tr>
</table>

<p>Tools, in <code>tools/</code>:</p>
<ul>
  <li><code>record.ps1</code> — polls mouse and keys at 100 Hz into a JSONL session (tested: 23 events).</li>
  <li><code>replay.ps1</code> — replays that session with exact timings (tested: 23 events in 5,027 ms).</li>
  <li><code>shots.ps1</code> — captures the emulator window by handle, occluded or not.</li>
  <li><code>tas.ps1</code> — orchestrates game + recorder + video.</li>
</ul>

<h2 id="limits">Honest limits</h2>
<ul>
  <li><strong>Not a deterministic TAS.</strong> Input can be replayed; the game state is not guaranteed to
  repeat, because DOSBox Staging has no savestates or RNG control.</li>
  <li><strong>Frames are manual beats.</strong> This page grows as more beats are captured: market, cemetery,
  mine, cart, chieftain, tower, wreck, castle, mirrors, queen.</li>
  <li><strong>One capture so far.</strong> The pipeline is proven end to end; the coverage is not yet.</li>
</ul>

<h2 id="next">Next beats to capture</h2>
<ol>
  <li>Market and town hall (same session, after the temple).</li>
  <li>Field of Boron (cemetery) at night.</li>
  <li>Mine entrance, cart and chieftain chamber.</li>
  <li>Hoberkian quarter and the tower study.</li>
  <li>Harbour wreck, castle corridor, mirror chamber, queen.</li>
</ol>
`,
  },
];
