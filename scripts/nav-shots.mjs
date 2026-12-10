import { chromium } from "playwright-core";
import { join } from "node:path";

const exe = join(
  process.env.LOCALAPPDATA,
  "ms-playwright",
  "chromium_headless_shell-1255",
  "chrome-headless-shell-win64",
  "chrome-headless-shell.exe"
);
const out = join(process.cwd(), ".shots");
const browser = await chromium.launch({ executablePath: exe });

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto("http://localhost:4173/", { waitUntil: "networkidle" });
await desktop.hover(".nav__item:has(.nav__menu) > .nav__link");
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: join(out, "nav-menu-1440.png") });
await desktop.close();

const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await phone.goto("http://localhost:4173/", { waitUntil: "networkidle" });
await phone.click(".nav__toggle");
await phone.waitForTimeout(400);
await phone.screenshot({ path: join(out, "nav-menu-390.png") });
await phone.close();

await browser.close();
