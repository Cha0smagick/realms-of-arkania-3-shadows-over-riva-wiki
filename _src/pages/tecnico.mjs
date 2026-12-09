export default [
  {
    path: "/tecnico",
    section: "tecnico",
    title: "Tech: controls and troubleshooting",
    tagline: "The manual's real controls, and fixes for the problems people actually hit.",
    description: "Shadows over Riva controls and troubleshooting: black screen, alt-tab, sound, CD, Spanish version, controller and DOSBox settings.",
    keywords: ["controls", "keys", "manual", "troubleshooting", "dosbox", "black screen", "sound", "cd", "controller"],
    body: `
<p class="lead">The controls come from the game's original manual. The problems come from having suffered
them and fixed them.</p>

<h2 id="mouse">Mouse</h2>
<table>
<tr><th>Action</th><th>What it does</th></tr>
<tr><td>Left click</td><td>Activates the highlighted option, the icon under the cursor; selects items, heroes and enemies. In the view window a red arrow appears: it shows where the party will move.</td></tr>
<tr><td>Right click</td><td>Opens the options menu and cancels the current selection or action.</td></tr>
<tr><td>Double left click</td><td>Opens the sheet of the hero under the cursor; enters a building.</td></tr>
<tr><td>Hold left</td><td>Continuous (smooth) movement in the red arrow's direction.</td></tr>
</table>

<h2 id="keyboard">Keyboard</h2>
<table>
<tr><th>Key</th><th>Function</th></tr>
<tr><td>Esc</td><td>Cancel selection; leave the current location</td></tr>
<tr><td>PgUp / PgDn</td><td>Open / close the current menu</td></tr>
<tr><td>Arrows</td><td>Move the party in city and dungeon; navigate menus</td></tr>
<tr><td>Shift</td><td>Run</td></tr>
<tr><td>Alt</td><td>Sidestep</td></tr>
<tr><td>Enter</td><td>Select the highlighted option</td></tr>
<tr><td>Num 1 / 5 / 7</td><td>Look down / ahead / up</td></tr>
<tr><td>Ctrl+Q</td><td>Quit the game</td></tr>
<tr><td>F1 · Ctrl+H</td><td>In-game manual</td></tr>
<tr><td>F2 · Ctrl+O</td><td>Reorder the heroes</td></tr>
<tr><td>F3 · Ctrl+S</td><td>Game options</td></tr>
<tr><td>F4 · Ctrl+T</td><td>Date and time</td></tr>
<tr><td>F5 · Ctrl+J</td><td>Diary</td></tr>
<tr><td>F6 · Ctrl+M</td><td>Automap</td></tr>
<tr><td>F7 · Ctrl+D</td><td>Disk options (save / load)</td></tr>
<tr><td>F8 · Ctrl+E</td><td>Hero status sheet</td></tr>
<tr><td>F9 · Ctrl+W</td><td>Adventure points</td></tr>
<tr><td>F10 · Ctrl+I</td><td>Item distributor</td></tr>
<tr><td>Ctrl+P</td><td>Pause (any key resumes)</td></tr>
<tr><td>Ctrl+V</td><td>Toggle mask / fullscreen</td></tr>
</table>
<p class="muted small">Source: the game's German manual included in the digital edition
(<code>DOKUMENTE/Schatten_ueber_Riva.pdf</code>). The English manual is a scanned PDF with no text layer.</p>

<h2 id="screen">Black screen or tiny window</h2>
<div class="warn">Symptom: a small black window on launch, or fullscreen that collapses to a tiny window
after alt-tab.</div>
<p><strong>Cause:</strong> DOSBox 0.74 with <code>output=ddraw</code>, broken on Windows 10/11.
<strong>Solution:</strong> the <a href="/mods/borderless/">borderless mod</a>, which uses DOSBox Staging
with forced borderless. Minimal manual patch: in <code>dosboxrealms3.conf</code>, change
<code>output=ddraw</code> to <code>output=opengl</code> and <code>fullresolution=desktop</code>.</p>

<h2 id="city">"The temple loads but the city doesn't" (Spanish)</h2>
<p>This happens when Spanish text is mixed with the English executable. The English engine expects
different internal offsets in <code>RIVA.ALF</code>. <strong>Solution:</strong> the Spanish executable,
which ships inside the <a href="/mods/espanol/">translation</a>.</p>

<h2 id="crash">Crash at the mirror fight or the final queen</h2>
<p>Memory layout: the fight assumes a DPMI/extended-memory arrangement DOSBox does not provide by
default. Fix: 64 MB, XMS/EMS/UMB off, and <code>DSA3\\JEMMEX.EXE load noems</code> before the game.
Already applied in <a href="/mods/borderless/">the mod</a>; the full explanation is in
<a href="/fixes/">Fixes</a>.</p>

<h2 id="sound">No sound or no music</h2>
<ul>
  <li>Check that the CD is mounted with <code>-t cdrom</code>: the music is audio tracks on the CD, not
      files in the install.</li>
  <li>The sound card must match <code>DATA\\HMISET.CFG</code>: SB16, port 220, IRQ 5, DMA 1.</li>
  <li>If the game refuses to start over MIDI, disable <code>mpu401</code> and <code>mididevice</code>.</li>
</ul>

<h2 id="cd">"Insert the CD" / data not found</h2>
<ul>
  <li>The game mounts the <code>realms3.inst</code> image (a CUE) as drive D:.</li>
  <li>If you moved files, the <code>imgmount</code> line in <code>riva-borderless.conf</code> points to a
      path relative to the game folder.</li>
</ul>

<h2 id="pad">The controller does nothing</h2>
<ul>
  <li>Confirm Windows sees it (Set up USB game controllers / Win+G).</li>
  <li>If you launch from Steam, disable <strong>Steam Input</strong> for this game: the mapper needs the
      pad visible through XInput.</li>
  <li>Do not run two mappers at once: only the first one captures the pad.</li>
</ul>

<h2 id="saves">Saves</h2>
<p>Saves live in the game folder (drive C: inside the emulator), under <code>GAMES\\</code>. Copy that
folder before touching mods or switching versions.</p>

<h2 id="tuning">DOSBox Staging fine-tuning</h2>
<table>
<tr><th>Option</th><th>Effect</th></tr>
<tr><td><code>cpu_cycles</code></td><td>Emulated speed. Raise if slow; lower if animations run away.</td></tr>
<tr><td><code>aspect</code></td><td><code>on</code> keeps 4:3. <code>stretch</code> fills the screen, distorting.</td></tr>
<tr><td><code>integer_scaling</code></td><td><code>on</code> gives perfect pixels with bars; <code>off</code> fills.</td></tr>
<tr><td><code>mouse_raw_input</code></td><td>Must be <code>off</code> for the controller mapper to work.</td></tr>
</table>
`,
  },
];
