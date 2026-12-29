import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// /mailing: ekibin e-posta hazırlama aracı. Önizleme açık bir gölge kökünde çizilir.
const ac = async (page: Page) => {
  await page.goto('mailing/');
  await expect(page.locator('#preview_container table').first()).toBeVisible();
};
const onizleme = (page: Page) => page.locator('#preview_container');
const cip = (page: Page, ad: string) => page.locator('.ml__cip', { hasText: ad });

test('sayfa tarayıcılara kapalıdır ve hiçbir yerden bağlantı almaz', async ({ page }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'Statik çıktı tek projede denetlenir.');
  await ac(page);
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow, noarchive, nosnippet');
  await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0);
  await page.goto('');
  await expect(page.locator('a[href*="mailing"]')).toHaveCount(0);
  const dist = path.resolve('dist');
  for (const dosya of fs.readdirSync(dist).filter((d) => /\.xml$|^sitemap\.html$/.test(d))) {
    expect(fs.readFileSync(path.join(dist, dosya), 'utf8'), dosya).not.toContain('/mailing/');
  }
});

test('boş alanlar e-postayı bozmaz, dolan alan hemen görünür', async ({ page }) => {
  await ac(page);
  const o = onizleme(page);
  await expect(o).toContainText('Merhaba,');
  await expect(o).toContainText('Bu notu sizin için hazırladık.');
  await page.getByLabel('Ad', { exact: true }).fill('Ayşe');
  await expect(o).toContainText('Merhaba Ayşe,');
  await page.getByLabel('Soyad', { exact: true }).fill('Yılmaz');
  await expect(o).toContainText('Sayın Ayşe Yılmaz,');
  await page.getByLabel('Firma adı').fill('Örnek A.Ş.');
  await expect(o).toContainText('Bu notu Örnek A.Ş. için hazırladık.');
  await page.getByLabel('Unvan', { exact: true }).fill('İK Müdürü');
  await expect(o).toContainText('İK Müdürü, Örnek A.Ş.');
  await page.getByLabel('Firma adı').fill('');
  await expect(o).toContainText('Bu notu sizin için hazırladık.');
  await expect(o).not.toContainText('İK Müdürü,');
  await page.getByLabel('Giriş metni').fill('Kendi yazdığım giriş.');
  await expect(o).toContainText('Kendi yazdığım giriş.');
});

test('randevu yalnız bilgi varsa görünür', async ({ page }) => {
  await ac(page);
  const kutu = onizleme(page).locator('[data-bolum="randevu"]');
  await expect(kutu).toHaveCount(0);
  await expect(page.locator('#ml-randevu')).toBeHidden();
  await cip(page, 'Randevu bilgisi ekleyin').click();
  await expect(page.locator('#ml-randevu')).toBeVisible();
  await expect(kutu).toHaveCount(0); // tarih yokken kutu çıkmaz
  await expect(page.locator('[data-randevu-uyari]')).toHaveText('Tarih seçin. Randevu e-postaya henüz eklenmedi.');
  await page.getByLabel('Tarih').fill('2026-12-18');
  await page.getByLabel('Saat').fill('14:30');
  const satirlar = onizleme(page).locator('[data-kutu="randevu"]');
  await expect(satirlar.filter({ hasText: '18 Aralık 2026 Cuma günü, saat 14:30' })).toHaveCount(1);
  await expect(satirlar.filter({ hasText: 'Telefon görüşmesi' })).toHaveCount(1);
  await expect(page.locator('[data-randevu-uyari]')).toBeHidden();
  const baglanti = page.getByLabel('Görüşme bağlantısı (isteğe bağlı)');
  await baglanti.fill('htt');
  await expect(baglanti).toHaveAttribute('aria-invalid', 'false'); // yazarken hata çıkmaz
  await baglanti.fill('javascript:alert(1)');
  await expect(page.locator('[data-baglanti-hata]')).toContainText('https://');
  await expect(baglanti).toHaveAttribute('aria-invalid', 'true');
  await expect(satirlar.locator('a')).toHaveCount(0);
  await baglanti.fill('https://meet.example.com/abc');
  await expect(satirlar.locator('a')).toHaveAttribute('href', 'https://meet.example.com/abc');
  await cip(page, 'Randevu bilgisi ekleyin').click();
  await expect(kutu).toHaveCount(0);
});

