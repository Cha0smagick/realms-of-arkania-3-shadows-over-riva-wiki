export default [
  {
    path: "/speedrun-oficial",
    section: "play",
    title: "The official leaderboard",
    tagline:
      "Everything the game's speedrun.com page holds: two categories, the records, the rules as clarified by the moderators, the three routes, and the DOSBox fix the runners actually use.",
    description:
      "Realms of Arkania: Shadows over Riva on speedrun.com: Any% and 100% categories, world records, rules, the three community routes, the three bottlenecks and the Steam/JEMMEX fix.",
    keywords: ["speedrun", "leaderboard", "récord", "any%", "100%", "jemmex", "rules"],
    body: `
<p class="lead">The game has an official leaderboard on speedrun.com, small and well kept. It is where the numbers
on <a href="/speedrun/">the route page</a> come from, and where the two things a runner here actually needs live:
the rules and the DOSBox fix.</p>

<p><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva" rel="noopener"><strong>speedrun.com/realms_of_arkania_shadows_over_riva</strong></a>
— 14 runs, 2 players, 2 categories, 3 guides, 3 resources, 1 forum thread. Everything on that page was written by
<strong>AmenAnthem</strong>, who also holds both records.</p>

<h2 id="records">The records</h2>
<table>
<tr><th>Category</th><th>Record</th><th>Runner</th><th>Age</th><th>Video</th></tr>
<tr><td><strong>Any%</strong></td><td>1:20:44</td><td>AmenAnthem</td><td>3 years</td>
<td><a href="https://www.youtube.com/watch?v=D7-khM4o0xo" rel="noopener">the run I analysed</a></td></tr>
<tr><td><strong>100%</strong></td><td><strong>2:03:38</strong></td><td>AmenAnthem</td><td>5 years</td>
<td><a href="https://www.youtube.com/watch?v=uTKu2tl71To" rel="noopener">the run I analysed</a></td></tr>
<tr><td>Any% (second place)</td><td>5:06:38</td><td>Cha0smagick</td><td>5 years</td><td>—</td></tr>
</table>
<p class="small">Two things to keep in mind before you compare numbers.</p>
<ul class="small">
  <li>The <strong>100% record is the video I indexed</strong>: 2:03:38 on the leaderboard, 2:03:38.51 on the timer
  of the recording. The 30 split times on <a href="/speedrun/">/speedrun</a> are that record.</li>
  <li>The <strong>Any% video is an older run</strong>. It ends at 1:22:28.8 on its own timer, and the leaderboard has
  held <strong>1:20:44</strong> for three years. That is 1:44 faster and not the recording I had. The ten Any% splits
  on /speedrun are real, but they belong to the 1:22:28 run.</li>
</ul>

<h2 id="rules">The rules, as the moderators clarified them</h2>
<p>Taken from the forum thread <em>“Rules clarifications”</em>, where the questions were asked and answered by the
people who were running the game at the time:</p>
<table>
<tr><th>Question</th><th>Answer</th></tr>
<tr><td>Which version is allowed?</td><td>Steam or CD-ROM. <strong>Any language.</strong> Loading screens are part
of the run if your install has them.</td></tr>
<tr><td>When does the timer start?</td><td>When the <code>newgame.sav</code> file is loaded.</td></tr>
<tr><td>When does it end?</td><td>On the queen's death. Ending on the black screen after the amulet is an open
question that was never settled — the queen kill stands.</td></tr>
<tr><td>Can you save and reload?</td><td><strong>Yes.</strong> Some points are unwinnable without it.</td></tr>
<tr><td>What about crashes?</td><td>The game has two known crash points (below). The DOSBox fix prevents most of
them, but the fix itself can cause others, so <strong>saving and reloading is allowed</strong>. The rule caps a run at
<strong>two glitches</strong>; a third one is considered unsafe for the save's integrity and the run should be
restarted.</td></tr>
<tr><td>Can you import characters?</td><td><strong>No.</strong> New characters may be created before the run — that is
only a time save — but importing from the previous games is not allowed.</td></tr>
</table>

<h2 id="crashes">The two crash points, and the fix the runners use</h2>
<p>Two places crash the PC version predictably:</p>
<ul>
  <li>entering <strong>the Bride of the Winds</strong>;</li>
  <li>the <strong>final fight</strong> against the hive queen.</li>
</ul>
<p>The community fix is a DOS memory manager swap, published by the record holder as <em>“Steam version fix”</em>:</p>
<ol>
  <li>Go to the game folder, <code>…\\steamapps\\common\\Realms of Arkania 3 SoR Classic</code>.</li>
  <li>Copy <code>JEMMEX.EXE</code> from the <code>DSA3</code> subfolder to the parent folder.</li>
  <li>In <code>dosboxrealms3.conf</code>, set <code>xms</code>, <code>ems</code> and <code>umb</code> to
      <code>false</code>.</li>
  <li>Just above the <code>RIVA</code> line near the end of the same file, add:
      <pre><code>jemmex load noems</code></pre></li>
</ol>
<p>The last step is also <strong>a speedrun trick</strong>: it removes the loading screens, which is why the record
holder's runs have none. The same trick is the reason the fix can introduce other, rarer crashes.</p>
<p class="small muted">This is the runners' own recipe, reproduced with the steps intact. Your mileage may vary with
the GOG or CD releases; the wiki's <a href="/tecnico/">technical page</a> covers the other ways of running the game,
and <a href="/fixes/">the fix list</a> covers the bugs that are not crashes.</p>

<h2 id="bottlenecks">The three bottlenecks</h2>
<p>In the runners' words, these are not minutes but <em>hours</em> if you do not know what to do. They are where a
run is won or lost:</p>
<table>
<tr><th>#</th><th>Where</th><th>What makes it hard</th></tr>
<tr><td>1</td><td>Meeting Tarik and the pirate quest</td><td>Two parties at once, a document, and a house to
watch; the route splits the group and sleeps to move time</td></tr>
<tr><td>2</td><td>Feylamia, in the sewers</td><td>The vampire fight the run cannot skip</td></tr>
<tr><td>3</td><td>Being wrongly blamed for the murder</td><td>A chain of timed cutscenes in the market that punishes
a wrong answer</td></tr>
</table>

<h2 id="guides">The three routes published there</h2>
<table>
<tr><th>Guide</th><th>What is in it</th></tr>
<tr><td><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/guides/yagp7" rel="noopener">Amen's
Any% route</a></td><td>The short route: Boron's Field, the sewers three times, Stipen's horns, the mine, the tower,
the wreck, the castle. Cuts the optional content and keeps the dwarf split for the pirate document.</td></tr>
<tr><td><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/guides/uymn8" rel="noopener">Amen's
100% route</a></td><td>The long one: the same skeleton plus the Firun quest, the full graveyard, the mine's demon and
book, the tower's four levels, and the hive's three floors.</td></tr>
<tr><td><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/guides/g1dl9" rel="noopener">Steam
version fix</a></td><td>The JEMMEX recipe above, four lines long.</td></tr>
</table>

<p>Both route guides are written as a list of instructions with a <strong>score after each milestone</strong> — “5
points after cut scene”, “20 points after answering correctly”. Those points are the game's own tally, and they are the
route's progress check: if the number does not appear, the step did not register.</p>

<h3 id="skeleton">The skeleton both routes share</h3>
<ol class="small">
  <li><strong>Riva</strong> — pickpockets from Calissa to Gorm, weeds from Norat, rebuild the party, Firun Temple
      quest.</li>
  <li><strong>Boron's Field</strong> — the middle grave, the chests, the hidden way next to the entrance.</li>
  <li><strong>New sewers ×3</strong> — rat catcher's house, the murder cutscene, the assassination, the warehouse by
      the Efferd temple.</li>
  <li><strong>Pirate</strong> — split the party to the dwarf, follow the pirate, take the document, give it to
      Tarik.</li>
  <li><strong>Stipen</strong> — the three horns (weeping willows, north gate, boots in the wall).</li>
  <li><strong>Dwarven mine</strong> — cart, orc interrogation (no, no, yes, yes, no), the demon, the book.</li>
  <li><strong>Magician's tower</strong> — swamp, garden, then the levels; the diamonds open the last doors.</li>
  <li><strong>Wreck and castle</strong> — the urns, the wine cellar, the Bride of the Winds.</li>
  <li><strong>Hive</strong> — edifice, chambers, labyrinth, the fake queen, the mirrors, the queen.</li>
</ol>
<p class="small muted">A summary, not a replacement: the published guides carry the exact door-by-door order, and they
are the ones to follow.</p>

<h2 id="resources">The resources</h2>
<ul>
  <li><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/resources/j2fjt" rel="noopener">AmenAnthem's
  Any% splits</a> — a LiveSplit <code>.lss</code> file.</li>
  <li><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/resources/lwq6c" rel="noopener">AmenAnthem's
  100% splits</a> — same format, 41 segments.</li>
  <li><a href="https://www.speedrun.com/realms_of_arkania_shadows_over_riva/resources/8en8v" rel="noopener">AmenAnthem's
  Character Data</a> — the party the runs use.</li>
</ul>

<h2 id="wiki">What this wiki adds</h2>
<ul>
  <li><a href="/speedrun/">The split tables</a>, read frame by frame from the two recordings: 10 Any% stages and the
  30 stages of the 100% record, with segment and cumulative times.</li>
  <li><a href="/runs/">54 frames</a> of those runs: every location title and every split moment, timestamped.</li>
  <li><a href="/maps/">The maps</a> the routes run through, and <a href="/objetos/">the item data</a> behind the
  shopping lists in the routes (the whirlweed, the potions, the shields).</li>
  <li><a href="/fixes/">52 bugs with codes</a>, including the ones the routes avoid on purpose.</li>
</ul>

<p class="small"><a href="/speedrun/">← routes from the recordings</a> · <a href="/play/">how to play</a></p>
`,
  },
];
