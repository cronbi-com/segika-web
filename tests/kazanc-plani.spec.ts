import { test, expect } from '@playwright/test';

test('kazanç hesabı katkıya ve müşteri sayısına göre seviyeyi günceller', async ({ page }) => {
  await page.goto('is-ortakligi/kazanc-plani/');
  await expect(page.locator('[data-aylik]')).toHaveText('13.700 TL');
  await expect(page.locator('[data-seviye-yazi]')).toHaveText('K1');
  await page.locator('[data-arttir]').click();
  await expect(page.locator('[data-seviye-yazi]')).toHaveText('K2');
  await expect(page.locator('[data-seviye="2"]')).toHaveAttribute('data-durum', 'etkin');
  await expect(page.locator('[data-seviye="3"] [data-rozet]')).toHaveText('Kilitli');
  await page.locator('[data-katki-sec="tanistir"]').click();
  await expect(page.locator('[data-katki-sec="tanistir"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-oran]')).toHaveText('%10');
});

test('K1 kotasının altında sonraki yılların payı kapalıdır', async ({ page }) => {
  await page.goto('is-ortakligi/kazanc-plani/');
  await page.locator('[data-kaydirici]').fill('2');
  await expect(page.locator('[data-seviye-yazi]')).toHaveText('K0');
  await expect(page.locator('[data-kota-notu]')).toContainText('13. aydan sonra pay yoktur');
  await expect(page.locator('[data-hedef]')).toHaveText('K1 seviyesine 3 müşteri kaldı.');
});

test('kazanç grafikleri bölüm görününce çizilir ve sayfa yana taşmaz', async ({ page }) => {
  await page.goto('is-ortakligi/kazanc-plani/');
  await page.locator('.kz__grafikler').scrollIntoViewIfNeeded();
  await expect(page.locator('.kz__tuval svg')).toHaveCount(2, { timeout: 10_000 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('iş ortaklığı menüsü program ve yol başlıklarını gösterir', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Açılır menü masaüstünde ölçülür.');
  await page.goto('');
  await page.getByRole('button', { name: 'İş ortaklığı', exact: true }).hover();
  for (const ad of ['Kazanç planı', 'Satış rehberi', 'Kurallar ve güvence', 'Çözüm ortağı', 'Arkadaşını getir', 'Marka elçisi']) {
    await expect(page.locator('#menu-4').getByRole('link', { name: new RegExp(ad) })).toBeVisible();
  }
});
