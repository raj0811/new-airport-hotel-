import { test, expect, type Page } from "@playwright/test";

const row = (page: Page, id: string) => page.locator(`section:not(#recommended) li[data-item="${id}"]`);
const add = (page: Page, id: string) => row(page, id).getByRole("button", { name: /^Add .* to order$/ }).click();

let errors: string[] = [];
test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && m.location().url.includes("localhost")) errors.push(m.text()); });
});
test.afterEach(() => expect(errors).toEqual([]));

async function openMenu(page: Page) {
  await page.goto("/menu");
  await expect(page.getByRole("heading", { name: "Our menu" })).toBeVisible();
  await page.waitForLoadState("networkidle");
}

test("menu has every category, search and filters", async ({ page }) => {
  await openMenu(page);
  expect(await page.locator("section[id]:not(#recommended) li[data-item]").count()).toBeGreaterThan(400);
  const ids = await page.locator("li[data-item]").evaluateAll((els) => els.filter((e) => !e.closest("#recommended")).map((e) => e.getAttribute("data-item")));
  expect(new Set(ids).size).toBe(ids.length);

  const search = page.getByRole("searchbox", { name: "Search the menu" });
  await search.fill("biryani");
  await expect(row(page, "chicken-biryani")).toBeVisible();
  await expect(row(page, "paneer-butter-masala")).toHaveCount(0);
  await page.getByRole("button", { name: "Veg", exact: true }).click();
  await expect(row(page, "veg-biryani")).toBeVisible();
  await expect(row(page, "chicken-biryani")).toHaveCount(0);
  await page.getByRole("button", { name: "Non-Veg", exact: true }).click();
  await expect(row(page, "veg-biryani")).toHaveCount(0);
  await expect(row(page, "mutton-biryani")).toBeVisible();
  await page.getByRole("button", { name: "Available" }).click();
  await expect(row(page, "mutton-biryani")).toBeVisible();
  await search.fill("zzzz");
  await expect(page.getByText(/No dishes match/)).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(row(page, "paneer-butter-masala")).toBeAttached();
});

test("cart quantities, requests, subtotal, removal and persistence", async ({ page }) => {
  await openMenu(page);
  await add(page, "chicken-biryani"); // 255
  await add(page, "caramel-custard"); // 115
  await row(page, "chicken-biryani").getByRole("button", { name: /Add one more/ }).click();
  await row(page, "chicken-biryani").getByRole("button", { name: /Add a request/ }).click();
  const dialog = page.getByRole("dialog", { name: /Requests for/ });
  await dialog.getByText("Less spicy").click();
  await dialog.getByLabel("Note for the kitchen").fill("No onion");
  await dialog.getByRole("button", { name: "Add to order" }).click();
  // 255×3 + 115
  await expect(page.getByTestId("summary-subtotal")).toHaveText("₹880");
  await expect(page.getByTestId("cart-count")).toHaveText("4");
  await page.reload();
  await expect(page.getByTestId("summary-subtotal")).toHaveText("₹880");

  await page.getByRole("button", { name: /Open order/ }).click();
  const cart = page.getByRole("dialog", { name: "Your order" });
  await expect(cart.getByText("Less spicy; No onion")).toBeVisible();
  await expect(cart.getByRole("listitem")).toHaveCount(3);
  await cart.getByRole("button", { name: "Remove Caramel Custard" }).click();
  await expect(cart.getByTestId("cart-subtotal")).toHaveText("₹765");
  await cart.getByRole("button", { name: "Remove one Chicken Biryani" }).first().click();
  await expect(cart.getByTestId("cart-subtotal")).toHaveText("₹510");
  await cart.getByRole("button", { name: "Clear order" }).click();
  await cart.getByRole("button", { name: /Yes, clear all/ }).click();
  await expect(cart.getByText("Your order is empty.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(cart).toBeHidden();
});

for (const type of ["delivery", "pickup"] as const) {
  test(`${type} checkout validates and builds the WhatsApp message`, async ({ page }) => {
    await openMenu(page);
    await add(page, "chicken-biryani");
    await add(page, "naan");
    await row(page, "naan").getByRole("button", { name: /Add one more/ }).click();
    await page.goto("/checkout");
    await expect(page.getByTestId("checkout-subtotal")).toHaveText("₹385");
    if (type === "pickup") await page.getByText("Self pickup").click();
    await page.getByRole("button", { name: "Review WhatsApp message" }).click();
    await expect(page.getByText("Enter your name.")).toBeVisible();
    await expect(page.getByText("Enter a 10-digit mobile number.")).toBeVisible();
    await expect(page.getByLabel("Your name")).toBeFocused();
    await expect(page.getByText("Enter the full delivery address.")).toHaveCount(type === "delivery" ? 1 : 0);
    await page.getByLabel("Your name").fill("Test Customer");
    await page.getByLabel("Mobile number").fill("12345");
    await page.getByRole("button", { name: "Review WhatsApp message" }).click();
    await expect(page.getByText("Enter a 10-digit mobile number.")).toBeVisible();
    await page.getByLabel("Mobile number").fill("+91 98765 43210");
    if (type === "delivery") {
      await page.getByLabel("Delivery address").fill("Flat 4, Example Building, Marol & Sons Lane #2");
      await page.getByLabel("Landmark (optional)").fill("Near metro");
    } else await page.getByLabel("Preferred pickup time (optional)").fill("19:30");
    await page.getByLabel("Special instructions (optional)").fill("Extra onions + no coriander?");
    await page.getByRole("button", { name: "Review WhatsApp message" }).click();

    const preview = await page.getByTestId("order-preview").innerText();
    expect(preview).toContain("1. Chicken Biryani × 1 — ₹255");
    expect(preview).toContain("2. Naan × 2 — ₹130");
    expect(preview).toContain("Subtotal: ₹385");
    expect(preview).toContain(type === "delivery" ? "Order Type: Home Delivery" : "Order Type: Self Pickup");
    expect(preview).toContain(type === "delivery" ? "Landmark: Near metro" : "Preferred pickup time: 19:30");

    const href = (await page.getByTestId("open-whatsapp").getAttribute("href"))!;
    // Default build is preview mode: no recipient, so nothing can reach the restaurant.
    expect(href.startsWith("https://wa.me/?text=") || href.startsWith("https://wa.me/919987164755?text=")).toBe(true);
    expect(href).toContain("%0A");
    expect(href).toContain("%E2%82%B9");
    expect(href).not.toContain(" ");
    expect(new URL(href).searchParams.get("text")).toBe(preview);

    // Intercept WhatsApp so no external request or message happens.
    await page.context().route("https://wa.me/**", (r) => r.fulfill({ body: "intercepted" }));
    const popup = page.waitForEvent("popup");
    await page.getByTestId("open-whatsapp").click();
    await (await popup).close();
    await expect(page.getByText("Please wait for restaurant confirmation.")).toBeVisible();
    await expect(page.getByTestId("checkout-subtotal")).toHaveText("₹385");
    const stored = await page.evaluate(() => JSON.stringify(localStorage));
    expect(stored).not.toContain("Test Customer");
    expect(stored).not.toContain("98765");
  });
}

test("mobile: cart bar, sheet and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await openMenu(page);
  await add(page, "veg-manchow-soup");
  const bar = page.getByTestId("cart-bar");
  await expect(bar).toContainText("1 item");
  await expect(bar).toContainText("₹200");
  await bar.click();
  const cart = page.getByRole("dialog", { name: "Your order" });
  await expect(cart.getByRole("link", { name: "Continue to WhatsApp" })).toBeInViewport();
  await cart.getByRole("button", { name: "Close order" }).click();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog", { name: "Site menu" }).getByRole("link", { name: "Visit Us" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Come dine");
});

