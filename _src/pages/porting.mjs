export default [
  {
    path: "/porting",
    section: "porting",
    title: "Porting the fixes to English and Spanish",
    tagline: "What the reversers found, what I measured on your three executables, and why there is still no EN/ES patch.",
    description: "Reverse engineering notes: patching the 52 bugfixes onto the English and Spanish RIVA.EXE. Method, measurements and roadmap.",
    keywords: ["porting", "reverse engineering", "NDP2", "signature", "patch", "english", "spanish"],
    body: `
<p class="lead">Short answer: <strong>not with the existing patch</strong>. The long answer is what this page
documents, because the work is real and someone will finish it.</p>

<h2 id="facts">What exists</h2>
<ul>
  <li>A byte-exact reconstruction of the <strong>German</strong> <code>RIVA.EXE</code> v1.12 (2,477,899 bytes,
      MD5 <code>fb8f5fc3…</code>) and its full C/C++ source.</li>
  <li>Two binary deltas, <code>RIVA_FIX_WICHTIG.ndp</code> (31 fixes) and
      <code>RIVA_FIX_ALLES.ndp</code> (52), in a custom <strong>NDP2</strong> format.</li>
  <li>Our copies of the three executables: German v1.12 (2,477,899), English 1.01 (2,464,255) and
      Spanish 1997 (2,511,703).</li>
</ul>

<h2 id="measured">What I measured</h2>
<p>Two experiments, both reproducible with the scripts in the repo.</p>
<table>
<tr><th>Experiment</th><th>Result</th><th>What it means</th></tr>
<tr><td>32-byte code-window overlap, German → English</td><td><strong>35.8%</strong></td>
    <td>Roughly a third of the German machine code appears verbatim in the English build.</td></tr>
<tr><td>32-byte code-window overlap, German → Spanish</td><td><strong>28.1%</strong></td>
    <td>Even less: the Spanish build is the most divergent.</td></tr>
<tr><td>NDP2 delta applied to the German original</td><td>MD5 <code>8e1fb73f…</code> and
    <code>d8dba0e2…</code></td><td>Both match the published fixed builds exactly: our NDP parser is
    correct.</td></tr>
</table>

<div class="note"><strong>Why a naive diff does not work.</strong> The fixed builds are 29,184 bytes larger
(the patch appends code) and the delta encoding rewrites long runs, so a byte-by-byte diff reports
~2.2 million "changed" bytes across hundreds of misaligned ranges. The real fix sites have to come from
the source markers (<code>FIX_BUGS</code> guards, 63 files) or from the project's unit→address map, not
from a naive diff.</div>

<h2 id="method">The method that would work</h2>
<ol>
  <li><strong>Anchor each fix.</strong> From the source guard and the unit map, get the German address
      range of the function each fix lives in.</li>
  <li><strong>Build a signature.</strong> Take the instruction bytes around the fix and wildcard the
      fields that legitimately differ between localisations (absolute addresses, relocation slots,
      string pointers).</li>
  <li><strong>Search the target binary.</strong> Scan the English and Spanish executables for that
      signature; require a unique hit.</li>
  <li><strong>Classify the patch.</strong> Local substitutions (bounds checks, immediates, an extra
      <code>cmp</code>) port by copying bytes. Fixes that jump into the appended code block
      <em>cannot</em> be copied: they need a new code cave in the target, with its own relocations.</li>
  <li><strong>Verify in game.</strong> Every ported fix needs a reproduction case (save + action) before
      it ships. The German project is explicit that its own fix builds are still test versions.</li>
</ol>

<h2 id="status">Honest status</h2>
<table>
<tr><th>Item</th><th>Status</th></tr>
<tr><td>NDP2 parser and delta applier</td><td class="ok">Done, verified by MD5</td></tr>
<tr><td>Code overlap measurement</td><td class="ok">Done (35.8% / 28.1%)</td></tr>
<tr><td>Signature scanner</td><td class="warn">Prototype — needs the unit→address map to be useful</td></tr>
<tr><td>Any EN/ES binary fix shipped</td><td>None. Not claiming otherwise.</td></tr>
<tr><td>Crash fix (JEMMEX + memory)</td><td class="ok">Works on all three builds, shipped in the mod</td></tr>
</table>

<h2 id="first">The one thing worth porting first</h2>
<p>If someone picks this up, start with <code>R010</code> (the two-smith weapon loss). It is a data-loss
bug with a clear reproduction, it is a local logic check, and it ruins runs. The mirror crash
(<code>R030</code> plus the DPMI issue) is already handled at the emulator level for every build, which
is why the crash is not the priority it looks like.</p>

<h2 id="help">What would make this fast</h2>
<ul>
  <li>The unit→address table from the German build (it exists inside the project's build scripts).</li>
  <li>Three test saves: two smiths with gear, the mirror chamber, and the mine cart.</li>
  <li>A willingness to test binary patches on disposable installs, not on a main save.</li>
</ul>

<p class="muted small">Tools: <code>tools/ndp.py</code> (apply a delta) and
<code>tools/scan_sites.py</code> (signature scan). Both are in the wiki repository and run on plain
Python 3 with no dependencies.</p>
`,
  },
];
