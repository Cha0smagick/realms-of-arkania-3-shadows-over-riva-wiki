import { readFileSync } from "node:fs";

const DECO = JSON.parse(readFileSync(new URL("./data/deco.json", import.meta.url), "utf8"));
const decoFor = (key) => {
  let h = 0;
  for (const ch of String(key)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return DECO[h % DECO.length];
};

export const NAV = [
  { id: "home",       label: "Home",       href: "/" },
  { id: "lore",       label: "The Game",   href: "/lore/" },
  { id: "guia",       label: "Guide",      href: "/guia/" },
  { id: "actos",      label: "Acts",       href: "/actos/" },
  { id: "walkthrough", label: "Walkthrough", href: "/walkthrough/" },
  { id: "personajes", label: "Characters", href: "/personajes/" },
  { id: "bestiario",  label: "Bestiary",   href: "/bestiario/" },
  { id: "antagonists", label: "Villains",  href: "/antagonists/" },
  { id: "npcs",      label: "NPCs",      href: "/npcs/" },
  { id: "ciudad",     label: "Riva",       href: "/ciudad/" },
  { id: "mazmorras",  label: "Dungeons",   href: "/mazmorras/" },
  { id: "maps",       label: "Maps",       href: "/maps/" },
  { id: "objetos",    label: "Items",      href: "/objetos/" },
  { id: "combate",    label: "Combat",     href: "/combate/" },
  { id: "secretos",   label: "Secrets",    href: "/secretos/" },
  { id: "fixes",      label: "Fixes",      href: "/fixes/" },
  { id: "versions",   label: "Versions",   href: "/versions/" },
  { id: "mods",       label: "Mods",       href: "/mods/" },
  { id: "vortex",     label: "Vortex",     href: "/vortex/" },
  { id: "tecnico",    label: "Tech",       href: "/tecnico/" },
  { id: "galeria",    label: "Gallery",    href: "/galeria/" },
  { id: "art",        label: "Art",        href: "/art/" },
  { id: "ace",        label: "Animations", href: "/ace/" },
  { id: "play",       label: "Play",       href: "/play/" },
  { id: "sound",      label: "Sound",      href: "/sound/" },
  { id: "fuentes",    label: "Sources",    href: "/fuentes/" },
];

const BASE = "";

export function layout({ title, description, section, body, toc, root = "/", noFootMap = false }) {  const nav = NAV.map(n =>
    `<a href="${n.href}"${n.id === section ? ' aria-current="page"' : ""}>${n.label}</a>`
  ).join("");

  const X = (s) =>
    String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pageTitle = title === "La Sombra sobre Riva"
    ? "Shadows over Riva — The Definitive Wiki"
    : `${X(title)} — Shadows over Riva`;

  const asideToc = toc
    ? `<aside><div class="toc"><div class="box"><h3>On this page</h3><ul>${toc
        .map(t => `<li><a href="#${t.id}">${t.label}</a></li>`)
        .join("")}</ul></div>
        <div class="box search" style="margin-top:16px">
          <h3 style="margin-top:0">Search</h3>
          <input id="q" type="search" placeholder="spell, place, NPC…" aria-label="Search the wiki">
          <ul id="search-results"></ul>
        </div></div></aside>`
    : `<aside><div class="toc"><div class="box search">
        <h3 style="margin-top:0">Search</h3>
        <input id="q" type="search" placeholder="spell, place, NPC…" aria-label="Search the wiki">
        <ul id="search-results"></ul>
      </div></div></aside>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pageTitle}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${pageTitle}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta name="site-root" content="${root}">
<meta name="site-origin" content="https://cha0smagick.github.io">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cinzel:wght@400;600;700&family=Alegreya:ital,wght@0,400;0,700;1,400&family=VT323&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230d0708'/><text x='16' y='23' font-size='20' text-anchor='middle' fill='%23e8c877' font-family='serif'>R</text></svg>">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="brand">
    <img class="brandbanner" src="/assets/img/brand/header.jpg"
         alt="Realms of Arkania — The Dark Eye — Shadows over Riva" width="460" height="215">
    <div class="logo">
      <span class="small">Das Schwarze Auge · Attic 1996</span>
      <span class="sub">The definitive wiki · Realms of Arkania III</span>
    </div>
    <img class="deco" src="${decoFor(title + section).src}" alt="" aria-hidden="true"
         width="${decoFor(title + section).w}" height="${decoFor(title + section).h}">
    <div class="header-note">Guide, lore, secrets, mods<br>and the rescued Spanish release
      <div class="lang" role="group" aria-label="Language">
        <button type="button" data-lang="en" title="English">🇬🇧 EN</button>
        <button type="button" data-lang="es" title="Español">🇪🇸 ES</button>
      </div>
    </div>
  </div>
  <nav class="nav" aria-label="Sections">${nav}</nav>
</header>
<div class="wrap">
  <main id="main">
    ${body}
  </main>
  ${asideToc}
</div>
<footer class="site-footer">
  <div class="inner">
    <div>
      <strong style="color:var(--gold-bright)">Shadows over Riva — unofficial wiki</strong><br>
      Made by fans. Non-profit. Requires a legitimate copy of the game.
    </div>
    <div>
      <a href="https://store.steampowered.com/app/270760/" rel="noopener"><strong>Buy the game on Steam</strong></a> ·
      <a href="/fuentes/">Sources and credits</a> ·
      <a href="/mods/">Mods</a> ·
      <a href="/descargas/">Downloads</a> ·
      <a href="/legal/">Legal</a> ·
      <a href="/tecnico/">Troubleshooting</a>
    </div>
    <div class="muted small" style="margin-top:8px">
      Reference: <a href="/codigo/">Code map</a> ·
      <a href="/inventario/">Archive inventory</a> ·
      <a href="/mapa-del-sitio/">Site map</a> ·
      <a href="/runs/">Run frames</a> ·
      <a href="/galeria-zonas/">Zone screenshots</a> ·
      <a href="/arquitectura/">Clone blueprint</a> ·
      <a href="/talentos/">Talents</a> ·
      <a href="/speedrun/">Speedrun route</a> ·
      <a href="/speedrun-oficial/">Official records</a> ·
      <a href="/lore/">Lore index</a> ·
      <a href="/lore/das-schwarze-auge/">The Dark Eye</a>
    </div>
    <div class="footside">
      <div class="small" style="white-space:nowrap"><a href="/visitas/">Visitors</a>: <strong id="visitcount">—</strong><br>
        <a class="muted" href="/visitas/">where they come from →</a></div>
      ${noFootMap ? "" : `<div class="footmap visitmap" data-size="250" title="Where the visitors are"><img class="vbg" src="/assets/img/world.svg" alt="" loading="lazy"></div>`}
    </div>
    <div class="muted small">© 2026 · own content under CC BY-SA 4.0<br>
      Game screenshots and frames come from <strong>AmenAnthem</strong>'s Any% and 100% runs, used with credit.<br>
      Attribution to Attic, Sir-Tech, TopWare and fans.</div>
  </div>
</footer>
<script src="/assets/js/worldpos.js" defer></script>
<script src="/assets/js/site.js" defer></script>
</body>
</html>`;
}

export function tocFrom(body) {
  const out = [];
  const re = /<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/g;
  let m;
  while ((m = re.exec(body))) {
    out.push({ id: m[1], label: m[2].replace(/<[^>]+>/g, "") });
  }
  return out;
}
