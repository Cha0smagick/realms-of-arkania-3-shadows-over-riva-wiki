import { readFileSync } from "node:fs";

const hechizos = JSON.parse(
  readFileSync(new URL("../data/hechizos.json", import.meta.url), "utf8")
);

const ATTR = {
  VA: "Courage", IT: "Intelligence", IN: "Intuition", CA: "Charisma",
  HA: "Dexterity", PO: "Agility", FO: "Strength",
};
const TRAD = { M: "Magicians", E: "Elves", H: "Witches", D: "Druids" };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default hechizos.map((h) => ({
  path: `/personajes/hechizos/${slug(h.n)}`,
  section: "personajes",
  title: h.n,
  tagline: `${TRAD[h.t]} spell — test on ${h.a.map((c) => ATTR[c] || c).join(" / ")}.`,
  description: `${h.n}: spell of the ${TRAD[h.t]} tradition in Shadows over Riva, with its three test attributes.`,
  keywords: ["hechizo", h.n, TRAD[h.t], "magia"],
  body: `
<div style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:18px">
  <div style="width:96px;height:96px;border:2px solid var(--gold);display:flex;align-items:center;justify-content:center;font-family:'UnifrakturMaguntia',serif;font-size:46px;color:var(--gold-bright);background:radial-gradient(circle at 35% 30%,#3a0b0e,#120a0b)">${esc(h.n.charAt(0))}</div>
  <div>
    <p class="kicker">Tradition</p>
    <p style="margin:2px 0;font-size:20px">${TRAD[h.t]}</p>
    <p class="kicker" style="margin-top:12px">Test</p>
    <p style="margin:2px 0">${h.a.map((c) => `${ATTR[c] || c} <span class="muted small">(${c})</span>`).join(" · ")}</p>
  </div>
</div>

<h2 id="ficha">Sheet</h2>
<table>
<tr><th>Field</th><th>Value</th></tr>
<tr><td>Spell</td><td>${esc(h.n)}</td></tr>
<tr><td>Tradition</td><td>${TRAD[h.t]}</td></tr>
<tr><td>Test attributes</td><td>${h.a.map((c) => ATTR[c] || c).join(" / ")}</td></tr>
<tr><td>Code in the table</td><td><code>${h.a.join("/")} · type ${h.t}</code></td></tr>
<tr><td>AE cost</td><td class="muted">pending — the engine computes it, not stored in the extracted table</td></tr>
<tr><td>Duration</td><td class="muted">pending</td></tr>
</table>

<h2 id="nota">About the missing numbers</h2>
<p>The names, traditions and test attributes come straight from the game's spell table in
<code>RIVA.ALF</code>. The AE cost and duration are <em>not</em> in that table: the engine formats them at
runtime (<code>%3d</code> placeholders) and derives them from the spell's cost class and level. Until that
calculation is located in the code, this page shows what is verified and says so.</p>

<p class="small"><a href="/personajes/hechizos/">← all spells</a> · <a href="/personajes/">characters</a></p>
`,
}));
