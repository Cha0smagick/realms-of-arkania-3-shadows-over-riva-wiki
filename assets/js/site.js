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

/* ---------- contador de visitas: una vez por navegador y dia ---------- */
(function () {
  const el = document.getElementById("visitcount");
  if (!el) return;

  const base = "https://abacus.jasoncameron.dev";
  const show = (j) => {
    if (j && typeof j.value === "number") {
      el.textContent = j.value.toLocaleString("en-US");
      return true;
    }
    return false;
  };
  const read = () =>
    fetch(base + "/get/roa3wiki/visits", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (!show(j)) el.textContent = "—";
      })
      .catch(() => {
        el.textContent = "—";
      });

  const today = new Date().toISOString().slice(0, 10);
  let seen = null;
  try {
    seen = localStorage.getItem("roa3-visit-day");
  } catch (e) {}

  if (seen === today) {
    read();
    return;
  }

  fetch(base + "/hit/roa3wiki/visits", { cache: "no-store" })
    .then((r) => r.json())
    .then((j) => {
      if (!show(j)) read();
      try {
        localStorage.setItem("roa3-visit-day", today);
      } catch (e) {}
    })
    .catch(read);
})();
