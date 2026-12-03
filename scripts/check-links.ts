import fs from "node:fs";
import path from "node:path";

const distDir = path.join(process.cwd(), "dist");

function collectHtmlFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, acc);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

function run() {
  if (!fs.existsSync(distDir)) {
    console.error("FAIL: dist/ does not exist.");
    process.exit(1);
  }

  const files = collectHtmlFiles(distDir);
  const errors: string[] = [];
  const incomingLinks = new Map<string, number>();

  for (const f of files) {
    const rel = path.relative(distDir, f).replace(/\\/g, "/");
    if (rel !== "404.html") incomingLinks.set(rel, 0);
  }

  for (const file of files) {
    const rel = path.relative(distDir, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");
    const dir = path.dirname(file);

    const attrRegex = /\b(href|src)="([^"]+)"/gi;
    let m: RegExpExecArray | null;
    while ((m = attrRegex.exec(html)) !== null) {
      const attr = m[1].toLowerCase();
      const target = m[2].trim();

      // Skip canonical/og/external/hash/mailto
      const tagSnippet = html.slice(Math.max(0, m.index - 40), m.index);
      if (tagSnippet.includes('rel="canonical"') || tagSnippet.includes("og:url")) continue;
      if (
        target.startsWith("http://") ||
        target.startsWith("https://") ||
        target.startsWith("mailto:") ||
        target.startsWith("#") ||
        target.startsWith("data:")
      ) {
        continue;
      }

      // Enforce strict relative paths (NO leading /)
      if (target.startsWith("/")) {
        errors.push(`[${rel}] Forbidden root-absolute path in ${attr}="${target}"`);
        continue;
      }

      const cleanTarget = target.split("#")[0].split("?")[0];
      if (!cleanTarget) continue;

      const resolved = path.resolve(dir, cleanTarget);
      if (!fs.existsSync(resolved)) {
        errors.push(`[${rel}] Broken relative ${attr}="${target}" -> ${path.relative(distDir, resolved)}`);
      } else if (attr === "href" && cleanTarget.endsWith(".html")) {
        const targetRel = path.relative(distDir, resolved).replace(/\\/g, "/");
        if (targetRel !== rel && incomingLinks.has(targetRel)) {
          incomingLinks.set(targetRel, (incomingLinks.get(targetRel) || 0) + 1);
        }
      }
    }
  }

  // Verify search-data.js and airports-data.js paths
  const searchJs = fs.readFileSync(path.join(distDir, "js", "search-data.js"), "utf8");
  for (const match of searchJs.matchAll(/url:\s*"([^"]+)"/g)) {
    const p = path.join(distDir, match[1]);
    if (!fs.existsSync(p)) {
      errors.push(`[js/search-data.js] Broken URL target: ${match[1]}`);
    }
  }

  const airportsJs = fs.readFileSync(path.join(distDir, "js", "airports-data.js"), "utf8");
  for (const match of airportsJs.matchAll(/(reviewPath|profilePath):\s*"([^"]+)"/g)) {
    const p = path.join(distDir, match[2]);
    if (!fs.existsSync(p)) {
      errors.push(`[js/airports-data.js] Broken target: ${match[2]}`);
    }
  }

  // Check orphan pages (except index.html)
  const orphans: string[] = [];
  for (const [rel, count] of incomingLinks.entries()) {
    if (rel !== "index.html" && count === 0) {
      orphans.push(rel);
    }
  }
  if (orphans.length > 0) {
    errors.push(`Orphan pages with 0 incoming links: ${orphans.join(", ")}`);
  }

  console.log(`Link Check scanned ${files.length} HTML files.`);
  if (errors.length > 0) {
    console.error("Link Check FAILED:\n - " + errors.join("\n - "));
    process.exit(1);
  }
  console.log("Link Check PASSED (0 broken links, 0 root-absolute paths, 0 orphans).");
}

run();
