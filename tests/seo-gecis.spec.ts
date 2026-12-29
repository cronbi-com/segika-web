import { test, expect } from '@playwright/test';
import seo from '../src/icerik/gecis-seo.json' with { type: 'json' };
import { gecisRobots, gecisSeo } from '../src/lib/gecis';
import { konuArsivleri } from '../src/data/konu-arsivleri';
import { istatistik } from '../src/data/site';
import canli from '../src/icerik/canli-icerik.json' with { type: 'json' };
import arsivler from '../src/icerik/gecis-arsiv.json' with { type: 'json' };

const site = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const kimlikBannerYolu = '/portfolio-items/ab-otomatik-kimlik-bildirimi/';
const saglikBannerYolu = '/portfolio-items/ab-otomatik-saglik-raporu-onaylama/';
const konuYollari = [
  '/konu/insan-kaynaklari-araclari/',
  '/konu/iskur-araclari/',
  '/konu/myk-belge-sorgulama/',
  '/konu/raporlar/',
  '/konu/sgk-otomasyon/',
  '/konu/sgk-tesvik-hesaplama/',
  '/konu/sgk-vizite-sistemi/',
  '/konu/sgk-yardimci-araclar/',
] as const;

test('92 ortak adres tek canonical ve doğrulanmış SEO etiketleri sunar', async ({ request, page, baseURL }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'HTTP ve SEO çıktısı tarayıcı projesinden bağımsızdır.');
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  const ahmetYollari = Object.keys(canli);
  expect(ahmetYollari).toHaveLength(46);
  expect(Object.keys(seo)).toHaveLength(92);
  expect(Object.keys(seo)).toEqual(expect.arrayContaining([...ahmetYollari, '/portfolio-items/', kimlikBannerYolu, saglikBannerYolu, ...konuYollari]));
  const gorseller = new Set<string>();
  for (const yol of Object.keys(seo)) {
    const meta = gecisSeo[yol]!;
    const url = taban + yol;
    const siteUrl = new URL(url, site).href;
    const yanit = await request.get(url, { maxRedirects: 0 });
    expect(yanit.status(), yol).toBe(200);
    expect(yanit.headers()['content-type'], yol).toContain('text/html');
    const html = await yanit.text();
    const baslik = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const degerler = (selector: string, attr: string) =>
        [...doc.querySelectorAll(selector)].map((el) => el.getAttribute(attr));
      return {
        title: [...doc.querySelectorAll('head title')].map((el) => el.textContent),
        canonical: degerler('link[rel=canonical]', 'href'),
        description: degerler('meta[name=description]', 'content'),
        robots: degerler('meta[name=robots]', 'content'),
        ogUrl: degerler('meta[property="og:url"]', 'content'),
        ogImage: degerler('meta[property="og:image"]', 'content'),
        ogTitle: degerler('meta[property="og:title"]', 'content'),
        ogType: degerler('meta[property="og:type"]', 'content'),
        ogDescription: degerler('meta[property="og:description"]', 'content'),
        twitterCard: degerler('meta[name="twitter:card"]', 'content'),
        twitterTitle: degerler('meta[name="twitter:title"]', 'content'),
        twitterDescription: degerler('meta[name="twitter:description"]', 'content'),
        twitterImage: degerler('meta[name="twitter:image"]', 'content'),
        ogImageSecure: degerler('meta[property="og:image:secure_url"]', 'content'),
        ogImageWidth: degerler('meta[property="og:image:width"]', 'content'),
        ogImageHeight: degerler('meta[property="og:image:height"]', 'content'),
        ogImageType: degerler('meta[property="og:image:type"]', 'content'),
        updated: degerler('meta[property="og:updated_time"]', 'content'),
        modified: degerler('meta[property="article:modified_time"]', 'content'),
        published: degerler('meta[property="article:published_time"]', 'content'),
        section: degerler('meta[property="article:section"]', 'content'),
        tags: degerler('meta[property="article:tag"]', 'content'),
        author: degerler('meta[name="author"]', 'content'),
        previous: degerler('head link[rel="prev"]', 'href'),
        next: degerler('head link[rel="next"]', 'href'),
        schema: [...doc.querySelectorAll('head script[type="application/ld+json"]')]
          .map((el) => JSON.parse(el.textContent || '{}')),
        refresh: doc.querySelector('meta[http-equiv="refresh"]') !== null,
        h1: [...doc.querySelectorAll('main h1')].map((el) => el.textContent?.trim()),
        govde: doc.querySelector('main')?.textContent?.trim().length ?? 0,
      };
    }, html);
    expect(baslik.refresh, yol).toBe(false);
    expect(baslik.h1, yol).toHaveLength(1);
    expect(baslik.h1[0], yol).toBeTruthy();
    const canliBaslik = yol === kimlikBannerYolu
      ? 'AB Otomatik Kimlik Bildirimi'
      : yol === saglikBannerYolu
        ? 'AB Otomatik Sağlık Raporu Onaylama'
        : canli[yol as keyof typeof canli]?.baslik || konuArsivleri[yol.split('/')[2]]?.baslik || arsivler[yol as keyof typeof arsivler]?.title;
    if (canliBaslik) expect(baslik.h1[0], yol).toBe(canliBaslik);
    expect(baslik.govde, yol).toBeGreaterThan(40);
    expect(baslik.title, yol).toEqual([meta.title]);
    expect(baslik.robots, yol).toEqual([gecisRobots]);
    expect(baslik.canonical, yol).toEqual([siteUrl]);
    expect(baslik.ogUrl, yol).toEqual([siteUrl]);
    expect(baslik.description, yol).toHaveLength(1);
    expect(baslik.description[0], yol).toBeTruthy();
    if (meta.description) expect(baslik.description, yol).toEqual([meta.description]);
    expect(baslik.ogTitle, yol).toEqual([meta.ogTitle || meta.title]);
    expect(baslik.ogType, yol).toEqual([meta.ogType]);
    expect(baslik.ogDescription, yol).toEqual([meta.description]);
    const siteYolu = (yol: string) => new URL(taban + yol, site).href;
    expect(baslik.ogImage, yol).toEqual([siteYolu(meta.ogImage)]);
    expect(baslik.ogImageSecure, yol).toEqual(meta.ogImageSecure ? [siteYolu(meta.ogImage)] : []);
    expect(baslik.ogImageWidth, yol).toEqual([String(meta.ogImageWidth)]);
    expect(baslik.ogImageHeight, yol).toEqual([String(meta.ogImageHeight)]);
    expect(baslik.ogImageType, yol).toEqual([meta.ogImageType]);
    expect(baslik.twitterCard, yol).toHaveLength(1);
    expect(['summary', 'summary_large_image'], yol).toContain(baslik.twitterCard[0]);
    expect(baslik.twitterTitle, yol).toEqual([baslik.ogTitle[0]]);
    expect(baslik.twitterDescription, yol).toEqual([meta.description]);
    expect(baslik.twitterImage, yol).toEqual([siteYolu(meta.ogImage)]);
    expect(baslik.updated, yol).toEqual(meta.ogUpdatedTime ? [meta.ogUpdatedTime] : []);
    expect(baslik.modified, yol).toEqual(meta.articleModifiedTime ? [meta.articleModifiedTime] : []);
    expect(baslik.published, yol).toEqual(meta.articlePublishedTime ? [meta.articlePublishedTime] : []);
    expect(baslik.section, yol).toEqual(meta.articleSection ? [meta.articleSection] : []);
    expect(baslik.tags, yol).toEqual(meta.articleTags ?? []);
    expect(baslik.author, yol).toEqual(meta.author ? [meta.author] : []);
    expect(baslik.previous, yol).toEqual(meta.previous ? [siteYolu(meta.previous)] : []);
    expect(baslik.next, yol).toEqual(meta.next ? [siteYolu(meta.next)] : []);
    if (meta.schema) {
      expect(baslik.schema, yol).toHaveLength(1);
      expect(baslik.schema[0]['@graph'], yol).toEqual(expect.arrayContaining([
        expect.objectContaining({ '@type': 'Organization', url: siteYolu('/') }),
        expect.objectContaining({ '@type': 'WebSite', url: siteYolu('/') }),
        expect.objectContaining({ '@type': meta.schema, url: siteUrl }),
      ]));
      if (meta.schemaProfile) {
        const sayfa = baslik.schema[0]['@graph'].find((oge: { '@type': string }) => oge['@type'] === 'ProfilePage');
        expect(sayfa.mainEntity, yol).toEqual({ '@type': 'Person', name: meta.schemaProfile, url: siteUrl });
      }
    } else {
      expect(baslik.schema, yol).toHaveLength(0);
    }
    gorseller.add(meta.ogImage);
  }
  for (const gorsel of gorseller) {
    const yanit = await request.get(taban + gorsel, { maxRedirects: 0 });
    expect(yanit.status(), gorsel).toBe(200);
    expect(yanit.headers()['content-type'], gorsel).toMatch(/^image\//);
  }
});

