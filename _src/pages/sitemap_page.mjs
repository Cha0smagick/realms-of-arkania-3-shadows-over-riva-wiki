import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const SKIP = new Set(["_src", "docs", "assets", "downloads", "node_modules", ".git"]);

const groups = new Map();

function titleOf(file) {
  try {
    const h = readFileSync(file, "utf8");
    const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    return t.replace(/\s*[—-]\s*Shadows over Riva\s*$/, "").trim();
  } catch {
    return "";
  }
}

function walk(dir, rel) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (!e.isDirectory() || SKIP.has(e.name)) continue;
    const sub = join(dir, e.name);
    const r = `${rel}/${e.name}`;
    const idx = join(sub, "index.html");
    let hasIndex = false;
    try {
      hasIndex = statSync(idx).isFile();
    } catch {}
    if (hasIndex) {
      const top = r.split("/").filter(Boolean)[0];
      if (!groups.has(top)) groups.set(top, []);
      groups.get(top).push({ path: r, title: titleOf(idx) });
    }
    walk(sub, r);
  }
}

walk(ROOT, "");

const SECTION = {
  lore: "Lore", guia: "Guide", actos: "Acts", walkthrough: "Walkthrough", personajes: "Characters",
  bestiario: "Bestiary", antagonists: "Villains", npcs: "NPCs", ciudad: "Riva", mazmorras: "Dungeons",
  maps: "Maps", objetos: "Items", combate: "Combat", secretos: "Secrets", fixes: "Fixes", mods: "Mods",
  tecnico: "Tech", galeria: "Gallery", art: "Art", play: "Play", sound: "Sound", fuentes: "Sources",
  versions: "Versions", vortex: "Vortex", ace: "Animations (.ACE)", animaciones: "Animations, moving",
  clases: "Classes", talentos: "Talents", maskas: "Terrain masks", codigo: "Code map",
  inventario: "Archive inventory", speedrun: "Speedrun", descargas: "Downloads", legal: "Legal",
  auditoria: "Audit", dialogos: "Dialogue", exploits: "Exploits", porting: "Porting", npcs: "NPCs",
};

const order = ["lore", "guia", "actos", "walkthrough", "personajes", "bestiario", "antagonists", "npcs",
  "dialogos", "ciudad", "mazmorras", "maps", "maskas", "objetos", "combate", "secretos", "fixes",
  "versions", "mods", "vortex", "tecnico", "codigo", "inventario", "ace", "animaciones", "art", "galeria",
  "sound", "play", "speedrun", "descargas", "legal", "fuentes", "auditoria", "exploits", "porting"];

const known = order.filter((k) => groups.has(k));
const rest = [...groups.keys()].filter((k) => !order.includes(k)).sort();

const blocks = [...known, ...rest]
  .map((k) => {
    const list = groups.get(k).sort((a, b) => a.path.localeCompare(b.path));
    const sample = list.slice(0, 12);
    const more = list.length - sample.length;
    const items = sample
      .map((p) => {
        const name = p.title || p.path.split("/").pop();
        return `<li><a href="${p.path}/">${name.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</a></li>`;
      })
      .join("");
    return `<div style="break-inside:avoid;margin-bottom:14px">
  <p class="kicker" style="margin:0 0 4px">${(SECTION[k] || k).replace(/&/g, "&amp;")} <span class="muted">(${list.length})</span></p>
  <ul style="margin:0 0 0 18px;padding:0">${items}${more > 0 ? `<li class="muted">and ${more} more…</li>` : ""}</ul>
</div>`;
  })
  .join("\n");

const total = [...groups.values()].reduce((s, l) => s + l.length, 0);

export default [
  {
    path: "/mapa-del-sitio",
    section: "fuentes",
    title: "Site map",
    tagline: `Every section and every index in the wiki — ${total} pages, grouped, so nothing is more than two clicks away.`,
    description: "Site map of the Shadows over Riva wiki: every section with its pages and counts.",
    keywords: ["mapa del sitio", "sitemap", "navegacion", "indice"],
    body: `
<p class="lead">${total} pages in ${groups.size} sections. Each block lists the section's first twelve pages;
the count in brackets is the real number. Every page is also reachable from the navigation bar.</p>
<div style="columns:2;column-gap:34px">
${blocks}
</div>
<p class="small"><a href="/">← home</a></p>
`,
  },
];
