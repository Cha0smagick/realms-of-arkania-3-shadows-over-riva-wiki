const fs = require("fs");
const path = require("path");

const ROOT = "D:/18. MODS HECHOS/realms of arkania 3 shadows over riva/wiki";
const pages = []; // {rel, html}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (["_src", "docs", "assets", "downloads"].includes(e.name)) continue;
      walk(p);
    } else if (e.name === "index.html") {
      const rel = "/" + path.relative(ROOT, p).replace(/\\/g, "/").replace(/index\.html$/, "");
      pages.push({ rel, html: fs.readFileSync(p, "utf8"), file: p });
    }
  }
}
walk(ROOT);

const inbound = new Map(pages.map((p) => [p.rel, 0]));
let broken = 0;
const brokenList = [];
let sectionsShort = [];
let titles = new Map();
let images = 0;
let assets = 0;

for (const p of pages) {
  const title = (p.html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  titles.set(title, (titles.get(title) || 0) + 1);
  const h2 = (p.html.match(/<h2 id=/g) || []).length;
  if (h2 < 2) sectionsShort.push([p.rel, h2]);
  images += (p.html.match(/<img /g) || []).length;
  assets += (p.html.match(/assets\/img\//g) || []).length;

  for (const m of p.html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (!u || u.startsWith("#") || /^(https?:|mailto:|data:|javascript:)/.test(u)) continue;
    const abs = u.startsWith("/") ? u : path.posix.normalize(path.posix.join(p.rel, u));
    const clean = abs.split("#")[0].split("?")[0];
    let target = path.join(ROOT, clean.replace(/^\//, ""));
    if (clean.endsWith("/")) target = path.join(target, "index.html");
    if (!fs.existsSync(target) && !fs.existsSync(target + "/index.html")) {
      broken++;
      brokenList.push(`${p.rel} -> ${u}`);
      continue;
    }
    // inbound para enlaces internos de pagina
    let dest = clean;
    if (!dest.endsWith("/")) dest += "/";
    if (inbound.has(dest)) inbound.set(dest, inbound.get(dest) + 1);
  }
}

const orphans = [...inbound.entries()].filter(([k, v]) => v === 0 && k !== "/").map(([k]) => k);
const dupTitles = [...titles.entries()].filter(([, n]) => n > 1);

console.log(`paginas: ${pages.length}  imagenes: ${images}  assets citados: ${assets}`);
console.log(`enlaces rotos: ${broken}`);
for (const b of brokenList.slice(0, 8)) console.log("   ", b);
console.log(`huerfanas (0 enlaces entrantes): ${orphans.length}`);
for (const o of orphans.slice(0, 12)) console.log("   ", o);
console.log(`paginas con <2 secciones h2: ${sectionsShort.length}`);
for (const [r, n] of sectionsShort.slice(0, 12)) console.log(`    ${r} (${n})`);
console.log(`titulos duplicados: ${dupTitles.length}`);
for (const [t, n] of dupTitles.slice(0, 8)) console.log(`    ${n}x ${t}`);