test('yeni blog ve wiki sayfaları kendi paylaşım görsellerini, kampanya noindex kararını korur', async ({ page, baseURL }) => {
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  for (const yol of ['blog/bordro-fazla-mesai-nasil-hesaplanir/', 'wiki/4a-sigortaliligi/']) {
    await page.goto(yol);
    const siteUrl = new URL(`${taban}/${yol}`, site).href;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    const gorsel = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(gorsel?.startsWith(new URL(`${taban}/gorsel/stok/`, site).href)).toBe(true);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', gorsel!);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  }
  await page.goto('kampanya/tesvik/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('head script[type="application/ld+json"]')).toHaveCount(0);
});

test('duyuru sayfalaması ve arşiv üyeleri kaynak sırasını korur', async ({ page }) => {
  await page.goto('duyurular/');
  const sayfalama = page.getByRole('navigation', { name: 'Duyuru sayfaları' });
  for (const i of [1, 2, 3, 4, 5] as const) {
    if (i > 1) await sayfalama.getByRole('link', { name: `Sayfa ${i}`, exact: true }).click();
    const yol = i === 1 ? '/duyurular/' : `/duyurular/page/${i}/` as const;
    await expect(sayfalama.locator('[aria-current=page]')).toHaveText(String(i));
    const liste = page.locator('main ul.arsiv');
    await expect(liste.locator('h2')).toHaveText(arsivler[yol].items.map(({ title }) => title));
    await expect(liste.locator('time')).toHaveText(arsivler[yol].items.map(({ date }) => date));
    await expect(liste.locator('.arsiv__devam').first()).toHaveText('Devamını oku');
    await expect(liste.locator('a[href$="#respond"]')).toHaveCount(0);
    await expect(sayfalama.locator('a[rel=prev]')).toHaveCount(i > 1 ? 1 : 0);
    await expect(sayfalama.locator('a[rel=next]')).toHaveCount(i < 5 ? 1 : 0);
  }
  await page.goto('kategori/duyurular/');
  await expect(page.getByText('Bu kategoride henüz duyuru yok.')).toBeVisible();
  await page.getByRole('link', { name: 'Tüm duyurular' }).click();
  await expect(page).toHaveURL(/\/duyurular\/$/);
  await page.goto('author/ahmet-seker/');
  await expect(page.getByText('Bu arşivde henüz yazı yok.')).toBeVisible();
});

test('Türkiye Lideri canlı görselle açılır ve arşivden kendi adresine bağlanır', async ({ page }) => {
  await page.goto('portfolio_category/banner/');
  await page.getByRole('link', { name: 'Segika’nın işlem hacmi' }).click();
  await expect(page).toHaveURL(/\/portfolio-items\/ab-turkiye-lideri\/$/);
  await expect(page.getByRole('heading', { name: 'Segika’nın işlem hacmi', level: 1 })).toBeVisible();
  await expect(page.locator('.lider__sayi')).toHaveText(`${istatistik('calisan').deger} ${istatistik('calisan').aciklama}.`);
  await expect(page.locator('main')).not.toContainText(/1[.,]7 milyon|en büyük|zirvede/i);
  const gorsel = page.locator('main img[src$="/sgk-lider.svg"]');
  await expect.poll(() => gorsel.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
});

test('kimlik bildirimi bannerı dört arşivden yerel özgün detayı açar', async ({ page, baseURL }) => {
  for (const arsiv of ['portfolio-items/', 'portfolio_skills/banner/', 'portfolio_category/banner/', 'portfolio_skills/anasayfa-banner/']) {
    await page.goto(arsiv);
    await page.getByRole('link', { name: 'AB Otomatik Kimlik Bildirimi', exact: true }).click();
    await expect(page).toHaveURL(new URL(kimlikBannerYolu.slice(1), baseURL).href);
    await expect(page.getByRole('heading', { name: 'AB Otomatik Kimlik Bildirimi', level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: /SGK Verileriyle Otomatik Kimlik Bildirimi/ })).toBeVisible();
    await expect.poll(() => page.locator('main img[src$="/kimlik-bildirimi4.svg"]')
      .evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByRole('link', { name: 'İnceleyin', exact: true }).click();
  await expect(page).toHaveURL(new URL('kimlik-bildirimi-programi/', baseURL).href);
});

test('sağlık raporu bannerı dört arşivde yerel detayı açar', async ({ page, baseURL }) => {
  for (const arsiv of ['portfolio-items/', 'portfolio_skills/banner/', 'portfolio_category/banner/', 'portfolio_skills/anasayfa-banner/']) {
    await page.goto(arsiv);
    await page.getByRole('link', { name: 'AB Otomatik Sağlık Raporu Onaylama', exact: true }).click();
    await expect(page).toHaveURL(new URL(saglikBannerYolu.slice(1), baseURL).href);
    await expect(page.getByRole('heading', { name: 'AB Otomatik Sağlık Raporu Onaylama', level: 1 })).toBeVisible();
    await expect.poll(() => page.locator('main img').first()
      .evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('program kategorisi ve yazar arşivi konu kartlarını yerelde açar', async ({ page, baseURL }) => {
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  for (const arsiv of ['author/admin/', 'kategori/program-ozellikleri/']) {
    await page.goto(arsiv);
    for (const yol of konuYollari) {
      await expect(page.locator(`main .arsiv__konular a[href="${taban}${yol}"]`).first()).toBeVisible();
    }
  }
  for (const yol of konuYollari) {
    await page.goto('kategori/program-ozellikleri/');
    await page.locator(`main .arsiv__konular a[href="${taban}${yol}"]`).first().click();
    await expect(page).toHaveURL(new URL(yol.slice(1), baseURL).href);
    await expect(page.locator('main ul.konu-arsiv h2, main ul.tesvik-arsiv h2, main ul.vizite-arsiv h2')).toHaveText(arsivler[yol].items.map(({ title }) => title));
  }
});

test('rehberin araması ve çerez politikasındaki ana sayfa bağlantıları önizlemede kalır', async ({ page, baseURL }) => {
  await page.goto('kategori/sgk-isveren-rehberi/?s=gecici+is+devri');
  expect(await page.getByRole('search').evaluate((form: HTMLFormElement) => form.action))
    .toBe(new URL('kategori/sgk-isveren-rehberi/', baseURL).href);
  await expect(page.locator('main .arsiv > li:visible')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Geçici İş Devri', exact: true })).toBeVisible();
  await page.goto('cerez-politikasi-ab/');
  const anaSayfa = page.getByRole('link', { name: 'https://www.segika.com', exact: true });
  await expect(anaSayfa).toHaveCount(2);
  for (const link of await anaSayfa.all()) {
    expect(await link.evaluate((a: HTMLAnchorElement) => a.href)).toBe(baseURL);
  }
});

test('ana sayfada danışmanlık kartlarının bağlantıları hizmet metninin altında kalır', async ({ page }) => {
  await page.goto('./');
  const kartlar = page.locator("[data-canli-bolum='hizmetler'] .dk__kart");
  await expect(kartlar).toHaveCount(3);
  await page.evaluate(() => document.fonts.ready);
  for (const kart of await kartlar.all()) {
    const baglanti = kart.locator('.dk__bag');
    await expect(baglanti).toBeVisible();
    await expect(kart.locator('li')).toHaveCount(4);
    const metinKutusu = (await kart.locator('ul').boundingBox())!;
    const baglantiKutusu = (await baglanti.boundingBox())!;
    const kartKutusu = (await kart.boundingBox())!;
    expect(baglantiKutusu.y).toBeGreaterThan(metinKutusu.y + metinKutusu.height);
    expect(baglantiKutusu.y + baglantiKutusu.height).toBeLessThan(kartKutusu.y + kartKutusu.height);
  }
});

test('admin arşivinde kart ölçüleri ve iç boşluklar eşittir', async ({ page }) => {
  await page.goto('author/admin/');
  const kartlar = page.locator('main .arsiv > li');
  await expect(kartlar).toHaveCount(arsivler['/author/admin/'].items.length);
  await page.evaluate(() => document.fonts.ready);
  const olculer = await kartlar.evaluateAll((kartlar) => kartlar.map((kart) => {
    const { width, height } = kart.getBoundingClientRect();
    const { paddingTop, paddingRight, paddingBottom, paddingLeft } = getComputedStyle(kart);
    return {
      genislik: Math.round(width),
      yukseklik: Math.round(height),
      bosluk: [paddingTop, paddingRight, paddingBottom, paddingLeft],
      konuKartIcinde: kart.querySelector('.arsiv__konular') !== null,
      tasma: kart.scrollWidth > kart.clientWidth + 1 || kart.scrollHeight > kart.clientHeight + 1,
    };
  }));
  const [ilk] = olculer;
  expect(ilk.genislik).toBeGreaterThan(0);
  expect(ilk.yukseklik).toBeGreaterThan(0);
  expect(new Set(ilk.bosluk).size).toBe(1);
  expect(parseFloat(ilk.bosluk[0])).toBeGreaterThan(0);
  for (const kart of olculer) {
    expect(kart).toEqual({ ...ilk, konuKartIcinde: true, tasma: false });
  }
});

test('program ve rehber arşivlerinde konu bağlantıları kart içinde hizalanır', async ({ page }) => {
  for (const yol of ['kategori/program-ozellikleri/', 'kategori/sgk-isveren-rehberi/']) {
    await page.goto(yol);
    const kartlar = page.locator('main .arsiv > li');
    await expect(kartlar.first().locator('.arsiv__konular a').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const sonuc = await kartlar.evaluateAll((kartlar) => {
      const olculer = kartlar.map((kart) => kart.getBoundingClientRect());
      const bosluklar = kartlar.map((kart) => getComputedStyle(kart).padding);
      const boyutFarki = (degerler: number[]) => Math.max(...degerler) - Math.min(...degerler);
      return {
        genislikFarki: boyutFarki(olculer.map((kutu) => kutu.width)),
        hizali: olculer.every((kutu, i) => i === 0 || Math.abs(kutu.top - olculer[i - 1].top) > 1
          || Math.abs(kutu.height - olculer[i - 1].height) <= 1),
        boslukSayisi: new Set(bosluklar).size,
      };
    });
    expect(sonuc.boslukSayisi, yol).toBe(1);
    expect(sonuc.genislikFarki, yol).toBeLessThanOrEqual(1);
    expect(sonuc.hizali, yol).toBe(true);
  }
  await page.getByRole('searchbox').fill('gecici is devri');
  await expect(page.locator('main .arsiv > li:visible')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Geçici İş Devri', exact: true })).toBeVisible();
});

test('eski fiyat kısayolu özgün fiyatlandırma adresini açar', async ({ page }) => {
  await page.goto('fiyatlar/');
  await expect(page).toHaveURL(/\/program-ozellikleri\/fiyatlandirma\/$/);
  await expect(page.locator('[data-kaydirici]')).toBeVisible();
});

test('çerez ve gizlilik sayfaları kaynak politika metinlerini gösterir', async ({ page }) => {
  await page.goto('cerez-politikasi-ab/');
  await expect(page.getByRole('heading', { name: '10. İletişim detayları' })).toBeVisible();
  await page.getByText('Google Analytics', { exact: true }).click();
  await expect(page.getByRole('link', { name: '_ga', exact: true })).toBeVisible();
  await page.goto('gizlilik/');
  await expect(page.getByRole('heading', { name: '8. Veri Sahibinin Hakları' })).toBeVisible();
});


test('Portfolio kökü üç tanıtımı gösterir ve arşivlerden erişilir', async ({ page, request, baseURL }) => {
  const yanit = await page.goto('portfolio-items/');
  expect(yanit?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: 'Portfolio', level: 1 })).toBeVisible();
  await expect(page.locator('meta[http-equiv="refresh"]')).toHaveCount(0);
  const kartlar = page.locator('main .arsiv--tanitim > li');
  const ogeler = arsivler['/portfolio_category/banner/'].items;
  await expect(kartlar).toHaveCount(3);
  await expect(kartlar.locator('h2')).toHaveText(ogeler.map((o) => o.title));
  const taban = new URL(baseURL!).pathname.replace(/\/$/, '');
  for (const [i, oge] of ogeler.entries()) {
    await expect(kartlar.nth(i).locator('a')).toHaveAttribute('href', taban + oge.href);
    expect((await request.get(taban + oge.href)).status()).toBe(200);
    await expect.poll(() => kartlar.nth(i).locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  await page.goto('portfolio_category/banner/');
  await page.getByRole('link', { name: 'Tüm tanıtımlar' }).click();
  await expect(page).toHaveURL(/\/portfolio-items\/$/);
});
