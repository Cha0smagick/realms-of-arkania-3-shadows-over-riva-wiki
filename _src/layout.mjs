export const NAV = [
  { id: "home",       label: "Portada",    href: "/" },
  { id: "lore",       label: "El juego",   href: "/lore/" },
  { id: "guia",       label: "Guía",       href: "/guia/" },
  { id: "personajes", label: "Personajes", href: "/personajes/" },
  { id: "bestiario",  label: "Bestiario",  href: "/bestiario/" },
  { id: "ciudad",     label: "Riva",       href: "/ciudad/" },
  { id: "mazmorras",  label: "Mazmorras",  href: "/mazmorras/" },
  { id: "objetos",    label: "Equipo",     href: "/objetos/" },
  { id: "combate",    label: "Combate",    href: "/combate/" },
  { id: "secretos",   label: "Secretos",   href: "/secretos/" },
  { id: "fixes",      label: "Fixes",      href: "/fixes/" },
  { id: "mods",       label: "Mods",       href: "/mods/" },
  { id: "tecnico",    label: "Técnico",    href: "/tecnico/" },
  { id: "galeria",    label: "Galería",    href: "/galeria/" },
  { id: "fuentes",    label: "Fuentes",    href: "/fuentes/" },
];

const BASE = "";

export function layout({ title, description, section, body, toc, root = "/" }) {
  const nav = NAV.map(n =>
    `<a href="${n.href}"${n.id === section ? ' aria-current="page"' : ""}>${n.label}</a>`
  ).join("");

  const pageTitle = title === "La Sombra sobre Riva"
    ? "La Sombra sobre Riva — Wiki definitiva"
    : `${title} — La Sombra sobre Riva`;

  const asideToc = toc
    ? `<aside><div class="toc"><div class="box"><h3>En esta página</h3><ul>${toc
        .map(t => `<li><a href="#${t.id}">${t.label}</a></li>`)
        .join("")}</ul></div>
        <div class="box search" style="margin-top:16px">
          <h3 style="margin-top:0">Buscar</h3>
          <input id="q" type="search" placeholder="hechizo, lugar, PNJ…" aria-label="Buscar en la wiki">
          <ul id="search-results"></ul>
        </div></div></aside>`
    : `<aside><div class="toc"><div class="box search">
        <h3 style="margin-top:0">Buscar</h3>
        <input id="q" type="search" placeholder="hechizo, lugar, PNJ…" aria-label="Buscar en la wiki">
        <ul id="search-results"></ul>
      </div></div></aside>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="site-root" content="${root}">
<meta name="site-origin" content="https://cha0smagick.github.io">
<title>${pageTitle}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${pageTitle}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cinzel:wght@400;600;700&family=Alegreya:ital,wght@0,400;0,700;1,400&family=VT323&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230d0708'/><text x='16' y='23' font-size='20' text-anchor='middle' fill='%23e8c877' font-family='serif'>R</text></svg>">
</head>
<body>
<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-header">
  <div class="brand">
    <div class="logo">
      <span class="small">Das Schwarze Auge · Attic 1996</span>
      <span class="big">La Sombra sobre Riva</span>
      <span class="sub">Wiki definitiva · Realms of Arkania III</span>
    </div>
    <div class="header-note">Guía, trasfondo, secretos, mods<br>y la versión española rescatada
      <div class="lang" role="group" aria-label="Language">
        <button type="button" data-lang="en" title="English">🇬🇧 EN</button>
        <button type="button" data-lang="es" title="Español">🇪🇸 ES</button>
      </div></div>
  </div>
  <nav class="nav" aria-label="Secciones">${nav}</nav>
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
      <strong style="color:var(--gold-bright)">La Sombra sobre Riva — wiki no oficial</strong><br>
      Hecha por fans. Sin ánimo de lucro. Requiere copia legítima del juego.
    </div>
    <div>
      <a href="/fuentes/">Fuentes y créditos</a> ·
      <a href="/mods/">Mods</a> ·
      <a href="/tecnico/">Problemas técnicos</a>
    </div>
    <div class="muted small">© 2026 · contenido propio bajo CC BY-SA 4.0<br>Atribuciones a Attic, Sir-Tech, TopWare y fans.</div>
  </div>
</footer>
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
