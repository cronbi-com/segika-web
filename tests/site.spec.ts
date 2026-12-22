import { test, expect, type Page } from '@playwright/test';

const sayfalar = [
  '', 'sgk-tesvik-programi/', 'sgk-vizite-programi/', 'program-ozellikleri/fiyatlandirma/',
  'program-ozellikleri/sgk-tesvik-hesaplama/', 'sgk-isveren-rehberi/sgk-kontrol-listesi/',
  'kategori/sgk-tesvikleri/', 'iletisim/', 'is-ortakligi/', 'kampanya/tesvik/', 'kampanya/otomasyon/', 'kampanya/saglik-raporu/',
  'danismanlik-hizmetleri/', 'hakkimizda/', 'program-ozellikleri/tanitim-videolari-ve-brosur/',
  'is-ortakligi/cozum-ortagi/', 'is-ortakligi/arkadasini-getir/', 'is-ortakligi/marka-elcisi/', 'kariyer/',
  'is-ortakligi/kazanc-plani/', 'is-ortakligi/satis-rehberi/', 'is-ortakligi/kurallar/',
  'portfolio-items/ab-turkiye-lideri/', 'duyurular/page/4/', 'cerez-politikasi-ab/',
  'sgk-isveren-rehberi/sgk-rehberi/', 'kurallar/gizlilik-politikasi/',
  'blog/', 'blog/tum-yazilar/', 'blog/kategori/isg/', 'blog/isveren-sirket-nasil-kurulur/', 'wiki/', 'wiki/tum-maddeler/', 'wiki/isten-cikis-kodu-03/', 'mailing/',
];

const tasmaVeYazi = async (page: Page) =>
  page.evaluate(() => {
    const tasma = document.documentElement.scrollWidth - window.innerWidth;
    const kucuk: string[] = [];
    for (const e of document.querySelectorAll<HTMLElement>('body *')) {
      if (e.closest('.gizli,[aria-hidden="true"]')) continue;
      const metinli = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
      if (!metinli || !e.getClientRects().length) continue;
      const boy = parseFloat(getComputedStyle(e).fontSize);
      if (boy < 14) kucuk.push(`${e.tagName}.${e.className}:${boy}`);
    }
    return { tasma, kucuk };
  });

for (const genislik of [320, 360, 375, 390]) {
  test.describe(`${genislik} px`, () => {
    test.use({ viewport: { width: genislik, height: 760 } });
    for (const s of sayfalar) {
      test(`/${s} yatay taşmaz ve 14 px altı yazı yok`, async ({ page }, info) => {
        test.skip(info.project.name.includes('masaustu') === false && genislik !== 320, 'Telefon projesi yalnız 320 px ile çalışır.');
        await page.goto(s);
        const { tasma, kucuk } = await tasmaVeYazi(page);
        expect(tasma, 'yatay taşma').toBeLessThanOrEqual(0);
        expect(kucuk).toEqual([]);
      });
    }
  });
}

test('masaüstünde sekme fare üzerine gelince değişir', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Fare gerekir.');
  await page.goto('');
  const vizite = page.locator('[data-sekme="vizite"]');
  await vizite.hover();
  await expect(vizite).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-vizite')).toHaveAttribute('data-etkin', '');
  await expect(page.locator('#panel-tesvik')).not.toHaveAttribute('data-etkin', '');
  await vizite.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('[data-sekme="iskur"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-sekme="iskur"]')).toBeFocused();
});

test('telefonda sekme sayfa kaydıkça değişir', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü gerekir.');
  await page.goto('');
  await page.locator('#panel-iskur').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const p = document.getElementById('panel-iskur')!;
    window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4);
  });
  await expect(page.locator('[data-sekme="iskur"]')).toHaveAttribute('aria-current', 'true');
});

test('fiyat kaydırıcısı fiyatları değiştirir', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  const kart = page.locator('[data-paket="tesvik"] [data-tutar]');
  await expect(kart).toHaveText('4.800 TL');
  await expect(page.locator('[data-kaydirici]')).toHaveAttribute('aria-valuetext', '100 çalışan');
  await expect(page.locator('[data-azalt]')).toHaveAttribute('aria-disabled', 'false');
  await page.locator('[data-azalt]').click();
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('50');
  await expect(kart).toHaveText('3.000 TL');
  await expect(page.locator('[data-azalt]')).toHaveAttribute('aria-disabled', 'true');
  await page.locator('[data-arttir]').click();
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('100');
  for (let i = 0; i < 5; i++) await page.locator('[data-arttir]').click();
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('750');
  await expect(kart).toHaveText('Teklif');
  await expect(page.locator('[data-teklif-notu]')).toBeVisible();
  await expect(page.locator('[data-kaydirici]')).toHaveAttribute('aria-valuetext', '750 çalışan');
});