test("links, map, metadata and gallery lightbox", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.locator("a[href^='/']").evaluateAll((a) => [...new Set(a.map((e) => e.getAttribute("href")!.split("#")[0] || "/"))]);
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
  for (const h of ["/sitemap.xml", "/robots.txt", "/privacy"]) expect((await request.get(h)).status(), h).toBe(200);
  await expect(page.getByRole("link", { name: "Get Directions", exact: true })).toHaveAttribute("href", /google\.com\/maps\/dir\/\?api=1&destination=New%20Airport/);
  await expect(page.getByTestId("plate-map")).toHaveAttribute("href", /google\.com\/maps\/dir\/\?api=1&destination=New%20Airport/);
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(page.locator("a[href='tel:+919987164755']").first()).toBeAttached();
  const ld = JSON.parse((await page.locator("script[type='application/ld+json']").textContent())!);
  expect(ld["@type"]).toBe("Restaurant");
  expect(ld.aggregateRating).toBeUndefined();
  expect(ld.openingHours).toBeUndefined();

  await page.goto("/gallery");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Enlarge: Seekh over charcoal" }).click();
  const box = page.getByRole("dialog", { name: "Photograph" });
  await expect(box).toContainText("Seekh over charcoal");
  await page.keyboard.press("ArrowRight");
  await expect(box).toContainText("Butter chicken and naan");
  await page.keyboard.press("Escape");
  await expect(box).toBeHidden();
});

for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow or broken images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 800 ? 800 : 900 });
    for (const path of ["/", "/menu", "/gallery", "/contact", "/checkout", "/privacy"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // Scroll through so lazy images load.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += path_step()) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); }
        function path_step() { return document.body.scrollHeight > 20000 ? 4000 : 500; }
      });
      await page.waitForTimeout(300);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} scroll width`).toBeLessThanOrEqual(0);
      const report = await page.evaluate(() => ({
        overflow: [...document.querySelectorAll<HTMLElement>("body *")].filter((el) => {
          if (el.closest(".chips, dialog, iframe") || !el.getClientRects().length) return false;
          const r = el.getBoundingClientRect();
          return r.right > document.documentElement.clientWidth + 1 && !el.closest("figure, .photo");
        }).slice(0, 5).map((el) => `${el.tagName}.${el.className}`),
        broken: [...document.images].filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0).map((i) => i.src),
      }));
      expect(report.overflow, `${path} overflow`).toEqual([]);
      expect(report.broken, `${path} images`).toEqual([]);
    }
  });
}
