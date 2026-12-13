import { test, expect } from '@playwright/test';

// Ana sayfa giriş slaytları. Her slayt ayrı bir işi anlatır.

test('altı slayt var ve her slaytın başlığı, metni ve etiketi farklı', async ({ page }) => {
  await page.goto('');
  const slaytlar = page.locator('[data-giris-slayt] [data-slayt]');
  await expect(slaytlar).toHaveCount(6);
  for (const parca of ['.ust-etiket', '.gs__baslik', '.gs__metin']) {
    const metinler = await slaytlar.locator(parca).allTextContents();
    expect(new Set(metinler).size, parca).toBe(6);
  }
});

test('sayfada tek h1 var ve sayfanın konusunu söyler', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText('Segika');
});

test('ilk slayt görünür, diğerleri ekran okuyucudan gizli', async ({ page }) => {
  await page.goto('');
  const slaytlar = page.locator('[data-giris-slayt] [data-slayt]');
  await expect(slaytlar.nth(0)).toBeVisible();
  await expect(slaytlar.nth(0)).not.toHaveAttribute('aria-hidden', 'true');
  for (let i = 1; i < 6; i++) await expect(slaytlar.nth(i)).toHaveAttribute('aria-hidden', 'true');
});

test('slaytlar kendiliğinden ilerler', async ({ page }) => {
  await page.goto('');
  const slaytlar = page.locator('[data-giris-slayt] [data-slayt]');
  await expect(slaytlar.nth(1)).not.toHaveAttribute('aria-hidden', 'true', { timeout: 12000 });
  await expect(slaytlar.nth(0)).toHaveAttribute('aria-hidden', 'true');
});

test('nokta düğmesi seçilen slaytı açar ve otomatik geçişi durdurur', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  const nokta = kok.getByRole('button', { name: /Sağlık raporu/ });
  await nokta.click();
  await expect(nokta).toHaveAttribute('aria-current', 'true');
  await expect(kok.locator('[data-slayt]').nth(2)).toBeVisible();
  await expect(kok.getByRole('button', { name: 'Slaytları oynat' })).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(nokta).toHaveAttribute('aria-current', 'true');
});

test('durdur düğmesi otomatik geçişi durdurur ve yeniden başlatır', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  await kok.getByRole('button', { name: 'Slaytları durdur' }).click();
  await expect(kok).toHaveAttribute('data-oynuyor', 'false');
  await kok.getByRole('button', { name: 'Slaytları oynat' }).click();
  await expect(kok).toHaveAttribute('data-oynuyor', 'true');
});

test('ok tuşları slaytlar arasında gezer', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  await kok.getByRole('button', { name: /^1\. slayt/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(kok.getByRole('button', { name: /^2\. slayt/ })).toBeFocused();
  await expect(kok.locator('[data-slayt]').nth(1)).not.toHaveAttribute('aria-hidden', 'true');
});

test('sağdaki ürün ekranı slayta göre değişir', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  await kok.getByRole('button', { name: /Kimlik bildirimi/ }).click();
  await expect(page.locator('[data-giris-panel="kimlik"]')).toBeVisible();
  await expect(page.locator('[data-giris-panel="tesvik"]')).toBeHidden();
});

test('hareket azaltılınca slaytlar kendiliğinden ilerlemez', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await expect(page.locator('[data-giris-slayt]')).toHaveAttribute('data-oynuyor', 'false');
});

test('JavaScript kapalıyken ilk slayt görünür ve düğmeler gizlidir', async ({ browser }) => {
  const baglam = await browser.newContext({ javaScriptEnabled: false });
  const page = await baglam.newPage();
  await page.goto('');
  await expect(page.locator('[data-slayt]').first()).toBeVisible();
  await expect(page.locator('[data-slayt]').nth(1)).toBeHidden();
  await expect(page.locator('.gs__denetim')).toBeHidden();
  await baglam.close();
});

test('giriş slaytları 320 px genişlikte taşmaz ve yerleşim kaymaz', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  const ilk = await kok.boundingBox();
  const sag = await page.evaluate(() => Math.max(...[...document.querySelectorAll('[data-giris-slayt] *')].map((e) => e.getBoundingClientRect().right)));
  expect(sag).toBeLessThanOrEqual(320);
  await kok.getByRole('button', { name: /Kimlik bildirimi/ }).click();
  const sonra = await kok.boundingBox();
  expect(Math.abs(sonra!.height - ilk!.height)).toBeLessThan(1);
});

test('Oynat düğmesine basınca odak düğmede kalsa da slaytlar ilerler', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  await kok.getByRole('button', { name: /^2\. slayt/ }).click();
  await kok.getByRole('button', { name: 'Slaytları oynat' }).click();
  await expect(kok.getByRole('button', { name: /^3\. slayt/ })).toHaveAttribute('aria-current', 'true', { timeout: 12000 });
});

test('hareket azaltılınca oynat düğmesi görünmez', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await expect(page.locator('.gs__dur')).toBeHidden();
  await expect(page.locator('.gs__nokta').first()).toBeVisible();
});

test('odak slayt düğmelerindeyken otomatik geçiş bekler', async ({ page }) => {
  await page.goto('');
  const kok = page.locator('[data-giris-slayt]');
  await kok.locator('.gs__dur').focus();
  await page.waitForTimeout(8500);
  await expect(kok.getByRole('button', { name: /^1\. slayt/ })).toHaveAttribute('aria-current', 'true');
  await expect(kok).toHaveAttribute('data-oynuyor', 'true');
});
