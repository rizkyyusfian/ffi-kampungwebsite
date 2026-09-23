import { test, expect } from "@playwright/test";

test("navigasi tetap bekerja ketika peta eksternal gagal", async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', route => route.abort());
  await page.goto('/#/peta');
  await expect(page.getByRole('status')).toContainText('Peta dasar gagal dimuat');
  await page.locator('.map-list button').filter({ hasText: 'Kampung Rimba' }).click();
  await page.locator('.map-preview').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kampung Rimba');
});

test("menu ponsel dan riwayat browser", async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Buka navigasi' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Wisata', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Datang lebih dekat.');
  if (isMobile) await expect(page.getByRole('button', { name: 'Buka navigasi' })).toHaveAttribute('aria-expanded', 'false');
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Banyak tempat');
});

test("beranda, pergantian foto, dan detail kampung", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Banyak tempat",
  );
  await page.getByRole("button", { name: "Foto berikutnya" }).click();
  await expect(page.locator(".hero-location")).toContainText("Kampung Rimba");
  await page.getByRole("link", { name: "Mulai menjelajah" }).click();
  await expect(page).toHaveURL(/#\/kampung$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Setiap kampung, sebuah cerita.");
  await page.locator('.village-card[href="#/kampung/pesisir"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Kampung Pesisir",
  );
  await page.getByRole("button", { name: "Informasi", exact: true }).click();
  await expect(
    page.getByText("428 jiwa", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Kontak pengelola" }).first().click();
  await expect(page.getByRole("dialog")).toContainText(
    "pesisir@example.com",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Lihat foto" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Tutup dialog" }).click();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Kampung Pesisir",
  );
  expect(errors).toEqual([]);
});

test("filter biodiversitas, hasil kosong, reset, dan tautan kampung", async ({
  page,
}) => {
  await page.goto("/#/biodiversitas");
  await page.getByRole("button", { name: "Flora", exact: true }).click();
  await expect(page.locator(".item-card")).toHaveCount(3);
  await page
    .getByRole("textbox", { name: "Cari biodiversitas" })
    .fill("tidakada");
  await expect(page.getByText("Belum ada hasil yang cocok.")).toBeVisible();
  await page.getByRole("button", { name: "Hapus filter" }).click();
  await expect(page.locator(".item-card")).toHaveCount(6);
  await page
    .getByRole("combobox", { name: "Filter wilayah" })
    .selectOption("Kabupaten Sorong");
  await expect(page.locator(".item-card")).toHaveCount(3);
  await page.getByRole("link", { name: /Burung penghuni hutan/ }).click();
  await page.getByRole("link", { name: "Lihat profil kampung" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Kampung Rimba",
  );
});

test("peta dapat dipilih dan membuka profil", async ({ page }) => {
  await page.goto("/#/peta");
  await page
    .getByLabel("Jelajahi berdasarkan wilayah")
    .selectOption("Tambrauw");
  await expect(page.locator(".map-list button")).toHaveCount(1);
  await expect(page.locator(".map-preview")).toContainText("Kampung Bukit");
  await page
    .getByLabel("Jelajahi berdasarkan wilayah")
    .selectOption("Semua wilayah");
  await page.locator('.village-marker[title="Kampung Rimba"]').click();
  await expect(page.locator(".map-preview")).toContainText("Kampung Rimba");
  await page.locator(".map-preview").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Kampung Rimba",
  );
});

test("halaman utama dan katalog tidak meluber, reduced motion, 404", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "/",
    "/kampung",
    "/biodiversitas",
    "/wisata",
    "/produk",
    "/berita",
    "/tentang",
    "/peta",
  ]) {
    await page.goto("/#" + route);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
  }
  await page.goto("/#/tidak-ada");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Jalurnya belum ditemukan.",
  );
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Banyak tempat",
  );
});


test('semua katalog berisi enam entri tanpa label prototipe', async ({page}) => {
  const forbidden = /data contoh|menyusul|menunggu (data|verifikasi|identifikasi)|pratinjau konsep|prototipe|identitas sementara/i;
  for (const category of ['kampung','biodiversitas','wisata','produk','berita']) {
    await page.goto('/#/' + category);
    const cards = page.locator(category === 'kampung' ? '.village-card' : '.item-card');
    await expect(cards).toHaveCount(6);
    await expect(page.locator('body')).not.toContainText(forbidden);
    const links = await cards.evaluateAll(elements => elements.map(x=>x.getAttribute('href')));
    for (const link of links) {
      await page.goto('/' + link);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('body')).not.toContainText(forbidden);
    }
  }
  await page.goto('/');
  await expect(page.locator('.prototype-banner')).toHaveCount(0);
  await page.getByRole('button', {name:'Foto sebelumnya'}).click();
  await expect(page.locator('.hero-location')).toContainText('Kampung Lembah');
  await page.getByRole('button', {name:'Foto berikutnya'}).click();
  await expect(page.locator('.hero-location')).toContainText('Kampung Pesisir');
});

test('empat filter wilayah menampilkan kampung yang sesuai', async ({page}) => {
  await page.goto('/#/peta');
  for (const [region,count] of [['Kabupaten Sorong',2],['Raja Ampat',2],['Tambrauw',1],['Sorong Selatan',1]]) {
    await page.getByLabel('Jelajahi berdasarkan wilayah').selectOption(region);
    await expect(page.locator('.map-list button')).toHaveCount(count);
    await expect(page.locator('.map-preview')).toContainText(region);
  }
  await page.getByLabel('Jelajahi berdasarkan wilayah').selectOption('Semua wilayah');
  await expect(page.locator('.village-marker')).toHaveCount(6);
});
