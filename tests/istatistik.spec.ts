import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test('ana sayfa istatistik panosu on güncel sayıyı gösterir', async ({ page }) => {
  await page.goto('');
  const pano = page.locator('[data-istatistik-panosu]');
  await expect(pano).toBeVisible();
  for (const d of ['650 milyon TL+', '2,4 milyon+', '100 bin+', '34 bin+', '5,5 bin+', '40 bin+', '19 bin+', '23 bin+', '13 bin+', '1,5 bin+']) {
    await expect(pano.locator('.sayac__gercek', { hasText: d }).first()).toHaveCount(1);
  }
});

test('ana sayfanın ilk ekranı en güçlü sayıları öne çıkarır', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.kh')).toContainText('650 milyon TL+');
  await expect(page.locator('.kh')).toContainText('34 bin+');
});

test('sitede eski istatistik kalmadı', () => {
  const kok = path.resolve('dist');
  const eski = ['1,7 milyon', '1.7 milyon', '1.7 Milyon', '61 bin+', '20 bin+', '360 milyon', '16 bin+', '21 bin+', '60.000’in üzerinde', '20.000’den fazla'];
  const bulunan: string[] = [];
  const gez = (d: string) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) gez(p);
      else if (f.name === 'index.html') {
        const metin = fs.readFileSync(p, 'utf8');
        for (const e of eski) if (metin.includes(e)) bulunan.push(`${path.relative(kok, p)}: ${e}`);
      }
    }
  };
  gez(kok);
  expect(bulunan.slice(0, 10)).toEqual([]);
});

test('pano sayıların SGK’nın değil Segika’nın olduğunu açıkça söyler', async ({ page }) => {
  await page.goto('');
  const pano = page.locator('[data-istatistik-panosu]');
  await expect(pano.locator('h2')).toHaveText('Bu sayılar SGK’nın değil, Segika’nın.');
  const kaynak = pano.locator('.ip__kaynak');
  await expect(kaynak).toContainText('Segika’nın kendi işlem kayıtları');
  await expect(kaynak).toContainText('SGK’nın Türkiye geneli verisi değildir.');
  for (const a of await pano.locator('.ip__aciklama').allTextContents()) expect(a).toContain('Segika');
});

test('panoda anlamı belirsiz oyun ve uydurma rozet adı yoktur', async ({ page }) => {
  await page.goto('');
  const pano = page.locator('[data-istatistik-panosu]');
  await expect(pano.locator('[data-rozet-sayi], .ip__defter')).toHaveCount(0);
  for (const u of ['rozet', 'Rozet', 'Teşvik avcısı', 'Milyon kulübü', 'Gece nöbetçisi', 'Tebrikler']) await expect(pano).not.toContainText(u);
});

test('istatistik panosu 320 px genişlikte taşmaz ve yazı 14 px altına inmez', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('');
  const sonuc = await page.evaluate(() => {
    const pano = document.querySelector('[data-istatistik-panosu]')!;
    const kucuk = [...pano.querySelectorAll<HTMLElement>('*')]
      .filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()))
      .filter((e) => e.getClientRects().length && parseFloat(getComputedStyle(e).fontSize) < 14)
      .map((e) => e.className);
    return { tasma: document.documentElement.scrollWidth - window.innerWidth, kucuk };
  });
  expect(sonuc.tasma).toBeLessThanOrEqual(0);
  expect(sonuc.kucuk).toEqual([]);
});

test('giriş bölümü 320 ve 375 px genişlikte ekrandan taşmaz', async ({ page }) => {
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto('');
    const genis = await page.evaluate(() => ['.kh__metin', '.kh .ust-etiket', '.gs__metin']
      .map((s) => [s, Math.round(document.querySelector(s)!.getBoundingClientRect().right)] as const)
      .filter(([, sag]) => sag > window.innerWidth));
    expect(genis, `${width} px`).toEqual([]);
  }
});

test('çubuk boyu değerle tam orantılıdır ve en küçük değer büyütülmez', async ({ page }) => {
  await page.goto('');
  const oranlar = await page.locator('.ip__cubuk').evaluateAll((l) => l.map((e) => (e as HTMLElement).style.getPropertyValue('--oran')));
  expect(oranlar).toEqual(['100%', '40%', '23%', '1.5%']);
});

test('sayaç, ekrana gelmeden önce son değeri göstermez', async ({ page }) => {
  await page.goto('');
  const kopya = page.locator('[data-istatistik-panosu] .ip__cubuk [data-sayac-kopya]').first();
  await expect(kopya).toHaveText('0');
});

test('JavaScript kapalıyken bütün sayılar ve çubuklar son hâlde görünür', async ({ browser }) => {
  const baglam = await browser.newContext({ javaScriptEnabled: false });
  const page = await baglam.newPage();
  await page.goto('');
  const pano = page.locator('[data-istatistik-panosu]');
  await expect(pano.locator('.ip__cubuk [data-sayac-kopya]').first()).toHaveText('100');
  await baglam.close();
});

test('alt bilgi, sayıların güncel kaynağını gösterir', async ({ page }) => {
  await page.goto('hakkimizda/');
  const kaynak = page.locator('footer .kaynak').first();
  await expect(kaynak).toContainText('Segika’nın kendi aylık işlem kayıtları');
  await expect(page.locator('footer')).not.toContainText('Temmuz 2025');
});
