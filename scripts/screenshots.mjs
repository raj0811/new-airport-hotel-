import { chromium } from "@playwright/test";
import fs from "node:fs";

const base = process.env.BASE_URL || "http://localhost:3100";
fs.mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch();
for (const [device, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: width < 500, hasTouch: width < 500 });
  const page = await context.newPage();
  const shot = (name, opts) => page.screenshot({ path: `screenshots/${device}-${name}.jpg`, quality: 80, type: "jpeg", ...opts });
  const settle = async () => {
    await page.waitForLoadState("networkidle");
    const total = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < Math.min(total, 9000); y += 350) { await page.mouse.wheel(0, 350); await page.waitForTimeout(90); }
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(1600);
  };
  await page.goto(base + "/");
  await page.waitForTimeout(2200);
  await shot("home-first-view");
  await page.mouse.wheel(0, 340); await page.waitForTimeout(900);
  await shot("home-hero-scrolled");
  await settle();
  await shot("home-full", { fullPage: true });
  for (const p of ["gallery", "contact"]) { await page.goto(`${base}/${p}`); await settle(); await shot(p, { fullPage: true }); }
  await page.goto(base + "/menu"); await page.waitForLoadState("networkidle"); await page.waitForTimeout(600);
  await shot("menu");
  for (const id of ["chicken-biryani", "boneless-butter-chicken"]) await page.locator(`#recommended li[data-item="${id}"] button[aria-label^="Add "]`).click();
  await page.waitForTimeout(500);
  await shot("menu-with-cart");
  await page.getByRole("button", { name: /Open order/ }).click(); await page.waitForTimeout(600);
  await shot("cart");
  await page.goto(base + "/checkout"); await page.waitForLoadState("networkidle");
  await page.getByLabel("Your name").fill("Test Customer");
  await page.getByLabel("Mobile number").fill("9876543210");
  await page.getByLabel("Delivery address").fill("Sample address, Marol, Andheri East");
  await page.getByRole("button", { name: "Review WhatsApp message" }).click(); await page.waitForTimeout(900);
  await shot("checkout", { fullPage: true });
  await context.close();
}
await browser.close();
console.log("done");
