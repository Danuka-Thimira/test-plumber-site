import { readFileSync, existsSync } from "node:fs";
import { join, dirname, normalize } from "node:path";
import { globSync } from "node:fs";

const files = globSync("**/*.html", { exclude: ["node_modules/**", ".shots/**", "skills/**"] }).filter(
  (file) => !/^(assets|src)[\\/]/.test(file)
);
let bad = 0;

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const base = dirname(file);
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href)) continue;
    const clean = href.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = clean.startsWith("/") ? join(process.cwd(), clean) : normalize(join(base, clean));
    const candidates = [target, join(target, "index.html")];
    if (!candidates.some((candidate) => existsSync(candidate))) {
      console.log(`${file}: broken ${href}`);
      bad++;
    }
  }
}

console.log(bad ? `${bad} broken link(s)` : "all internal links resolve");
