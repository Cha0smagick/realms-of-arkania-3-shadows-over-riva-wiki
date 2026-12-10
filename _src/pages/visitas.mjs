export default [
  {
    path: "/visitas",
    section: "fuentes",
    title: "Visitors",
    tagline: "How many people read this wiki and where they come from — two third-party widgets, no accounts and no personal data kept by the site.",
    description:
      "Visit counter and live visitor map for the Shadows over Riva wiki, with what each service sees and what the site itself stores (nothing).",
    keywords: ["visitas", "contador", "mapa", "visitantes", "analytics"],
    body: `
<p class="lead">The wiki is a static site: no server, no database, nothing that could count a visit by itself. Two free
services do the counting, both without an account and both anonymous. What they return is below, live.</p>

<h2 id="counter">The counter</h2>
<p>Total page loads, counted by an external badge image. Every page of this wiki carries it at the bottom.</p>
<p><img src="https://visitor-badge.laobi.icu/badge?page_id=roa3wiki.visits&amp;left_text=visits"
        alt="visit counter" style="height:24px"></p>
<p class="small muted">It counts <em>loads</em>, not people: a reader who opens ten pages counts ten times, and a page
served from the browser cache may not count at all. Ad blockers and script blockers usually hide it, so the real
number is always higher than the badge.</p>

<h2 id="map">Where the visitors come from</h2>
<p>The map is live: it places the visitors who are on the site in the last few minutes. It is a world map, so it
shows the country or region the connection comes from — never a person, an address or a device.</p>

<div style="margin:16px 0;padding:10px;border:1px solid rgba(201,162,74,.3);background:#0d0708;display:inline-block">
<script id="_wauxkc">var _wau = _wau || []; _wau.push(["map", "iiqsmmbpb7", "xkc", "640", "360", "night", "cross-pink"]);</script>
<script async src="https://waust.at/m.js"></script>
</div>

<p class="small">If the map stays empty, nobody is on the site right now, or a blocker is stopping the script.
The history is kept by the service:</p>
<ul class="small">
  <li><a href="https://whos.amung.us/stats/maps/iiqsmmbpb7/" rel="noopener">Full-screen map</a></li>
  <li><a href="https://whos.amung.us/stats/history/iiqsmmbpb7/" rel="noopener">History: when people came</a></li>
  <li><a href="https://whos.amung.us/stats/views/iiqsmmbpb7/" rel="noopener">Views: the running total</a></li>
  <li><a href="https://whos.amung.us/stats/readers/iiqsmmbpb7/" rel="noopener">Readers: which pages are read</a></li>
</ul>

<h2 id="privacy">What is measured, and what is not</h2>
<table>
<tr><th></th><th>Counter badge</th><th>Visitor map</th></tr>
<tr><td>What it sees</td><td>That a page with the badge was loaded</td><td>An approximate location from the connection's IP, the page and the time</td></tr>
<tr><td>What the wiki stores</td><td colspan="2"><strong>Nothing.</strong> There is no server and no cookie set by this site; the wiki has no database to keep a visit in.</td></tr>
<tr><td>Who holds the data</td><td>visitor-badge (laobi.icu)</td><td>whos.amung.us</td></tr>
<tr><td>Can you avoid it</td><td colspan="2">Yes: block the two external scripts with any extension, or read the wiki offline from the <a href="/descargas/">repository</a>. Nothing on the site stops working without them.</td></tr>
</table>
<p class="small muted">Both services are third parties with their own privacy policies; this page lists them because
the wiki has no other way to know whether anyone reads it. If either disappears, the map will simply stop loading —
the rest of the wiki does not depend on them.</p>

<h2 id="why">Why not a proper analytics suite</h2>
<p>Because it would need an account, a property, a consent banner and a server-side tag, and this project has none of
those. Two anonymous widgets are the smallest thing that answers the question "does anybody use this?" without
turning a 1996 game wiki into a data collection exercise.</p>

<p class="small"><a href="/">← home</a> · <a href="/legal/">legal</a> · <a href="/fuentes/">sources</a></p>
`,
  },
];
