const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

const articles = [
  {
    file: "when-to-visit-60-destinations.html",
    topic: "seasonal planning",
    images: ["assets/photos/geiranger.webp", "assets/photos/santorini.webp", "assets/photos/serengeti.webp"],
    sources: [
      ["World Meteorological Organization", "https://wmo.int/"],
      ["UN Tourism", "https://www.unwto.org/"],
      ["National meteorological and park authorities", "https://public.wmo.int/en/our-mandate/what-we-do/observations"]
    ]
  },
  {
    file: "turkish-travel-guide-10-cities.html",
    topic: "Türkiye travel",
    images: ["assets/photos/istanbul.webp", "assets/photos/kapadokya.webp", "assets/photos/mardin.webp"],
    sources: [
      ["Türkiye Ministry of Culture and Tourism", "https://www.ktb.gov.tr/"],
      ["UNESCO Türkiye properties", "https://whc.unesco.org/en/statesparties/tr"],
      ["Turkish State Meteorological Service", "https://mgm.gov.tr/"]
    ]
  },
  {
    file: "geology-of-our-planet.html",
    topic: "geology",
    images: ["assets/photos/grand-canyon.webp", "assets/photos/matterhorn.webp", "assets/photos/jokulsarlon.webp"],
    sources: [
      ["US Geological Survey", "https://www.usgs.gov/"],
      ["UNESCO World Heritage", "https://whc.unesco.org/"],
      ["British Geological Survey", "https://www.bgs.ac.uk/"]
    ]
  },
  {
    file: "food-culture-around-the-world.html",
    topic: "food culture",
    images: ["assets/wp/turkish-food.webp", "assets/wp/asian-cuisine.webp", "assets/wp/italian-food.webp"],
    sources: [
      ["UNESCO Intangible Cultural Heritage", "https://ich.unesco.org/"],
      ["FAO food and agriculture resources", "https://www.fao.org/"],
      ["UN World Tourism Organization", "https://www.unwto.org/"]
    ]
  },
  {
    file: "unesco-world-heritage-guide.html",
    topic: "World Heritage",
    images: ["assets/photos/petra.webp", "assets/photos/machu-picchu.webp", "assets/photos/plitvice.webp"],
    sources: [
      ["UNESCO World Heritage Centre", "https://whc.unesco.org/"],
      ["UNESCO 1972 Convention", "https://whc.unesco.org/en/convention/"],
      ["IUCN protected areas", "https://www.iucn.org/"]
    ]
  },
  {
    file: "budget-and-packing-guide.html",
    topic: "travel budgeting",
    images: ["assets/wp/auto-industry.webp", "assets/photos/pamukkale.webp", "assets/photos/queenstown.webp"],
    sources: [
      ["IATA travel information", "https://www.iata.org/"],
      ["UN Tourism", "https://www.unwto.org/"],
      ["Official destination immigration and weather services", "https://www.un.org/"]
    ]
  },
  {
    file: "island-guide.html",
    topic: "islands",
    images: ["assets/photos/maldivler.webp", "assets/photos/bali.webp", "assets/photos/seyseller.webp"],
    sources: [
      ["UNESCO islands and marine heritage", "https://whc.unesco.org/"],
      ["IPCC ocean and coastal assessment", "https://www.ipcc.ch/"],
      ["Convention on Biological Diversity", "https://www.cbd.int/"]
    ]
  }
];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

let changed = 0;
for (const article of articles) {
  const file = path.join(root, article.file);
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('class="article-encyclopedia-extension"')) continue;

  const gallery = article.images.map((src, index) => `
    <figure>
      <img src="./${src}" alt="${escapeHtml(article.topic)} reference view ${index + 1}" loading="lazy" decoding="async" width="1000" height="700">
      <figcaption>${["Landscape context", "Local detail", "Planning perspective"][index]}</figcaption>
    </figure>`).join("");
  const sourceList = article.sources.map(([name, url]) =>
    `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a></li>`
  ).join("");

  const extension = `
<section class="article-encyclopedia-extension" aria-label="Extended ${escapeHtml(article.topic)} reference">
  <p class="eyebrow">Extended reference</p>
  <h2>How to read this guide</h2>
  <p>This reference is intended to help readers move from general interest to careful planning. A useful interpretation separates an enduring geographic or cultural pattern from a temporary price, service, itinerary or political decision. When a fact changes by season or year, verify it directly with the responsible institution shortly before travel.</p>
  <div class="article-reference-grid">
    <article><h3>Geographic context</h3><p>Landscape, climate and settlement affect movement, access and the way communities use resources. Compare coastal, urban, mountain, rural and protected-area conditions before assuming that one location represents an entire country or region.</p></article>
    <article><h3>Human context</h3><p>Residents, visitors and local institutions experience a place differently. Food, language, religious practice and work patterns should be described with respect for diversity rather than as a single national stereotype.</p></article>
    <article><h3>Planning context</h3><p>Check entry rules, transport, weather, opening times and protected-area restrictions through official sources. Treat seasonal advice as a starting point and keep a flexible route where safety or access may change.</p></article>
  </div>
  <div class="article-photo-grid">${gallery}</div>
  <h2>Sources and responsible verification</h2>
  <p>The following organizations are useful starting points for institutional, environmental and travel verification.</p>
  <ul class="article-source-list">${sourceList}</ul>
  <p class="article-update-note"><strong>Editorial update:</strong> December 14, 2026. Verify tickets, visas, weather, conservation restrictions and opening schedules with official providers before acting on this guide.</p>
</section>`;

  html = html.replace("</main>", extension + "\n</main>");
  fs.writeFileSync(file, html, "utf8");
  changed++;
}

console.log(`Expanded ${changed} major article pages.`);
