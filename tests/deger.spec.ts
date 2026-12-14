import { test, expect } from '@playwright/test';

// Değer önerileri. Kaynak: Segika destek ekibiyle toplantı, 1 Aralık 2026.

test('ana sayfada en çok kullanılan üç işlem ve iş kazası açıklaması bulunur', async ({ page }) => {
  await page.goto('');
  const pano = page.getByRole('region', { name: 'Bu sayılar SGK’nın değil, Segika’nın.' });
  await expect(pano.locator('.ip__kart .sayac__gercek').first()).toHaveText('650 milyon TL+');
  await expect(pano).not.toContainText('Segika tanıtım broşürü');
  await expect(pano).not.toContainText('6111, 3294 ve 2828');
  const bolum = page.getByRole('region', { name: 'Müşterilerimiz en çok bu üç işi Segika’ya bırakıyor.' });
  await expect(bolum.locator('h3')).toHaveText([
    'Sağlık raporu onayı',
    'İŞKUR işgücü çizelgesi',
    'Kimlik bildirimi',
  ]);
  await expect(bolum.getByRole('link', { name: 'İş kazası takibini okuyun' })).toHaveAttribute('href', /\/program-ozellikleri\/sgk-is-kazasi-takibi\/$/);
});

test('sağlık raporu kampanya sayfası tek hedefe gider ve dizine girmez', async ({ page }) => {
  await page.goto('kampanya/saglik-raporu/');
  await expect(page.locator('h1')).toContainText('SMS kodunu');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('form[data-form]')).toHaveAttribute('data-kaynak', 'kampanya-saglik-raporu');
  await expect(page.locator('input[name="ilgi"][value="otomasyon"]')).toBeChecked();
});

test('iş kazası sayfası Segika’nın onaylamadığını açıkça söyler', async ({ page }) => {
  await page.goto('program-ozellikleri/sgk-is-kazasi-takibi/');
  await expect(page.locator('main')).toContainText('Segika iş kazasını sizin yerinize onaylamaz.');
});

test('İŞKUR ve kimlik bildirimi sayfaları zaman kazancını anlatır', async ({ page }) => {
  await page.goto('program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/');
  await expect(page.locator('main')).toContainText('İŞKUR sitesine girip şifre yazmazsınız.');
  await page.goto('program-ozellikleri/otomatik-kimlik-bildirimi/');
  await expect(page.locator('main')).toContainText('her gece');
});

test('MYK sayfası belgenin teşvik süresine etkisini anlatır', async ({ page }) => {
  await page.goto('program-ozellikleri/myk-analizi-ve-takibi/');
  await expect(page.locator('main')).toContainText('teşvik süresi 6 aya kadar uzayabilir');
});

test('İŞKUR çizelgesi sayfası 10 işçi sınırını ve süreyi yazar', async ({ page }) => {
  await page.goto('program-ozellikleri/iskur-isgucu-cizelgesi/');
  await expect(page.locator('main')).toContainText('Aynı ilde en az 10 işçi çalıştıran özel sektör işvereni çizelgeyi her ay verir.');
  await expect(page.locator('main')).toContainText('takip eden ayın sonuna kadar');
});

test('tanıtım videosu kapaktan başlatılır ve oynatma kontrolleri açılır', async ({ page }) => {
  await page.goto('#tanitim-videosu');
  const oynat = page.getByRole('button', { name: 'Tanıtım videosunu oynat' });
  const video = page.locator('#tanitim-videosu video');
  await expect(video).toHaveCSS('object-fit', 'cover');
  await oynat.click();
  await expect(oynat).toBeHidden();
  await expect.poll(() => video.evaluate((eleman: HTMLVideoElement) => eleman.currentTime)).toBeGreaterThan(0);
  await expect(video).toHaveJSProperty('controls', true);
  await expect(video).toHaveCSS('object-fit', 'contain');
});

test('uygulama ekranı laptopta büyütülür ve Escape ile kapanınca odak geri döner', async ({ page }) => {
  await page.goto('iskur-bildirimi-programi/');
  const ekran = page.locator('.dizustu [aria-haspopup="dialog"]').first();
  const kutu = await ekran.boundingBox();
  expect(kutu!.width / kutu!.height).toBeCloseTo(1.6, 2);
  await expect(ekran.locator('img')).toHaveCSS('object-fit', 'contain');
  await ekran.click();
  const pencere = page.getByRole('dialog');
  await expect(pencere).toBeVisible();
  await expect(pencere.getByRole('button', { name: 'Ekran görüntüsünü kapat' })).toBeFocused();
  const gorsel = pencere.locator('img');
  await expect.poll(() => gorsel.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(await gorsel.getAttribute('src')).toBe(await ekran.evaluate((a: HTMLAnchorElement) => a.href));
  await page.keyboard.press('Escape');
  await expect(pencere).toBeHidden();
  await expect(ekran).toBeFocused();
});
