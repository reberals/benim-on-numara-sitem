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

  const CARD_IMAGES = {
    turkiye:"assets/photos/kapadokya.webp", italya:"assets/photos/venedik.webp", japonya:"assets/photos/kyoto.webp",
    abd:"assets/photos/new-york.webp", fransa:"assets/photos/paris.webp", ispanya:"assets/photos/barselona.webp",
    biryabirlesik:"assets/photos/londra.webp", isvicre:"assets/photos/matterhorn.webp", yunanistan:"assets/photos/santorini.webp",
    peru:"assets/photos/machu-picchu.webp", urdun:"assets/photos/petra.webp", vietnam:"assets/photos/halong.webp",
    kanada:"assets/photos/banff.webp", maldivler:"assets/photos/maldivler.webp", fransizpolinezyasi:"assets/photos/bora-bora.webp",
    singapur:"assets/photos/singapur.webp", fas:"assets/photos/marakes.webp", kuba:"assets/photos/havana.webp",
    tayland:"assets/photos/bangkok.webp", endonezya:"assets/photos/bali.webp", misir:"assets/photos/kahire.webp",
    brezilya:"assets/photos/rio.webp", avustralya:"assets/photos/sidney.webp", guneykore:"assets/photos/seul.webp",
    cekya:"assets/photos/prag.webp", hirvatistan:"assets/photos/dubrovnik.webp", ekvador:"assets/photos/galapagos.webp",
    izlanda:"assets/photos/reykjavik.webp", tanzanya:"assets/photos/serengeti.webp", seyseller:"assets/photos/seyseller.webp",
    filipinler:"assets/photos/palawan.webp", norvec:"assets/photos/geiranger.webp", meksika:"assets/photos/meksika.webp",
    zambiya:"assets/photos/victoria-falls.webp", guneyafrika:"assets/photos/cape-town.webp", bae:"assets/photos/dubai.webp",
    hindistan:"assets/photos/tac-mahal.webp", yenizelanda:"assets/photos/queenstown.webp", arjantin:"assets/photos/iguazu.webp",
    zimbabwe:"assets/photos/victoria-falls.webp"
  };
  const CARD_SUMMARIES = {
    turkiye:"Anatolia's archaeological record, imperial capitals and modern republic meet on a landscape shaped by mountains, seas and major fault systems.",
    italya:"Roman institutions, Renaissance city-states and a strong regional culture define a country with varied Alpine, Adriatic and Mediterranean identities.",
    japonya:"Ancient court and temple traditions coexist with modern industry, dense cities and regional island cultures across the Japanese archipelago.",
    abd:"A federal republic shaped by Indigenous nations, immigration, territorial expansion and a diverse constitutional and regional political system.",
    fransa:"A central republican state combines medieval, revolutionary and modern history with regional languages, overseas territories and global cultural influence.",
    ispanya:"Roman, Islamic, Christian and modern constitutional histories shape a multilingual country of distinct autonomous regions.",
    biryabirlesik:"Four historical nations, parliamentary government and imperial legacies connect a diverse country with strong regional identities.",
    isvicre:"Alpine geography, cantonal government, direct democracy and multilingual communities define a highly federal society.",
    yunanistan:"Ancient city-states, Byzantium and modern European integration connect an archipelago of distinct local traditions.",
    peru:"Andean civilizations, the Inca state and Spanish colonial transformation shape a country extending from Pacific coast to Amazon.",
    urdun:"A modern Hashemite state links Nabataean and Roman heritage with contemporary Arab, tribal and refugee communities.",
    vietnam:"Dynastic kingdoms, resistance to external rule and twentieth-century conflict lead to a fast-changing socialist republic.",
    kanada:"Indigenous peoples and two official languages frame a federal parliamentary country spanning Atlantic, Arctic and Pacific regions.",
    maldivler:"Dhivehi island communities, Indian Ocean trade and climate vulnerability define a dispersed coral-archipelago nation.",
    fransizpolinezyasi:"Polynesian voyaging traditions and French republican institutions coexist across a wide Pacific territory.",
    singapur:"A modern city-state grew from Malay and colonial trade roots into a multilingual hub shaped by Chinese, Malay, Indian and Eurasian communities.",
    fas:"Amazigh, Arab and Jewish histories meet within a constitutional monarchy marked by medinas, mountain communities and Atlantic trade.",
    kuba:"Indigenous, Spanish, African and Caribbean influences shape a socialist republic with strong music, religion and family traditions.",
    tayland:"Sukhothai and Ayutthaya histories, Buddhist institutions and a modern constitutional monarchy support distinct regional cultures.",
    endonezya:"A maritime archipelago of hundreds of languages connects ancient kingdoms, Islamic society and a unitary presidential republic.",
    misir:"Ancient dynasties, Nile Valley settlements and Islamic history shape a major Arab and African population center.",
    brezilya:"Indigenous, Portuguese, African and immigrant histories create a federal republic of strong regional and environmental contrasts.",
    avustralya:"More than sixty thousand years of Aboriginal continuity continues alongside federal democracy and a highly diverse migration society.",
    guneykore:"Three Kingdoms, Confucian Joseon institutions and rapid post-war modernization form a democratic technological society.",
    cekya:"Bohemian, Moravian and Silesian traditions connect medieval kingdoms, Habsburg Europe and modern parliamentary government.",
    hirvatistan:"Roman, Venetian, Habsburg and Yugoslav histories converge along the Adriatic coast and in the Central European interior.",
    ekvador:"Andean Indigenous states, Spanish rule and Amazon-Pacific geography shape a diverse presidential republic.",
    izlanda:"Norse settlement, sagas and republic institutions meet glaciers, volcanoes and strong environmental traditions.",
    tanzanya:"Swahili coastal networks, inland kingdoms and Zanzibar unite within a multilingual East African presidential republic.",
    seyseller:"Creole language and identity grew from African, European and Asian influences across a dispersed Indian Ocean archipelago.",
    filipinler:"More than one hundred languages, maritime Indigenous societies and Spanish, American and Muslim histories shape a presidential republic.",
    norvec:"Medieval kingdoms, maritime trade and Sami traditions continue within a constitutional monarchy and extensive Arctic region.",
    meksika:"Olmec, Maya, Mexica and Indigenous histories meet Spanish colonial legacies, federal government and vast regional diversity.",
    zambiya:"Copper-belt industry, Bemba and other language communities and a network of traditional chiefdoms shape modern Zambia.",
    guneyafrika:"Southern African kingdoms and colonization produced one of the world's most diverse constitutional democracies after apartheid.",
    bae:"Pearl-diving and Gulf trade led to a seven-emirate federation combining hereditary government and a multinational society.",
    hindistan:"Indus Valley and Mughal legacies, diverse languages and religions, and federal democratic institutions shape South Asia's largest republic.",
    yenizelanda:"Maori governance traditions, Treaty-era change and Pasifika migration connect a parliamentary democracy with Pacific culture.",
    arjantin:"Indigenous regions, Spanish rule, European migration and gaucho traditions shape a large federal republic.",
    zimbabwe:"Great Zimbabwe, Shona and Ndebele kingdoms and colonial experience lead to a presidential republic facing social and economic change."
  };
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
    const image = CARD_IMAGES[c.slug] || "assets/wp/world-cuisine.webp";
    return `<article class="country-card">
      <a class="country-card-photo" href="./${c.slug}-history.html" aria-label="Explore ${c.name}">
        <img src="./${image}" alt="${c.name} — country landscape and heritage" loading="lazy" decoding="async" width="640" height="360">
      </a>
      <h3><a href="./${c.slug}-history.html">${c.name}</a></h3>
      <p class="country-card-meta">${c.regionName} · Capital: ${c.capital}</p>
      <p class="country-card-summary">${CARD_SUMMARIES[c.slug] || "Explore this country's history, political system, economy, culture and regional traditions."}</p>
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
