import { test, expect, type Page } from '@playwright/test';

// Kulakçık yalnız derlemede sohbet adresi verilirse sayfaya girer.
const adres = process.env.PUBLIC_SEGIKA_CANLI_DESTEK_URL ?? '';

test('sohbet adresi yoksa sayfaya canlı destek girmez', async ({ page }) => {
  test.skip(Boolean(adres), 'Bu derlemede canlı destek açık.');
  await page.goto('./');
  await expect(page.locator('script[src*="canli-destek"]')).toHaveCount(0);
  await expect(page.locator('cronbi-destek')).toHaveCount(0);
});

test.describe('canlı destek açıkken', () => {
  test.skip(!adres, 'Derlemede sohbet adresi verilmedi.');

  const yanitla = (page: Page, acik: boolean) =>
    page.route(`${new URL(adres || 'https://sohbet.example').origin}/**`, (rota) => {
      const basliklar = {
        'access-control-allow-origin': new URL(page.url()).origin,
        'access-control-allow-headers': 'content-type',
      };
      return rota.fulfill({
        status: 200,
        headers: basliklar,
        json: { message: acik ? { ok: true, welcome: 'Merhaba.', privacy_url: '/gizlilik/', open: true, max_text: 2000 } : { ok: false } },
      });
    });

  test('kulakçık WhatsApp düğmesine değmez ve paneli açar', async ({ page }) => {
    await yanitla(page, true);
    await page.goto('./');
    const kulakcik = page.locator('cronbi-destek .kulakcik');
    await expect(kulakcik).toBeVisible();
    const [k, w] = [await kulakcik.boundingBox(), await page.locator('.wa').boundingBox()];
    expect(k!.y + k!.height).toBeLessThanOrEqual(w!.y);
    expect(k!.width).toBeGreaterThanOrEqual(44);
    await kulakcik.click();
    await expect(page.locator('cronbi-destek textarea')).toBeVisible();
    // Panel, sitenin gece rengini alır. Arkadaki sayfa yüzde 50 kararır ve 2 piksel bulanıklaşır.
    await expect(page.locator('cronbi-destek .ust')).toHaveCSS('background-color', 'rgb(16, 39, 42)');
    const ortu = page.locator('cronbi-destek .ortu');
    await expect(ortu).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.5)');
    await expect(ortu).toHaveCSS('backdrop-filter', 'blur(2px)');
    await page.keyboard.press('Escape');
    await expect(page.locator('cronbi-destek textarea')).toBeHidden();
  });

  test('sohbet sitesi kapalıysa kulakçık görünmez', async ({ page }) => {
    await yanitla(page, false);
    await page.goto('./');
    await page.waitForTimeout(500);
    await expect(page.locator('cronbi-destek .kulakcik')).toBeHidden();
  });
});
