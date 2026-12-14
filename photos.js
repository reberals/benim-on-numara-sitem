// Lazy-loads Wikipedia thumbnails only as cards approach the viewport for instant startup.
(() => {
  // Safety net: if a local photo ever fails to load (missing file, bad path, a host that
  // serves the HTML but not the assets), swap in a themed photo instead of a broken icon.
  const THEME_FALLBACK = {
    ada: "./assets/wp/volcanic-islands.webp",
    doga: "./assets/wp/norway-fjord.webp",
    sahil: "./assets/wp/tropical-lagoon.webp",
    sehir: "./assets/wp/mediterranean-coast.webp",
    tarih: "./assets/wp/kyoto-houses.webp"
  };
  const GENERIC = "./assets/wp/mediterranean-coast.webp";

  function themedFallback(id) {
    const d = (window.DESTINATIONS || []).find((x) => x.id === id);
    if (!d) return GENERIC;
    if (d.fallbackImg && d.fallbackImg !== (d.image || "")) return d.fallbackImg;
    for (const t of d.types || []) if (THEME_FALLBACK[t]) return THEME_FALLBACK[t];
    return GENERIC;
  }

  function guard(img) {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "1";
    img.addEventListener("error", () => {
      const id = img.dataset.photo;
      const fallback = img.dataset.fallbackSrc || (id ? themedFallback(id) : GENERIC);
      if (img.dataset.fellBack === "1" || img.getAttribute("src") === fallback) {
        img.style.visibility = "hidden";
        return;
      }
      img.dataset.fellBack = "1";
      img.removeAttribute("srcset");
      img.src = fallback;
    });
  }

  function bindAll() {
    document.querySelectorAll("img[data-photo], .hero-collage img, .card-media img").forEach(guard);
  }
  bindAll();
  new MutationObserver(bindAll).observe(document.body, { childList: true, subtree: true });
  window.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG") guard(t);
  }, true);

  // Every destination now ships a local photo, so there is nothing left to fetch remotely.
  const list = (window.DESTINATIONS || []).filter((d) => !d.image || d.image.startsWith("data:"));
  if (!list.length) return;
  const byId = new Map(list.map((d) => [d.id, d]));
  const fetched = new Set();
  const inFlight = new Set();
  const queue = [];
  let active = 0;
  const MAX_CONCURRENCY = 4;

  function applyPhoto(d) {
    document.querySelectorAll(`img[data-photo="${d.id}"]`).forEach((img) => {
      img.removeAttribute("srcset");
      if (img.getAttribute("src") !== d.image) img.src = d.image;
    });
  }

  function drain() {
    while (active < MAX_CONCURRENCY && queue.length) {
      const d = queue.shift();
      if (fetched.has(d.id) || inFlight.has(d.id)) continue;
      inFlight.add(d.id);
      active++;
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(d.wiki || d.name)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          const src = j && ((j.thumbnail && j.thumbnail.source) || (j.originalimage && j.originalimage.source));
          if (src) {
            d.image = d.thumb = src;
            applyPhoto(d);
          }
          fetched.add(d.id);
        })
        .catch(() => {})
        .finally(() => {
          inFlight.delete(d.id);
          active--;
          drain();
        });
    }
  }

  function schedule(id) {
    const d = byId.get(id);
    if (!d || fetched.has(id) || inFlight.has(id)) return;
    queue.push(d);
    drain();
  }

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.dataset.photo;
            if (id) schedule(id);
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "350px" })
    : null;

  function observeAll() {
    document.querySelectorAll("img[data-photo]").forEach((img) => {
      const id = img.dataset.photo;
      if (!byId.has(id) || fetched.has(id)) return;
      if (io) io.observe(img);
      else schedule(id);
    });
  }

  observeAll();
  new MutationObserver(observeAll).observe(document.body, { childList: true, subtree: true });
})();
