import { chromium } from "playwright-core";
import { join } from "node:path";

const exe = join(
  process.env.LOCALAPPDATA,
  "ms-playwright",
  "chromium_headless_shell-1255",
  "chrome-headless-shell-win64",
  "chrome-headless-shell.exe"
);

const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1024, height: 900 } });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle" });

const img = await page.$("#about img");
await img.scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await img.screenshot({ path: ".shots/about-img-only.png" });

console.log(
  await page.evaluate(() => {
    const img = document.querySelector("#about img");
    const c = document.createElement("canvas");
    c.width = 8;
    c.height = 12;
    const x = c.getContext("2d");
    x.drawImage(img, 0, 0, 8, 12);
    const d = [...x.getImageData(0, 0, 8, 12).data];
    const px = [];
    for (let i = 0; i < d.length; i += 4) px.push(d.slice(i, i + 3).join(","));
    return px;
  })
);

await browser.close();
