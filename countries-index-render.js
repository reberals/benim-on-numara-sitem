(function () {
  const D = window.COUNTRIES_INDEX || [];
  const REGION_LABELS = {
    turkiye: "Türkiye",
    avrupa: "Europe",
    asya: "Asia",
    ortadogu: "Middle East",
    amerika: "Americas",
    afrika: "Africa",
    okyanusya: "Oceania",
  };
  const ORDER = ["turkiye", "avrupa", "asya", "ortadogu", "amerika", "afrika", "okyanusya"];
  const norm = (s) =>
    String(s || "").toLowerCase()
      .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
      .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const state = { region: "all", q: "" };
  const listEl = document.getElementById("countryList");
  const chipsEl = document.getElementById("countryRegionChips");
  const countEl = document.getElementById("countryCount");
  const searchEl = document.getElementById("countrySearch");

  function renderChips() {
    const counts = {};
    D.forEach((c) => (counts[c.region] = (counts[c.region] || 0) + 1));
    const mk = (v, label, n, active) =>
      `<button type="button" class="chip${active ? " is-active" : ""}" data-value="${v}" aria-pressed="${active}">${label} <span>${n}</span></button>`;
    chipsEl.innerHTML =
      mk("all", "All", D.length, state.region === "all") +
      ORDER.filter((r) => counts[r]).map((r) => mk(r, REGION_LABELS[r] || r, counts[r], state.region === r)).join("");
  }

  function card(c) {
    return `<article class="country-card">
      <h3><a href="./${c.slug}-history.html">${c.name}</a></h3>
      <p class="country-card-meta">${c.regionName} · Capital: ${c.capital}</p>
      <div class="country-card-links">
        <a href="./${c.slug}-history.html"><i class="fa-solid fa-scroll"></i> History</a>
        <a href="./${c.slug}-politics.html"><i class="fa-solid fa-landmark"></i> Politics</a>
        <a href="./${c.slug}-fun.html"><i class="fa-solid fa-face-smile"></i> Fun facts</a>
      </div>
    </article>`;
  }

  function render() {
    const q = norm(state.q);
    const visible = D.filter((c) => {
      if (state.region !== "all" && c.region !== state.region) return false;
      if (!q) return true;
      return norm([c.name, c.capital, c.regionName, c.slug].join(" ")).includes(q);
    });
    if (!visible.length) {
      listEl.innerHTML = `<div class="empty"><i class="fa-regular fa-map"></i><h3>No country matches</h3><p>Try another spelling or clear the filters.</p></div>`;
      countEl.textContent = "0 profiles";
      return;
    }
    const groups = ORDER.filter((r) => visible.some((c) => c.region === r));
    listEl.innerHTML = groups
      .map((r) => {
        const items = visible.filter((c) => c.region === r).sort((a, b) => a.name.localeCompare(b.name));
        return `<section class="country-group" id="${r}">
          <h2>${REGION_LABELS[r] || r} <small>${items.length}</small></h2>
          <div class="country-grid">${items.map(card).join("")}</div>
        </section>`;
      })
      .join("");
    countEl.textContent = `${visible.length} of ${D.length} profiles`;
  }

  chipsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip[data-value]");
    if (!b) return;
    state.region = b.dataset.value;
    renderChips();
    render();
  });
  searchEl.addEventListener("input", () => {
    state.q = searchEl.value.trim();
    // A search should never be blocked by a region filter the user forgot about.
    if (state.q && state.region !== "all") {
      state.region = "all";
      renderChips();
    }
    render();
  });

  renderChips();
  render();
})();
