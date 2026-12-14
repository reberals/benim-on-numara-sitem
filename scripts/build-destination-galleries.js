const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), context);
const destinations = context.window.DESTINATIONS || [];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

let updated = 0;
for (const destination of destinations) {
  const file = path.join(root, `${destination.id}.html`);
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('class="visual-story-grid"')) continue;

  const name = destination.name;
  const place = destination.place || name;
  const gallery = `
<section class="visual-story" aria-label="${escapeHtml(name)} photo story">
  <div class="visual-story-heading">
    <p class="eyebrow">Visual journal · ${escapeHtml(place)}</p>
    <h2>Four ways to feel ${escapeHtml(name)}</h2>
  </div>
  <div class="visual-story-grid">
    <figure class="visual-card visual-card-main">
      <img src="./assets/gallery/${destination.id}-01.webp" alt="${escapeHtml(name)} — full destination view" loading="lazy" decoding="async" width="1000" height="700">
      <figcaption><span>01</span><b>The grand view</b><small>${escapeHtml(destination.summary || place)}</small></figcaption>
    </figure>
    <figure class="visual-card">
      <img src="./assets/gallery/${destination.id}-02.webp" alt="${escapeHtml(name)} — warm travel atmosphere" loading="lazy" decoding="async" width="1000" height="700">
      <figcaption><span>02</span><b>Warm atmosphere</b><small>Colors and light that define the journey</small></figcaption>
    </figure>
    <figure class="visual-card">
      <img src="./assets/gallery/${destination.id}-03.webp" alt="${escapeHtml(name)} — cinematic landscape" loading="lazy" decoding="async" width="1000" height="700">
      <figcaption><span>03</span><b>Cinematic detail</b><small>Look closer at the shape of the place</small></figcaption>
    </figure>
    <figure class="visual-card">
      <img src="./assets/gallery/${destination.id}-04.webp" alt="${escapeHtml(name)} — close travel view" loading="lazy" decoding="async" width="1000" height="700">
      <figcaption><span>04</span><b>Closer perspective</b><small>A color-led view for slower exploration</small></figcaption>
    </figure>
  </div>
</section>
`;

  const target = /<h2 id="similar-destinations">/i;
  if (target.test(html)) html = html.replace(target, gallery + "\n<h2 id=\"similar-destinations\">");
  else html = html.replace("</main>", gallery + "\n</main>");

  fs.writeFileSync(file, html, "utf8");
  updated++;
}

console.log(`Added visual galleries to ${updated} destination pages.`);

const missingGalleryFiles = [];
for (const destination of destinations) {
  for (let index = 1; index <= 4; index++) {
    const galleryFile = path.join(root, "assets", "gallery", `${destination.id}-${String(index).padStart(2, "0")}.webp`);
    if (!fs.existsSync(galleryFile)) missingGalleryFiles.push(galleryFile);
  }
}
if (missingGalleryFiles.length) {
  console.error(`Missing ${missingGalleryFiles.length} gallery variants.`);
  process.exitCode = 1;
} else {
  console.log("All 240 gallery variants are present.");
}