test('en çok üç kart seçilir, kitle değişince el değmemiş metin değişir', async ({ page }) => {
  await ac(page);
  const kartlar = onizleme(page).locator('[data-bolum="kart"]');
  await expect(kartlar).toHaveCount(3);
  await expect(page.locator('input[name="kart"]:not(:checked)').first()).toBeDisabled();
  await page.locator('.ml__kart', { hasText: 'Bordro programınızla çalışır.' }).click();
  await expect(kartlar).toHaveCount(2);
  await expect(page.locator('input[name="kart"]:disabled')).toHaveCount(0);
  await expect(page.locator('[data-kart-sayac]')).toHaveText('2 kart seçtiniz. En çok 3 kart seçebilirsiniz.');

  const konu = page.getByLabel('Konu satırı');
  await expect(konu).toHaveValue('Müşterilerinizin SGK teşvikleri tek panelde');
  await cip(page, 'İK çalışanı').click();
  await expect(konu).toHaveValue('Sağlık raporu ve İŞKUR işleri için kısa bir not');
  await expect(kartlar).toHaveCount(2); // kullanıcı kartları değiştirdi, seçim korunur
  await konu.fill('Benim konum');
  await cip(page, 'Muhasebe müdürü').click();
  await expect(konu).toHaveValue('Benim konum');
  await page.getByRole('button', { name: 'Hazır metne dönün' }).click();
  await expect(konu).toHaveValue('SGK teşvik hesabı için kısa bir not');
  await expect(page.locator('[data-konu-yazi]')).toHaveText('SGK teşvik hesabı için kısa bir not');
});

test('kitle değişince el değmemiş kartlar ve ürünler de değişir', async ({ page }) => {
  await ac(page);
  await cip(page, 'İK çalışanı').click();
  const secili = (ad: string) => page.locator(`input[name="${ad}"]:checked`).evaluateAll((k) => k.map((x) => (x as HTMLInputElement).value).sort());
  expect(await secili('kart')).toEqual(['iskur', 'kimlik', 'vizite']);
  expect(await secili('urun')).toEqual(['iskur', 'vizite']);
  await expect(onizleme(page)).toContainText('Kimlik bildirimi kendiliğinden gider.');
  await expect(onizleme(page)).not.toContainText(/otel/i);
});

test('önizlemedeki bağlantılar klavye durağı değildir', async ({ page }) => {
  await ac(page);
  const duraklar = await onizleme(page).evaluate((kap) => [...kap.shadowRoot!.querySelectorAll('a')].filter((a) => a.tabIndex !== -1).length);
  expect(duraklar).toBe(0);
  expect(await onizleme(page).locator('a').count()).toBeGreaterThan(5);
});

test('pano izni yoksa yedek yol kopyalar ve sayfaya uzak görsel yazmaz', async ({ page, context }, info) => {
  const ihlaller: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) ihlaller.push(m.text()); });
  if (info.project.name.startsWith('chromium')) await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await ac(page);
  await page.evaluate(() => { navigator.clipboard.write = () => Promise.reject(new Error('izin yok')); });
  const dugme = page.getByRole('button', { name: 'Görünümü kopyala' });
  await dugme.click();
  await expect(page.locator('[data-durum]')).not.toBeEmpty();
  expect(await page.locator('body > [contenteditable], body > textarea').count()).toBe(0);
  expect(ihlaller).toEqual([]);
  if (info.project.name.startsWith('chromium')) {
    await expect(page.locator('[data-durum]')).toHaveText('E-posta kopyalandı. Şimdi posta ekranına yapıştırın.');
    const html = await page.evaluate(async () => (await (await navigator.clipboard.read())[0].getType('text/html')).text());
    expect(html).toContain('width="600"');
  }
});

