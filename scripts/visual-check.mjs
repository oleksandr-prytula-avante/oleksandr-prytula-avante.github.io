// Manual visual QA helper for agents/humans: captures the key views at
// desktop and mobile sizes into a local output folder (not committed).
// Requires a running preview/dev server:
//   npm run build && npm run preview -- --host 127.0.0.1 --port 4173
//   node scripts/visual-check.mjs [outDir] [baseUrl]
import { mkdirSync } from "node:fs";

import { chromium } from "@playwright/test";

const outDir = process.argv[2] ?? "/tmp/resume-visual-check";
const baseUrl = process.argv[3] ?? "http://127.0.0.1:4173";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const shots = [
  { name: "desktop-about", width: 1440, height: 900, path: "/?lang=en#about" },
  {
    name: "desktop-experience",
    width: 1440,
    height: 900,
    path: "/?lang=en#experience",
  },
  { name: "laptop-short", width: 1280, height: 720, path: "/?lang=en#about" },
  { name: "boundary-1025", width: 1025, height: 768, path: "/?lang=en#about" },
  { name: "boundary-1024", width: 1024, height: 768, path: "/?lang=en#about" },
  {
    name: "tablet-portrait",
    width: 768,
    height: 1024,
    path: "/?lang=en#about",
  },
  { name: "mobile-390", width: 390, height: 844, path: "/?lang=en#about" },
  {
    name: "mobile-390-projects",
    width: 390,
    height: 844,
    path: "/?lang=en#projects",
  },
];

for (const shot of shots) {
  const page = await browser.newPage({
    viewport: { width: shot.width, height: shot.height },
  });
  await page.goto(`${baseUrl}${shot.path}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(8000);
  await page.screenshot({ path: `${outDir}/${shot.name}.png` });
  console.log("captured", shot.name);
  await page.close();
}

// Open mobile menu at 390px (parity/visual checks for menu + mountains).
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
  });
  await page.goto(`${baseUrl}/?lang=en#about`, {
    waitUntil: "domcontentloaded",
  });
  await page.waitForTimeout(6000);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${outDir}/mobile-menu-open.png` });
  console.log("captured mobile-menu-open");
  await page.close();
}

await browser.close();
console.log(`Done. Screenshots in ${outDir}`);
