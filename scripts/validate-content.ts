import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";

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

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function run() {
  const errors: string[] = [];

  // 1. Validate centralized airport database
  if (!Array.isArray(AIRPORTS) || AIRPORTS.length !== 14) {
    errors.push(`Expected 14 airports in src/data/airports.ts, got ${AIRPORTS.length}`);
  }

  const airportsJs = fs.readFileSync(path.join(distDir, "js", "airports-data.js"), "utf8");
  for (const a of AIRPORTS) {
    if (!a.id || !a.name || !a.slug || !a.description) {
      errors.push(`Airport missing required metadata: ${a.id}`);
    }
    if (a.testStatus === "tested") {
      errors.push(`Airport ${a.id} marks testStatus="tested" without verified speed-test logs`);
    }
    if (!a.plans || a.plans.length === 0) {
      errors.push(`Airport ${a.id} has no plans`);
    }
    if (!airportsJs.includes(`id: "${a.id}"`)) {
      errors.push(`js/airports-data.js missing airport id "${a.id}"`);
    }
    const reviewHtml = path.join(distDir, "review", a.slug, "index.html");
    const profileHtml = path.join(distDir, "airport", a.slug, "index.html");
    if (!fs.existsSync(reviewHtml)) {
      errors.push(`Missing review page for ${a.slug}`);
    } else {
      const rText = fs.readFileSync(reviewHtml, "utf8");
      if (!/<meta\s+name="keywords"\s+content="[^"]+"/i.test(rText)) {
        errors.push(`Review page for ${a.slug} missing <meta name="keywords"> TDK`);
      }
    }
    if (!fs.existsSync(profileHtml)) {
      errors.push(`Missing airport profile page for ${a.slug}`);
    } else {
      const pText = fs.readFileSync(profileHtml, "utf8");
      if (!/<meta\s+name="keywords"\s+content="[^"]+"/i.test(pText)) {
        errors.push(`Airport profile page for ${a.slug} missing <meta name="keywords"> TDK`);
      }
    }
  }

  // 2. Validate HTML content richness & anti-fabrication rules
  const files = collectHtmlFiles(distDir);
  const bodyHashes = new Map<string, string[]>();

  for (const file of files) {
    const rel = path.relative(distDir, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf8");
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const mainText = stripHtml(mainMatch ? mainMatch[0] : html);

    if (rel !== "404.html" && mainText.length < 220) {
      errors.push(`[${rel}] Content too thin (${mainText.length} chars)`);
    }

    bodyHashes.set(mainText, [...(bodyHashes.get(mainText) || []), rel]);

    if (/实测跑满|实测下载\s*\d+\s*Mbps|100%保证排名/i.test(mainText)) {
      errors.push(`[${rel}] Prohibited unverified speed-test or guarantee claim detected`);
    }
  }

  for (const [, list] of bodyHashes.entries()) {
    if (list.length > 1) {
      errors.push(`Duplicate page content detected across: ${list.join(", ")}`);
    }
  }

  // 3. Verify keyword map exists
  const kwMapPath = path.join(process.cwd(), "docs", "keyword-map.csv");
  if (!fs.existsSync(kwMapPath)) {
    errors.push("Missing docs/keyword-map.csv");
  }

  console.log(`Content Validation checked ${AIRPORTS.length} airports and ${files.length} HTML pages.`);
  if (errors.length > 0) {
    console.error("Content Validation FAILED:\n - " + errors.join("\n - "));
    process.exit(1);
  }
  console.log("Content Validation PASSED (0 errors).");
}

run();
