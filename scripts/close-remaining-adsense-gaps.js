const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const utf8 = "utf8";
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "data.js"), utf8), context);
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

for (const destination of destinations) {
  const file = path.join(root, `${destination.id}.html`);
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, utf8);

  html = html.replace(/TÃ¼rkiye/g, "Türkiye")
    .replace(/TÃ\w*/g, "Türkiye")
    .replace(/TÃ¼rki̇ye/g, "Türkiye")
    .replace(/Â/g, "")
    .replace(/GÃ¶/g, "Gö")
    .replace(/Ã‡/g, "Ç")
    .replace(/Ã¶/g, "ö")
    .replace(/Ã¼/g, "ü")
    .replace(/ÃŸ/g, "ß")
    .replace(/â€²/g, "′")
    .replace(/â€”/g, "—")
    .replace(/â€“/g, "–")
    .replace(/â†’/g, "→")
    .replace(/ðŸ/g, "")
    .replace(/ğŸ/g, "");

  if (!html.includes('class="photo-license-note"')) {
    const credit = destination.credit || "https://commons.wikimedia.org/";
    const note = `
<aside class="photo-license-note" aria-label="Photo attribution">
  <strong>Photo attribution</strong>
  <span>The cover image is used through Wikimedia Commons. License, creator and reuse terms are available on the original file page.</span>
  <a href="${escapeHtml(credit)}" rel="noopener license" target="_blank">View original file and attribution terms</a>
</aside>`;
    html = html.replace(/(<p><small><a[^>]+>Photo source &amp; license<\/a><\/small><\/p>)/i, `$1${note}`);
  }

  html = html.replace(/<html lang="en"/i, '<html lang="en"');
  html = html.replace(/<html lang="tr"/i, '<html lang="tr"');
  fs.writeFileSync(file, html, utf8);
}

const publicHtml = fs.readdirSync(root).filter((name) => name.endsWith(".html"));
for (const name of publicHtml) {
  const file = path.join(root, name);
  let html = fs.readFileSync(file, utf8)
    .replace(/TÃ¼rkiye/g, "Türkiye")
    .replace(/TÃ\w*/g, "Türkiye")
    .replace(/Â/g, "")
    .replace(/â€”/g, "—")
    .replace(/â€“/g, "–")
    .replace(/â†’/g, "→")
    .replace(/â€²/g, "′")
    .replace(/ðŸ/g, "")
    .replace(/ğŸ/g, "");

  if (!html.includes('name="viewport"')) continue;
  html = html.replace(/<meta name="robots" content="[^"]*">\s*/i, "");
  if (/^(404|thank-you)\.html$/.test(name)) {
    html = html.replace("<head>", '<head>\n<meta name="robots" content="noindex, follow">');
  }
  fs.writeFileSync(file, html, utf8);
}

const indexFile = path.join(root, "index.html");
let indexHtml = fs.readFileSync(indexFile, utf8);
indexHtml = indexHtml
  .replace(/Konum Oyunu/g, "Location Game")
  .replace(/Ana sayfa/g, "Home")
  .replace(/Ülkeler/g, "Countries")
  .replace(/Makaleler/g, "Articles")
  .replace(/Hakkımızda/g, "About")
  .replace(/İletişim/g, "Contact")
  .replace(/Gizlilik/g, "Privacy")
  .replace(/TÃ¼rkiye/g, "Türkiye");
fs.writeFileSync(indexFile, indexHtml, utf8);

const gameFile = path.join(root, "konum-oyunu.html");
let gameHtml = fs.readFileSync(gameFile, utf8);
gameHtml = gameHtml
  .replace(/<html lang="en"/, '<html lang="tr"')
  .replace(/<title>[^<]*<\/title>/, "<title>Dünyada Neredeyim? — Konum Tahmin Oyunu</title>");
fs.writeFileSync(gameFile, gameHtml, utf8);

console.log("Cleaned encoding, public page metadata and language labels.");
