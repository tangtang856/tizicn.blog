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

function relToCanonical(relPath: string): string {
  const norm = relPath.replace(/\\/g, "/");
  if (norm === "index.html") return "https://tizicn.blog/";
  if (norm.endsWith("/index.html")) return `https://tizicn.blog/${norm.slice(0, -10)}`;
  return `https://tizicn.blog/${norm}`;
}

function run() {
  if (!fs.existsSync(distDir)) {
    console.error("FAIL: dist/ does not exist. Run npm run build first.");
    process.exit(1);
  }

  const files = collectHtmlFiles(distDir);
  const errors: string[] = [];
  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const canonicals = new Set<string>();
  const indexableCanonicals: string[] = [];

  for (const file of files) {
    const rel = path.relative(distDir, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");
    const is404 = rel === "404.html";

    // Title
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[${rel}] Missing <title>`);
    } else {
      const t = titleMatch[1].trim();
      titles.set(t, [...(titles.get(t) || []), rel]);
    }

    // Meta description
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`[${rel}] Missing meta description`);
    } else {
      const d = descMatch[1].trim();
      descriptions.set(d, [...(descriptions.get(d) || []), rel]);
    }

    // H1 count
    const h1Matches = html.match(/<h1(\s[^>]*)?>[\s\S]*?<\/h1>/gi) || [];
    if (h1Matches.length !== 1) {
      errors.push(`[${rel}] Expected exactly 1 <h1>, found ${h1Matches.length}`);
    }

    // Robots
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robotsMatch) {
      errors.push(`[${rel}] Missing robots meta tag`);
    } else if (is404 && !robotsMatch[1].includes("noindex")) {
      errors.push(`[${rel}] 404 page must include noindex`);
    } else if (!is404 && robotsMatch[1].includes("noindex")) {
      errors.push(`[${rel}] Unexpected noindex on public page`);
    }

    // Canonical
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!is404) {
      const expectedCanon = relToCanonical(rel);
      if (!canonMatch) {
        errors.push(`[${rel}] Missing canonical link`);
      } else if (canonMatch[1] !== expectedCanon) {
        errors.push(`[${rel}] Canonical mismatch: got "${canonMatch[1]}", expected "${expectedCanon}"`);
      } else {
        canonicals.add(canonMatch[1]);
        indexableCanonicals.push(canonMatch[1]);
      }
    }

    // Unreplaced template vars or localhost leaks
    if (/\{\{[^}]+\}\}/.test(html)) {
      errors.push(`[${rel}] Found unreplaced {{...}} placeholder`);
    }
    if (/https?:\/\/localhost/i.test(html) || /\b(href|src|content)="[^"]*127\.0\.0\.1/i.test(html)) {
      errors.push(`[${rel}] Found localhost or 127.0.0.1 URL leak in markup/metadata`);
    }

    // JSON-LD validation
    const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    let ldMatch: RegExpExecArray | null;
    while ((ldMatch = ldRegex.exec(html)) !== null) {
      try {
        JSON.parse(ldMatch[1]);
      } catch (e) {
        errors.push(`[${rel}] Invalid JSON-LD: ${(e as Error).message}`);
      }
    }
  }

  for (const [title, list] of titles.entries()) {
    if (list.length > 1) {
      errors.push(`Duplicate <title> "${title}" in: ${list.join(", ")}`);
    }
  }

  // Sitemap & Robots check
  const robotsPath = path.join(distDir, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    errors.push("Missing dist/robots.txt");
  } else {
    const robotsTxt = fs.readFileSync(robotsPath, "utf8");
    if (!robotsTxt.includes("Sitemap: https://tizicn.blog/sitemap-index.xml")) {
      errors.push("robots.txt missing Sitemap declaration");
    }
    if (/Disallow:\s*\/(css|js|images)/i.test(robotsTxt)) {
      errors.push("robots.txt disallows static assets");
    }
  }

  const sitemapIndexPath = path.join(distDir, "sitemap-index.xml");
  const sitemapPath = path.join(distDir, "sitemap.xml");
  if (!fs.existsSync(sitemapIndexPath) || !fs.existsSync(sitemapPath)) {
    errors.push("Missing sitemap-index.xml or sitemap.xml");
  } else {
    const smXml = fs.readFileSync(sitemapPath, "utf8");
    const locs = Array.from(smXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
    const locSet = new Set(locs);
    if (locs.length !== locSet.size) {
      errors.push("Duplicate <loc> URLs found in sitemap.xml");
    }
    if (locs.some((u) => u.includes("404"))) {
      errors.push("404 URL must not be present in sitemap.xml");
    }
    for (const c of indexableCanonicals) {
      if (!locSet.has(c)) {
        errors.push(`Indexable page missing from sitemap.xml: ${c}`);
      }
    }
    for (const l of locSet) {
      if (!canonicals.has(l)) {
        errors.push(`Sitemap URL has no corresponding built HTML page: ${l}`);
      }
    }
  }

  console.log(`SEO Audit scanned ${files.length} HTML files (${indexableCanonicals.length} indexable).`);
  if (errors.length > 0) {
    console.error("SEO Audit FAILED:\n - " + errors.join("\n - "));
    process.exit(1);
  }
  console.log("SEO Audit PASSED (0 errors).");
}

run();
