(() => {
  const D = window.DESTINATIONS;
  const REGIONS = window.REGIONS;
  const TYPES = window.TYPES;
  const MONTHS = window.MONTHS;
  const UNESCO = new Set(["kapadokya", "paris", "pamukkale", "machu-picchu", "kyoto", "moraine", "venedik", "petra", "iguazu", "halong", "istanbul", "marakes", "havana", "roma", "barselona", "londra", "bali", "kahire", "seul", "prag", "dubrovnik", "amalfi", "galapagos", "zanzibar", "serengeti", "yosemite", "plitvice", "seyseller", "jeju", "palawan", "geiranger", "sanliurfa", "izmir", "konya", "tokyo", "new-york", "rio", "sidney", "grand-canyon", "banff", "meksika", "victoria-falls", "cape-town", "tac-mahal"]);
  const ISTANBUL = { lat: 41.2753, lng: 28.7519 };

  const $ = (sel, root = document) => root.querySelector(sel);
  const byId = (id) => D.find((d) => d.id === id);

  function renderHomepageCategories() {
    const hero = document.querySelector(".hero");
    if (!hero || document.querySelector(".homepage-categories")) return;
    const section = document.createElement("section");
    section.className = "section homepage-categories";
    section.setAttribute("aria-label", "Explore the site");
    section.innerHTML = `
      <div class="section-head"><p class="eyebrow">Choose an experience</p><h2>Explore the world your way</h2></div>
      <div class="category-grid">
        <a class="category-card category-countries" href="./countries.html"><span class="category-icon"><i class="fa-solid fa-earth-americas"></i></span><div><p>Country Guides</p><h3>Countries</h3><span>History, politics, food and traditions</span></div></a>
        <a class="category-card category-game" href="./konum-oyunu.html"><span class="category-icon"><i class="fa-solid fa-location-crosshairs"></i></span><div><p>Find the hidden place</p><h3>Location Game</h3><span>Maps and destination photos</span></div></a>
        <a class="category-card category-articles" href="./articles.html"><span class="category-icon"><i class="fa-solid fa-book-open"></i></span><div><p>Read and learn</p><h3>Articles</h3><span>Culture, geology, food and travel</span></div></a>
        <a class="category-card category-quiz" href="#quiz"><span class="category-icon"><i class="fa-solid fa-circle-question"></i></span><div><p>Get a personal match</p><h3>Travel Quiz</h3><span>Choose a place for your next trip</span></div></a>
      </div>`;
    hero.insertAdjacentElement("afterend", section);
  }
  renderHomepageCategories();

  function renderVisualStoryPreview() {
    const categories = document.querySelector(".homepage-categories");
    if (!categories || document.querySelector(".homepage-visual-story") || !Array.isArray(D)) return;
    const featured = ["kapadokya","maldivler","machu-picchu","paris","santorini","petra","bali","serengeti"]
      .map((id) => D.find((item) => item.id === id))
      .filter(Boolean);
    if (!featured.length) return;
    const section = document.createElement("section");
    section.className = "section homepage-visual-story";
    section.setAttribute("aria-label", "Destination photo stories");
    section.innerHTML = `
      <div class="section-head"><p class="eyebrow">Color-led photo stories</p><h2>Places to explore one view at a time</h2></div>
      <div class="homepage-photo-grid">
        ${featured.map((item, index) => `
          <a class="homepage-photo-card" href="./${item.id}.html">
            <img src="./assets/gallery/${item.id}-0${(index % 4) + 1}.webp" alt="${item.name}, ${item.place}" loading="lazy" decoding="async" width="1000" height="700">
            <span><b>${item.name}</b><small>${item.place}</small></span>
          </a>`).join("")}
      </div>`;
    categories.insertAdjacentElement("afterend", section);
  }
  renderVisualStoryPreview();

  const toRad = (x) => (x * Math.PI) / 180;
  function distanceKm(a, b) {
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }
  const fmtKm = (km) => `${km.toLocaleString("en-US")} km`;
  const fmtCoord = (d) => {
    const lat = `${Math.abs(d.lat).toFixed(2)}° ${d.lat >= 0 ? "N" : "S"}`;
    const lng = `${Math.abs(d.lng).toFixed(2)}° ${d.lng >= 0 ? "E" : "W"}`;
    return `${lat}, ${lng}`;
  };
  function localTime(tz) {
    try {
      return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(new Date());
    } catch {
      return "—";
    }
  }
  function tzOffsetFromIstanbul(tz) {
    const now = new Date();
    const get = (zone) => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(now);
      const v = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return Date.UTC(v.year, v.month - 1, v.day, v.hour % 24, v.minute);
    };
    const diff = (get(tz) - get("Europe/Istanbul")) / 3600000;
    if (diff === 0) return "Same as Istanbul";
    const sign = diff > 0 ? "+" : "−";
    const abs = Math.abs(diff);
    const h = Math.floor(abs);
    const m = Math.round((abs - h) * 60);
    return `Istanbul ${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""} hr`;
  }

  const embedUrl = (d, satellite = false) =>
    `https://maps.google.com/maps?q=${encodeURIComponent(d.mapQuery)}&ll=${d.lat},${d.lng}&z=${d.zoom}&t=${satellite ? "k" : "m"}&hl=en&output=embed`;
  const mapsLink = (d) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.mapQuery)}`;
  const directionsLink = (d) => `https://www.google.com/maps/dir/?api=1&destination=${d.lat},${d.lng}`;

  const WEATHER_CODES = [
    [[0], "Clear sky", "fa-sun"],
    [[1, 2], "Partly cloudy", "fa-cloud-sun"],
    [[3], "Overcast", "fa-cloud"],
    [[45, 48], "Foggy", "fa-smog"],
    [[51, 53, 55, 56, 57], "Drizzle", "fa-cloud-rain"],
    [[61, 63, 65, 66, 67, 80, 81, 82], "Rainy", "fa-cloud-showers-heavy"],
    [[71, 73, 75, 77, 85, 86], "Snowy", "fa-snowflake"],
    [[95, 96, 99], "Thunderstorm", "fa-cloud-bolt"]
  ];
  const weatherCache = new Map();
  function getWeather(d) {
    if (!weatherCache.has(d.id)) {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${d.lat}&longitude=${d.lng}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`;
      const p = fetch(url)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
        .then((j) => {
          const c = j.current;
          const match = WEATHER_CODES.find(([codes]) => codes.includes(c.weather_code)) || [[], "—", "fa-temperature-half"];
          return { temp: Math.round(c.temperature_2m), wind: Math.round(c.wind_speed_10m), label: match[1], icon: match[2] };
        })
        .catch(() => {
          weatherCache.delete(d.id);
          return null;
        });
      weatherCache.set(d.id, p);
    }
    return weatherCache.get(d.id);
  }
  function weatherInto(el, d) {
    el.innerHTML = `<span class="skeleton-line"></span>`;
    getWeather(d).then((w) => {
      if (!el.isConnected) return;
      el.innerHTML = w
        ? `<i class="fa-solid ${w.icon}"></i> <strong>${w.temp}°C</strong> · ${w.label} · wind ${w.wind} km/h`
        : `<span class="muted"><i class="fa-solid fa-triangle-exclamation"></i> Weather unavailable right now</span>`;
    });
  }

  const far = D.reduce((a, d) => (distanceKm(ISTANBUL, d) > distanceKm(ISTANBUL, a) ? d : a));
  $("#heroCount").textContent = D.length;
  $("#statPlaces").textContent = D.length;
  $("#statFar").innerHTML = `${fmtKm(distanceKm(ISTANBUL, far))}<small>${far.name}</small>`;
  document.querySelector(".hero-stats div:nth-child(2) dd").textContent = UNESCO.size;

  const state = { region: "all", type: "all", country: "all", q: "" };

  function chip(group, value, label, active) {
    return `<button type="button" class="chip${active ? " is-active" : ""}" data-group="${group}" data-value="${value}" aria-pressed="${active}">${label}</button>`;
  }

  function renderCountryBar() {
    const bar = document.getElementById("countryBar");
    if (!bar || !window.COUNTRY_ENCYCLOPEDIA) return;
    const counts = {};
    D.forEach((d) => {
      const enc = window.COUNTRY_ENCYCLOPEDIA[d.id] || {};
      const names = Array.isArray(enc.countryNames) ? enc.countryNames : (enc.countryName ? [enc.countryName] : []);
      [...new Set(names)].forEach((cn) => { counts[cn] = (counts[cn] || 0) + 1; });
    });
    const list = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    bar.innerHTML =
      `<span class="country-bar-label"><i class="fa-solid fa-globe"></i> Country &amp; territory profiles (${list.length}):</span>` +
      `<button type="button" class="country-pill${state.country === "all" ? " is-active" : ""}" data-country="all">All destinations <span>${D.length}</span></button>` +
      `<select id="countryJumpSelect" class="country-select" aria-label="Jump to country"><option value="all">Jump to a country or territory…</option>${list.map(([cn, n]) => `<option value="${cn}"${state.country === cn ? " selected" : ""}>${cn} (${n})</option>`).join("")}</select>` +
      list.map(([cn, n]) => `<button type="button" class="country-pill${state.country === cn ? " is-active" : ""}" data-country="${cn}">${cn} <span>${n}</span></button>`).join("");
    const selEl = document.getElementById("countryJumpSelect");
    if (selEl) {
      selEl.addEventListener("change", () => {
        state.country = selEl.value;
        state.region = "all";
        state.type = "all";
        renderCountryBar();
        renderChips();
        renderGrid();
        const rot = $("#rotalar");
        if (rot) rot.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  const SUBREGIONS = window.SUBREGIONS || {};
  const DEST_SUBREGION = window.DEST_SUBREGION || {};

  function subOf(d) {
    return DEST_SUBREGION[d.id] || d.region;
  }

  function inRegion(d, key) {
    if (key === "all") return true;
    if (SUBREGIONS[key] && SUBREGIONS[key].parent === "amerika" && key !== "amerika") return subOf(d) === key;
    return d.region === key;
  }

  function renderChips() {
    const regionCount = (val) => D.filter((d) => inRegion(d, val)).length;
    const ordered = ["turkiye", "avrupa", "asya", "ortadogu", "amerika", "kuzey-amerika", "guney-amerika", "karayipler", "afrika", "okyanusya"];
    const labels = Object.assign({}, REGIONS, Object.fromEntries(Object.entries(SUBREGIONS).map(([k, v]) => [k, v.label])));
    $("#regionChips").innerHTML =
      chip("region", "all", `All <span>${D.length}</span>`, state.region === "all") +
      ordered
        .filter((k) => labels[k] && (SUBREGIONS[k] ? regionCount(k) > 0 : true))
        .map((k) => chip("region", k, `${labels[k]} <span>${regionCount(k)}</span>`, state.region === k))
        .join("");
    $("#typeChips").innerHTML =
      chip("type", "all", "All styles", state.type === "all") +
      Object.entries(TYPES).map(([k, v]) => chip("type", k, v, state.type === k)).join("");
  }

  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const ALIASES = {
    "turkiye": "turkey turkiye",
    "turkey": "turkey turkiye",
    "italy": "italy italya",
    "japan": "japan japonya",
    "france": "france fransa",
    "spain": "spain ispanya",
    "united kingdom": "united kingdom uk england britain ingiltere birlesik krallik londra",
    "switzerland": "switzerland isvicre",
    "greece": "greece yunanistan",
    "peru": "peru",
    "jordan": "jordan urdun",
    "vietnam": "vietnam",
    "canada": "canada kanada",
    "maldives": "maldives maldivler",
    "french polynesia": "french polynesia fransiz polinezyasi",
    "singapore": "singapore singapur",
    "morocco": "morocco fas marakes",
    "cuba": "cuba kuba",
    "thailand": "thailand tayland",
    "indonesia": "indonesia endonezya",
    "egypt": "egypt misir kahire",
    "united states": "united states usa america abd amerika",
    "brazil": "brazil brezilya",
    "australia": "australia avustralya sidney",
    "south korea": "south korea korea guney kore kore seul",
    "czechia": "czechia czech republic cekya cek cumhuriyeti prag",
    "croatia": "croatia hirvatistan",
    "ecuador": "ecuador ekvador",
    "tanzania": "tanzania tanzanya",
    "seychelles": "seychelles seyseller",
    "philippines": "philippines filipinler",
    "norway": "norway norvec",
    "iceland": "iceland izlanda",
    "argentina & brazil": "argentina brazil arjantin brezilya",
    "kapadokya": "kapadokya cappadocia",
    "venedik": "venedik venice",
    "roma": "roma rome",
    "barselona": "barselona barcelona",
    "londra": "londra london",
    "kahire": "kahire cairo",
    "prag": "prag prague",
    "seul": "seul seoul",
    "sidney": "sidney sydney",
    "americas": "americas america amerika kuzey amerika north america guney amerika south america karayipler caribbean",
    "north america": "north america kuzey amerika usa canada mexico",
    "south america": "south america guney amerika latin america peru brazil argentina ecuador",
    "caribbean": "caribbean karayipler cuba kuba",
    "middle east": "middle east orta dogu ortadogu jordan urdun uae bae",
    "asia": "asia asya",
    "europe": "europe avrupa",
    "africa": "africa afrika",
    "oceania": "oceania okyanusya pacific pasifik",
    "unesco": "unesco world heritage",
    "balon": "balon balloon balloons kapadokya cappadocia",
    "sahil": "sahil beach beaches kumsal",
    "doga": "doga nature wildlife national park",
    "tarih": "tarih history historic ancient ruins"
  };

  function matches(d, ignoreFilters = false) {
    if (!ignoreFilters) {
      if (state.country !== "all") {
        const enc = (window.COUNTRY_ENCYCLOPEDIA && window.COUNTRY_ENCYCLOPEDIA[d.id]) || {};
        const names = Array.isArray(enc.countryNames) ? enc.countryNames : (enc.countryName ? [enc.countryName] : []);
        if (!names.includes(state.country)) return false;
      }
      if (!inRegion(d, state.region)) return false;
      if (state.type !== "all" && !d.types.includes(state.type)) return false;
    }
    if (state.q) {
      const enc = (window.COUNTRY_ENCYCLOPEDIA && window.COUNTRY_ENCYCLOPEDIA[d.id]) || {};
      const cn = [enc.countryName || "", ...(enc.countryNames || [])].join(" ").toLowerCase();
      const extraAlias = (ALIASES[cn] || "") + " " + (ALIASES[d.id] || "");
      const hay = norm([
        d.id, d.name, d.place, d.summary, d.story,
        d.highlights.join(" "), REGIONS[d.region],
        (SUBREGIONS[subOf(d)] ? SUBREGIONS[subOf(d)].label : ""), subOf(d),
        d.types.map((t) => TYPES[t]).join(" "),
        enc.countryName, enc.famousFoods, enc.famousHouses,
        enc.carsAndIndustry, enc.beachesAndIslands, enc.natureAndWildlife,
        extraAlias
      ].join(" "));
      return norm(state.q).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
    }
    return true;
  }


  function topicFallback(d) {
    const t = d.types || [];
    if (t.includes("ada")) return "./assets/wp/volcanic-islands.webp";
    if (t.includes("doga")) return "./assets/wp/norway-fjord.webp";
    if (t.includes("sahil")) return "./assets/wp/tropical-lagoon.webp";
    if (t.includes("tarih")) return "./assets/wp/kyoto-houses.webp";
    return "./assets/wp/mediterranean-coast.webp";
  }

  function card(d, i) {
    const km = distanceKm(ISTANBUL, d);
    return `
      <article class="card" style="--i:${i}" data-id="${d.id}">
        <button class="card-media" type="button" data-open="${d.id}" aria-label="Open ${d.name} details">
          <img data-photo="${d.id}" src="${d.image || d.thumb}" alt="${d.name}, ${d.place}" loading="lazy" decoding="async" width="800" height="600" onerror="this.onerror=null;this.src='${d.fallbackImg || "./assets/wp/mediterranean-coast.webp"}';" />
          <span class="card-region">${REGIONS[d.region]}</span>
          ${UNESCO.has(d.id) ? `<span class="card-badge" title="UNESCO World Heritage">UNESCO</span>` : ""}
        </button>
        <div class="card-body">
          <p class="card-place"><i class="fa-solid fa-location-dot"></i> ${d.place}</p>
          <h3>${d.name}</h3>
          <p class="card-summary">${d.summary}</p>
          ${d.photoFact ? `<p class="rs-photo-fact"><i class="fa-solid fa-camera-retro"></i> <b>Photo Fact:</b> ${d.photoFact}</p>` : ""}
          <ul class="facts">
            <li><i class="fa-regular fa-calendar"></i><span><b>Best time</b>${d.bestText}</span></li>
            <li><i class="fa-solid fa-plane-departure"></i><span><b>Flight</b>${d.flight}</span></li>
            <li><i class="fa-solid fa-route"></i><span><b>Distance</b>${fmtKm(km)}</span></li>
            <li><i class="fa-regular fa-clock"></i><span><b>Local time</b><time data-tz="${d.tz}">${localTime(d.tz)}</time></span></li>
          </ul>
          <div class="card-actions">
            <button class="btn btn-small btn-primary" type="button" data-open="${d.id}"><i class="fa-solid fa-book-open"></i> Details</button>
            <a class="btn btn-small btn-ghost" href="./${d.id}.html">City guide</a>
            <button class="btn btn-small btn-ghost" type="button" data-map="${d.id}"><i class="fa-solid fa-map-pin"></i> Map</button>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    let list = D.filter((d) => matches(d, false));
    if (state.q && list.length === 0 && (state.region !== "all" || state.country !== "all" || state.type !== "all")) {
      state.region = "all";
      state.country = "all";
      state.type = "all";
      renderCountryBar();
      renderChips();
      list = D.filter((d) => matches(d, false));
    }
    $("#grid").innerHTML = list.map(card).join("");
    $("#empty").hidden = list.length > 0;
    const activeLabel = state.country !== "all" ? ` (${state.country})` : "";
    $("#resultCount").textContent = list.length === D.length ? `${D.length} destinations` : `Showing ${list.length} of ${D.length} destinations${activeLabel}`;
  }

  document.addEventListener("click", (e) => {
    const cp = e.target.closest(".country-pill[data-country]");
    if (cp) {
      state.country = cp.dataset.country;
      state.region = "all";
      state.type = "all";
      renderCountryBar();
      renderChips();
      renderGrid();
      const rot = $("#rotalar");
      if (rot) rot.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const tf = e.target.closest("[data-theme-filter]");
    if (tf) {
      state.region = "all";
      state.country = "all";
      state.type = tf.dataset.themeFilter;
      renderCountryBar();
      renderChips();
      renderGrid();
      const rot = $("#rotalar");
      if (rot) rot.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const c = e.target.closest(".chip[data-group]");
    if (c) {
      if (c.dataset.group === "region") state.country = "all";
      state[c.dataset.group] = c.dataset.value;
      renderCountryBar();
      renderChips();
      renderGrid();
    }
  });
  let searchTimer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = e.target.value.trim();
      renderGrid();
    }, 120);
  });
  $("#resetFilters").addEventListener("click", () => {
    Object.assign(state, { region: "all", type: "all", country: "all", q: "" });
    $("#search").value = "";
    renderCountryBar();
    renderChips();
    renderGrid();
  });

  let current = D[0];
  let satellite = false;
  const mainMap = $("#mainMap");

  function renderMapList() {
    $("#mapList").innerHTML = D.map(
      (d) => `<li><button type="button" class="map-item${d.id === current.id ? " is-active" : ""}" data-select="${d.id}">
        <img data-photo="${d.id}" src="${d.thumb}" alt="${d.name}" loading="lazy" onerror="this.onerror=null;this.src='${topicFallback(d)}';" />
        <span><b>${d.name}</b><small>${d.place}</small></span>
      </button></li>`
    ).join("");
  }
  function renderMapPanel() {
    const d = current;
    $("#mapPanel").innerHTML = `
      <div class="panel-head">
        <div>
          <p class="card-place"><i class="fa-solid fa-location-crosshairs"></i> ${fmtCoord(d)}</p>
          <h3>${d.name}</h3>
        </div>
        <div class="toggle" role="group" aria-label="Map view">
          <button type="button" data-view="m" class="${satellite ? "" : "is-active"}" aria-pressed="${!satellite}">Map</button>
          <button type="button" data-view="k" class="${satellite ? "is-active" : ""}" aria-pressed="${satellite}">Satellite</button>
        </div>
      </div>
      <div class="panel-grid">
        <div><b>Local time</b><time data-tz="${d.tz}">${localTime(d.tz)}</time><small>${tzOffsetFromIstanbul(d.tz)}</small></div>
        <div><b>From Istanbul</b>${fmtKm(distanceKm(ISTANBUL, d))}<small>straight line</small></div>
        <div class="span-2"><b>Current weather</b><span class="weather" id="panelWeather"></span></div>
      </div>
      <div class="panel-actions">
        <a class="btn btn-small btn-primary" href="${directionsLink(d)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Directions</a>
        <a class="btn btn-small btn-ghost" href="${mapsLink(d)}" target="_blank" rel="noopener"><i class="fa-brands fa-google"></i> Open in Google Maps</a>
        <button class="btn btn-small btn-ghost" type="button" data-open="${d.id}"><i class="fa-solid fa-book-open"></i> Details</button>
      </div>`;
    weatherInto($("#panelWeather"), d);
  }
  function selectOnMap(id, scroll = false) {
    current = byId(id) || current;
    mainMap.src = embedUrl(current, satellite);
    renderMapList();
    renderMapPanel();
    if (scroll) $("#harita").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.addEventListener("click", (e) => {
    const sel = e.target.closest("[data-select]");
    if (sel) selectOnMap(sel.dataset.select);
    const mapBtn = e.target.closest("[data-map]");
    if (mapBtn) {
      if (modal.open) modal.close();
      selectOnMap(mapBtn.dataset.map, true);
    }
    const view = e.target.closest("[data-view]");
    if (view) {
      satellite = view.dataset.view === "k";
      selectOnMap(current.id);
    }
  });

  let month = new Date().getMonth() + 1;
  function renderPlanner() {
    $("#months").innerHTML = MONTHS.map(
      (m, i) => `<button type="button" role="tab" class="month${i + 1 === month ? " is-active" : ""}" aria-selected="${i + 1 === month}" data-month="${i + 1}">
        <span>${m.slice(0, 3)}</span><i style="--n:${D.filter((d) => d.best.includes(i + 1)).length}"></i></button>`
    ).join("");
    const list = D.filter((d) => d.best.includes(month));
    $("#plannerResults").innerHTML = list.length
      ? `<p class="planner-lead"><strong>${list.length}</strong> ideal destinations in <strong>${MONTHS[month - 1]}</strong></p>
         <div class="planner-row">${list
           .map(
             (d) => `<button type="button" class="mini" data-open="${d.id}">
               <img data-photo="${d.id}" src="${d.thumb}" alt="${d.name}" loading="lazy" onerror="this.onerror=null;this.src='${topicFallback(d)}';" />
               <span class="mini-body"><small>${REGIONS[d.region]}</small><b>${d.name}</b><em>${d.bestText}</em></span>
             </button>`
           )
           .join("")}</div>`
      : `<div class="empty small"><i class="fa-regular fa-calendar-xmark"></i><p>No ideal destinations for ${MONTHS[month - 1]} — try another month.</p></div>`;
  }
  document.addEventListener("click", (e) => {
    const m = e.target.closest("[data-month]");
    if (m) {
      month = Number(m.dataset.month);
      renderPlanner();
    }
  });

  const modal = $("#modal");
  function monthBar(d) {
    return `<div class="season" aria-label="Travel calendar">${MONTHS.map(
      (m, i) => `<span class="${d.best.includes(i + 1) ? "on" : ""}" title="${m}">${m.slice(0, 1)}</span>`
    ).join("")}</div>`;
  }
  function openModal(id) {
    const d = byId(id);
    if (!d) return;
    $("#modalBody").innerHTML = `
      <button class="modal-close" type="button" aria-label="Close" data-close><i class="fa-solid fa-xmark"></i></button>
      <figure class="modal-hero">
        <img data-photo="${d.id}" src="${d.image}" alt="${d.name}, ${d.place}" onerror="this.onerror=null;this.src='${topicFallback(d)}';" />
        <figcaption>${d.photoFact ? `<span style="margin-right:10px;">📸 ${d.photoFact}</span>` : ""}<a href="${d.credit}" target="_blank" rel="noopener">Wikimedia / Wikipedia</a></figcaption>
        <div class="modal-title">
          <p class="card-place"><i class="fa-solid fa-location-dot"></i> ${d.place}</p>
          <h2 id="modalTitle">${d.name}</h2>
        </div>
      </figure>
      <div class="modal-content">
        <div class="modal-main">
          <p class="lede">${d.summary}</p>
          ${String(d.story || "").split(/\n\s*\n/).map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p><a class="btn btn-small btn-primary" href="./${d.id}.html">Full guide: history, food &amp; etiquette →</a></p>
          <h3>Must-do highlights</h3>
          <ol class="highlights">${d.highlights.map((h) => `<li>${h}</li>`).join("")}</ol>
          <aside class="callout"><i class="fa-solid fa-lightbulb"></i><p><b>Local tip</b>${d.tip}</p></aside>
          <h3>Location</h3>
          <div class="map-frame small">
            <iframe title="${d.name} — Google Maps" src="${embedUrl(d)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </div>
          <div class="panel-actions">
            <a class="btn btn-small btn-primary" href="${directionsLink(d)}" target="_blank" rel="noopener"><i class="fa-solid fa-diamond-turn-right"></i> Directions</a>
            <a class="btn btn-small btn-ghost" href="${mapsLink(d)}" target="_blank" rel="noopener"><i class="fa-brands fa-google"></i> Open in Google Maps</a>
            <button class="btn btn-small btn-ghost" type="button" data-map="${d.id}"><i class="fa-solid fa-map-location-dot"></i> View on main map</button>
          </div>
          <div id="modalGallery" class="rs-block"></div>
          <div id="modalExtra" class="rs-block"></div>
          <div id="modalVideos" class="rs-block"></div>
          <div id="modalComments" class="rs-block"></div>
        </div>
        <aside class="modal-side">
          <div class="side-block"><b>Current weather</b><span class="weather" id="modalWeather"></span></div>
          <div class="side-block"><b>Local time</b><time data-tz="${d.tz}">${localTime(d.tz)}</time><small>${tzOffsetFromIstanbul(d.tz)}</small></div>
          <div class="side-block"><b>Best season</b>${d.bestText}${monthBar(d)}</div>
          <div class="side-block"><b>Flight</b>${d.flight}<small>Straight-line ${fmtKm(distanceKm(ISTANBUL, d))}</small></div>
          <div class="side-block"><b>Currency</b>${d.currency}</div>
          <div class="side-block"><b>Language</b>${d.language}</div>
          <div class="side-block"><b>Coordinates</b>${fmtCoord(d)}</div>
          ${UNESCO.has(d.id) ? `<div class="side-block unesco"><i class="fa-solid fa-landmark"></i> UNESCO World Heritage Site</div>` : ""}
        </aside>
      </div>`;
    weatherInto($("#modalWeather"), d);
    if (window.RSFeatures) {
      window.RSFeatures.renderGallery($("#modalGallery"), d);
      window.RSFeatures.renderExtraInfo($("#modalExtra"), d, true);
      window.RSFeatures.renderVideos($("#modalVideos"), d);
      window.RSFeatures.renderComments($("#modalComments"), d);
    }
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    history.replaceState(null, "", `#${d.id}`);
  }
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) openModal(o.dataset.open);
    if (e.target.closest("[data-close]") || e.target === modal) modal.close();
  });
  modal.addEventListener("close", () => {
    const body = $("#modalBody");
    if (body) body.querySelectorAll("iframe").forEach((fr) => { fr.src = "about:blank"; });
    if (byId(location.hash.slice(1))) history.replaceState(null, "", location.pathname + location.search);
  });

  setInterval(() => {
    document.querySelectorAll("time[data-tz]").forEach((t) => (t.textContent = localTime(t.dataset.tz)));
  }, 30000);

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))), { threshold: 0.12 })
    : null;
  function observe() {
    document.querySelectorAll(".section-head, .tip").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }

  const urlCountry = new URLSearchParams(location.search).get('country');
  if (urlCountry) state.country = urlCountry;
  renderCountryBar();
  renderChips();
  renderGrid();
  renderPlanner();
  observe();
  const mapIO = "IntersectionObserver" in window
    ? new IntersectionObserver((en) => {
        if (en[0].isIntersecting) {
          selectOnMap(current.id);
          mapIO.disconnect();
        }
      }, { rootMargin: "400px" })
    : null;
  if (mapIO) mapIO.observe($("#harita"));
  else selectOnMap(current.id);
  renderMapList();

  const deep = byId(location.hash.slice(1));
  if (deep) openModal(deep.id);
})();


