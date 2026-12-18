import fs from "node:fs";
import { URL } from "node:url";

const ROOT = new URL(".", import.meta.url).pathname;
const DATA_PATH = "resources.json";
const OUT_PATH = "index.html";

const AFFILIATE_HINTS = [
  "ref=",
  "referral",
  "affiliate",
  "utm_source=",
  "partner=",
  "shareasale",
  "impact.com",
  "awin.com",
  "cj.com",
  "rakuten"
];

const REQUIRED_FIELDS = [
  "id",
  "name",
  "category",
  "description",
  "cost",
  "license",
  "url",
  "platforms",
  "best_for",
  "steps"
];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadData() {
  const raw = fs.readFileSync(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

function validate(data) {
  const errors = [];
  const seenIds = new Set();
  const categories = new Set(data.categories || []);

  for (const res of data.resources) {
    for (const field of REQUIRED_FIELDS) {
      if (res[field] === undefined || res[field] === null || res[field] === "") {
        errors.push(`${res.id || "unknown"}: missing required field "${field}"`);
      }
    }

    if (res.id) {
      if (seenIds.has(res.id)) errors.push(`duplicate resource id: ${res.id}`);
      seenIds.add(res.id);
    }

    if (res.category && !categories.has(res.category)) {
      errors.push(`${res.id}: unknown category "${res.category}"`);
    }

    if (res.url) {
      try {
        const url = new URL(res.url);
        if (url.protocol !== "https:") {
          errors.push(`${res.id}: url must be https: ${res.url}`);
        }
        const haystack = (res.url + " " + (res.source || "")).toLowerCase();
        for (const hint of AFFILIATE_HINTS) {
          if (haystack.includes(hint.toLowerCase())) {
            errors.push(`${res.id}: affiliate-style link detected: ${res.url}`);
          }
        }
      } catch (_err) {
        errors.push(`${res.id}: invalid url: ${res.url}`);
      }
    }

    if (res.source) {
      try {
        new URL(res.source);
      } catch (_err) {
        errors.push(`${res.id}: invalid source url: ${res.source}`);
      }
    }

    if (!Array.isArray(res.steps) || res.steps.length === 0) {
      errors.push(`${res.id}: must have at least one usage step`);
    }
  }

  return errors;
}

function renderCard(res) {
  const sourceHtml = res.source
    ? `<p class="source"><a href="${escapeHtml(res.source)}">View source</a></p>`
    : "";
  const stepsHtml = res.steps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");
  return `
<article class="resource">
  <h3>${escapeHtml(res.name)} <span class="cost">(${escapeHtml(res.cost)})</span></h3>
  <p class="category">${escapeHtml(res.category)}</p>
  <p>${escapeHtml(res.description)}</p>
  ${stepsHtml ? `<ol class="steps">${stepsHtml}</ol>` : ""}
  <p class="license">License: ${escapeHtml(res.license)}</p>
  <p class="platforms">Platforms: ${escapeHtml(res.platforms.join(", "))}</p>
  <p class="link"><a href="${escapeHtml(res.url)}">${escapeHtml(res.name)} website</a></p>
  ${sourceHtml}
</article>
`;
}

function renderHtml(data) {
  const byCategory = {};
  for (const cat of data.categories) byCategory[cat] = [];
  for (const res of data.resources) {
    byCategory[res.category].push(res);
  }

  const categorySections = Object.entries(byCategory)
    .map(
      ([cat, items]) => `
<section>
  <h2>${escapeHtml(cat)} (${items.length})</h2>
  ${items.map(renderCard).join("")}
</section>
`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(data.name)}</title>
<style>
  :root { --ink: #1f2937; --muted: #4b5563; --line: #e5e7eb; --bg: #ffffff; --accent: #0d6efd; }
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: var(--ink); background: var(--bg); margin: 0; padding: 0; }
  header { background: #f3f4f6; border-bottom: 1px solid var(--line); padding: 24px; }
  header h1 { margin: 0; font-size: 1.5rem; }
  header p { margin: 6px 0 0; color: var(--muted); font-size: 0.95rem; }
  main { max-width: 860px; margin: 0 auto; padding: 32px 24px; }
  h2 { font-size: 1.25rem; border-bottom: 2px solid var(--line); padding-bottom: 6px; margin-top: 32px; }
  h3 { font-size: 1.1rem; margin: 16px 0 4px; }
  h3 .cost { font-weight: normal; font-size: 0.85rem; color: var(--muted); }
  p { margin: 8px 0; }
  .resource { border: 1px solid var(--line); border-radius: 8px; padding: 16px; margin: 16px 0; background: #fafafa; }
  .category { font-weight: bold; color: var(--accent); font-size: 0.9rem; }
  .license, .platforms { font-size: 0.85rem; color: var(--muted); margin: 4px 0; }
  .link a { color: var(--accent); text-decoration: none; }
  .link a:hover { text-decoration: underline; }
  .source a { color: var(--muted); text-decoration: underline; font-size: 0.85rem; }
  ol.steps { padding-left: 20px; margin: 8px 0; }
  ol.steps li { margin: 4px 0; }
  footer { margin-top: 48px; padding: 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: 0.9rem; }
  a { color: var(--accent); }
</style>
</head>
<body>
<header>
  <h1>${escapeHtml(data.name)}</h1>
  <p>${escapeHtml(data.description)}</p>
</header>
<main>
  ${categorySections}
  <footer>
    <p>Curated by ${escapeHtml(data.credit)}. No affiliate links. Open licenses only.</p>
    <p>Generated with <code>node build.js</code>. Run <code>npm test</code> to verify the data.</p>
  </footer>
</main>
</body>
</html>
`;
}

function main() {
  const data = loadData();
  const errors = validate(data);
  if (errors.length > 0) {
    console.error("Validation failed:");
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  fs.writeFileSync(OUT_PATH, renderHtml(data), "utf8");
  console.log(`Built ${OUT_PATH} with ${data.resources.length} resources across ${data.categories.length} categories.`);
}

main();
