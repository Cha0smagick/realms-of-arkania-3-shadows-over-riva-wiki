export default [
  {
    path: "/visitas",
    section: "fuentes",
    noFootMap: true,
    title: "Visitors",
    tagline: "How many visits the wiki counts and which countries they come from — with a counter that counts once per day and a map drawn from those counts.",
    description:
      "Visit counter and world map of visitors for the Shadows over Riva wiki, with what is stored, where, and how to opt out.",
    keywords: ["visitas", "contador", "mapa", "visitantes", "analytics"],
    body: `
<p class="lead">The wiki is a static site: no server, no database, nothing that could count a visit by itself. A small
counter service does it, and the map on this page — and in the footer of every page — is drawn from those numbers.</p>

<h2 id="counter">The counter</h2>
<p>The figure next to <em>Visitors</em> in the footer counts <strong>once per browser per day</strong>. Open twenty
pages today and it goes up once; come back tomorrow and it goes up again. The first version of this page used a badge
image that incremented on every load, which measured page views, not visits — this one does not.</p>

<h2 id="map">Where the visitors come from</h2>
<p>Each dot is a country with counted visits; the size of the dot is its share, the brightest one is yours. It is
built from one counter per country, so it moves when people arrive, but it is not a live "who is on the site right
now" feed:</p>

<div class="footmap visitmap" data-size="640" style="margin:16px 0"><img class="vbg" src="/assets/img/world.svg" alt="World map of visitor countries" loading="lazy"></div>

<p class="small muted">The map reads 27 country counters (the ones a wiki in English, Spanish and German is likely to
see) plus your own. If you are outside that list, your country is added the moment you are counted. The outline is
Natural Earth 110m, public domain; it is served as a 55 KB SVG and cached.</p>

<h2 id="privacy">What is measured, where it goes</h2>
<table>
<tr><th></th><th>Counter</th><th>Map</th></tr>
<tr><td>Service</td><td colspan="2">abacus.jasoncameron.dev — a public counter API, no account, no cookies</td></tr>
<tr><td>What leaves your browser</td><td>Nothing but the count request itself</td><td>The same, plus one call to <a href="https://ipapi.co/privacy/" rel="noopener">ipapi.co</a> to turn your connection's IP into a two-letter country code</td></tr>
<tr><td>What is kept</td><td>A total, in the service</td><td>One integer per country, in the same service</td></tr>
<tr><td>What this site stores</td><td colspan="2"><strong>Only in your own browser</strong> (<code>localStorage</code>): the date it last counted you, your country code, and a 10-minute cache of the map numbers. Nothing is sent back to us; there is no server to send it to.</td></tr>
<tr><td>Opt out</td><td colspan="2">Block the two external requests, or read the wiki offline from the <a href="/descargas/">repository</a>. Every page works without them; the footer then shows a dash and no map.</td></tr>
</table>
<p class="small muted">No cookies. No fingerprinting. No individual record of anyone: the country counters are single
integers, so the map cannot point at a person even if someone wanted it to.</p>

<h2 id="why">Why not a proper analytics suite</h2>
<p>Because it would need an account, a property, a consent banner and a server-side tag, and this project has none of
those. A counter and a map drawn from it answer "does anybody read this, and from where?" without turning a 1996 game
wiki into a data collection exercise.</p>

<p class="small"><a href="/">← home</a> · <a href="/legal/">legal</a> · <a href="/fuentes/">sources</a></p>
`,
  },
];
