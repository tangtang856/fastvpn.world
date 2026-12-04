import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://fastvpn.world";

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

function expectedCanonical(rel: string): string | null {
  if (rel === "404.html") return null;
  if (rel === "index.html") return `${DOMAIN}/`;
  if (rel.endsWith("/index.html")) return `${DOMAIN}/${rel.slice(0, -"index.html".length)}`;
  return `${DOMAIN}/${rel}`;
}

const files = walkHtml(ROOT);
const titles = new Map<string, string[]>();
const errors: string[] = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf-8");

  // 1. Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] Missing <title>`);
  } else {
    const t = titleMatch[1].trim();
    titles.set(t, [...(titles.get(t) ?? []), rel]);
  }

  // 2. Meta description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[${rel}] Missing meta description`);
  }

  // 3. H1 count
  const h1Matches = html.match(/<h1(\s|>)/gi) ?? [];
  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] Expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // 4. Robots meta
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  if (!robotsMatch) {
    errors.push(`[${rel}] Missing robots meta tag`);
  } else if (rel === "404.html" && robotsMatch[1] !== "noindex, nofollow") {
    errors.push(`[${rel}] 404.html must use noindex, nofollow`);
  } else if (rel === "search/index.html" && robotsMatch[1] !== "noindex, follow") {
    errors.push(`[${rel}] search/index.html must use noindex, follow`);
  } else if (rel !== "404.html" && rel !== "search/index.html" && robotsMatch[1] !== "index, follow") {
    errors.push(`[${rel}] Public page must use index, follow (got ${robotsMatch[1]})`);
  }

  // 5. Canonical
  const expCanon = expectedCanonical(rel);
  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (expCanon) {
    if (!canonMatch) {
      errors.push(`[${rel}] Missing canonical link`);
    } else if (canonMatch[1] !== expCanon) {
      errors.push(`[${rel}] Canonical mismatch: expected ${expCanon}, got ${canonMatch[1]}`);
    }
  }

  // 6. Unreplaced template vars or localhost/test domains
  if (/\{\{[^}]+\}\}/.test(html)) {
    errors.push(`[${rel}] Contains unreplaced {{...}} placeholder`);
  }
  if (/localhost|127\.0\.0\.1|example\.com/i.test(html.replace(/<code>[^<]*127\.0\.0\.1[^<]*<\/code>/gi, ""))) {
    errors.push(`[${rel}] Contains localhost/test domain reference`);
  }

  // 7. Strict relative paths for href/src (no leading "/")
  const attrRegex = /\b(?:href|src)=["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = attrRegex.exec(html)) !== null) {
    const val = m[1];
    if (val.startsWith("/")) {
      errors.push(`[${rel}] Root-absolute path forbidden: ${val}`);
    }
  }

  // 8. JSON-LD syntax check
  const ldRegex = /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  while ((m = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[${rel}] Invalid JSON-LD: ${String(e)}`);
    }
  }
}

for (const [title, list] of titles.entries()) {
  if (list.length > 1) {
    errors.push(`Duplicate <title> "${title}" found in: ${list.join(", ")}`);
  }
}

// 9. Sitemap check
const sitemapIdxPath = path.join(ROOT, "sitemap-index.xml");
const sitemapPath = path.join(ROOT, "sitemap.xml");
if (!fs.existsSync(sitemapIdxPath) || !fs.existsSync(sitemapPath)) {
  errors.push("Missing sitemap-index.xml or sitemap.xml");
} else {
  const smXml = fs.readFileSync(sitemapPath, "utf-8");
  const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  const indexableCanonicals = files
    .map((f) => path.relative(ROOT, f).replace(/\\/g, "/"))
    .filter((r) => r !== "404.html" && r !== "search/index.html")
    .map((r) => expectedCanonical(r)!);

  for (const loc of locs) {
    if (!loc.startsWith(`${DOMAIN}/`)) errors.push(`Invalid sitemap URL: ${loc}`);
    if (loc.includes("/search/") || loc.includes("404")) errors.push(`Excluded URL in sitemap: ${loc}`);
    if (!indexableCanonicals.includes(loc)) errors.push(`Sitemap URL has no matching page: ${loc}`);
  }
  for (const c of indexableCanonicals) {
    if (!locs.includes(c)) errors.push(`Indexable page missing from sitemap.xml: ${c}`);
  }
}

// 10. Robots.txt check
const robotsTxtPath = path.join(ROOT, "robots.txt");
if (!fs.existsSync(robotsTxtPath)) {
  errors.push("Missing robots.txt");
} else {
  const rb = fs.readFileSync(robotsTxtPath, "utf-8");
  if (!rb.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
    errors.push("robots.txt missing Sitemap declaration");
  }
}

console.log(`SEO Audit scanned ${files.length} HTML files.`);
if (errors.length > 0) {
  console.error("SEO Audit FAILED:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("SEO Audit PASSED (0 errors).");