test('hazır metne dönünce kopyalandı adımı geri alınır, boş konu kopyalanmaz', async ({ page }) => {
  await ac(page);
  await page.getByLabel('Giriş metni').fill('Kendi metnim.');
  await page.getByRole('button', { name: 'Taslak dosyası indir (.eml)' }).click();
  await expect(page.locator('[data-kontrol="kopya"]')).toHaveAttribute('data-tamam', '');
  await page.getByRole('button', { name: 'Hazır metne dönün' }).click();
  await expect(page.locator('[data-kontrol="kopya"]')).not.toHaveAttribute('data-tamam', '');
  await page.getByLabel('Konu satırı').fill('  ');
  await page.getByRole('button', { name: 'Konuyu kopyala' }).click();
  await expect(page.locator('[data-durum]')).toHaveText('Konu satırı boş. Önce konuyu yazın.');
});

test('tamamlanma göstergesi adımları sayar', async ({ page }) => {
  await ac(page);
  const yazi = page.locator('[data-ilerleme-yazi]');
  await expect(yazi).toHaveText('5 adımın 2 tanesi tamam.');
  await page.getByLabel('Ad', { exact: true }).fill('Ayşe');
  await page.getByLabel('Adınız ve soyadınız').fill('Mehmet Demir');
  await expect(yazi).toHaveText('5 adımın 4 tanesi tamam.');
  await expect(page.locator('[data-cubuk]')).toHaveAttribute('aria-valuenow', '4');
  await expect(page.locator('[data-kontrol="alici"]')).toHaveAttribute('data-tamam', '');
  await expect(page.locator('[data-kontrol="kopya"]')).not.toHaveAttribute('data-tamam', '');
});

