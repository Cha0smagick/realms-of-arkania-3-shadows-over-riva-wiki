// Buscador local: carga el índice generado en build y filtra por coincidencia simple.
(function () {
  const input = document.getElementById("q");
  const list = document.getElementById("search-results");
  if (!input || !list) return;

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

  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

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
      list.innerHTML = '<li class="muted">Sin resultados.</li>';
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
})();

// ---------- selector de idioma (EN via Google Translate, ES original) ----------
(function () {
  const btns = Array.from(document.querySelectorAll(".lang button"));
  if (!btns.length) return;

  const meta = (n) => document.querySelector('meta[name="' + n + '"]')?.content || "";
  const origin = meta("site-origin");
  const translated = location.hostname.endsWith(".translate.goog");
  const current = translated ? "en" : "es";

  function enURL() {
    const host = location.hostname.replace(/\./g, "-") + ".translate.goog";
    const url = "https://" + host + location.pathname + location.search;
    const sep = url.includes("?") ? "&" : "?";
    return url + sep + "_x_tr_sl=auto&_x_tr_tl=en&_x_tr_hl=en&_x_tr_pto=wapp";
  }
  function esURL() {
    return origin + location.pathname + location.search;
  }

  function sync() {
    btns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === current ? "true" : "false"));
  }
  sync();

  btns.forEach((b) => {
    b.addEventListener("click", () => {
      const lang = b.dataset.lang;
      try { localStorage.setItem("roa3-lang", lang); } catch (e) {}
      if (lang === current) return;
      location.href = lang === "en" ? enURL() : esURL();
    });
  });

  // Primera visita: ingles por defecto si el navegador no es espanol.
  let pref = null;
  try { pref = localStorage.getItem("roa3-lang"); } catch (e) {}
  const nav = (navigator.language || "en").toLowerCase();
  if (!translated && !pref && !nav.startsWith("es")) {
    location.replace(enURL());
  }
})();