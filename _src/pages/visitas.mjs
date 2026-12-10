export default [
  {
    path: "/visitas",
    section: "fuentes",
    noFootMap: true,
    title: "Visitors",
    tagline: "How many people read this wiki and where they come from: a counter that counts once per day, and a live map in the footer of every page.",
    description:
      "Visit counter and live visitor map for the Shadows over Riva wiki, with what each service sees and what the site itself stores.",
    keywords: ["visitas", "contador", "mapa", "visitantes", "analytics"],
    body: `
<p class="lead">The wiki is a static site: no server, no database, nothing that could count a visit by itself. Two free
services do the counting, both without an account. The number lives in the footer of every page, next to the map.</p>

<h2 id="counter">The counter</h2>
<p>The figure next to <em>Visitors</em> in the footer is the number of counted visits. It counts <strong>once per
browser per day</strong>: open twenty pages today and it goes up once; come back tomorrow and it goes up again. That is
deliberate — a counter that increments on every page load measures page views, not visitors, and that was the first
version of this page.</p>

<h2 id="map">Where the visitors come from</h2>
<p>The map is live: it places the visitors who are on the site right now. It is a world map, so it shows the country
or region the connection comes from — never a person, an address or a device.</p>

<div class="footmap" style="display:inline-block;margin:16px 0">
<script id="_wau_page">var _wau = _wau || []; _wau.push(["map", "iiqsmmbpb7", "xkc", "640", "360", "night", "cross-pink"]);</script>
<script async src="https://waust.at/m.js"></script>
</div>

<p class="small">If the map stays empty, nobody is on the site right now, or a script blocker is stopping it. The
service keeps the history (its pages are its own, they cannot be embedded here):</p>
<ul class="small">
  <li><a href="https://whos.amung.us/stats/maps/iiqsmmbpb7/" rel="noopener">Full-screen map</a></li>
  <li><a href="https://whos.amung.us/stats/history/iiqsmmbpb7/" rel="noopener">History: when people came</a></li>
  <li><a href="https://whos.amung.us/stats/views/iiqsmmbpb7/" rel="noopener">Views: the running total</a></li>
  <li><a href="https://whos.amung.us/stats/readers/iiqsmmbpb7/" rel="noopener">Readers: which pages are read</a></li>
</ul>

<h2 id="privacy">What is measured, and what is not</h2>
<table>
<tr><th></th><th>Counter</th><th>Visitor map</th></tr>
<tr><td>Service</td><td>abacus.jasoncameron.dev</td><td>whos.amung.us</td></tr>
<tr><td>What it sees</td><td>That a browser asked to be counted</td><td>An approximate location from the connection's IP, the page and the time</td></tr>
<tr><td>What the wiki stores</td><td colspan="2"><strong>Nothing.</strong> No server, no database. The only thing kept is a date in your own browser's storage, so the counter does not add you again the same day — and it never leaves your machine.</td></tr>
<tr><td>Can you avoid it</td><td colspan="2">Yes: block the two external requests with any extension, or read the wiki offline from the <a href="/descargas/">repository</a>. Nothing on the site stops working without them.</td></tr>
</table>
<p class="small muted">Both are third parties with their own privacy policies; this page lists them because the wiki
has no other way to know whether anyone reads it. If either disappears, the number shows a dash and the map stops
loading — the rest of the wiki does not depend on them.</p>

<h2 id="why">Why not a proper analytics suite</h2>
<p>Because it would need an account, a property, a consent banner and a server-side tag, and this project has none of
those. A counter and a map are the smallest thing that answers "does anybody use this?" without turning a 1996 game
wiki into a data collection exercise.</p>

<p class="small"><a href="/">← home</a> · <a href="/legal/">legal</a> · <a href="/fuentes/">sources</a></p>
`,
  },
];
