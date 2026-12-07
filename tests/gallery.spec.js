import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("large village gallery scrolls and opens all photos with working links", async ({ page }) => {
  const content = JSON.parse(readFileSync(new URL("../public/demo-content.json", import.meta.url), "utf8"));
  const village = content.villages[0];
  const base = village.gallery[0];
  village.gallery = Array.from({ length: 8 }, (_, i) => ({ ...base, caption: { en: "Village photo " + (i + 1), id: "Foto kampung " + (i + 1) }, inaturalistUrl: i % 2 ? "https://www.inaturalist.org/observations" : "" }));
  await page.route("**/api/v1/content", route => route.fulfill({ json: content }));
  await page.route("**/demo-content.json", route => route.fulfill({ json: content }));
  await page.goto("/#/kampung/" + village.slug);
  const track = page.getByRole("region", { name: "Village photo carousel" });
  await expect(track.locator(".gallery-entry")).toHaveCount(8);
  await page.getByRole("button", { name: "Next photos", exact: true }).click();
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBeGreaterThan(100);
  const viewAll = page.getByRole("button", { name: "View all photos (8)", exact: true });
  await viewAll.click();
  const all = page.getByRole("dialog", { name: "All village photos (8)" });
  await expect(all.locator(".gallery-entry")).toHaveCount(8);
  await expect(all.locator("a").first()).toHaveAttribute("href", "https://www.inaturalist.org/observations");
  await expect(all.locator("a").first()).toHaveAttribute("target", "_blank");
  await all.getByRole("button", { name: "Village photo 1", exact: true }).click();
  await expect(page.getByRole("button", { name: "Close photo", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(all).toBeVisible();
  await page.getByRole("button", { name: "Close all photos", exact: true }).click();
  await expect(viewAll).toBeFocused();
});