test('kopyalama panoya HTML ve düz metin yazar', async ({ page, context }, info) => {
  test.skip(!info.project.name.startsWith('chromium'), 'Pano yalnız Chromium’da okunabilir.');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await ac(page);
  await page.getByLabel('Ad', { exact: true }).fill('Ayşe');
  await page.getByRole('button', { name: 'Görünümü kopyala' }).click();
  await expect(page.locator('[data-durum]')).toHaveText('E-posta kopyalandı. Şimdi posta ekranına yapıştırın.');
  const pano = await page.evaluate(async () => {
    const [oge] = await navigator.clipboard.read();
    return { turler: oge.types, html: await (await oge.getType('text/html')).text(), metin: await (await oge.getType('text/plain')).text() };
  });
  expect(pano.turler).toEqual(expect.arrayContaining(['text/html', 'text/plain']));
  expect(pano.html).toContain('Merhaba Ayşe,');
  expect(pano.html).toContain('width="600"');
  expect(pano.html).toMatch(/<img[^>]+src="data:image\/png;base64,/);
  expect(pano.html).not.toMatch(/<script|<style|localhost/);
  expect(pano.metin).toMatch(/^Merhaba Ayşe,\n/);
  await expect(page.locator('[data-ilerleme-yazi]')).toHaveText('5 adımın 4 tanesi tamam.');

  await page.getByRole('button', { name: 'Konuyu kopyala' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Müşterilerinizin SGK teşvikleri tek panelde');
  await page.getByRole('button', { name: 'Düz metni kopyala' }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Ücretsiz deneyin\nhttps://app.segika.com/register');
  // İçerik değişince "kopyalandı" adımı geri alınır.
  await page.getByLabel('Soyad', { exact: true }).fill('Yılmaz');
  await expect(page.locator('[data-kontrol="kopya"]')).not.toHaveAttribute('data-tamam', '');
});

test('taslak dosyası iner', async ({ page }) => {
  await ac(page);
  const [inen] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Taslak dosyası indir (.eml)' }).click()]);
  expect(inen.suggestedFilename()).toBe('segika-eposta.eml');
  const icerik = fs.readFileSync(await inen.path(), 'utf8');
  expect(icerik).toMatch(/^MIME-Version: 1\.0\r\nX-Unsent: 1\r\nSubject: =\?UTF-8\?B\?/);
  expect(icerik).toContain('multipart/alternative');
  expect(icerik).toContain('Content-ID: <segika-logo>');
  await expect(page.locator('[data-durum]')).toContainText('Taslak dosyası indi.');
});

test('alıcı bilgisi tarayıcıdan çıkmaz ve saklanmaz', async ({ page }) => {
  await ac(page);
  const adres = page.url();
  const istekler: string[] = [];
  page.on('request', (istek) => istekler.push(istek.url() + (istek.postData() ?? '')));
  await page.getByLabel('Ad', { exact: true }).fill('Gizliad');
  await page.getByLabel('Firma adı').fill('Gizlifirma');
  await page.getByLabel('Adınız ve soyadınız').fill('Mehmet Demir');
  await page.getByLabel('Ad', { exact: true }).press('Enter');
  await expect(onizleme(page)).toContainText('Merhaba Gizliad,');
  expect(page.url()).toBe(adres);
  expect(istekler.filter((i) => /Gizli|Mehmet/.test(decodeURIComponent(i)))).toEqual([]);
  const depo = () => page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]));
  expect(await depo()).toBe('[{},{},""]');

  // Kutu işaretlenince yalnız gönderen bilgisi saklanır.
  await page.locator('.ml__onay', { hasText: 'Bilgilerimi bu tarayıcıda hatırla' }).click();
  expect(await depo()).toContain('Mehmet Demir');
  expect(await depo()).not.toContain('Gizli');
  await page.reload();
  await expect(page.getByLabel('Adınız ve soyadınız')).toHaveValue('Mehmet Demir');
  await expect(page.getByLabel('Ad', { exact: true })).toHaveValue('');
  await page.locator('.ml__onay', { hasText: 'Bilgilerimi bu tarayıcıda hatırla' }).click();
  expect(await depo()).toBe('[{},{},""]');
});

test('yazılan kod çalışmaz ve güvenlik kuralı ihlal edilmez', async ({ page }) => {
  const ihlaller: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy|Content-Security-Policy/i.test(m.text())) ihlaller.push(m.text()); });
  await ac(page);
  const kotu = '<img src=x onerror="window.__kotu=1"><script>window.__kotu=2</script>';
  for (const etiket of ['Ad', 'Soyad', 'Unvan']) await page.getByLabel(etiket, { exact: true }).fill(kotu);
  await page.getByLabel('Firma adı').fill(kotu);
  await page.getByLabel('Giriş metni').fill(kotu);
  await expect(onizleme(page)).toContainText('<script>window.__kotu=2</script>');
  await expect(onizleme(page).locator('img')).toHaveCount(1);
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => (window as unknown as { __kotu?: number }).__kotu)).toBeUndefined();
  expect(ihlaller).toEqual([]);
});

