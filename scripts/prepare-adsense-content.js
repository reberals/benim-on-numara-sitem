const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const utf8 = "utf8";
const updated = "December 14, 2026";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[char]);
}

const dataContext = { window: {} };
vm.createContext(dataContext);
vm.runInContext(fs.readFileSync(path.join(root, "data.js"), utf8), dataContext);
const destinations = dataContext.window.DESTINATIONS || [];

function ensureByline(html, name) {
  const byline = `<p class="editorial-byline"><span>By the World's Most Beautiful Places editorial team</span><time datetime="2026-12-14">Updated ${updated}</time></p>`;
  if (html.includes("class=\"editorial-byline\"")) return html;
  const h1 = html.match(/<h1(?: [^>]*)?>[\s\S]*?<\/h1>/i);
  if (!h1) return html;
  return html.replace(h1[0], h1[0] + "\n" + byline);
}

function ensureJsonLd(html, type, name, description) {
  if (html.includes('"@type":"Organization"') && html.includes('"@type":"Article"')) return html;
  const json = {
    "@context": "https://schema.org",
    "@type": type,
    "headline": name,
    "description": description,
    "dateModified": "2026-12-14",
    "publisher": {
      "@type": "Organization",
      "name": "World's Most Beautiful Places",
      "url": "https://riberseyahaticin.com/"
    }
  };
  const block = `<script type="application/ld+json">${JSON.stringify(json)}</script>`;
  return html.replace("</head>", block + "\n</head>");
}

let destinationCount = 0;
for (const destination of destinations) {
  const file = path.join(root, `${destination.id}.html`);
  if (!fs.existsSync(file)) continue;

  let html = fs.readFileSync(file, utf8);
  html = ensureByline(html, destination.name);

  const description = destination.summary || `A practical guide to ${destination.name}.`;
  html = ensureJsonLd(html, "Article", `${destination.name} travel guide`, description);

  if (!html.includes('class="adsense-editorial-depth"')) {
    const highlights = (destination.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const bestText = destination.bestText || "Check the season and local conditions before booking.";
    const currency = destination.currency || "Local currency";
    const language = destination.language || "Local language";
    const flight = destination.flight || "Check current flight connections";

    const storyParagraphs = String(destination.story || "")
      .split(/\n\s*\n/)
      .map((paragraph) => escapeHtml(paragraph.trim()))
      .filter(Boolean);
    const storyBlock = storyParagraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");

    const section = `
<section class="adsense-editorial-depth" aria-label="Detailed planning guide">
  <p class="eyebrow">Updated destination guide</p>
  <h2>Planning ${escapeHtml(destination.name)} with context</h2>
  <div class="editorial-depth-grid">
    <article>
      <h3>Where you are going</h3>
      <p>${escapeHtml(destination.summary || description)}</p>
      ${storyBlock}
    </article>
    <article>
      <h3>What to prioritize</h3>
      <ul>${highlights}</ul>
      <p><strong>Best visiting window:</strong> ${escapeHtml(bestText)}.</p>
      <p><strong>Practical note:</strong> ${escapeHtml(destination.tip || "Confirm current access, weather and opening arrangements before departure.")}</p>
    </article>
  </div>
  <h3>Travel logistics and local basics</h3>
  <p>Use ${escapeHtml(destination.place)} as the starting point for route planning. Typical local planning details include <strong>${escapeHtml(currency)}</strong>, <strong>${escapeHtml(language)}</strong>, and <strong>${escapeHtml(flight)}</strong>. These details can change: compare official transport, immigration and accommodation information shortly before booking.</p>
  <h3>Build a realistic route</h3>
  <p>Group nearby attractions instead of trying to cover every highlight in one day. Allow transfer time for road, rail or airport links, reserve popular tickets when necessary and keep one flexible block for weather or maintenance. A shorter, carefully planned itinerary usually gives more value than a crowded route.</p>
  <h3>Respect the place and local communities</h3>
  <p>Historic streets, villages and natural landscapes are everyday homes as well as visitor sights. Dress appropriately for religious or protected places, ask before photographing people, keep to marked paths and use licensed guides or operators where they are required. Carry waste out, avoid wildlife disturbance and support locally owned services.</p>
  <h3>Before you leave</h3>
  <p>Check entry rules, passport validity, insurance, weather alerts, public transport schedules and opening times with the responsible authority. Prices and access can change after this page is published, so treat this guide as a planning starting point rather than an official notice.</p>
</section>
`;
    const marker = /<h2 id="similar-destinations">/i;
    if (marker.test(html)) html = html.replace(marker, section + "\n<h2 id=\"similar-destinations\">");
    else html = html.replace("</main>", section + "\n</main>");
  }

  fs.writeFileSync(file, html, utf8);
  destinationCount++;
}

function addBylineAndJsonLd(file, name, description) {
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, utf8);
  html = ensureByline(html, name);
  html = ensureJsonLd(html, "Article", name, description);
  fs.writeFileSync(file, html, utf8);
}

const articleDir = root;
for (const file of fs.readdirSync(articleDir).filter((name) => name.endsWith(".html"))) {
  if (/[/-]?(history|politics|fun)\.html$/.test(file)) continue;
  const full = path.join(articleDir, file);
  let html = fs.readFileSync(full, utf8);
  html = ensureByline(html, file);
  const h1 = html.match(/<h1(?: [^>]*)?>([\s\S]*?)<\/h1>/i);
  const title = h1 ? h1[1].replace(/<[^>]+>/g, "").trim() : file;
  const descriptionMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  const description = descriptionMatch ? descriptionMatch[1] : `${title} article`;
  if (!/thank-you|tesekkurler|404/i.test(file)) {
    html = ensureJsonLd(html, "Article", title, description);
  }
  if (!/<meta[^>]+name=["']robots["']/i.test(html) && /thank-you|tesekkurler|404/i.test(file)) {
    html = html.replace("<head>", "<head>\n<meta name=\"robots\" content=\"noindex, follow\">");
  }
  fs.writeFileSync(full, html, utf8);
}

for (const file of fs.readdirSync(root).filter((name) => /-(history|politics|fun)\.html$/.test(name))) {
  const full = path.join(root, file);
  let html = fs.readFileSync(full, utf8);
  html = ensureByline(html, file);
  const h1 = html.match(/<h1(?: [^>]*)?>([\s\S]*?)<\/h1>/i);
  const title = h1 ? h1[1].replace(/<[^>]+>/g, "").trim() : file;
  const descriptionMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  const description = descriptionMatch ? descriptionMatch[1] : `${title} guide`;
  html = ensureJsonLd(html, "Article", title, description);
  fs.writeFileSync(full, html, utf8);
}

console.log(`Prepared ${destinationCount} destination pages and editorial metadata.`);
