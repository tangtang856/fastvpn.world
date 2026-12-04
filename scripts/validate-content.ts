import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { AIRPORTS } from "../src/data/airports.js";

const ROOT = process.cwd();
const errors: string[] = [];

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git", "scripts", "docs", "src"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

// 1. Validate airport database consistency
if (AIRPORTS.length < 14) {
  errors.push(`Expected at least 14 airports in src/data/airports.ts, found ${AIRPORTS.length}`);
}

const jsDataPath = path.join(ROOT, "js", "airports-data.js");
const jsDataRaw = fs.readFileSync(jsDataPath, "utf-8");

for (const airport of AIRPORTS) {
  if (!airport.name || !airport.slug || !airport.lastVerified || !airport.sources.length) {
    errors.push(`Airport ${airport.id} missing required metadata`);
  }
  if (!["tested", "official-data", "unverified"].includes(airport.testStatus)) {
    errors.push(`Airport ${airport.id} invalid testStatus`);
  }
  const airportPage = path.join(ROOT, "airport", airport.slug, "index.html");
  const reviewPage = path.join(ROOT, "review", airport.slug, "index.html");
  if (!fs.existsSync(airportPage)) errors.push(`Missing airport profile page: airport/${airport.slug}/index.html`);
  if (!fs.existsSync(reviewPage)) errors.push(`Missing review page: review/${airport.slug}/index.html`);
  if (!jsDataRaw.includes(`"slug": "${airport.slug}"`) && !jsDataRaw.includes(`slug: "${airport.slug}"`)) {
    errors.push(`js/airports-data.js missing airport slug: ${airport.slug}`);
  }
}

// 2. Validate HTML content quality & anti-duplication
const htmlFiles = walkHtml(ROOT);
const bodyHashes = new Map<string, string[]>();

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf-8");

  if (/lorem ipsum|\bTBD\b|\bTODO\b|\{\{[^}]+\}\}/i.test(html)) {
    errors.push(`[${rel}] Contains placeholder/unfinished content`);
  }

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainText = (mainMatch ? mainMatch[1] : html).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

  const minChars = rel === "404.html" || rel === "search/index.html" ? 50 : 150;
  if (mainText.length < minChars) {
    errors.push(`[${rel}] Page content too thin (${mainText.length} chars)`);
  }

  const h = crypto.createHash("sha256").update(mainText).digest("hex");
  bodyHashes.set(h, [...(bodyHashes.get(h) ?? []), rel]);
}

for (const [, dupes] of bodyHashes.entries()) {
  if (dupes.length > 1) {
    errors.push(`Duplicate page body content detected: ${dupes.join(", ")}`);
  }
}

// 3. Validate keyword map CSV
const kwCsvPath = path.join(ROOT, "docs", "keyword-map.csv");
if (!fs.existsSync(kwCsvPath)) {
  errors.push("Missing docs/keyword-map.csv");
} else {
  const lines = fs.readFileSync(kwCsvPath, "utf-8").trim().split(/\r?\n/);
  if (lines.length < 10) errors.push("docs/keyword-map.csv has too few entries");
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",");
    const targetUrl = cols[2]?.trim();
    if (!targetUrl || !targetUrl.startsWith("https://fastvpn.world/")) {
      errors.push(`keyword-map.csv line ${i + 1} invalid Target URL: ${targetUrl}`);
      continue;
    }
    const urlPath = targetUrl.replace("https://fastvpn.world/", "");
    const localFile = urlPath === "" ? path.join(ROOT, "index.html") : path.join(ROOT, urlPath, "index.html");
    if (!fs.existsSync(localFile)) {
      errors.push(`keyword-map.csv line ${i + 1} target page missing on disk: ${urlPath}`);
    }
  }
}

console.log(`Content Validation checked ${AIRPORTS.length} airports and ${htmlFiles.length} HTML pages.`);
if (errors.length > 0) {
  console.error("Content Validation FAILED:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("Content Validation PASSED (0 errors).");
