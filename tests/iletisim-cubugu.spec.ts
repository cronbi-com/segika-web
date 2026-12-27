import { test, expect, type Page } from '@playwright/test';
import { destekAdresi, destegiTaklitEt } from './yardimci/canli-destek';

// Sınır iki dosyada yazar: src/styles/tokens.css ve src/components/IletisimCubugu.astro. 80rem = 1280 px.
const SINIR = 1280;
const SAYFALAR = ['', 'hakkimizda/', 'iletisim/', 'fiyatlar/', 'blog/', 'YAZI', 'wiki/', 'is-ortakligi/', 'is-ortakligi/kazanc-plani/', 'kampanya/tesvik/', 'mailing/'];
const DAR = [320, 360, 390, 768, SINIR - 1];
const GENIS = [SINIR, SINIR + 1, 1366];

async function ac(page: Page, yol: string) {
  await destegiTaklitEt(page);
  await page.goto(yol === 'YAZI' ? 'blog/' : yol);
  if (yol === 'YAZI') {
    const yazi = await page.locator('main article a[href*="/blog/"], main li a[href*="/blog/"]').evaluateAll((l) => (l as HTMLAnchorElement[]).map((a) => a.href).find((h) => !/\/(kategori|tum-yazilar)\//.test(h) && !/\/blog\/([?#].*)?$/.test(h)));
    await page.goto(yazi!);
  }
  if (destekAdresi) await expect(page.locator('[data-destek-ac]')).toBeVisible();
}

const tasma = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Çubuk 320 × 700 ekranın içinde kalır. Telefonda innerWidth sayfayla genişler, bu yüzden ölçü sabittir. */
async function cubukEkranda(page: Page) {
  const kutu = () => page.locator('[data-iletisim-cubugu]').evaluate((e) => { const k = e.getBoundingClientRect(); return [k.left, k.right, Math.round(k.bottom)]; });
  await expect.poll(kutu).toEqual([0, 320, 700]);
}

/** Ekranda görünen sabit öğeler. Üst menü ve ekran okuyucu yazıları sayılmaz. */
const sabitler = (page: Page) => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('body *')]
  .filter((e) => getComputedStyle(e).position === 'fixed' && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.ust'))
  .map((e) => ({ ad: String(e.className), k: e.getBoundingClientRect() }))
  .filter(({ k }) => k.width > 1 && k.height > 1)
  .map(({ ad, k }) => ({ ad, sol: k.left, sag: innerWidth - k.right, ust: k.top, alt: innerHeight - k.bottom })));

/** Düğmenin yatay aralığına giren yazılar. Sayfa kayınca düğme bu yazıların üstüne gelir. Akan şeritler sayılmaz. */
const ortulenYazilar = (page: Page) => page.evaluate(() => {
  const sol = Math.min(...[...document.querySelectorAll<HTMLElement>('.wa, .cd:not([hidden])')].map((e) => e.getBoundingClientRect().left));
  const sonuc: string[] = [];
  const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
    const e = d.parentElement!;
    if (!d.textContent!.trim() || e.closest('[data-iletisim-cubugu], script, style, .gizli, [aria-hidden="true"]') || !e.checkVisibility({ visibilityProperty: true })) continue;
    const aralik = document.createRange();
    aralik.selectNodeContents(d);
    let sag = Math.max(...[...aralik.getClientRects()].map((k) => k.right), 0);
    for (let a: HTMLElement | null = e; a && a !== document.body; a = a.parentElement) {
      if (getComputedStyle(a).overflowX !== 'visible') sag = Math.min(sag, a.getBoundingClientRect().right);
    }
    if (sag > sol) sonuc.push(`${e.className || e.tagName}: ${d.textContent!.trim().slice(0, 40)}`);
  }
  return sonuc;
});

