import { readFileSync } from "node:fs";

const walk = JSON.parse(readFileSync(new URL("./data/walk.json", import.meta.url), "utf8"));

const byAct = {};
for (const f of walk) (byAct[f.act] = byAct[f.act] || []).push(f);
for (const k in byAct) byAct[k].sort((a, b) => a.secs - b.secs);

/**
 * Tira de capturas de uno o varios actos.
 * acts: clave o lista de claves ("prologo", "acto-1"...)
 * max: cuantas se muestran (se reparten a lo largo del acto)
 */
export function shots(acts, max = 12, label = "") {  const keys = Array.isArray(acts) ? acts : [acts];
  const list = keys.flatMap((k) => byAct[k] || []).sort((a, b) => a.secs - b.secs);
  if (!list.length) return "";
  const step = Math.max(1, Math.floor(list.length / max));
  const pick = [];
  for (let i = 0; i < list.length && pick.length < max; i += step) pick.push(list[i]);

  const anchor = keys[0];
  const figs = pick
    .map(
      (f) => `<figure><a href="/assets/img/walk/${f.file}" title="Open full size"><img
src="/assets/img/walk/${f.file}" alt="${label || f.act} — ${f.source} run at ${f.t}" loading="lazy"></a>
<figcaption class="small muted">${f.source} · ${f.t}</figcaption></figure>`
    )
    .join("\n");

  return `<div class="shots">
${figs}
</div>
<p class="small muted">${pick.length} of ${list.length} frames captured in ${label || keys.join(" + ")}.
<a href="/galeria-zonas/#${anchor}">All of them, with their times →</a></p>`;
}

/** Miniatura enlazada, para indices de actos */
export function actCover(act, label, href) {
  const list = byAct[act] || [];
  if (!list.length) return "";
  const f = list[Math.floor(list.length / 2)];
  return `<figure class="cover"><a href="${href}"><img src="/assets/img/walk/${f.file}" alt="${label}" loading="lazy"></a>
<figcaption class="small"><a href="${href}">${label}</a> <span class="muted">· ${list.length} frames</span></figcaption></figure>`;
}
