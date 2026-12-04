import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

interface IndexNowConfig {
  host: string;
  key: string;
  keyLocation: string;
  endpoint: string;
}

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "indexnow.config.json");
const STATE_PATH = path.join(ROOT, ".indexnow-state.json");
const LOG_PATH = path.join(ROOT, "docs", "indexnow-log.md");

function loadConfig(): IndexNowConfig {
  const raw = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf-8")) as IndexNowConfig;
  const envKey = process.env.INDEXNOW_KEY?.trim();
  if (envKey) {
    return {
      ...raw,
      key: envKey,
      keyLocation: `https://${raw.host}/${envKey}.txt`
    };
  }
  return raw;
}

function verifyKeyFile(cfg: IndexNowConfig): void {
  const keyFile = path.join(ROOT, `${cfg.key}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`Key verification failed: missing ${keyFile}`);
  }
  const content = fs.readFileSync(keyFile, "utf-8").trim();
  if (content !== cfg.key) {
    throw new Error(`Key verification failed: ${keyFile} content mismatch`);
  }
}

function walkHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git", "scripts", "docs", "src"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function fileToCanonicalUrl(filePath: string, host: string): string | null {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  if (rel === "404.html" || rel.startsWith("search/")) return null;
  if (rel === "index.html") return `https://${host}/`;
  if (rel.endsWith("/index.html")) {
    return `https://${host}/${rel.slice(0, -"index.html".length)}`;
  }
  return `https://${host}/${rel}`;
}

function hashFile(filePath: string): string {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function detectChangedUrls(host: string): { urls: string[]; nextState: Record<string, string> } {
  const prevState: Record<string, string> = fs.existsSync(STATE_PATH)
    ? JSON.parse(fs.readFileSync(STATE_PATH, "utf-8"))
    : {};
  const nextState: Record<string, string> = {};
  const changedUrls: string[] = [];

  for (const file of walkHtmlFiles(ROOT)) {
    const url = fileToCanonicalUrl(file, host);
    if (!url) continue;
    const digest = hashFile(file);
    nextState[url] = digest;
    if (prevState[url] !== digest) {
      changedUrls.push(url);
    }
  }
  return { urls: changedUrls, nextState };
}

function appendLog(line: string): void {
  const header = "# IndexNow 提交日志\n\n> 注意：IndexNow 返回 HTTP 200/202 仅代表请求已被接收，不代表 Bing 已完成抓取或收录。\n\n";
  if (!fs.existsSync(LOG_PATH)) {
    fs.writeFileSync(LOG_PATH, header, "utf-8");
  }
  fs.appendFileSync(LOG_PATH, `${line}\n`, "utf-8");
}

async function submitWithRetry(cfg: IndexNowConfig, urlList: string[], maxRetries = 3): Promise<void> {
  const payload = {
    host: cfg.host,
    key: cfg.key,
    keyLocation: cfg.keyLocation,
    urlList
  };

  let lastErr: unknown;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      const stamp = new Date().toISOString();
      appendLog(`- [${stamp}] Attempt ${attempt}: HTTP ${res.status} (${urlList.length} URLs) ${text ? `- ${text}` : ""}`);
      if (res.ok || res.status === 202) {
        console.log(`IndexNow accepted (${res.status}) for ${urlList.length} URL(s). Note: acceptance does not guarantee immediate Bing indexing.`);
        return;
      }
      lastErr = new Error(`HTTP ${res.status}: ${text}`);
    } catch (err) {
      lastErr = err;
      appendLog(`- [${new Date().toISOString()}] Attempt ${attempt} error: ${String(err)}`);
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }
  throw lastErr;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const cfg = loadConfig();
  verifyKeyFile(cfg);

  if (args.includes("--verify-only")) {
    console.log(`Key file verified: ${cfg.key}.txt -> ${cfg.keyLocation}`);
    return;
  }

  const dryRun = args.includes("--dry-run");
  const singleIdx = args.indexOf("--url");
  const batchIdx = args.indexOf("--urls");
  const changedMode = args.includes("--changed");

  let targetUrls: string[] = [];
  let pendingState: Record<string, string> | null = null;

  if (singleIdx !== -1 && args[singleIdx + 1]) {
    targetUrls = [args[singleIdx + 1]];
  } else if (batchIdx !== -1 && args[batchIdx + 1]) {
    targetUrls = args[batchIdx + 1].split(",").map((s: string) => s.trim()).filter(Boolean);
  } else if (changedMode) {
    const res = detectChangedUrls(cfg.host);
    targetUrls = res.urls;
    pendingState = res.nextState;
  } else {
    console.log("Usage:");
    console.log("  npm run indexnow -- --verify-only");
    console.log("  npm run indexnow -- --url https://fastvpn.world/");
    console.log("  npm run indexnow -- --urls https://fastvpn.world/,https://fastvpn.world/compare/");
    console.log("  npm run indexnow -- --changed [--dry-run]");
    console.log("\nSafety rule: Blindly submitting all URLs on every build is disabled.");
    return;
  }

  if (targetUrls.length === 0) {
    console.log("No new or updated URLs detected; skipping IndexNow submission.");
    return;
  }

  for (const u of targetUrls) {
    if (!u.startsWith(`https://${cfg.host}/`)) {
      throw new Error(`Invalid URL host for IndexNow: ${u}`);
    }
  }

  if (dryRun) {
    console.log(`[dry-run] Would submit ${targetUrls.length} URL(s):`);
    targetUrls.forEach((u) => console.log(`  - ${u}`));
    return;
  }

  await submitWithRetry(cfg, targetUrls);
  if (pendingState) {
    fs.writeFileSync(STATE_PATH, JSON.stringify(pendingState, null, 2), "utf-8");
  }
}

main().catch((err) => {
  console.error("IndexNow failed:", err);
  process.exit(1);
});
