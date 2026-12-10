// Buscador local + conmutador de idioma (EN nativo / ES vía Google Translate).
(function () {
  const input = document.getElementById("q");
  const list = document.getElementById("search-results");

  if (input && list) {
    const root = document.querySelector('meta[name="site-root"]')?.content ?? "";
    let index = null;
    let loading = false;

    async function load() {
      if (index || loading) return;
      loading = true;
      try {
        const res = await fetch(root + "search-index.json");
        index = await res.json();
      } catch (e) {
        index = [];
      }
      loading = false;
    }

    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    input.addEventListener("focus", load);
    input.addEventListener("input", async () => {
      await load();
      const q = norm(input.value.trim());
      list.innerHTML = "";
      if (q.length < 2) return;

      const hits = [];
      for (const item of index) {
        const hay = norm(item.t + " " + (item.k || "") + " " + (item.d || ""));
        if (!hay.includes(q)) continue;
        hits.push(item);
        if (hits.length >= 12) break;
      }

      if (!hits.length) {
        list.innerHTML = '<li class="muted">No results.</li>';
        return;
      }
      for (const h of hits) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = root + h.u.replace(/^\//, "");
        a.textContent = h.t;
        li.appendChild(a);
        if (h.s) {
          const span = document.createElement("span");
          span.className = "muted small";
          span.textContent = " · " + h.s;
          li.appendChild(span);
        }
        list.appendChild(li);
      }
    });
  }

  // ---------- idioma: el original es inglés, el español va por translate.goog ----------
  const btns = Array.from(document.querySelectorAll(".lang button"));
  if (!btns.length) return;

  const origin = document.querySelector('meta[name="site-origin"]')?.content || "";
  const onProxy = location.hostname.endsWith(".translate.goog");
  const current = onProxy ? "es" : "en";

  const esURL = () => {
    const host = location.hostname.replace(/\./g, "-") + ".translate.goog";
    const base = "https://" + host + location.pathname + location.search;
    const sep = base.includes("?") ? "&" : "?";
    return base + sep + "_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=wapp";
  };
  const enURL = () => origin + location.pathname + location.search;

  const sync = () =>
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === current ? "true" : "false"));
  sync();

  btns.forEach((b) =>
    b.addEventListener("click", () => {
      const lang = b.dataset.lang;
      try {
        localStorage.setItem("roa3-lang", lang);
      } catch (e) {}
      if (lang === current) return;
      location.href = lang === "es" ? esURL() : enURL();
    })
  );

  let pref = null;
  try {
    pref = localStorage.getItem("roa3-lang");
  } catch (e) {}
  const nav = (navigator.language || "en").toLowerCase();
  if (!onProxy && !pref && nav.startsWith("es")) {
    location.replace(esURL());
  }
})();

/* ---------- filtro de tablas agrupadas (<input data-filter> + [data-group]) ---------- */
(function () {
  const box = document.querySelector("input[data-filter]");
  if (!box) return;

  const groups = Array.from(document.querySelectorAll("[data-group]"));
  const rows = [];
  for (const g of groups) {
    for (const r of g.querySelectorAll("table tr")) {
      if (!r.querySelector("th")) rows.push({ row: r, group: g });
    }
  }
  const counter = document.getElementById("filter-count");
  const total = rows.length;

  const norm = (s) =>
    s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const apply = () => {
    const q = norm(box.value.trim());
    const shownPerGroup = new Map(groups.map((g) => [g, 0]));
    let shown = 0;
    for (const { row, group } of rows) {
      const hit = !q || norm(row.textContent).includes(q);
      row.style.display = hit ? "" : "none";
      if (hit) {
        shown++;
        shownPerGroup.set(group, shownPerGroup.get(group) + 1);
      }
    }
    for (const g of groups) g.style.display = shownPerGroup.get(g) ? "" : "none";
    if (counter) counter.textContent = shown + " / " + total;
  };

  box.addEventListener("input", apply);
  apply();
})();