test.describe('sayfa türleri', () => {
  for (const yol of SAYFALAR) {
    test(`/${yol} düğmeler yazıları örtmez`, async ({ page }, info) => {
      test.skip(!info.project.name.endsWith('masaustu'), 'Genişlikler bu testte ayarlanır.');
      test.setTimeout(60_000);
      await page.setViewportSize({ width: 390, height: 844 });
      await ac(page, yol);
      for (const width of DAR) {
        await test.step(`${width} px`, async () => {
          await page.setViewportSize({ width, height: 844 });
          expect(await tasma(page)).toBeLessThanOrEqual(0);
          const cubuk = (await page.locator('[data-iletisim-cubugu]').boundingBox())!;
          expect(cubuk.x).toBe(0);
          expect(cubuk.width).toBe(await page.evaluate(() => document.documentElement.clientWidth));
          expect(cubuk.y + cubuk.height).toBeCloseTo(844, 0);
          expect(cubuk.height).toBeLessThanOrEqual(56);
          // Sabit öğe ya çubuktur ya da çubuğun hemen üstünde, ekran boyunca duran kampanya satırıdır.
          for (const s of await sabitler(page)) {
            expect(s.sol, s.ad).toBeCloseTo(0, 0);
            expect(s.sag, s.ad).toBeLessThanOrEqual(16);
            expect(s.alt, s.ad).toBeLessThanOrEqual(cubuk.height + 1);
          }
          // Sayfanın sonunda hiçbir içerik çubuğun altında kalmaz.
          await expect.poll(() => page.evaluate(() => {
            scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
            const engel = Math.min(...[...document.querySelectorAll('[data-iletisim-cubugu], [data-yapisik]')].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect().top));
            return Math.max(...[...document.querySelectorAll('footer')].map((e) => [...e.querySelectorAll('p, a, li')].map((o) => o.getBoundingClientRect().bottom)).flat()) - engel;
          })).toBeLessThanOrEqual(0);
          await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
        });
      }
      for (const width of GENIS) {
        await test.step(`${width} px`, async () => {
          await page.setViewportSize({ width, height: 900 });
          expect(await tasma(page)).toBeLessThanOrEqual(0);
          expect((await page.locator('.wa').boundingBox())!.width).toBe(56);
          expect(await ortulenYazilar(page)).toEqual([]);
        });
      }
    });
  }
});

test('çubuktaki düğmeler ekran döndüğünde ve menü açıkken doğru davranır', async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('telefon'), 'Telefon görünümü gerekir.');
  await ac(page, '');
  const cubuk = page.locator('[data-iletisim-cubugu]');
  for (const dugme of await cubuk.locator('a, button:visible').all()) expect((await dugme.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.locator('[data-mobil-dugme]').click();
  await expect(cubuk).toHaveAttribute('inert', '');
  await page.keyboard.press('Escape');
  await expect(cubuk).not.toHaveAttribute('inert', '');
  await page.setViewportSize({ width: 874, height: 402 });
  expect((await cubuk.boundingBox())!.height).toBeLessThanOrEqual(56);
});

test('yatay telefonda kampanya düğmesi çubukla aynı satırdadır', async ({ page }) => {
  await page.setViewportSize({ width: 874, height: 402 });
  await ac(page, 'kampanya/tesvik/');
  const cta = (await page.locator('[data-yapisik] a').boundingBox())!;
  const wa = (await page.locator('.wa').boundingBox())!;
  expect(cta.y).toBeCloseTo(wa.y, 0);
  expect(cta.x + cta.width).toBeLessThan(wa.x);
  await page.locator('#form').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-yapisik] a')).toBeVisible();
});

test('yazı iki kat büyüyünce çubuk taşmaz', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await ac(page, '');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await cubukEkranda(page);
  for (const dugme of await page.locator('[data-iletisim-cubugu]').locator('a, button:visible').all()) {
    expect(await dugme.evaluate((e) => e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight)).toBe(true);
  }
});

