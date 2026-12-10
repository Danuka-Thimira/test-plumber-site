import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

/*
  Build the upload folder: dist/ holds only the built pages and the files they
  load. The source folders (src, scripts, skills), the screenshots (.shots), the
  gate state (.taste-skill) and node_modules stay out of it.

  Run after every build:
    node scripts/build.mjs
    node scripts/pack.mjs
*/

const root = process.cwd();
// Optional output folder, e.g. `node scripts/pack.mjs public`. Defaults to dist/.
const outDir = process.argv[2] || "dist";
const dist = join(root, outDir);

const pages = ["index.html", "404.html", "sitemap.xml", "robots.txt"];
const routes = ["about", "contact", "credits", "privacy", "services", "terms", "thank-you"];

const assets = [
  "assets/favicon.svg",
  "assets/site.css",
  "assets/site.js",
  "assets/system.css",
  "assets/system.js",
  "assets/backgrounds/backgrounds.css",
  "assets/icons/icon.css",
  "assets/layout/layout.css",
  "assets/layout/layout.js",
  "assets/motion/motion.css",
  "assets/motion/motion.js",
  "assets/ui/cards.css",
  "assets/ui/ui.js",
  "assets/img"
];

for (const file of [...pages, ...routes, ...assets]) {
  if (!existsSync(join(root, file))) {
    console.error(`pack: missing ${file} — run node scripts/build.mjs first`);
    process.exit(1);
  }
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const file of pages) cpSync(join(root, file), join(dist, file));
for (const dir of routes) cpSync(join(root, dir), join(dist, dir), { recursive: true });
for (const file of assets) cpSync(join(root, file), join(dist, file), { recursive: true });

console.log(`Packed ${outDir}/ with ${pages.length} root files, ${routes.length} route folders, and ${assets.length} asset entries.`);
console.log(`Upload the contents of ${outDir}/ — not the project root.`);
