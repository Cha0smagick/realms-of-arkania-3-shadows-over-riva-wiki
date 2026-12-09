const fs = require("fs");
const path = require("path");

const ROOT = "D:/18. MODS HECHOS/realms of arkania 3 shadows over riva/wiki";
let bad = [];
let pages = 0;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "_src" || e.name === "docs" || e.name === "assets" || e.name === "downloads") continue;
      walk(p);
    } else if (e.name === "index.html") {
      pages++;
      const html = fs.readFileSync(p, "utf8");
      const rel = "/" + path.relative(ROOT, p).replace(/\\/g, "/").replace(/index\.html$/, "");
      for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const u = m[1];
        if (!u || u.startsWith("#") || /^(https?:|mailto:|data:|javascript:)/.test(u)) continue;
        const abs = u.startsWith("/") ? u : path.posix.normalize(path.posix.join(rel, u));
        const clean = abs.split("#")[0].split("?")[0];
        let target = path.join(ROOT, clean.replace(/^\//, ""));
        if (clean.endsWith("/")) target = path.join(target, "index.html");
        if (!fs.existsSync(target) && !fs.existsSync(target + "/index.html")) {
          bad.push(`${rel} -> ${u}`);
        }
      }
    }
  }
}

walk(ROOT);
console.log("paginas:", pages, " enlaces/imagenes rotos:", bad.length);
for (const b of bad.slice(0, 10)) console.log("  ", b);