/* ---------- visitas: contador (una vez por dia) y mapa propio desde abacus ---------- */
(function () {
  const totalEl = document.getElementById("visitcount");
  const maps = Array.from(document.querySelectorAll(".visitmap"));
  if (!totalEl && !maps.length) return;

  const BASE = "https://abacus.jasoncameron.dev";
  const WORLD = "/assets/img/world.svg";
  const WORLD_POS = window.WORLD_POS || {};
  // paises que se consultan: los mas probables para una wiki en ingles/espanol/aleman
  const TRACK = ["ES", "MX", "AR", "CO", "CL", "PE", "UY", "VE", "US", "CA", "BR",
                 "DE", "AT", "CH", "GB", "IE", "FR", "IT", "PT", "NL", "BE", "PL",
                 "SE", "RU", "AU", "JP", "IN"];
  const DAY = new Date().toISOString().slice(0, 10);

  const getJson = (path) =>
    fetch(BASE + path, { cache: "no-store" }).then((r) => r.json());
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  const render = (counts, own) => {
    if (!maps.length) return;
    for (const box of maps) {
      const size = parseInt(box.dataset.size || "250", 10);
      box.style.position = "relative";
      box.style.width = size + "px";
      box.style.maxWidth = "100%";
      box.style.aspectRatio = "2 / 1";
      box.style.overflow = "hidden";
      box.style.lineHeight = "0";
      box.innerHTML = "";
      const img = document.createElement("img");
      img.src = WORLD;
      img.alt = "World map of visitors";
      img.loading = "lazy";
      img.style.cssText =
        "width:100%;height:100%;display:block;opacity:.6;color:#2f1e20;object-fit:contain";
      box.appendChild(img);
      for (const k in counts) {
        const c = counts[k];
        if (!c || !k || k.length !== 2) continue;
        const p = WORLD_POS[k];
        if (!p) continue;
        const r = Math.min(7, 2.5 + Math.log10(c + 1) * 2.4);
        const span = document.createElement("span");
        span.title = k + ": " + c + (k === own ? " (you)" : "");
        span.style.cssText =
          "position:absolute;left:" + ((p[1] + 180) / 360 * 100).toFixed(2) + "%;" +
          "top:" + ((90 - p[0]) / 180 * 100).toFixed(2) + "%;" +
          "width:" + r * 2 + "px;height:" + r * 2 + "px;margin:-" + r + "px 0 0 -" + r + "px;" +
          "border-radius:50%;background:" + (k === own ? "#e8c46a" : "#c9a24a") + ";" +
          "box-shadow:0 0 0 1px rgba(0,0,0,.55);opacity:" + (k === own ? "1" : ".85");
        box.appendChild(span);
      }
    }
  };

  const loadMap = (own) => {
    const raw = ls.get("roa3-geo");
    if (raw) {
      try {
        const c = JSON.parse(raw);
        if (c.ts && Date.now() - c.ts < 10 * 60 * 1000) { render(c.data, own); return; }
      } catch (e) {}
    }
    const list = own && TRACK.indexOf(own) < 0 ? TRACK.concat([own]) : TRACK;
    Promise.all(list.map((cc) =>
      getJson("/get/roa3wiki/c-" + cc).then((j) => [cc, (j && j.value) || 0]).catch(() => [cc, 0])
    )).then((pairs) => {
      const data = {};
      for (const [cc, n] of pairs) if (n > 0) data[cc] = n;
      if (own) data[own] = Math.max(data[own] || 0, 1);
      try { ls.set("roa3-geo", JSON.stringify({ ts: Date.now(), data })); } catch (e) {}
      render(data, own);
    });
  };

  const show = (j) => {
    if (totalEl && j && typeof j.value === "number") {
      totalEl.textContent = j.value.toLocaleString("en-US");
    }
  };

  const readTotal = () =>
    getJson("/get/roa3wiki/visits").then(show).catch(() => {
      if (totalEl) totalEl.textContent = "—";
    });

  const geo = () =>
    fetch("https://ipapi.co/json/", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => (j && /^[A-Z]{2}$/.test(j.country_code || "") ? j.country_code : ""))
      .catch(() => "");

  if (ls.get("roa3-visit-day") === DAY) {
    readTotal();
    loadMap(ls.get("roa3-cc"));
    return;
  }

  geo().then((cc) => {
    if (cc) ls.set("roa3-cc", cc);
    const hits = [getJson("/hit/roa3wiki/visits").then(show).catch(() => {})];
    if (cc) hits.push(getJson("/hit/roa3wiki/c-" + cc).catch(() => {}));
    Promise.all(hits).then(() => {
      ls.set("roa3-visit-day", DAY);
      loadMap(cc);
    });
  });
})();
