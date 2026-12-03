import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = process.cwd();
const configPath = path.join(root, "indexnow.config.json");
const logPath = path.join(root, "docs", "indexnow-log.json");

function loadConfig() {
  const raw = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const key = process.env.INDEXNOW_KEY || raw.key;
  const host = process.env.INDEXNOW_HOST || raw.host;
  return {
    host,
    endpoint: raw.endpoint || "https://api.indexnow.org/indexnow",
    key,
    keyLocation: `https://${host}/${key}.txt`,
    maxRetries: raw.maxRetries || 3
  };
}

function htmlFileToUrl(relFile, host) {
  const normalized = relFile.replace(/\\/g, "/");
  if (normalized === "404.html" || !normalized.endsWith(".html")) return null;
  if (normalized === "index.html") return `https://${host}/`;
  if (normalized.endsWith("/index.html")) {
    return `https://${host}/${normalized.slice(0, -10)}`;
  }
  return `https://${host}/${normalized}`;
}

function getChangedUrls(host) {
  try {
    const out = execSync("git diff --name-only HEAD~1 HEAD", { encoding: "utf8" });
    return out
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((f) => htmlFileToUrl(f, host))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function verifyLocalKeyFile(cfg) {
  const keyFile = path.join(root, `${cfg.key}.txt`);
  if (!fs.existsSync(keyFile)) {
    throw new Error(`Missing IndexNow key verification file: ${keyFile}`);
  }
  const content = fs.readFileSync(keyFile, "utf8").trim();
  if (content !== cfg.key) {
    throw new Error(`Key file mismatch: expected "${cfg.key}", got "${content}"`);
  }
  return true;
}

async function submitWithRetry(cfg, urlList, dryRun) {
  const payload = {
    host: cfg.host,
    key: cfg.key,
    keyLocation: cfg.keyLocation,
    urlList
  };

  if (dryRun) {
    return {
      status: "DRY_RUN",
      statusCode: null,
      note: "Dry run only; no network request sent.",
      payload
    };
  }

  let attempt = 0;
  while (attempt < cfg.maxRetries) {
    attempt += 1;
    try {
      const res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const bodyText = await res.text();
      if (res.ok || res.status === 202) {
        return {
          status: "ACCEPTED",
          statusCode: res.status,
          attempt,
          responseBody: bodyText,
          note: "IndexNow accepted URLs (HTTP 200/202). Note: acceptance does NOT guarantee Bing indexing."
        };
      }
      if ((res.status === 429 || res.status >= 500) && attempt < cfg.maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt - 1)));
        continue;
      }
      return {
        status: "ERROR",
        statusCode: res.status,
        attempt,
        responseBody: bodyText
      };
    } catch (err) {
      if (attempt >= cfg.maxRetries) {
        return { status: "NETWORK_ERROR", attempt, error: String(err) };
      }
      await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt - 1)));
    }
  }
}

function appendLog(entry) {
  let history = [];
  if (fs.existsSync(logPath)) {
    try {
      history = JSON.parse(fs.readFileSync(logPath, "utf8"));
    } catch {
      history = [];
    }
  }
  history.push(entry);
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  fs.writeFileSync(logPath, JSON.stringify(history, null, 2));
}

async function main() {
  const args = process.argv.slice(2);
  const cfg = loadConfig();
  verifyLocalKeyFile(cfg);

  const dryRun = args.includes("--dry-run");
  let urls = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--url" && args[i + 1]) {
      urls.push(args[i + 1]);
      i++;
    } else if (args[i] === "--urls" && args[i + 1]) {
      urls.push(...args[i + 1].split(",").map((s) => s.trim()).filter(Boolean));
      i++;
    } else if (args[i] === "--changed") {
      urls.push(...getChangedUrls(cfg.host));
    }
  }

  urls = Array.from(new Set(urls)).filter((u) => u.startsWith(`https://${cfg.host}/`));

  if (args.includes("--verify-only")) {
    console.log(`IndexNow key verified locally: ${cfg.keyLocation}`);
    return;
  }

  if (urls.length === 0) {
    console.log(
      [
        "IndexNow usage (never submits all URLs blindly):",
        "  npm run indexnow -- --url https://tizicn.blog/review/flowercloud/",
        "  npm run indexnow -- --urls https://tizicn.blog/,https://tizicn.blog/ranking/value/",
        "  npm run indexnow -- --changed",
        "  npm run indexnow -- --verify-only",
        "  Add --dry-run to test payload without network submission."
      ].join("\n")
    );
    return;
  }

  const result = await submitWithRetry(cfg, urls, dryRun);
  const record = {
    timestamp: new Date().toISOString(),
    host: cfg.host,
    submittedCount: urls.length,
    urls,
    result
  };
  appendLog(record);
  console.log(JSON.stringify(record, null, 2));
}

main().catch((err) => {
  console.error("IndexNow failed:", err.message);
  process.exit(1);
});