test('karşılaştırma tablosu fiyat kartlarının altında durur', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  const kartlar = await page.locator('.fh__kartlar').boundingBox();
  const tablo = await page.locator('.kt').boundingBox();
  expect(tablo!.y).toBeGreaterThan(kartlar!.y + kartlar!.height);
  await expect(page.getByRole('heading', { name: 'Paket içerikleri', exact: true })).toHaveCount(0);
  await expect(page.getByText('Örnek aylık fiyatlar 25 çalışan içindir.', { exact: false })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Segika’nın aylık işlem hacmi', exact: true })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: '360 Derece Kapsayıcı Danışmanlık Hizmetleri', exact: true })).toHaveCount(0);
});

for (const yol of ['', 'program-ozellikleri/fiyatlandirma/']) {
  test(`${yol || 'ana sayfa'} fiyatı 100 ile açılır, 50'ye iner ve yeniden açılışta sıfırlanır`, async ({ page }) => {
    await page.goto(yol);
    const secici = page.locator('[data-kaydirici]');
    const fiyatlar = page.locator('[data-paket] [data-tutar]');
    await expect(page.locator('[data-calisan-yazi]')).toHaveText('100');
    await expect(fiyatlar).toHaveText(['4.150 TL', '4.800 TL', '6.850 TL']);
    await secici.focus();
    await secici.press('ArrowLeft');
    await expect(secici).toHaveAttribute('aria-valuetext', '50 çalışan');
    await expect(fiyatlar).toHaveText(['2.550 TL', '3.000 TL', '4.250 TL']);
    await expect(page.locator('[data-azalt]')).toHaveAttribute('aria-disabled', 'true');
    await secici.press('ArrowLeft');
    await expect(page.locator('[data-calisan-yazi]')).toHaveText('50');
    await page.locator('[data-arttir]').click();
    await expect(fiyatlar).toHaveText(['4.150 TL', '4.800 TL', '6.850 TL']);
    if (yol) await expect(page.locator('.kt__fiyat')).toHaveText(['4.150 TL', '4.800 TL', '6.850 TL']);
    await page.locator('[data-azalt]').click();
    await page.reload();
    await expect(secici).toHaveAttribute('aria-valuetext', '100 çalışan');
  });
}

test('form hataları gösterir, sunucu yoksa WhatsApp seçeneği sunar', async ({ page }) => {
  await page.goto('iletisim/');
  const form = page.locator('#form-iletisim');
  const adres = await form.getAttribute('data-adres');
  if (adres) await page.route(new URL(adres, page.url()).href, (route) => route.abort());
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('[data-hata-icin="ad"]')).toHaveText('Adınızı ve soyadınızı yazın.');
  await expect(form.locator('[name="ad"]')).toBeFocused();
  await form.locator('[name="ad"]').fill('Ayşe Yılmaz');
  await form.locator('[name="telefon"]').fill('0555 142 71 71');
  await form.locator('[name="onay"]').check();
  await form.locator('button[type="submit"]').click();
  const wa = form.locator('[data-sonuc] a', { hasText: 'WhatsApp' });
  await expect(wa).toBeVisible();
  expect(await wa.getAttribute('href')).toContain('https://wa.me/905551427171?text=');
});

test('klavye odağı çevreleyen halka değil alt çizgidir', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const stil = await page.evaluate(() => {
    const e = document.activeElement as HTMLElement;
    const s = getComputedStyle(e);
    return { outline: s.outlineStyle, golge: s.boxShadow, mod: document.documentElement.hasAttribute('data-klavye') };
  });
  expect(stil.mod).toBe(true);
  expect(stil.outline).toBe('none');
  // Gölge kısa bir geçişle belirir. Geçiş bitene kadar beklenir.
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.activeElement as HTMLElement).boxShadow)).toMatch(/0px 3px 0px 0px/);
  await page.mouse.click(5, 300);
  expect(await page.evaluate(() => document.documentElement.hasAttribute('data-klavye'))).toBe(false);
});

test('hareket merkezi eğriyi kullanır ve azaltılmış harekette durur', async ({ page }) => {
  await page.goto('');
  const egri = await page.locator('.dugme--ana').first().evaluate((e) => getComputedStyle(e).transitionTimingFunction);
  expect(egri).toContain('cubic-bezier(0.65, 0, 0.35, 1)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const anim = await page.locator('.ls__iz').first().evaluate((e) => getComputedStyle(e).animationName);
  expect(anim).toBe('none');
});

test('eski adresten yeni adrese yönlendirir', async ({ page }) => {
  await page.goto('hizmetler/insan-kaynaklari-yonetimi/');
  await expect(page).toHaveURL(/danismanlik\/insan-kaynaklari-yonetimi\/$/);
});

test('sık sorulan sorular açılır ve kapanır', async ({ page }) => {
  await page.goto('');
  const oge = page.locator('.sss__oge').first();
  await oge.locator('summary').click();
  await expect(oge).toHaveAttribute('open', '');
  await oge.locator('summary').click();
  await expect(oge).not.toHaveAttribute('open', '');
});
