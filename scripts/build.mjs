import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");

const COPY_DIRS = [
  "css",
  "js",
  "images",
  "recommend",
  "ranking",
  "compare",
  "review",
  "airport",
  "guides",
  "blog",
  "glossary",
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
  "9f4c8a2e7b1d4056a3c9e8d2b6f1047a.txt"
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of COPY_FILES) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
  }
}

for (const dir of COPY_DIRS) {
  const srcDir = path.join(root, dir);
  if (fs.existsSync(srcDir)) {
    fs.cpSync(srcDir, path.join(distDir, dir), { recursive: true });
  }
}

console.log("Static site copied cleanly to dist/");
