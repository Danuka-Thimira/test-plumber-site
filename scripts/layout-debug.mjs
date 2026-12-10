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
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle" });
console.log(
  await page.evaluate(() => {
    const info = (sel) => {
      const el = document.querySelector(sel);
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        sel,
        top: Math.round(r.top + scrollY),
        height: Math.round(r.height),
        display: cs.display,
        overflow: cs.overflow,
        minHeight: cs.minHeight,
        paddingTop: cs.paddingTop,
        paddingBottom: cs.paddingBottom,
        flex: cs.flex,
        position: cs.position
      };
    };
    return [
      info("#services"),
      info("#services > .wrap"),
      info("#services .grid"),
      info("#services .span-6"),
      info("#services .frame"),
      info("#services .frame img"),
      info("#about"),
      info("#about > .wrap"),
      info("#about .grid"),
      info("#about .frame"),
      info("#about .frame img")
    ];
  })
);
await browser.close();
