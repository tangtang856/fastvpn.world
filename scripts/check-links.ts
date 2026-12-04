import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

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

const files = walkHtml(ROOT);
const incomingLinks = new Map<string, number>();
for (const f of files) {
  incomingLinks.set(path.resolve(f), 0);
}

const htmlCache = new Map<string, string>();
for (const f of files) {
  htmlCache.set(path.resolve(f), fs.readFileSync(f, "utf-8"));
}

const errors: string[] = [];
let checkedRefs = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const dir = path.dirname(file);
  const html = htmlCache.get(path.resolve(file))!;

  const attrRegex = /\b(?:href|src)=["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = attrRegex.exec(html)) !== null) {
    const raw = m[1].trim();
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("javascript:") ||
      raw.startsWith("data:")
    ) {
      continue;
    }

    checkedRefs++;
    if (raw.startsWith("#")) {
      const id = raw.slice(1);
      if (id && !new RegExp(`id=["']${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`).test(html)) {
        errors.push(`[${rel}] Broken same-page anchor: ${raw}`);
      }
      continue;
    }

    const [targetRel, hash] = raw.split("#");
    const resolved = path.resolve(dir, targetRel);
    if (!fs.existsSync(resolved)) {
      errors.push(`[${rel}] Broken relative path: ${raw} -> ${path.relative(ROOT, resolved)}`);
      continue;
    }

    if (fs.statSync(resolved).isDirectory()) {
      errors.push(`[${rel}] Link points to directory instead of index.html (breaks file://): ${raw}`);
      continue;
    }

    if (resolved.endsWith(".html") && resolved !== path.resolve(file)) {
      incomingLinks.set(resolved, (incomingLinks.get(resolved) ?? 0) + 1);
    }

    if (hash) {
      const targetHtml = htmlCache.get(resolved) ?? fs.readFileSync(resolved, "utf-8");
      if (!new RegExp(`id=["']${hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`).test(targetHtml)) {
        errors.push(`[${rel}] Broken fragment #${hash} in ${targetRel}`);
      }
    }
  }
}

// Check orphan pages (excluding 404.html)
for (const [absPath, count] of incomingLinks.entries()) {
  const rel = path.relative(ROOT, absPath).replace(/\\/g, "/");
  if (rel === "404.html") continue;
  if (count === 0) {
    errors.push(`[Orphan] ${rel} has 0 incoming internal links`);
  }
}

console.log(`Link Check verified ${checkedRefs} internal href/src references across ${files.length} HTML files.`);
if (errors.length > 0) {
  console.error("Link Check FAILED:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("Link Check PASSED (0 broken links, 0 orphan pages).");
