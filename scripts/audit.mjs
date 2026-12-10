import { chromium } from "playwright-core";
import { join } from "node:path";

const exe = join(
  process.env.LOCALAPPDATA,
  "ms-playwright",
  "chromium_headless_shell-1255",
  "chrome-headless-shell-win64",
  "chrome-headless-shell.exe"
);

const paths = [
  "/",
  "/services/",
  "/services/emergency-plumbing/",
  "/services/leak-detection-repair/",
  "/services/drain-cleaning/",
  "/services/water-heater-repair-installation/",
  "/services/bathroom-kitchen-plumbing/",
  "/services/pipe-repair-repiping/",
  "/about/",
  "/contact/",
  "/thank-you/",
  "/privacy/",
  "/terms/",
  "/credits/",
  "/404.html"
];

const browser = await chromium.launch({ executablePath: exe });

for (const path of paths) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const logs = [];
  page.on("console", (msg) => {
    if (msg.type() === "warning" || msg.type() === "error") logs.push(msg.text());
  });
  const failed = [];
  page.on("response", (res) => {
    if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
  });
  await page.goto(`http://localhost:4173${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const state = await page.evaluate(() => ({
    placeholders: document.documentElement.dataset.placeholders ?? "0",
    broken: document.documentElement.dataset.broken ?? "0",
    fxRepeat: document.documentElement.dataset.fxRepeat ?? "",
    h1: document.querySelectorAll("h1").length,
    imgs: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.currentSrc || img.src)
  }));
  console.log(
    `${path} -> h1:${state.h1} placeholders:${state.placeholders} broken:${state.broken}${state.fxRepeat ? ` fx:${state.fxRepeat}` : ""}${failed.length ? ` failed:${failed.join(", ")}` : ""}${state.imgs.length ? ` imgfail:${state.imgs.join(", ")}` : ""}`
  );
  for (const line of logs) console.log(`   warn: ${line}`);
  await page.close();
}

await browser.close();
