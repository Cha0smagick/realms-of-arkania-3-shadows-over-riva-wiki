import { readFileSync } from "node:fs";

const escenas = JSON.parse(
  readFileSync(new URL("../data/dialogos.json", import.meta.url), "utf8")
);
const retratos = JSON.parse(
  readFileSync(new URL("../data/npc_names.json", import.meta.url), "utf8")
);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
const pretty = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

const esNombre = (s) =>
  s.length <= 34 && !/[?¡!]/.test(s) && s.split(/\s+/).length >= 1 && s.split(/\s+/).length <= 4 &&
  /^[A-ZÁÉÍÓÚÑ]/.test(s) && !/^(El|La|Los|Las|Un|Una|Vosotros|Vos|Tú|Tu|Al|En|De|No|Sí|Ah|Oh)\b/.test(s);

const escenaHablante = {};
for (const [k, v] of Object.entries(escenas)) {
  escenaHablante[k] = v.find(esNombre) || "";
}

const medalla = (letra) =>
  `<div style="width:120px;height:120px;border-radius:50%;border:2px solid var(--gold);background:radial-gradient(circle at 35% 30%,#3a0b0e,#120a0b);display:flex;align-items:center;justify-content:center;font-family:'UnifrakturMaguntia',serif;font-size:54px;color:var(--gold-bright)">${esc(letra)}</div>`;

const paginas = [];

for (const nombre of retratos) {
  const p = pretty(nombre);
  const clave = p.toLowerCase();
  const escenasPropias = Object.entries(escenas)
    .filter(([k, v]) => {
      const hab = escenaHablante[k].toLowerCase();
      return hab.includes(clave) || v.some((l) => l.toLowerCase().includes(clave) && l.toLowerCase().indexOf(clave) < 40);
    })
    .slice(0, 8);

  const dialogos = escenasPropias
    .map(
      ([k, v]) => `<details><summary><code>${k}</code> <span class="muted small">(${v.length} lines)</span></summary>
${v.slice(0, 14).map((l) => `<p class="small">${esc(l)}</p>`).join("\n")}</details>`
    )
    .join("\n");

  paginas.push({
    path: `/npcs/${slug(nombre)}`,
    section: "npcs",
    title: p,
    tagline: escenasPropias.length
      ? `Appears in ${escenasPropias.length} dialogue scene${escenasPropias.length > 1 ? "s" : ""}.`
      : "Portrait resource present; no dialogue attributed yet.",
    description: `${p} in Shadows over Riva: portrait resource, dialogue scenes and extracted lines.`,
    keywords: ["npc", nombre, "dialogo", "retrato"],
    body: `
<div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;margin-bottom:18px">
  ${medalla(p.charAt(0))}
  <div>
    <p class="kicker" style="margin:0">Portrait resource</p>
    <p style="margin:4px 0"><code>${esc(nombre)}.BOB</code> — ${esc(escenasPropias.length ? "portrait locked (LZ undecoded)" : "no dialogue attributed")}</p>
    <p class="muted small" style="margin:0">The large <code>.BOB</code> portraits are not decodable yet; the 135 extracted
    character heads are on <a href="/npcs/">the roster page</a>.</p>
  </div>
</div>

<h2 id="dialogos">Dialogue</h2>
${
  escenasPropias.length
    ? dialogos
    : `<p class="muted small">No scene in the extracted corpus names this character in its first line. The
       lines may exist without a speaker tag, or the character may only appear in narration.</p>`
}

<h2 id="datos">Data</h2>
<table>
<tr><th>Field</th><th>Value</th></tr>
<tr><td>Portrait file</td><td><code>${esc(nombre)}.BOB</code></td></tr>
<tr><td>Dialogue scenes matched</td><td>${escenasPropias.length}</td></tr>
<tr><td>Source</td><td><code>RIVA.ALF</code> (portrait list, XDF dialogue)</td></tr>
</table>

<p class="small"><a href="/npcs/">← all NPCs</a> · <a href="/dialogos/">full dialogue corpus</a></p>
`,
  });
}

export default paginas;
