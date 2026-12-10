import { readFileSync } from "node:fs";

const files = [
  "index.html",
  "services/index.html",
  "services/leak-detection-repair/index.html",
  "about/index.html",
  "contact/index.html",
  "credits/index.html",
  "404.html"
];

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) {
    console.log(`${file}: no JSON-LD`);
    continue;
  }
  try {
    const data = JSON.parse(match[1]);
    console.log(`${file}: ${data["@graph"].map((node) => node["@type"]).join(", ")}`);
  } catch (error) {
    console.log(`${file}: INVALID ${error.message}`);
  }
}
