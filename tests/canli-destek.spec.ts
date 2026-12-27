import { test, expect } from '@playwright/test';
import { destekAdresi, destegiTaklitEt } from './yardimci/canli-destek';

// Canlı destek yalnız derlemede sohbet adresi verilirse sayfaya girer.
const telefon = (ad: string) => ad.endsWith('telefon');

test('sohbet adresi yoksa sayfaya canlı destek girmez', async ({ page }, info) => {
  test.skip(Boolean(destekAdresi), 'Bu derlemede canlı destek açık.');
  await page.goto('./');
  await expect(page.locator('script[src*="canli-destek"]')).toHaveCount(0);
  await expect(page.locator('cronbi-destek, [data-destek-ac]')).toHaveCount(0);
  const wa = (await page.locator('.wa').boundingBox())!;
  if (telefon(info.project.name)) expect(wa.width).toBeGreaterThan(page.viewportSize()!.width * 0.85);
  else expect(wa.width).toBe(56);
});

test.describe('canlı destek açıkken', () => {
  test.skip(!destekAdresi, 'Derlemede sohbet adresi verilmedi.');

  test('düğme WhatsApp düğmesine değmez, paneli açar ve odağı geri alır', async ({ page }, info) => {
    await destegiTaklitEt(page);
    await page.goto('./');
    const dugme = page.locator('[data-destek-ac]');
    await expect(dugme).toBeVisible();
    await expect(page.locator('cronbi-destek .kulakcik')).toHaveCount(0);
    const [k, w] = [(await dugme.boundingBox())!, (await page.locator('.wa').boundingBox())!];
    if (telefon(info.project.name)) {
      expect(k.y).toBeCloseTo(w.y, 0);
      expect(w.x + w.width).toBeLessThan(k.x);
      expect(k.width).toBeCloseTo(w.width, 0);
    } else {
      expect(k.x + k.width).toBeCloseTo(await page.evaluate(() => document.documentElement.clientWidth), 0);
      expect(k.width).toBe(44);
      expect(k.height).toBeGreaterThanOrEqual(136);
      expect(k.y + k.height).toBeLessThanOrEqual(w.y);
    }
    await dugme.click();
    await expect(page.locator('cronbi-destek textarea')).toBeVisible();
    // Panel, sitenin gece rengini alır. Arkadaki sayfa yüzde 50 kararır ve 2 piksel bulanıklaşır.
    await expect(page.locator('cronbi-destek .ust')).toHaveCSS('background-color', 'rgb(16, 39, 42)');
    const ortu = page.locator('cronbi-destek .ortu');
    await expect(ortu).toHaveCSS('background-color', 'rgba(0, 0, 0, 0.5)');
    await expect(ortu).toHaveCSS('backdrop-filter', 'blur(2px)');
    await page.keyboard.press('Escape');
    await expect(page.locator('cronbi-destek textarea')).toBeHidden();
    await expect(dugme).toBeFocused();
  });

  test('okunmamış mesaj sayısı düğmede görünür ve adında okunur', async ({ page }) => {
    await destegiTaklitEt(page, { mesajlar: [1, 2].map((n) => ({ id: String(n), from: 'agent', at: n, text: 'Merhaba.', name: 'Ekip' })) });
    await page.addInitScript(() => localStorage.setItem('cronbi-destek:segika', JSON.stringify({ t: 'deneme', s: Date.now() + 3_600_000, o: 0 })));
    await page.goto('./');
    await expect(page.getByRole('button', { name: 'Canlı destek, 2 yeni mesaj' })).toBeVisible();
    await expect(page.locator('[data-destek-sayi]')).toHaveText('2');
  });

  test('ekran dönünce yazılan mesaj kaybolmaz', async ({ page }) => {
    await destegiTaklitEt(page);
    await page.goto('./');
    await page.locator('[data-destek-ac]').click();
    await page.locator('cronbi-destek textarea').fill('Merhaba');
    await page.setViewportSize({ width: 1400, height: 800 });
    await page.setViewportSize({ width: 874, height: 402 });
    await expect(page.locator('cronbi-destek textarea')).toHaveValue('Merhaba');
  });

  test('panel açılmazsa hata yazısı düğmeyi kapatmaz', async ({ page }) => {
    await destegiTaklitEt(page);
    await page.route('**/canli-destek/panel.js*', (rota) => rota.abort());
    await page.goto('./');
    const dugme = page.locator('[data-destek-ac]');
    await dugme.click();
    const uyari = page.locator('cronbi-destek [role="alert"]');
    await expect(uyari).toHaveText(/Yeniden deneyin/);
    await page.unroute('**/canli-destek/panel.js*');
    await dugme.click();
    await expect(page.locator('cronbi-destek textarea')).toBeVisible();
  });

  test('sohbet sitesi kapalıysa yalnız WhatsApp görünür', async ({ page }) => {
    await destegiTaklitEt(page, { acik: false });
    const yanit = page.waitForResponse(/api\.config/);
    await page.goto('./');
    await yanit;
    await page.waitForTimeout(300);
    await expect(page.locator('[data-destek-ac]')).toBeHidden();
    await expect(page.locator('.wa')).toBeVisible();
  });
});
