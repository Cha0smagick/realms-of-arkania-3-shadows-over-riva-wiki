import { writeFile, mkdir } from "node:fs/promises";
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

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const pages = [
  ...home, ...lore, ...guia, ...personajes, ...ciudad, ...mazmorras,
  ...objetos, ...secretos, ...mods, ...tecnico, ...fuentes,
];

const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error("Ruta duplicada: " + p.path);
  seen.add(p.path);
}

const index = [];

for (const page of pages) {
  const body = `<div class="page-head">
    ${page.crumbs ? `<div class="crumbs">${page.crumbs}</div>` : ""}
    <h1>${page.title}</h1>
    ${page.tagline ? `<p class="lead">${page.tagline}</p>` : ""}
  </div>
  <div class="panel">${page.body}</div>`;

  const toc = page.toc === false ? null : tocFrom(page.body);
  const html = layout({
    title: page.title,
    description: page.description || page.tagline || "Wiki de La Sombra sobre Riva",
    section: page.section,
    body,
    toc: toc && toc.length > 1 ? toc : null,
  });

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
  "utf8"
);

// robots + sitemap
await writeFile(join(ROOT, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n", "utf8");
await writeFile(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${index.map(i => `  <url><loc>${i.u}</loc></url>`).join("\n")}
</urlset>
`,
  "utf8"
);

await writeFile(join(ROOT, "search-index.json"), JSON.stringify(index), "utf8");

console.log(`Generadas ${pages.length} páginas.`);
