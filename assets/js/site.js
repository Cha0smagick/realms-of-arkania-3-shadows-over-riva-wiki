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