test.describe('JavaScript kapalıyken', () => {
  test.use({ javaScriptEnabled: false });
  test('WhatsApp bağlantısı çalışır, canlı destek görünmez', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.wa')).toBeVisible();
    await expect(page.locator('.wa')).toHaveAttribute('href', /wa\.me|whatsapp/);
    await expect(page.locator('[data-destek-ac]:visible')).toHaveCount(0);
  });
});

test.describe('canlı destek açıkken çubuk', () => {
  test.skip(!destekAdresi, 'Derlemede sohbet adresi verilmedi.');
  test.use({ viewport: { width: 390, height: 844 } });

  test('yazı iki kat büyükken okunmamış sayısı çubuğu taşırmaz', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await destegiTaklitEt(page, { mesajlar: [1, 2].map((n) => ({ id: String(n), from: 'agent', at: n, text: 'Merhaba.', name: 'Ekip' })) });
    await page.addInitScript(() => localStorage.setItem('cronbi-destek:segika', JSON.stringify({ t: 'deneme', s: Date.now() + 3_600_000, o: 0 })));
    await page.goto('hakkimizda/');
    await expect(page.locator('[data-destek-sayi]')).toHaveText('2');
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await cubukEkranda(page);
    const kutu = (await page.locator('[data-destek-ac]').boundingBox())!;
    expect(kutu.x + kutu.width).toBeLessThanOrEqual(320);
    expect(await page.locator('[data-destek-ac]').evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  });

  test('kampanyada hata yazısı görüşme düğmesini örtmez', async ({ page }) => {
    await page.route('**/canli-destek/panel.js*', (rota) => rota.abort());
    await ac(page, 'kampanya/tesvik/');
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    await expect(page.locator('[data-yapisik]')).not.toHaveAttribute('data-gizli', /.*/);
    await page.locator('[data-destek-ac]').click();
    const uyari = page.locator('cronbi-destek [role="alert"]');
    await expect(uyari).toHaveText(/Yeniden deneyin/);
    await expect.poll(async () => {
      const [u, c] = [(await uyari.boundingBox())!, (await page.locator('[data-yapisik]').boundingBox())!];
      return u.y + u.height - c.y;
    }).toBeLessThanOrEqual(0);
  });

  test('canlı destek gelince WhatsApp yer değiştirmez', async ({ page }) => {
    await destegiTaklitEt(page);
    let birak = () => {};
    const bekle = new Promise<void>((t) => { birak = t; });
    await page.route(/api\.config/, async (rota) => { await bekle; await rota.fallback(); });
    await page.goto('./');
    const once = await page.locator('.wa').boundingBox();
    birak();
    await expect(page.locator('[data-destek-ac]')).toBeVisible();
    expect(await page.locator('.wa').boundingBox()).toEqual(once);
  });

  test('klavyeyle odaklanan düğme işaretlenir ve Enter paneli açar', async ({ page, browserName }) => {
    await ac(page, '');
    await page.locator('.wa').focus();
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    const dugme = page.locator('[data-destek-ac]');
    await expect(dugme).toBeFocused();
    await expect(dugme).not.toHaveCSS('box-shadow', 'none');
    await page.keyboard.press('Enter');
    await expect(page.locator('cronbi-destek textarea')).toBeVisible();
  });
});

test('ana ekran çizgisi olan telefonda çubuk ve sayfa sonu yukarı kalkar', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Güvenli alanı yalnız Chromium taklit eder.');
  await page.setViewportSize({ width: 390, height: 844 });
  const uc = await page.context().newCDPSession(page);
  await uc.send('Emulation.setSafeAreaInsetsOverride', { insets: { bottom: 34, bottomMax: 34 } });
  await ac(page, '');
  const wa = (await page.locator('.wa').boundingBox())!;
  expect(wa.y + wa.height).toBeLessThanOrEqual(844 - 34);
  const [cubuk, pay] = await page.evaluate(() => [document.querySelector('[data-iletisim-cubugu]')!.getBoundingClientRect().height, parseFloat(getComputedStyle(document.body).paddingBottom)]);
  expect(pay).toBeCloseTo(cubuk, 0);
});
