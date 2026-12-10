import { readFileSync } from "node:fs";

const items = JSON.parse(readFileSync(new URL("../data/objetos.json", import.meta.url), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const seen = {};
const links = items.map((it) => {
  const s = slug(it.name) || "item";
  seen[s] = (seen[s] || 0) + 1;
  const href = `/objetos/${seen[s] === 1 ? s : `${s}-${it.i}`}`;
  return { it, href };
});

const COINS = { 1: "copper", 10: "silver", 100: "gold" };

const nameCount = {};
for (const it of items) nameCount[it.name] = (nameCount[it.name] || 0) + 1;

const tipos = JSON.parse(readFileSync(new URL("../data/tipos.json", import.meta.url), "utf8"));
const typeOf = (i) => tipos.byItem[String(i)] || null;

const pages = links.map(({ it, href }) => ({
  path: href,
  section: "objetos",
  title: nameCount[it.name] > 1 ? `${it.name} (#${it.i})` : it.name,
  tagline: `Item #${it.i} — ${it.price} ${COINS[it.coin] || "units"}, ${it.weight} oz.`,
  description: `${it.name} in Shadows over Riva: price, weight, slot and type, from record ${it.i} of ITEMS.DAT.`,
  keywords: ["objeto", "item", it.name, "precio", "peso"],
  body: `
<p class="lead">Record <code>${it.i}</code> of <code>ITEMS.DAT</code>, joined to its name in
<code>ITEMNAME.LXT</code>. The game stores <strong>${esc(it.plural)}</strong> in the plural.</p>

<div style="display:flex;gap:22px;align-items:flex-start;margin:14px 0 18px">
  <img src="/assets/img/items/icon_${String(it.icon).padStart(3, "0")}.png" alt="${esc(it.name)}"
       style="width:96px;height:96px;image-rendering:pixelated;background:#120a0b;border:1px solid rgba(201,162,74,.3);padding:6px">
  <div>
    <p class="kicker" style="margin:0">Icon ${it.icon}</p>
    <p class="small muted" style="margin:4px 0 0">16×16, from <code>ITEMS.NVF</code> — 365 icons, indexed by this
    record's first word.</p>
  </div>
</div>

<table>
<tr><th>Field</th><th>Value</th></tr>
<tr><td>Name</td><td><strong>${esc(it.name)}</strong> · plural <em>${esc(it.plural)}</em></td></tr>
<tr><td>German</td><td>${esc(it.de)}${it.de_plural !== it.de ? ` · plural <em>${esc(it.de_plural)}</em>` : ""}</td></tr>
<tr><td>Type</td><td><a href="/objetos/lista#tipo-${typeOf(it.i)}">${tipos.labels[typeOf(it.i)] || "—"}</a></td></tr>
<tr><td>Price</td><td>${it.price} ${COINS[it.coin] || `(unit ${it.coin})`}</td></tr>
<tr><td>Weight</td><td>${it.weight} oz.</td></tr>
<tr><td>Equipment slot</td><td>${it.slot}</td></tr>
<tr><td>Item class</td><td>${it.cat}</td></tr>
<tr><td>Weapon / armour table row</td><td>${it.tbl}</td></tr>
<tr><td>Icon id</td><td>${it.icon}</td></tr>
<tr><td>Flags word</td><td><code>0x${it.flags.toString(16).padStart(4, "0")}</code> (${it.flags})</td></tr>
</table>

<h2 id="raw">The raw record</h2>
<p>16 bytes, eight 16-bit words:</p>
<pre><code>${it.words.map((w) => String(w).padStart(5)).join(" ")}</code></pre>
<p class="muted small">Name string in the file: <code>${esc(it.raw)}</code> — the compact
<code>base.singular.plural</code> form the engine expands.</p>

<p class="small"><a href="/objetos/">← all items</a> · <a href="/objetos/lista/">the full table</a></p>
`,
}));

const rowOf = ({ it, href }) => `<tr><td><img src="/assets/img/items/icon_${String(it.icon).padStart(3, "0")}.png"
 alt="" loading="lazy" style="width:20px;height:20px;image-rendering:pixelated;vertical-align:middle">
 <a href="${href}">${esc(it.name)}</a></td>
<td class="small muted">${esc(it.de)}</td>
<td>${it.price} ${COINS[it.coin] || "?"}</td><td>${it.weight}</td>
<td class="muted">${it.slot}</td><td class="muted">${it.cat}</td></tr>`;

const byType = new Map(tipos.order.map((k) => [k, []]));
for (const l of links) {
  const k = typeOf(l.it.i);
  if (k) byType.get(k).push(l);
}

const typeIndex = tipos.order
  .map(
    (k) =>
      `<a href="#tipo-${k}" style="display:inline-block;margin:0 10px 8px 0;padding:4px 9px;border:1px solid var(--gold-dim);border-radius:20px;text-decoration:none">${tipos.labels[k]} <span class="muted small">${byType.get(k).length}</span></a>`
  )
  .join("");

const typeSections = tipos.order
  .map(
    (k) => `<section data-group style="margin-top:34px">
<h2 id="tipo-${k}">${tipos.labels[k]} <span class="muted small">${byType.get(k).length} items</span></h2>
<div style="overflow-x:auto">
<table data-filter-table>
<tr><th>Item</th><th>German</th><th>Price</th><th>Weight (oz)</th><th>Slot</th><th>Class</th></tr>
${byType.get(k).map(rowOf).join("\n")}
</table>
</div>
</section>`
  )
  .join("\n");

pages.push({
  path: "/objetos/lista",
  section: "objetos",
  title: "All 477 items, by type",
  tagline: "Every record of ITEMS.DAT grouped into 20 types — potions, swords, keys, jewellery, documents — with price, weight and slot.",
  description:
    "Complete item table of Shadows over Riva grouped by type: 477 records from ITEMS.DAT joined to the 477 names of ITEMNAME.LXT, with price, weight, equipment slot and item class.",
  keywords: ["items", "objetos", "tabla", "tipos", "pociones", "armas", "precio", "peso"],
  body: `
<p class="lead">The ${items.length} records of <code>ITEMS.DAT</code>, grouped into
<strong>${tipos.order.length} types</strong>. The search box filters across all groups at once.</p>

<p class="small muted">The engine's own fields do not encode a usable type: equipment slot <code>c8</code> mixes
poisons, provisions and armour in the same value, so the grouping is made from the item <strong>names</strong>
(Spanish and German, both data from the game) and the slot is shown as a column for cross-checking. Every item
is in exactly one group, none is left over.</p>

<div style="margin:18px 0 6px">${typeIndex}</div>

<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:18px 0 10px">
  <input data-filter="items-table" type="search" placeholder="Search items — e.g. bread, agua, espada, 184"
         style="flex:1 1 320px;padding:10px 12px;background:#120a0b;color:var(--ink);border:1px solid var(--gold-dim);border-radius:4px;font:inherit">
  <span id="filter-count" class="muted small">${items.length} / ${items.length}</span>
</div>

${typeSections}

<p class="small muted">Classification script: <code>docs/re/clasificar.py</code> — 20 ordered rules over the
names, 0 items left unclassified.</p>
<p class="small"><a href="/objetos/">← items overview</a></p>
`,
});

export default pages;
