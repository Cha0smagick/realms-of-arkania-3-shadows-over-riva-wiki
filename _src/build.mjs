import { writeFile, mkdir } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { layout, tocFrom } from "./layout.mjs";

import home from "./pages/home.mjs";
import lore from "./pages/lore.mjs";
import guia from "./pages/guia.mjs";
import personajes from "./pages/personajes.mjs";
import ciudad from "./pages/ciudad.mjs";
import mazmorras from "./pages/mazmorras.mjs";
import objetos from "./pages/objetos.mjs";
import secretos from "./pages/secretos.mjs";
import mods from "./pages/mods.mjs";
import tecnico from "./pages/tecnico.mjs";
import fuentes from "./pages/fuentes.mjs";
import bestiario from "./pages/bestiario.mjs";
import auditoria from "./pages/auditoria.mjs";
import fixes from "./pages/fixes.mjs";
import actos from "./pages/actos.mjs";
import exploits from "./pages/exploits.mjs";
import porting from "./pages/porting.mjs";
import antagonists from "./pages/antagonists.mjs";
import loredeep from "./pages/loredeep.mjs";
import art from "./pages/art.mjs";
import walkthrough from "./pages/walkthrough.mjs";
import maps from "./pages/maps.mjs";
import play from "./pages/play.mjs";
import npcs from "./pages/npcs.mjs";
import npcPages from "./pages/npc_pages.mjs";
import beastPages from "./pages/beast_pages.mjs";
import spellPages from "./pages/spell_pages.mjs";
import sound from "./pages/sound.mjs";
import versions from "./pages/versions.mjs";
import fixpages from "./pages/fixpages.mjs";
import acePage from "./pages/ace.mjs";
import itemPages from "./pages/item_pages.mjs";
import talentPage from "./pages/talents.mjs";
import clasePages from "./pages/clases.mjs";
import descargas from "./pages/descargas.mjs";
import legal from "./pages/legal.mjs";
import maskas from "./pages/maskas.mjs";
import animPages from "./pages/anim_pages.mjs";
import placePages from "./pages/place_pages.mjs";
import codigoPage from "./pages/codigo.mjs";
import speedrunPage from "./pages/speedrun.mjs";
import inventarioPage from "./pages/inventario.mjs";
import sitemapPage from "./pages/sitemap_page.mjs";
import runsPage from "./pages/runs.mjs";
import speedrunOficialPage from "./pages/speedrun_oficial.mjs";
import galeriaZonasPage from "./pages/galeria_zonas.mjs";
import arquitecturaPage from "./pages/arquitectura.mjs";
import visitasPage from "./pages/visitas.mjs";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

// posiciones de los paises para el mapa de visitantes (assets/js/worldpos.js)
{
  const countries = readFileSync(new URL("./data/countries.json", import.meta.url), "utf8");
  const pos = {};
  for (const c of JSON.parse(countries)) pos[c.cc] = [c.lat, c.lon];
  await writeFile(join(ROOT, "assets", "js", "worldpos.js"),
    "window.WORLD_POS=" + JSON.stringify(pos) + ";\n", "utf8");
}

const pages = [
  ...home, ...lore, ...guia, ...personajes, ...ciudad, ...mazmorras,
  ...objetos, ...secretos, ...mods, ...tecnico, ...fuentes, ...bestiario, ...auditoria, ...fixes, ...actos, ...exploits, ...porting, ...antagonists, ...loredeep, ...art, ...walkthrough, ...maps, ...play, ...npcs, ...npcPages, ...beastPages, ...spellPages, ...sound, ...versions, ...fixpages, ...acePage, ...itemPages, ...talentPage, ...clasePages, ...descargas, ...legal, ...maskas, ...animPages, ...placePages, ...codigoPage, ...speedrunPage, ...inventarioPage, ...sitemapPage, ...runsPage, ...speedrunOficialPage, ...galeriaZonasPage, ...arquitecturaPage, ...visitasPage,
];

const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error("Ruta duplicada: " + p.path);
  seen.add(p.path);
}

const index = [];
const SITE = "https://cha0smagick.github.io/realms-of-arkania-3-shadows-over-riva-wiki";
const PREFIX = "/realms-of-arkania-3-shadows-over-riva-wiki/";

// "lore/das-schwarze-auge" -> "../../" ; "/" -> ""
function relOf(p) {
  const segs = p.split("/").filter(Boolean);
  return segs.length ? "../".repeat(segs.length) : "";
}

// Convierte href="/x" y src="/x" en relativos; respeta // y https://
function relink(html, rel) {
  const prefix = rel === "" ? "./" : rel;
  return html.replace(/(href|src)="\/(?!\/)/g, `$1="${prefix}`);
}

for (const page of pages) {
  const body = `<div class="page-head">
    ${page.crumbs ? `<div class="crumbs">${page.crumbs}</div>` : ""}
    <h1>${page.title}</h1>
    ${page.tagline ? `<p class="lead">${page.tagline}</p>` : ""}
  </div>
  <div class="panel">${page.body}</div>`;

  const toc = page.toc === false ? null : tocFrom(page.body);
  let html = layout({
    title: page.title,
    description: page.description || page.tagline || "Wiki de La Sombra sobre Riva",
    section: page.section,
    body,
    toc: toc && toc.length > 1 ? toc : null,
    root: relOf(page.path),
    noFootMap: page.noFootMap === true,
  });

  // rutas absolutas -> relativas (funciona igual en /, en /repo/ y en localhost)
  html = relink(html, relOf(page.path));

  const target = join(ROOT, page.path, "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");

  index.push({
    t: page.title,
    u: page.path === "/" ? "/" : page.path + "/",
    s: page.section || "",
    d: page.description || "",
    k: (page.keywords || []).join(" "),
  });
}

// 404
await writeFile(
  join(ROOT, "404.html"),
  relink(
    layout({
      title: "Página no encontrada",
      description: "La página que buscas no existe en esta wiki.",
      section: "",
      body: `<div class="page-head"><h1>Página no encontrada</h1></div>
      <div class="panel"><p class="lead">Ese pasillo no lleva a ninguna parte. Puede que la página
      aún no exista o que el enlace esté mal.</p>
      <p><a href="/">Volver a la portada</a> · <a href="/guia/">Ir a la guía</a></p></div>`,
      toc: null,
    }),
    PREFIX
  ),
  "utf8"
);

// robots + sitemap
await writeFile(join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n", "utf8");
await writeFile(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${index.map(i => `  <url><loc>${SITE}${i.u}</loc></url>`).join("\n")}
</urlset>
`,
  "utf8"
);

await writeFile(join(ROOT, "search-index.json"), JSON.stringify(index), "utf8");

console.log(`Generadas ${pages.length} páginas.`);