test('önizleme telefon ve bilgisayar genişliğini gösterir', async ({ page }) => {
  await ac(page);
  const o = onizleme(page);
  await page.getByRole('button', { name: 'Bilgisayar' }).click();
  await expect(page.getByRole('button', { name: 'Bilgisayar' })).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(async () => Math.round((await o.boundingBox())!.width)).toBe(600);
  // Bilgisayar görünümünde e-posta kutusu tam 600 px olur.
  await expect.poll(() => o.evaluate((kap) => Math.round(kap.shadowRoot!.querySelector('table')!.getBoundingClientRect().width))).toBe(600);
  await page.getByRole('button', { name: 'Telefon' }).click();
  await expect.poll(async () => Math.round((await o.boundingBox())!.width)).toBeLessThanOrEqual(360);
  // Telefon genişliğinde e-posta kendi kutusundan taşmaz ve yazı 16 px altına inmez.
  const olcum = await o.evaluate((kap) => {
    const kok = kap.shadowRoot!;
    const tasan = [...kok.querySelectorAll<HTMLElement>('table, td, img, a')].filter((e) => e.getBoundingClientRect().right > kap.getBoundingClientRect().right + 0.5).length;
    const kucuk = [...kok.querySelectorAll<HTMLElement>('td, a, strong')].filter((e) => e.textContent!.trim() && parseFloat(getComputedStyle(e).fontSize) < 16).length;
    return { tasan, kucuk };
  });
  expect(olcum).toEqual({ tasan: 0, kucuk: 0 });

  await expect(o.locator('img')).toHaveAttribute('alt', 'Segika');
  await expect.poll(() => o.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(288);
  await page.getByRole('button', { name: 'Görseller kapalı' }).click();
  await expect(o.locator('img')).toHaveCount(0);
  await expect(o.locator('a').first()).toHaveText('Segika');
});

for (const genislik of [320, 360, 375, 390]) {
  test(`${genislik} px genişlikte bilgisayar önizlemesi sayfayı taşırmaz`, async ({ page }, info) => {
    test.skip(!info.project.name.includes('masaustu'), 'Genişlikler masaüstü projesinde denenir.');
    await page.setViewportSize({ width: genislik, height: 760 });
    await ac(page);
    await page.getByRole('button', { name: 'Bilgisayar' }).click();
    await page.getByLabel('Firma adı').fill('ÇokUzunTekParçaFirmaAdıAnonimŞirketiSanayiVeTicaret');
    const olcum = await page.evaluate(() => ({ tasma: document.documentElement.scrollWidth - window.innerWidth, cerceve: document.querySelector('.ml__cerceve')!.scrollWidth > document.querySelector('.ml__cerceve')!.clientWidth }));
    expect(olcum.tasma).toBeLessThanOrEqual(0);
    expect(olcum.cerceve).toBe(true); // geniş e-posta kendi kutusunda kayar
    for (const dugme of await page.locator('.ml button, .ml .dugme').all()) {
      const kutu = await dugme.boundingBox();
      if (kutu) expect(kutu.height, await dugme.textContent() ?? '').toBeGreaterThanOrEqual(44);
    }
  });
}

test('klavyeyle seçim yapılır, odak çevreleyen halka değildir', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await ac(page);
  await page.locator('input[name="kitle"]:checked').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('input[name="kitle"][value="ik-yonetici"]')).toBeChecked();
  await expect(page.getByLabel('Konu satırı')).toHaveValue('Aylık SGK işlerini Segika hazırlasın');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Ad', { exact: true })).toBeFocused();
  // Tab klavye modunu açtı. Program odağı seçili çipe taşıyınca gösterge korunur.
  await page.locator('input[name="kitle"]:checked').focus();
  const stil = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement!.nextElementSibling!);
    return { outline: s.outlineStyle, mod: document.documentElement.hasAttribute('data-klavye') };
  });
  expect(stil).toEqual({ outline: 'none', mod: true });
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.activeElement!.nextElementSibling!).boxShadow)).toMatch(/0px 3px 0px 0px/);
  // Randevu kutusu boşluk tuşuyla açılır.
  await page.locator('[data-randevu-ac]').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#ml-randevu')).toBeVisible();
});

test('bilgi talebi kutusu teşekkür cümlesini ekler ve kaldırır', async ({ page }) => {
  await ac(page);
  const cumle = onizleme(page).getByText('Segika hakkında bilgi istediğiniz için teşekkür ederiz.');
  await expect(cumle).toHaveCount(0);
  await page.getByLabel('Alıcı bizden bilgi istedi.').check();
  await expect(cumle).toHaveCount(1);
  await page.getByLabel('Alıcı bizden bilgi istedi.').uncheck();
  await expect(cumle).toHaveCount(0);
});
