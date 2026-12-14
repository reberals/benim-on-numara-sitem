const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const files = fs.readdirSync(root).filter((name) => /-(history|politics|fun)\.html$/.test(name));
const pageTexts = new Map();

function stripTags(value) {
  return value.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ").trim();
}

for (const name of files) {
  const file = path.join(root, name);
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/<p(?: [^>]*)?>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(match[1]);
    if (text.length < 100) continue;
    pageTexts.set(text, (pageTexts.get(text) || 0) + 1);
  }
}

const repeated = new Set([...pageTexts].filter(([, count]) => count >= 3).map(([text]) => text));
let removed = 0;
let changed = 0;

for (const name of files) {
  const file = path.join(root, name);
  let html = fs.readFileSync(file, "utf8");
  const next = html.replace(/<p(?: [^>]*)?>([\s\S]*?)<\/p>/gi, (full, inner) => {
    const text = stripTags(inner);
    if (repeated.has(text)) {
      removed++;
      return "";
    }
    return full;
  });
  if (next !== html) {
    fs.writeFileSync(file, next, "utf8");
    changed++;
  }
}

console.log(`Removed ${removed} repeated paragraph instances from ${changed} country pages.`);
