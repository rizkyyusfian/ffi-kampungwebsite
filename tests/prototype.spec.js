import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

const content = JSON.parse(readFileSync(new URL("./fixtures/content.json", import.meta.url), "utf8"));
test.beforeEach(async ({ page }) => {
  await page.route("**/api/v1/content", (route) => route.fulfill({ json: content }));
});
test("English first, Indonesian switch, and persistent reader settings", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Many places.",
  );
  await page.getByRole("button", { name: "Switch to Indonesian" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Banyak tempat.",
  );
  await page.getByRole("button", { name: "Pengaturan aksesibilitas" }).click();
  await page.getByLabel("Ukuran teks").selectOption("125");
  await page.getByLabel("Jenis huruf").selectOption("Georgia");
  await page
    .getByRole("combobox", { name: "Tema", exact: true })
    .selectOption("dark");
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await page.getByRole("button", { name: "Pengaturan aksesibilitas" }).click();
  await expect(page.getByLabel("Ukuran teks")).toHaveValue("125");
  await expect(page.getByLabel("Jenis huruf")).toHaveValue("Georgia");
});
test("villages own their content; absent products and tourism are hidden", async ({
  page,
}) => {
  await page.goto("/#/kampung");
  await expect(page.locator(".village-card")).toHaveCount(6);
  await expect(page.locator(".filter-chips")).toHaveCount(0);
  await page
    .getByRole("textbox", { name: "Search villages and their stories" })
    .fill("Teluk");
  await expect(page.locator(".village-card")).toHaveCount(1);
  await page.locator(".village-card").click();
  await expect(page.locator("h1")).toHaveText("Kampung Teluk");
  await expect(page.locator("#products")).toHaveCount(0);
  await expect(page.locator("#biodiversity")).toBeVisible();
  await expect(page.getByText("Lina Maharani")).toBeVisible();
  await expect(
    page.locator('a[href="https://www.inaturalist.org/observations"]'),
  ).toHaveCount(2);
  await page
    .getByRole("textbox", { name: "Search within this village" })
    .fill("no-such-content");
  await expect(page.locator("#biodiversity")).toHaveCount(0);
  await page.goto("/#/kampung/bukit");
  await expect(page.locator("h1")).toHaveText("Kampung Bukit");
  await expect(page.locator("#tourism")).toHaveCount(0);
  await expect(page.locator("#products")).toBeVisible();
});
test("stories filter by date, month, year, and village", async ({ page }) => {
  await page.goto("/#/berita");
  await expect(page.locator(".item-card")).toHaveCount(6);
  await page.getByLabel("Village", { exact: true }).selectOption("rimba");
  await expect(page.locator(".item-card")).toHaveCount(1);
  await page.getByLabel("Year", { exact: true }).fill("2025");
  await expect(page.locator(".item-card")).toHaveCount(0);
  await page.getByLabel("Year", { exact: true }).fill("2026");
  await page.getByLabel("Month", { exact: true }).selectOption("10");
  await page.getByLabel("Date", { exact: true }).fill("2026-10-10");
  await expect(page.locator(".item-card")).toHaveCount(1);
  await page.locator(".item-card").click();
  await expect(page.locator("h1")).toHaveText(
    "Caring for forests, sustaining life",
  );
});
test("map uses village search and a clearly labelled direct distance", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation({ latitude: -0.88, longitude: 131.25 });
  await page.goto("/#/peta");
  await page.getByLabel("Find a village").fill("Rimba");
  await expect(page.locator(".map-list button")).toHaveCount(1);
  await page.locator(".map-list button").click();
  await page.getByRole("button", { name: "Use my location" }).click();
  await expect(page.locator(".journey-summary")).toContainText(
    "Straight-line distance",
  );
  await page.locator(".map-preview").click();
  await expect(page.locator("h1")).toHaveText("Kampung Rimba");
});
test("responsive navigation and no horizontal overflow", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Many places.");
  if (isMobile)
    await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Villages", exact: true })
    .click();
  await expect(page.locator("h1")).toContainText("Every village");
  for (const route of [
    "/kampung",
    "/kampung/pesisir",
    "/peta",
    "/berita",
    "/tentang",
  ]) {
    await page.goto("/#" + route);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("light is default even on a dark device; theme toggle persists and reset restores light", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Many places.");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const toggle = page.getByRole("button", { name: "Switch to dark mode" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to light mode" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Accessibility settings" }).click();
  await expect(
    page.getByRole("combobox", { name: "Theme", exact: true }),
  ).toHaveValue("dark");
  await page.getByRole("button", { name: "Reset settings" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("original brand and floating accessibility remain reachable by keyboard", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("header .brand-symbol")).toBeVisible();
  const trigger = page.getByRole("button", { name: "Accessibility settings" });
  await expect(trigger).toHaveCSS("position", "fixed");
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
