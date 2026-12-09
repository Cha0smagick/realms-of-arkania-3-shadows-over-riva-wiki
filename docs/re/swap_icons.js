const fs = require("fs");
const path = require("path");

const DIR = "D:/18. MODS HECHOS/realms of arkania 3 shadows over riva/wiki/_src/pages";
const A = (n) => `/assets/img/anim/${n}.gif`;

// glifo -> gif del propio juego
const MAP = {
  "⬇": A("buettel_s21"),
  "▶": A("spinne_s21"),
  "☠": A("ghul_s21"),
  "⌂": A("kaufmann_s21"),
  "Ⅰ": A("ritter_s21"),
  "Ⅱ": A("priester_s21"),
  "Ⅲ": A("sailor_s21"),
  "Ⅳ": A("grimwolf_s20"),
  "Ⅴ": A("troll_s17"),
  "Ⅵ": A("daemon_s21"),
  "☗": A("golem_s20"),
  "⚙": A("golem_s20"),
  "⚒": A("zwerg_s22"),
  "⛏": A("uzwerg_s21"),
  "⌘": A("necker_s21"),
  "✷": A("feuergei_s17"),
  "≈": A("wasserel_s21"),
  "▦": A("schlinge_s22"),
  "⛶": A("nixe_s21"),
  "✒": A("adeliger_s21"),
  "◉": A("mantis_s17"),
  "⚔": A("ritter_s21"),
  "✦": A("feuergei_s17"),
};

let replaced = 0;
const missing = new Map();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".mjs"))) {
  const p = path.join(DIR, f);
  let src = fs.readFileSync(p, "utf8");
  const before = src;
  src = src.replace(/<span class="icon">([^<]*)<\/span>/g, (all, g) => {
    const gif = MAP[g];
    if (!gif) {
      missing.set(g, (missing.get(g) || 0) + 1);
      return all;
    }
    replaced++;
    return `<img class="cardicon" src="${gif}" alt="" loading="lazy">`;
  });
  if (src !== before) fs.writeFileSync(p, src, "utf8");
}
console.log("reemplazados:", replaced);
if (missing.size) console.log("sin mapa:", [...missing.entries()]);
