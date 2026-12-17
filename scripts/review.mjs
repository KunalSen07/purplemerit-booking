// Stack "design | build" pairs from the last visual run into one picture: node scripts/review.mjs out.png name...
import { chromium } from "@playwright/test";
import fs from "node:fs";

const [out, ...names] = process.argv.slice(2);
const cell = (n) => {
  const data = fs.readFileSync(`test-results-visual/${n}.png`).toString("base64");
  return `<p style="margin:2px">${n}</p><div style="width:1440px;overflow:hidden"><img style="width:2160px;display:block" src="data:image/png;base64,${data}"></div>`;
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1450, height: 400 } });
await page.setContent(`<body style="margin:0;font:14px sans-serif;background:#f0f">${names.map(cell).join("")}`);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