/* Homepage article strip: the newest three articles, built from window.ARTICLE_INDEX */
(() => {
  const strip = document.getElementById("articleStrip");
  if (!strip) return;
  const list = (window.ARTICLE_INDEX || []).slice(0, 3);
  if (!list.length) {
    strip.innerHTML = '<p><a href="./articles.html">Browse the article archive →</a></p>';
    return;
  }
  strip.innerHTML = list
    .map(
      (a) => `<article class="article-mini">
        <a class="article-mini-media" href="./${a.slug}.html"><img src="${a.cover}" alt="${a.h1}" loading="lazy"></a>
        <div>
          <p class="eyebrow">${a.eyebrow}</p>
          <h3><a href="./${a.slug}.html">${a.h1}</a></h3>
          <p>${a.desc}</p>
          <p class="article-meta"><i class="fa-regular fa-clock"></i> ${a.minutes} min read</p>
        </div>
      </article>`
    )
    .join("");
})();


/* Accessible compact navigation for phones and small tablets. */
(function () {
  var header = document.querySelector(".topbar");
  var nav = header && header.querySelector(".nav");
  if (!header || !nav || header.querySelector(".nav-toggle")) return;
  header.classList.add("mobile-nav-ready");
  nav.id = nav.id || "site-primary-navigation";
  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  toggle.setAttribute("aria-controls", nav.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open site navigation");
  toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
  function closeMenu() {
    header.classList.remove("is-menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open site navigation");
    toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
  }
  toggle.addEventListener("click", function () {
    var open = !header.classList.contains("is-menu-open");
    header.classList.toggle("is-menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close site navigation" : "Open site navigation");
    toggle.innerHTML = open
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i><span>Close</span>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i><span>Menu</span>';
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
  header.insertBefore(toggle, nav);
})();
