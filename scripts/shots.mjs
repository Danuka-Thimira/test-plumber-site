import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const exe = join(
  process.env.LOCALAPPDATA,
  "ms-playwright",
  "chromium_headless_shell-1255",
  "chrome-headless-shell-win64",
  "chrome-headless-shell.exe"
);

const out = join(process.cwd(), ".shots");
mkdirSync(out, { recursive: true });

const targets = process.argv.slice(2);
const jobs = targets.length
  ? targets.map((t) => {
      const [path, name, width = "1440", height = "900"] = t.split("|");
      return { path, name, width: Number(width), height: Number(height) };
    })
  : [
      { path: "/", name: "home-1440", width: 1440, height: 900 },
      { path: "/", name: "home-390", width: 390, height: 844 },
      { path: "/services/", name: "services-1440", width: 1440, height: 900 },
      { path: "/services/drain-cleaning/", name: "service-1440", width: 1440, height: 900 },
      { path: "/services/drain-cleaning/", name: "service-390", width: 390, height: 844 },
      { path: "/about/", name: "about-1440", width: 1440, height: 900 },
      { path: "/contact/", name: "contact-1440", width: 1440, height: 900 },
      { path: "/contact/", name: "contact-390", width: 390, height: 844 },
      { path: "/credits/", name: "credits-1440", width: 1440, height: 900 }
    ];

const browser = await chromium.launch({ executablePath: exe });

for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.width, height: job.height } });
  await page.goto(`http://localhost:4173${job.path}`, { waitUntil: "networkidle" });
  // Scroll through the page so lazy images load, then return to the top.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(out, `${job.name}.png`), fullPage: true });
  console.log(`${job.name}: ${await page.title()}`);
  await page.close();
}

await browser.close();
