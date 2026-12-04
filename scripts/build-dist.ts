import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const COPY_DIRS = [
  "css",
  "js",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "search",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

const COPY_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap-index.xml",
  "sitemap.xml",
  "f7c3a91e4b8d2069c5e17a34f82b9d10.txt"
];

function copyDirRecursive(src: string, dest: string): number {
  let count = 0;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyDirRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
      count++;
    }
  }
  return count;
}

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

let totalFiles = 0;
for (const file of COPY_FILES) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required root asset: ${file}`);
  }
  fs.copyFileSync(src, path.join(DIST, file));
  totalFiles++;
}

for (const dir of COPY_DIRS) {
  const src = path.join(ROOT, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required directory: ${dir}`);
  }
  totalFiles += copyDirRecursive(src, path.join(DIST, dir));
}

console.log(`Static production build complete: copied ${totalFiles} files into dist/`);
