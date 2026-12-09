import { readFileSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../data/talentos.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const GROUPS = {
  body: { title: "Body", es: "Cuerpo", de: "Körper" },
  social: { title: "Social", es: "Sociedad", de: "Gesellschaft" },
  nature: { title: "Nature", es: "Naturaleza", de: "Natur" },
};

const row = (x) =>
  `<tr><td><strong>${esc(x.es)}</strong></td><td>${esc(x.de)}</td></tr>`;

const table = (g) => {
  const items = t.filter((x) => x.group === g);
  return `<table>
<tr><th>Spanish</th><th>German</th></tr>
${items.map(row).join("\n")}
</table>`;
};

const count = (g) => t.filter((x) => x.group === g).length;

export default [
  {
    path: "/talentos",
    section: "personajes",
    title: "Talents",
    tagline: `The 25 talents of the game, in their three groups, with both language versions and a translation bug in the open.`,
    description:
      "Talent list of Shadows over Riva: 25 talents in the body, social and nature groups, with Spanish and German names taken from each version's own text table.",
    keywords: ["talentos", "talents", "habilidades", "DSA", "pruebas"],
    body: `
<p class="lead">The engine groups its 25 talents into three blocks — ${count("body")} body, ${count("social")} social,
${count("nature")} nature. The names below are the ones each release prints on the character sheet, taken from
its own <code>RIVA.ALF</code>: Spanish from the 1997 edition, German from 1.12.</p>

<div class="note"><strong>A translation bug, visible in the table.</strong> The Spanish build renders two
different talents with the same name: <em>Saber popular</em> is used both for <strong>Gassenwissen</strong>
(streetwise) and for <strong>Lügen</strong> (lying). On the character sheet they are indistinguishable; in the
German original they are two separate talents.</div>

<h2 id="body">Body · Cuerpo · Körper</h2>
${table("body")}

<h2 id="social">Social · Sociedad · Gesellschaft</h2>
${table("social")}

<h2 id="nature">Nature · Naturaleza · Natur</h2>
${table("nature")}

<h2 id="tests">What is missing</h2>
<p>Each talent is tested against <strong>three attributes</strong>, the way spells are. Those triples are
<strong>not published here</strong> because they have not been located: the text table above only carries the
current value (<code>%2d</code>), and the table of test attributes is not a plain byte array in the
executable — a scan for 25 triples of values 1–7 found nothing. Recording it would be guessing.</p>

<p class="small">Source: <code>docs/re/talents4.py</code> · <a href="/personajes/">characters</a> ·
<a href="/personajes/hechizos/">spells</a></p>
`,
  },
];
