(() => {
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const storageGet = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const storageSet = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  };

  // ---------- Cloud Sync Configuration (Optional Supabase REST API + Netlify Forms) ----------
  const CLOUD_CFG_KEY = "reber_cloud_cfg_v1";
  const DEFAULT_CLOUD_CFG = { supabaseUrl: "", supabaseAnonKey: "" };
  const getCloudCfg = () => storageGet(CLOUD_CFG_KEY, DEFAULT_CLOUD_CFG);
  const hasCloud = (cfg) => Boolean(cfg && cfg.supabaseUrl && cfg.supabaseAnonKey);

  async function cloudFetchComments(destId) {
    const cfg = getCloudCfg();
    if (!hasCloud(cfg)) return null;
    try {
      const base = cfg.supabaseUrl.replace(/\/$/, "");
      const res = await fetch(`${base}/rest/v1/comments?dest_id=eq.${encodeURIComponent(destId)}&order=created_at.desc&limit=50`, {
        headers: { apikey: cfg.supabaseAnonKey, Authorization: `Bearer ${cfg.supabaseAnonKey}` }
      });
      if (!res.ok) return null;
      const rows = await res.json();
      return rows.map((r) => ({
        id: String(r.id),
        author: r.author,
        text: r.body,
        season: r.season || "",
        rating: Number(r.rating) || 5,
        date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(r.created_at || Date.now())),
        likes: Number(r.likes) || 0,
        liked: false,
        cloud: true
      }));
    } catch {
      return null;
    }
  }

  async function cloudSaveComment(destId, item) {
    const cfg = getCloudCfg();
    let savedToCloud = false;
    if (hasCloud(cfg)) {
      try {
        const base = cfg.supabaseUrl.replace(/\/$/, "");
        const res = await fetch(`${base}/rest/v1/comments`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: cfg.supabaseAnonKey,
            Authorization: `Bearer ${cfg.supabaseAnonKey}`,
            Prefer: "return=minimal"
          },
          body: JSON.stringify({ dest_id: destId, author: item.author, body: item.text, season: item.season, rating: item.rating, likes: 0 })
        });
        savedToCloud = res.ok;
      } catch {
        savedToCloud = false;
      }
    }
    // Also submit to Netlify Forms silently when hosted on Netlify
    try {
      const body = new URLSearchParams({
        "form-name": "destination-comment",
        destination: destId,
        author: item.author,
        rating: String(item.rating),
        season: item.season || "",
        comment: item.text
      });
      await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
    } catch {
      // Ignore outside Netlify
    }
    return savedToCloud;
  }

  function showToast(msg) {
    let el = document.getElementById("rsToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "rsToast";
      el.className = "rs-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-show"), 3200);
  }

  let lbImages = [];
  let lbIndex = 0;

  function ensureLightbox() {
    let lb = document.getElementById("rsLightbox");
    if (lb) return lb;
    lb = document.createElement("dialog");
    lb.id = "rsLightbox";
    lb.className = "rs-lightbox";
    lb.innerHTML = `
      <button type="button" class="rs-lb-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <button type="button" class="rs-lb-nav rs-lb-prev" aria-label="Previous photo"><i class="fa-solid fa-chevron-left"></i></button>
      <figure class="rs-lb-fig">
        <img id="rsLbImg" src="" alt="">
        <figcaption id="rsLbCap"></figcaption>
      </figure>
      <button type="button" class="rs-lb-nav rs-lb-next" aria-label="Next photo"><i class="fa-solid fa-chevron-right"></i></button>
    `;
    document.body.appendChild(lb);
    lb.querySelector(".rs-lb-close").addEventListener("click", () => lb.close());
    lb.querySelector(".rs-lb-prev").addEventListener("click", () => stepLightbox(-1));
    lb.querySelector(".rs-lb-next").addEventListener("click", () => stepLightbox(1));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.close();
    });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
    return lb;
  }

  function updateLightbox() {
    const item = lbImages[lbIndex];
    if (!item) return;
    const img = document.getElementById("rsLbImg");
    const cap = document.getElementById("rsLbCap");
    img.style.opacity = "0.5";
    img.onload = () => { img.style.opacity = "1"; };
    img.onerror = () => { img.style.opacity = "1"; };
    img.src = item.thumb || item.full;
    img.alt = item.title || "Photo";
    cap.innerHTML = `<span>${esc(item.title || "")}</span> ${
      item.credit
        ? `<a href="${esc(item.credit)}" target="_blank" rel="noopener">Wikimedia Commons</a>`
        : ""
    } <small>(${lbIndex + 1} / ${lbImages.length})</small>`;
  }

  function stepLightbox(dir) {
    if (!lbImages.length) return;
    lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
    updateLightbox();
  }

  function openLightbox(images, index = 0) {
    lbImages = images;
    lbIndex = index;
    const lb = ensureLightbox();
    updateLightbox();
    if (!lb.open) lb.showModal();
  }

  const galleryCache = new Map();

  const commonsInFlight = new Map();
  const commonsQueue = [];
  let commonsActive = 0;
  const MAX_COMMONS_CONCURRENCY = 3;

  function enqueueCommons(fn) {
    return new Promise((resolve, reject) => {
      commonsQueue.push({ fn, resolve, reject });
      drainCommonsQueue();
    });
  }

  function drainCommonsQueue() {
    while (commonsActive < MAX_COMMONS_CONCURRENCY && commonsQueue.length) {
      const task = commonsQueue.shift();
      commonsActive++;
      task.fn()
        .then(task.resolve, task.reject)
        .finally(() => {
          commonsActive--;
          drainCommonsQueue();
        });
    }
  }

  async function fetchCommonsForQuery(q) {
    const key = "q_" + q;
    if (galleryCache.has(key)) return galleryCache.get(key);
    try {
      const ss = sessionStorage.getItem("rs_cc_" + key);
      if (ss) {
        const parsed = JSON.parse(ss);
        galleryCache.set(key, parsed);
        return parsed;
      }
    } catch {}
    if (commonsInFlight.has(key)) return commonsInFlight.get(key);

    const p = enqueueCommons(async () => {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
        q
      )}&gsrlimit=4&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1000&format=json&origin=*`;
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      const pages = Object.values((data.query && data.query.pages) || {});
      const items = [];
      for (const page of pages) {
        const info = page.imageinfo && page.imageinfo[0];
        if (!info || !info.thumburl) continue;
        const thumb = info.thumburl;
        const full = info.thumburl;
        if (!/\.(jpe?g|png|webp)(\?|$)/i.test(info.url || thumb)) continue;
        if (/flag|coat_of_arms|map|logo|icon|locator/i.test(page.title || "")) continue;
        const cleanTitle = (page.title || "")
          .replace(/^File:/i, "")
          .replace(/\.[^.]+$/, "")
          .replace(/_/g, " ");
        items.push({
          thumb,
          full,
          title: cleanTitle,
          credit: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || "")}`
        });
      }
      galleryCache.set(key, items);
      try { sessionStorage.setItem("rs_cc_" + key, JSON.stringify(items)); } catch {}
      return items;
    }).finally(() => commonsInFlight.delete(key));

    commonsInFlight.set(key, p);
    return p;
  }

  async function getGallery(dest) {
    if (galleryCache.has(dest.id)) return galleryCache.get(dest.id);
    const base = [];
    if (dest.image && !dest.image.startsWith("data:image/svg")) {
      base.push({
        thumb: dest.thumb || dest.image,
        full: dest.image,
        title: `${dest.name} — ${dest.place}`,
        credit: dest.credit || ""
      });
    }
    const queries = (window.GALLERY_QUERIES && window.GALLERY_QUERIES[dest.id]) || [dest.name];
    try {
      const results = await Promise.all(queries.slice(0, 4).map((q) => fetchCommonsForQuery(q).catch(() => [])));
      const seen = new Set(base.map((x) => x.full));
      for (const list of results) {
        for (const item of list) {
          if (!seen.has(item.full) && base.length < 8) {
            seen.add(item.full);
            base.push(item);
          }
        }
      }
    } catch {
      // Fallback gracefully
    }
    galleryCache.set(dest.id, base);
    return base;
  }

  function renderGallery(container, dest) {
    if (!container || !dest) return;
    container.innerHTML = `
      <div class="rs-section-head">
        <h3><i class="fa-regular fa-images"></i> Photo Gallery</h3>
        <span class="rs-badge-muted">Wikimedia Commons (CC)</span>
      </div>
      <div class="rs-gallery-grid" data-gallery-grid="${esc(dest.id)}">
        <div class="rs-gallery-loading"><span class="skeleton-line"></span> Loading photos…</div>
      </div>
    `;
    getGallery(dest).then((images) => {
      if (!container.isConnected) return;
      const grid = container.querySelector(`[data-gallery-grid="${dest.id}"]`);
      if (!grid) return;
      if (!images.length) {
        grid.innerHTML = `<p class="muted">Additional photos could not be loaded right now.</p>`;
        return;
      }
      grid.innerHTML = images
        .map(
          (img, idx) => `
          <button type="button" class="rs-gal-item" data-gal-idx="${idx}" aria-label="Enlarge ${esc(img.title)}">
            <img src="${esc(img.thumb)}" alt="${esc(img.title)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(dest.image)}';">
            <span class="rs-gal-cap">${esc(img.title)}</span>
          </button>`
        )
        .join("");
      grid.querySelectorAll(".rs-gal-item").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(images, Number(btn.dataset.galIdx)));
      });
    });
  }


  async function fetchQueryGallery(queries, limit = 6) {
    const results = await Promise.all((queries || []).slice(0, 4).map((q) => fetchCommonsForQuery(q).catch(() => [])));
    const items = [];
    const seen = new Set();
    for (const list of results) {
      for (const it of list) {
        if (!seen.has(it.full) && items.length < limit) {
          seen.add(it.full);
          items.push(it);
        }
      }
    }
    return items;
  }

  function renderSubGallery(container, title, iconClass, queries, cacheKey) {
    if (!container || !queries || !queries.length) return;
    container.innerHTML = `
      <div class="rs-section-head">
        <h3><i class="${iconClass}"></i> ${esc(title)}</h3>
        <span class="rs-badge-muted">Wikimedia Commons (CC)</span>
      </div>
      <div class="rs-gallery-grid"><div class="rs-gallery-loading"><span class="skeleton-line"></span> Loading photos…</div></div>
    `;
    const grid = container.querySelector(".rs-gallery-grid");
    const run = galleryCache.has(cacheKey)
      ? Promise.resolve(galleryCache.get(cacheKey))
      : fetchQueryGallery(queries, 6).then((imgs) => { galleryCache.set(cacheKey, imgs); return imgs; });

    run.then((images) => {
      if (!container.isConnected) return;
      if (!images.length) {
        grid.innerHTML = `<p class="muted">Photos could not be loaded right now.</p>`;
        return;
      }
      grid.innerHTML = images
        .map((img, idx) => `
          <button type="button" class="rs-gal-item" data-gal-idx="${idx}" aria-label="Enlarge ${esc(img.title)}">
            <img src="${esc(img.thumb)}" alt="${esc(img.title)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(dest.image)}';">
            <span class="rs-gal-cap">${esc(img.title)}</span>
          </button>`)
        .join("");
      grid.querySelectorAll(".rs-gal-item").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(images, Number(btn.dataset.galIdx)));
      });
    });
  }


  const THEME_IMG = {
    history: "./assets/wp/mediterranean-coast.webp",
    formation: "./assets/wp/mediterranean-coast.webp",
    earthquakes: "./assets/wp/mediterranean-coast.webp",
    nature: "./assets/wp/norway-fjord.webp",
    beaches: "./assets/wp/tropical-lagoon.webp",
    islands: "./assets/wp/volcanic-islands.webp",
    houses: "./assets/wp/kyoto-houses.webp",
    food: "./assets/wp/world-cuisine.webp",
    cars: "./assets/wp/auto-industry.webp",
    economy: "./assets/wp/auto-industry.webp",
    people: "./assets/wp/lantern-traditions.webp",
    traditions: "./assets/wp/lantern-traditions.webp",
    highlights: "./assets/wp/volcanic-islands.webp",
    rules: "./assets/wp/moroccan-riad.webp"
  };

  function getInstantTopicImg(dest, topicKey) {
    const localAssets = window.RS_DESTINATION_TOPIC_ASSETS && dest && window.RS_DESTINATION_TOPIC_ASSETS[dest.id];
    if (localAssets && localAssets[topicKey]) return localAssets[topicKey];
    if (dest && dest.image && !dest.image.startsWith("data:image/svg")) return dest.image;
    if (window.RS_ASSETS && window.RS_ASSETS[topicKey]) return window.RS_ASSETS[topicKey];
    const country = (window.EXTRA_INFO && window.EXTRA_INFO[dest?.id]?.country) || "";
    if (topicKey === "food") {
      if (country === "Türkiye") return (window.RS_ASSETS && window.RS_ASSETS.turkishFood) || "./assets/wp/turkish-food.webp";
      if (country === "Italy") return (window.RS_ASSETS && window.RS_ASSETS.italianFood) || "./assets/wp/italian-food.webp";
      if (["Japan", "South Korea", "Thailand", "Vietnam", "Singapore", "Indonesia", "Philippines"].includes(country)) {
        return (window.RS_ASSETS && window.RS_ASSETS.asianFood) || "./assets/wp/asian-cuisine.webp";
      }
    }
    if (topicKey === "houses") {
      if (country === "Morocco" || country === "Jordan" || country === "Egypt") return (window.RS_ASSETS && window.RS_ASSETS.moroccanRiad) || "./assets/wp/moroccan-riad.webp";
      if (country === "Greece") return (window.RS_ASSETS && window.RS_ASSETS.santoriniHouses) || "./assets/wp/santorini-houses.webp";
    }
    if (topicKey === "cars" && ["Italy", "Switzerland", "United Kingdom", "Spain"].includes(country)) {
      return (window.RS_ASSETS && window.RS_ASSETS.alpineCars) || "./assets/wp/alpine-supercars.webp";
    }
    return (window.RS_ASSETS && window.RS_ASSETS[topicKey]) || THEME_IMG[topicKey] || "./assets/wp/mediterranean-coast.webp";
  }

  function hydrateSplitImages(root, dest) {
    if (!root) return;
    const btns = Array.from(root.querySelectorAll(".rs-split-media[data-wiki-q]"));
    const loadBtn = (btn) => {
      if (btn.dataset.loaded) return;
      btn.dataset.loaded = "1";
      const q = btn.dataset.wikiQ;
      const img = btn.querySelector("img");
      const cap = btn.querySelector(".rs-split-cap");
      if (!q || !img) return;
      const applyRes = (items) => {
        if (!items || !items.length || !btn.isConnected) return;
        const pick = items[0];
        const probe = new Image();
        probe.onload = () => {
          if (!btn.isConnected) return;
          img.src = pick.thumb;
          if (cap) cap.textContent = pick.title;
          btn.onclick = () => openLightbox(items, 0);
        };
        probe.src = pick.thumb;
      };
      fetchCommonsForQuery(q).then(applyRes).catch(() => {});
    };

    btns.forEach((btn) => {
      const img = btn.querySelector("img");
      const cap = btn.querySelector(".rs-split-cap");
      if (img) {
        btn.onclick = () => openLightbox([{ thumb: img.src, full: img.src, title: cap ? cap.textContent : img.alt, credit: "" }], 0);
      }
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            io.unobserve(en.target);
            loadBtn(en.target);
          }
        });
      }, { rootMargin: "240px" });
      btns.forEach((b) => io.observe(b));
    } else {
      btns.forEach(loadBtn);
    }
  }

  function renderEncyclopediaText(value) {
    return String(value || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
      .map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function renderExtraInfo(container, dest, includeGuideLists = true) {
    if (!container || !dest) return;
    const extra = window.EXTRA_INFO && window.EXTRA_INFO[dest.id];
    const guide = window.GUIDES && window.GUIDES[dest.id];
    const enc = window.COUNTRY_ENCYCLOPEDIA && window.COUNTRY_ENCYCLOPEDIA[dest.id];
    if (!extra && !guide && !enc) return;

    const splitCard = (title, icon, bodyHtml, topicKey, wikiQuery) => {
      const instant = getInstantTopicImg(dest, topicKey);
      return `
        <article class="rs-split-card">
          <div class="rs-split-text">
            <h4><i class="${icon}"></i> ${title}</h4>
            ${bodyHtml}
          </div>
          <button type="button" class="rs-split-media" data-wiki-q="${esc(wikiQuery)}" aria-label="Enlarge ${esc(title)} photo">
            <img src="${esc(instant)}" alt="${esc(title)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(dest.image)}';">
            <span class="rs-split-cap">${esc(wikiQuery)}</span>
          </button>
        </article>`;
    };

    let html = `<div class="rs-extra-wrap">`;
    if (extra) {
      html += `
        <h3><i class="fa-solid fa-circle-info"></i> Country &amp; Practical Travel Info</h3>
        <div class="rs-info-grid">
          <div class="rs-info-card"><b><i class="fa-solid fa-flag"></i> Country / Region</b><span>${esc(extra.country)}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-passport"></i> Visa &amp; Entry</b><span>${esc(extra.visa)}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-plug"></i> Power &amp; Plugs</b><span>${esc(extra.plug)}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-kit-medical"></i> Emergency</b><span>${esc(extra.emergency)}</span></div>
          <div class="rs-info-card"><b><i class="fa-regular fa-sun"></i> Best Photo Light</b><span>${esc(extra.bestPhotoTime || "")}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-train-subway"></i> Local Transport</b><span>${esc(extra.localTransport || "")}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-wallet"></i> Typical Budget</b><span>${esc(extra.budgetPerDay || "")}</span></div>
          <div class="rs-info-card"><b><i class="fa-solid fa-heart-pulse"></i> Health &amp; Safety</b><span>${esc(extra.safetyAndHealth || "")}</span></div>
        </div>
        ${
          extra.photoSpots && extra.photoSpots.length
            ? `<div class="rs-split-list">${splitCard(
                "Best Photo Spots",
                "fa-solid fa-camera",
                `<ul>${extra.photoSpots.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`,
                "highlights",
                `${dest.name} panorama`
              )}</div>`
            : ""
        }
        ${
          extra.practical
            ? `<aside class="callout"><i class="fa-solid fa-compass"></i><p><b>Practical Travel Note</b>${esc(extra.practical)}</p></aside>`
            : ""
        }
      `;
    }

    if (enc) {
      const cn = enc.countryName;
      const localLabel = dest.name || cn;
      const foodQ = (enc.foodQueries && enc.foodQueries[0]) || `${localLabel} local traditional food`;
      const houseQ = (enc.houseQueries && enc.houseQueries[0]) || `${localLabel} local architecture`;
      html += `
        <h3 style="margin-top:26px;"><i class="fa-solid fa-earth-americas"></i> ${esc(localLabel)} — Regional Encyclopedia</h3>
        <div class="rs-split-list">
          ${splitCard(`${esc(localLabel)}: Geology & Landscape Formation`, "fa-solid fa-mountain", renderEncyclopediaText(enc.formation), "formation", `${localLabel} ${dest.place || ""} geology landscape`)}
          ${splitCard("Natural Hazards & Seismic Setting", "fa-solid fa-house-crack", renderEncyclopediaText(enc.earthquakes), "earthquakes", `${localLabel} ${dest.place || ""} natural hazards landscape`)}
          ${splitCard("Nature, Parks & Wildlife", "fa-solid fa-leaf", renderEncyclopediaText(enc.natureAndWildlife || ""), "nature", `${localLabel} ${dest.place || ""} wildlife habitat`)}
          ${splitCard("Water Landscapes, Coasts & Islands", "fa-solid fa-water", renderEncyclopediaText(enc.beachesAndIslands), "beaches", `${localLabel} ${dest.place || ""} river lake coast lagoon`)}
          ${splitCard("Architecture & Traditional Building Forms", "fa-solid fa-house-chimney", renderEncyclopediaText(enc.famousHouses), "houses", houseQ)}
          ${splitCard("Local Cuisine & Food Heritage", "fa-solid fa-utensils", renderEncyclopediaText(enc.famousFoods), "food", foodQ)}
          ${splitCard("Regional Industries & Livelihoods", "fa-solid fa-industry", renderEncyclopediaText(enc.carsAndIndustry || ""), "cars", `${localLabel} ${dest.place || ""} regional industry livelihoods`)}
          ${splitCard("Regional Economy & Infrastructure", "fa-solid fa-chart-line", renderEncyclopediaText(enc.developmentAndEconomy || ""), "economy", `${localLabel} ${dest.place || ""} city infrastructure`)}
          ${splitCard("People, Languages & Community Life", "fa-solid fa-users", renderEncyclopediaText(enc.peopleAndSociety || ""), "people", `${localLabel} ${dest.place || ""} community market culture`)}
          ${splitCard("Traditions, Festivals & Living Heritage", "fa-solid fa-masks-theater", renderEncyclopediaText(enc.traditionsAndFestivals || ""), "traditions", `${localLabel} ${dest.place || ""} local festival heritage`)}
        </div>
        ${enc.sources && enc.sources.length ? `<aside class="rs-encyclopedia-sources"><h4>Official sources & further reading</h4><ul>${enc.sources.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)}</a></li>`).join("")}</ul></aside>` : ""}`;
    }

    if (includeGuideLists && guide) {
      const cn = (enc && enc.countryName) || dest.name;
      const foodQ = (enc && enc.foodQueries && enc.foodQueries[0]) || `${dest.name} food`;
      html += `<div class="rs-split-list" style="margin-top:18px;">`;
      if (guide.foods && guide.foods.length) {
        html += splitCard("Local Cuisine", "fa-solid fa-bowl-food", `<ul>${guide.foods.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`, "food", foodQ);
      }
      if (guide.people && guide.people.length) {
        html += splitCard("Notable Figures", "fa-solid fa-star", `<ul>${guide.people.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`, "people", `${dest.name} monument`);
      }
      if (guide.rules && guide.rules.length) {
        html += splitCard("Etiquette & Rules", "fa-solid fa-scale-balanced", `<ul>${guide.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`, "rules", `${dest.name} street`);
      }
      html += `</div>`;
    }

    if (enc) {
      html += `
        <div id="rsFoodGal_${esc(dest.id)}" class="rs-block"></div>
        <div id="rsHouseGal_${esc(dest.id)}" class="rs-block"></div>`;
    }

    html += `</div>`;
    container.innerHTML = html;
    hydrateSplitImages(container, dest);
    if (enc && enc.foodQueries) {
      renderSubGallery(document.getElementById(`rsFoodGal_${dest.id}`), `${enc.countryName} Food Photos`, "fa-solid fa-utensils", enc.foodQueries, `food_${enc.countryName}`);
    }
    if (enc && enc.houseQueries) {
      renderSubGallery(document.getElementById(`rsHouseGal_${dest.id}`), `${enc.countryName} Traditional Houses Photos`, "fa-solid fa-house-chimney", enc.houseQueries, `house_${enc.countryName}`);
    }
  }

  function renderVideos(container, dest) {
    if (!container || !dest) return;
    const videos = (window.YOUTUBE_VIDEOS && window.YOUTUBE_VIDEOS[dest.id]) || [];
    if (!videos.length) {
      container.innerHTML = "";
      return;
    }
    const extra = window.EXTRA_INFO && window.EXTRA_INFO[dest.id];
    const countryLabel = extra ? extra.country : dest.name;
    container.innerHTML = `
      <div class="rs-section-head">
        <h3><i class="fa-brands fa-youtube"></i> YouTube Travel Videos: ${esc(countryLabel)}</h3>
        <span class="rs-privacy-pill" title="No YouTube cookies are loaded until you click play"><i class="fa-solid fa-shield-halved"></i> Privacy Mode</span>
      </div>
      <div class="rs-yt-grid">
        ${videos
          .map(
            (v) => `
          <article class="rs-yt-card">
            <div class="rs-yt-frame" data-yt-id="${esc(v.id)}">
              <button type="button" class="rs-yt-poster" aria-label="Play ${esc(v.title)}">
                <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy">
                <span class="rs-yt-play"><i class="fa-solid fa-play"></i></span>
              </button>
            </div>
            <div class="rs-yt-meta">
              <h4>${esc(v.title)}</h4>
              <div class="rs-yt-foot">
                <span><i class="fa-solid fa-tv"></i> ${esc(v.channel)}</span>
                <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">Watch on YouTube ↗</a>
              </div>
            </div>
          </article>`
          )
          .join("")}
      </div>
      <p class="rs-yt-note"><small><i class="fa-solid fa-lock"></i> Videos load via privacy-enhanced <code>youtube-nocookie.com</code> only after you press play.</small></p>
    `;

    container.querySelectorAll(".rs-yt-frame").forEach((box) => {
      const btn = box.querySelector(".rs-yt-poster");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const vid = box.dataset.ytId;
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(
          vid
        )}?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
      });
    });
  }

  function renderComments(container, dest) {
    if (!container || !dest) return;
    const key = `reber_comments_v1_${dest.id}`;

    const draw = () => {
      const comments = storageGet(key, []);
      const avg = comments.length
        ? (comments.reduce((sum, c) => sum + (Number(c.rating) || 5), 0) / comments.length).toFixed(1)
        : null;

      container.innerHTML = `
        <div class="rs-section-head">
          <h3><i class="fa-regular fa-comments"></i> Traveler Comments &amp; Reviews</h3>
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="rs-privacy-pill" id="rsCloudStatus_${esc(dest.id)}"><i class="fa-solid fa-cloud"></i> ${
              hasCloud(getCloudCfg()) ? "Cloud Sync Active" : "Local + Netlify Ready"
            }</span>
            <button type="button" class="btn btn-small btn-ghost" data-cloud-cfg="${esc(dest.id)}"><i class="fa-solid fa-cloud-arrow-up"></i> Cloud Setup</button>
            <span class="rs-badge-muted">${
              comments.length ? `${comments.length} comment${comments.length > 1 ? "s" : ""} · ★ ${avg}/5` : "No comments yet"
            }</span>
          </div>
        </div>
        <div class="rs-info-box" id="rsCloudPanel_${esc(dest.id)}" hidden style="margin-bottom:14px;">
          <h4><i class="fa-solid fa-cloud"></i> Connect Shared Cloud Comments (Supabase)</h4>
          <p style="font-size:0.85rem; margin:0 0 8px;">Enter your free Supabase Project URL &amp; Anon Key to sync comments globally across all visitors (table: <code>comments(id, dest_id, author, body, season, rating, likes, created_at)</code>):</p>
          <div class="rs-form-row">
            <input type="text" id="rsSupaUrl_${esc(dest.id)}" placeholder="https://your-project.supabase.co" value="${esc(getCloudCfg().supabaseUrl)}">
            <input type="text" id="rsSupaKey_${esc(dest.id)}" placeholder="Supabase anon public key" value="${esc(getCloudCfg().supabaseAnonKey)}">
            <button type="button" class="btn btn-small btn-primary" data-save-cloud="${esc(dest.id)}">Save Cloud Config</button>
          </div>
        </div>

        <form class="rs-comment-form" id="rsCommentForm_${esc(dest.id)}" novalidate>
          <div class="rs-form-row">
            <label>
              Your Name or Nickname
              <input type="text" name="author" maxlength="40" placeholder="e.g. Alex M." required>
            </label>
            <label>
              Season Visited (Optional)
              <select name="season">
                <option value="">Select</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
                <option value="Autumn">Autumn</option>
                <option value="Winter">Winter</option>
                <option value="Planning to visit">Planning to visit</option>
              </select>
            </label>
            <div class="rs-rating-field">
              <span>Your Rating</span>
              <div class="rs-stars" role="radiogroup" aria-label="Rating">
                ${[1, 2, 3, 4, 5]
                  .map(
                    (n) =>
                      `<button type="button" class="rs-star ${n <= 5 ? "is-on" : ""}" data-star="${n}" aria-label="${n} stars">★</button>`
                  )
                  .join("")}
              </div>
              <input type="hidden" name="rating" value="5">
            </div>
          </div>
          <label>
            Your Comment &amp; Tips
            <textarea name="text" rows="3" maxlength="600" placeholder="Share your experience, tips, or questions about ${esc(
              dest.name
            )}…" required></textarea>
          </label>
          <label class="rs-consent">
            <input type="checkbox" name="consent" required>
            <span>I understand my comment is stored locally in this browser (<code>localStorage</code>) and I have read the <a href="./privacy.html">Privacy Policy</a>.</span>
          </label>
          <div class="rs-form-actions">
            <button type="submit" class="btn btn-primary btn-small"><i class="fa-solid fa-paper-plane"></i> Post Comment</button>
            <small class="muted">Max 600 characters · You can delete your comment anytime</small>
          </div>
        </form>

        <div class="rs-comments-list">
          ${
            comments.length
              ? comments
                  .map(
                    (c) => `
                <article class="rs-comment-card" data-cid="${esc(c.id)}">
                  <div class="rs-comment-head">
                    <div class="rs-avatar" aria-hidden="true">${esc((c.author || "T").trim().charAt(0).toUpperCase())}</div>
                    <div>
                      <strong>${esc(c.author)}</strong>
                      <div class="rs-comment-sub">
                        <span class="rs-comment-stars" aria-label="${c.rating} stars">${"★".repeat(c.rating)}${"☆".repeat(
                      5 - c.rating
                    )}</span>
                        ${c.season ? `<span class="rs-season-tag">${esc(c.season)}</span>` : ""}
                        <time>${esc(c.date)}</time>
                      </div>
                    </div>
                  </div>
                  <p class="rs-comment-body">${esc(c.text)}</p>
                  <div class="rs-comment-actions">
                    <button type="button" class="rs-like-btn ${c.liked ? "is-liked" : ""}" data-like="${esc(c.id)}">
                      <i class="fa-${c.liked ? "solid" : "regular"} fa-thumbs-up"></i> Helpful (${c.likes || 0})
                    </button>
                    <button type="button" class="rs-del-btn" data-del="${esc(c.id)}" aria-label="Delete comment">
                      <i class="fa-regular fa-trash-can"></i> Delete
                    </button>
                  </div>
                </article>`
                  )
                  .join("")
              : `<div class="empty small"><i class="fa-regular fa-comment-dots"></i><p>No comments yet for ${esc(
                  dest.name
                )}. Be the first traveler to share your experience!</p></div>`
          }
        </div>
      `;

      const form = container.querySelector("form");
      const starBtns = form.querySelectorAll(".rs-star");
      const ratingInput = form.querySelector('input[name="rating"]');
      starBtns.forEach((b) => {
        b.addEventListener("click", () => {
          const val = Number(b.dataset.star);
          ratingInput.value = String(val);
          starBtns.forEach((s) => s.classList.toggle("is-on", Number(s.dataset.star) <= val));
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = form.author.value.trim();
        const text = form.text.value.trim();
        const season = form.season.value;
        const rating = Math.min(5, Math.max(1, Number(ratingInput.value) || 5));
        const consent = form.consent.checked;

        if (!author) {
          showToast("Please enter your name or nickname.");
          form.author.focus();
          return;
        }
        if (!text) {
          showToast("Please write a comment before posting.");
          form.text.focus();
          return;
        }
        if (!consent) {
          showToast("Please check the privacy confirmation box.");
          form.consent.focus();
          return;
        }

        const next = [
          {
            id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            author,
            text,
            season,
            rating,
            date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date()),
            likes: 0,
            liked: false
          },
          ...storageGet(key, [])
        ];
        storageSet(key, next);
        cloudSaveComment(dest.id, next[0]).then((synced) => {
          showToast(synced ? "Comment saved to cloud!" : "Comment saved! (Connect Cloud Setup or Netlify for global sync)");
        });
        draw();
      });

      container.querySelectorAll("[data-like]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.like;
          const list = storageGet(key, []).map((c) => {
            if (c.id !== cid) return c;
            const liked = !c.liked;
            return { ...c, liked, likes: Math.max(0, (c.likes || 0) + (liked ? 1 : -1)) };
          });
          storageSet(key, list);
          draw();
        });
      });

      const cfgBtn = container.querySelector(`[data-cloud-cfg="${dest.id}"]`);
      const cfgPanel = container.querySelector(`#rsCloudPanel_${dest.id}`);
      if (cfgBtn && cfgPanel) {
        cfgBtn.addEventListener("click", () => { cfgPanel.hidden = !cfgPanel.hidden; });
      }
      const saveCloudBtn = container.querySelector(`[data-save-cloud="${dest.id}"]`);
      if (saveCloudBtn) {
        saveCloudBtn.addEventListener("click", () => {
          const u = (container.querySelector(`#rsSupaUrl_${dest.id}`)?.value || "").trim();
          const k = (container.querySelector(`#rsSupaKey_${dest.id}`)?.value || "").trim();
          storageSet(CLOUD_CFG_KEY, { supabaseUrl: u, supabaseAnonKey: k });
          showToast(u && k ? "Cloud sync enabled!" : "Cloud config cleared.");
          draw();
        });
      }
      container.querySelectorAll("[data-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.del;
          const list = storageGet(key, []).filter((c) => c.id !== cid);
          storageSet(key, list);
          showToast("Comment deleted.");
          draw();
        });
      });
    };

    draw();
    cloudFetchComments(dest.id).then((cloudRows) => {
      if (!cloudRows || !container.isConnected) return;
      const local = storageGet(key, []);
      const seen = new Set(cloudRows.map((c) => `${c.author}|${c.text}`));
      const merged = [...cloudRows, ...local.filter((c) => !seen.has(`${c.author}|${c.text}`))];
      storageSet(key, merged);
      draw();
    });
  }

  window.RSFeatures = {
    renderGallery,
    renderExtraInfo,
    renderVideos,
    renderComments,
    openLightbox,
    showToast
  };

  document.addEventListener("DOMContentLoaded", () => {
    const guideMain = document.querySelector("main.guide");
    if (!guideMain || !window.DESTINATIONS) return;
    const slug = (location.pathname.split("/").pop() || "").replace(/\.html$/i, "");
    const dest = window.DESTINATIONS.find((d) => d.id === slug);
    if (!dest) return;

    let mount = document.getElementById("guideEnhancements");
    if (!mount) {
      mount = document.createElement("section");
      mount.id = "guideEnhancements";
      mount.className = "rs-guide-enhancements";
      const lastHeading = Array.from(guideMain.querySelectorAll("h2")).find((h) =>
        /Similar destinations/i.test(h.textContent)
      );
      if (lastHeading) guideMain.insertBefore(mount, lastHeading);
      else guideMain.appendChild(mount);
    }

    mount.innerHTML = `
      <div id="guideGallery" class="rs-block"></div>
      <div id="guideExtra" class="rs-block"></div>
      <div id="guideVideos" class="rs-block"></div>
      <div id="guideComments" class="rs-block"></div>
    `;

    hydrateSplitImages(guideMain, dest);
    renderGallery(document.getElementById("guideGallery"), dest);
    renderExtraInfo(document.getElementById("guideExtra"), dest, false);
    renderVideos(document.getElementById("guideVideos"), dest);
    renderComments(document.getElementById("guideComments"), dest);
  });
})();
