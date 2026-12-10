import { chromium } from "playwright-core";
import { join } from "node:path";

const exe = join(
  process.env.LOCALAPPDATA,
  "ms-playwright",
  "chromium_headless_shell-1255",
  "chrome-headless-shell-win64",
  "chrome-headless-shell.exe"
);

const [path, selector, name, width = "390", height = "844"] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) } });
await page.goto(`http://localhost:4173${path}`, { waitUntil: "networkidle" });
await page.evaluate(async () => {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
  await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
});
const element = await page.$(selector);
await element.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await element.screenshot({ path: join(process.cwd(), ".shots", `${name}.png`) });
await browser.close();
