import { expect, test, type Page } from '@playwright/test';

const aciklamaEtiketleri = [
  'meta[name="description"]',
  'meta[property="og:description"]',
  'meta[name="twitter:description"]',
];

async function ortakAciklama(page: Page, beklenen: RegExp) {
  const aciklama = await page.locator(aciklamaEtiketleri[0]).getAttribute('content');
  expect(aciklama).toMatch(beklenen);
  expect(aciklama).toMatch(/\.$/);
  for (const etiket of aciklamaEtiketleri.slice(1)) {
    await expect(page.locator(etiket)).toHaveAttribute('content', aciklama!);
  }
  return aciklama;
}

async function ortakBaslik(page: Page, beklenen: RegExp) {
  const baslik = await page.title();
  expect(baslik).toMatch(beklenen);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', baslik);
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', baslik);
  return baslik;
}

test('gizlilik, kullanım koşulları ve iletişim kendi konularını açıklar', async ({ page }) => {
  const hedefler = [
    ['kurallar/gizlilik-politikasi/', /kişisel verilerinizi.*KVKK/],
    ['kurallar/kullanim-kosullari/', /kullanma kurallarını.*yükümlülüklerinizi/],
    ['gizlilik/', /kişisel verilerinizi nasıl toplar.*korur/],
    ['iletisim/', /telefonla ya da WhatsApp ile ulaşın.*Formu doldurun/],
  ] as const;

  for (const [yol, konu] of hedefler) {
    await page.goto(yol);
    await ortakAciklama(page, konu);
  }
});

test('ortaklık yollarının açıklamaları tam ve role özgü cümlelerdir', async ({ page }) => {
  const hedefler = [
    ['arkadasini-getir', /ücretsiz kullanım kazanırsınız.*Başvuru adımlarını öğrenin\./],
    ['cozum-ortagi', /çözüm ortaklığı.*Başvuru adımlarını inceleyin\./],
    ['marka-elcisi', /içeriği mi üretiyorsunuz.*Marka elçiliği başvurusunu inceleyin\./],
  ] as const;

  for (const [yol, konu] of hedefler) {
    await page.goto(`is-ortakligi/${yol}/`);
    const aciklama = await ortakAciklama(page, konu);
    expect(aciklama?.length).toBeLessThanOrEqual(155);
  }
});

test('duyuru sayfaları ve portföy arşivleri özgün başlıklarla paylaşılır', async ({ page }) => {
  await page.goto('duyurular/');
  await ortakBaslik(page, /^Segika Duyuruları \| /);
  for (const sayfa of [2, 3, 4, 5]) {
    await page.goto(`duyurular/page/${sayfa}/`);
    await ortakBaslik(page, new RegExp(`^Segika Duyuruları, Sayfa ${sayfa}$`));
  }

  const arsivler = [
    ['portfolio_category/banner/', /^Segika Tanıtım Kartları/, /tanıtım kartlarını inceleyin/],
    ['portfolio_skills/banner/', /^Tanıtım Kartları Etiketi/, /tanıtım kartı görsellerini/],
    ['portfolio_skills/anasayfa-banner/', /^Ana Sayfa Tanıtım Kartları/, /Ana sayfadaki tanıtım kartları/],
  ] as const;
  for (const [yol, baslik, aciklama] of arsivler) {
    await page.goto(yol);
    await ortakBaslik(page, baslik);
    await ortakAciklama(page, aciklama);
  }

  await page.goto('portfolio-items/ab-turkiye-lideri/');
  await ortakAciklama(page, /işlerin hacmini görün.*Segika’nın kendi kayıtlarıdır/);
});

test('ana sayfa ve yazar arşivleri doğal Türkçe başlıklarla paylaşılır', async ({ page }) => {
  await page.goto('./');
  await ortakBaslik(page, /^SGK Teşvik ve Otomasyon Programı: Teşvik Kaçmasın \| Segika$/);
  await page.goto('author/admin/');
  await ortakBaslik(page, /^Segika Ekibinin SGK ve İK Yazıları$/);
  await page.goto('author/ahmet-seker/');
  await ortakBaslik(page, /^Ahmet Şeker Yazı Arşivi/);
  await page.goto('kategori/uncategorized/');
  await ortakBaslik(page, /^Kategorisiz Yazılar/);
});

test('İŞKUR adı arama ve sosyal kart başlıklarında kısaltmasıyla yazılır', async ({ page }) => {
  const yollar = [
    'iskur-bildirimi-programi/',
    'konu/iskur-araclari/',
    'program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/',
    'program-ozellikleri/iskur-isgucu-cizelgesi/',
  ];
  for (const yol of yollar) {
    await page.goto(yol);
    await expect(page).toHaveTitle(/^İŞKUR/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /^İŞKUR/);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', /^İŞKUR/);
  }
});
