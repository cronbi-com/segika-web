import { test, expect } from '@playwright/test';

// Bağımsız incelemenin bulduğu hatalar için regresyon testleri (1 Aralık 2026 Salı).

test('telefon menüsü ekranı kaplar ve odak menüde kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü gerekir.');
  await page.goto('');
  const dugme = page.locator('[data-mobil-dugme]');
  await dugme.click();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  const nav = page.locator('#mobil-menu');
  const kutu = await nav.boundingBox();
  const vp = page.viewportSize()!;
  expect(kutu!.height).toBeGreaterThan(vp.height * 0.6);
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await expect(nav.locator('[data-menu-dugme]').first()).toBeFocused();
  // Kapalı alt paneldeki bağlantılar odak almaz.
  await expect(nav.locator('#menu-0 a').first()).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(dugme).toHaveAttribute('aria-expanded', 'false');
  await expect(dugme).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('masaüstünde üzerine gelip tıklayınca menü açık kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Fare gerekir.');
  await page.goto('');
  const dugme = page.locator('[data-menu-dugme]').first();
  await dugme.hover();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  await dugme.click();
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
});

test('fiyat adım düğmesi uçta odağı kaybetmez', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  const azalt = page.locator('[data-azalt]');
  await page.locator('[data-arttir]').click();
  await azalt.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(azalt).toHaveAttribute('aria-disabled', 'true');
  await expect(azalt).toBeFocused();
  await expect(page.locator('[data-calisan-yazi]')).toHaveText('50');
});

test('telefonda sekme düğmeleri aria-selected taşımaz', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü gerekir.');
  await page.goto('');
  await expect(page.locator('[data-sekme][aria-selected]')).toHaveCount(0);
  await expect(page.locator('[data-sekme][aria-current="true"]')).toHaveCount(1);
});

test('masaüstünde sekmeler tab rolü taşır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Fare gerekir.');
  await page.goto('');
  await expect(page.locator('[data-sekme-liste]')).toHaveAttribute('role', 'tablist');
  await expect(page.locator('[data-sekme][role="tab"]')).toHaveCount(7);
});

test('odak çizgisi yuvarlak düğmede düz kalır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('');
  // Safari Tab ile bağlantılara gitmez. Bu yüzden klavye modu Tab ile açılır, odak sonra verilir.
  await page.keyboard.press('Tab');
  await page.locator('.kh .dugme--ana').focus();
  const s = await page.locator('.kh .dugme--ana').evaluate((e) => { const c = getComputedStyle(e); return { borderBottomLeftRadius: c.borderBottomLeftRadius, borderBottomRightRadius: c.borderBottomRightRadius, outlineStyle: c.outlineStyle }; });
  expect(s.borderBottomLeftRadius).toBe('0px');
  expect(s.borderBottomRightRadius).toBe('0px');
  expect(s.outlineStyle).toBe('none');
});

test('içeriğe geç bağlantısı bütün metnin altını çizmez', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  const cizgi = await page.locator('main').evaluate((e) => getComputedStyle(e).textDecorationLine);
  expect(cizgi).toBe('none');
});

test('hareketi durdur düğmesi hiçbir yerde yoktur, hareket azaltılınca döngüler durur', async ({ page }) => {
  await page.goto('');
  await expect(page.getByText('Hareketi durdur')).toHaveCount(0);
  await expect(page.locator('[data-hareket-dugme]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await page.locator('.ls__iz').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
});

// Kazanç oranları kazanç planından gelir (kullanıcı kararı, 22 Aralık 2026 Salı).
// Oran geçen her sayfada meslek notu ve kazanç garantisi olmadığı da yazar.
test('kazanç oranı geçen sayfalar meslek notunu ve garanti notunu taşır', async ({ page }) => {
  for (const yol of ['is-ortakligi/', 'is-ortakligi/cozum-ortagi/', 'is-ortakligi/kazanc-plani/']) {
    await page.goto(yol);
    const metin = await page.locator('main').innerText();
    expect(metin).toContain('Ortaklık modeli meslek kurallarınıza uygunluk incelendikten sonra yazılı bildirilir.');
    expect(metin).toMatch(/kazanç garantisi/i);
    expect(metin).not.toMatch(/garantili kazanç|kazanç getirir|kesin kazan/i);
  }
});

test('marka elçisi sayfası Reklam etiketini zorunlu tutar', async ({ page }) => {
  await page.goto('is-ortakligi/marka-elcisi/');
  await expect(page.locator('main')).toContainText('“Reklam” etiketi zorunludur.');
});

test('fiyat kartının üst satırı virgülle başlamaz', async ({ page }) => {
  await page.goto('program-ozellikleri/fiyatlandirma/');
  for (const satir of await page.locator('.fh__ust').allInnerTexts()) expect(satir.trim()).not.toMatch(/^,/m);
  await expect(page.locator('[data-paket="otomasyon"] .fh__ust')).toContainText('100 çalışana kadar, aylık');
});

test('logo dalgası süstür ve azaltılmış harekette durur', async ({ page }) => {
  await page.goto('');
  const logo = page.locator('.ust__logo');
  await expect(logo).toHaveAccessibleName('Segika ana sayfa');
  expect(await page.locator('.ust__logo .logo__halka').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('logo-halka');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await page.locator('.ust__logo .logo__halka').first().evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
});

test('ana yazı tipi Roboto, etiket yazısı özel sabit genişlikli yazı', async ({ page }) => {
  await page.goto('');
  await page.evaluate(() => document.fonts.ready);
  expect(await page.locator('h1').evaluate((e) => getComputedStyle(e).fontFamily)).toContain('Roboto Variable');
  expect(await page.evaluate(() => document.fonts.check('700 32px "Roboto Variable"'))).toBe(true);
  expect(await page.locator('.ust-etiket').first().evaluate((e) => getComputedStyle(e).fontFamily)).toContain('ui-monospace');
});

test('entegrasyon şeridinde her markanın logosu ve adı var', async ({ page }) => {
  await page.goto('');
  await page.locator('.ls').scrollIntoViewIfNeeded();
  for (const ad of ['Luca', 'Logo', 'Mikro', 'ETA', 'Zirve', 'Orca', 'SAP', 'Canias']) {
    const genislik = await page.locator(`.ls img[alt="${ad}"]`).first().evaluate(async (e: HTMLImageElement) => { e.loading = 'eager'; await e.decode(); return e.naturalWidth; });
    expect(genislik, ad).toBeGreaterThan(0);
  }
  await expect(page.locator('.ls__not')).toContainText('sahiplerine aittir');
});

test('metin sayfası bölümleri akordeondur ve #b-5 adresi bölümü açar', async ({ page }) => {
  await page.goto('danismanlik/insan-kaynaklari-yonetimi/#b-5');
  const dugme = page.locator('#b-5-dugme');
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#b-5-icerik')).toBeVisible();
  await expect(page.locator('#b-2-dugme')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('text=Bu sayfada')).toHaveCount(0);
  await page.locator('#b-2-dugme').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#b-2-dugme')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(page.locator('#b-2-dugme')).toHaveAttribute('aria-expanded', 'false');
  expect((await page.locator('#b-2-dugme').boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test('alt bilgi dört katmandır, yasal bağlantılar siyah kapta yeşil yazılıdır', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('footer .alt-ortak__kart')).toHaveCount(3);
  await expect(page.locator('footer .alt__saat')).toContainText('Hafta içi');
  for (const ad of ['LinkedIn', 'Instagram', 'Facebook']) {
    const a = page.getByRole('link', { name: ad });
    expect((await a.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  const yasal = await page.locator('.alt__yasal').evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(yasal).toBe('rgba(0, 0, 0, 0.35)');
  const renk = await page.locator('.alt__yasal a').first().evaluate((e) => getComputedStyle(e).color);
  expect(renk).toBe('rgb(44, 188, 99)');
  const kucuk = await page.locator('footer').evaluate((f) => [...f.querySelectorAll<HTMLElement>('*')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) && parseFloat(getComputedStyle(e).fontSize) < 14).length);
  expect(kucuk).toBe(0);
});

test('ortaklık adımlarında seçili adım açıkça işaretlidir', async ({ page }, info) => {
  await page.goto('is-ortakligi/');
  const ikinci = page.locator('[data-adim="1"]');
  await ikinci.click();
  await expect(ikinci).toHaveAttribute('aria-pressed', 'true');
  if (info.project.name.includes('masaustu')) await expect(page.locator('[data-ayrinti="1"]')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('fatura kesin');
});

test('şeritteki bütün kutular aynı zemini kullanır ve marka olmayanlarda simge vardır', async ({ page }) => {
  await page.goto('');
  const zeminler = await page.locator('.ls__oge').evaluateAll((es) => [...new Set(es.map((e) => getComputedStyle(e).backgroundColor))]);
  expect(zeminler).toHaveLength(1);
  await expect(page.locator('.ls__oge--genel .ls__simge svg')).not.toHaveCount(0);
  for (const ad of ['Web API', 'Özel entegrasyon', 'XML, TXT ve XLS dosyası']) await expect(page.locator('.ls__oge--genel').filter({ hasText: ad }).first()).toBeVisible();
});

test('sayı sayacı gerçek değeri ekran okuyucuya verir', async ({ page }) => {
  await page.goto('is-ortakligi/');
  await expect(page.locator('.ip__deger .sayac__gercek').first()).toHaveText('650 milyon TL+');
  await page.locator('.ip__deger').first().scrollIntoViewIfNeeded();
  await expect(page.locator('.ip__deger [data-sayac-kopya]').first()).toHaveText('650', { timeout: 4000 });
});

test('telif yılı güncel yıldır ve çalışma saatleri en alt katmandadır', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('footer [data-yil]')).toHaveText(String(new Date().getFullYear()));
  await expect(page.locator('.alt__dip .alt__saat')).toContainText('09:00 ile 18:00 arası');
  await expect(page.locator('.alt__dip .alt__saat')).not.toContainText('Cumartesi');
  await expect(page.locator('.alt-deger')).not.toContainText('İstoç');
});

test('ardışık iki bölüm aynı zemini almaz', async ({ page }, info) => {
  test.skip(!info.project.name.startsWith('chromium-masaustu'), 'Bir tarayıcıda ölçmek yeter.');
  for (const s of ['', 'sgk-tesvik-programi/', 'program-ozellikleri/fiyatlandirma/', 'is-ortakligi/', 'kampanya/tesvik/', 'danismanlik-hizmetleri/', 'hakkimizda/', 'program-ozellikleri/sgk-tesvik-hesaplama/']) {
    await page.goto(s);
    const zeminler = await page.locator('main > section').evaluateAll((es) => es.map((e) => getComputedStyle(e).backgroundColor + getComputedStyle(e).backgroundImage));
    for (let i = 1; i < zeminler.length; i++) expect(zeminler[i], `/${s} ${i}. bölüm`).not.toBe(zeminler[i - 1]);
  }
});

// Yazı kutusuna sığar ve kenara yapışmaz. Ölçülü boşluk: en az 4 px.
test('kutulardaki yazı sığar ve kenara yapışmaz', async ({ page }, info) => {
  test.skip(!info.project.name.startsWith('chromium'), 'Chromium’da ölçülür.');
  for (const s of ['', 'sgk-tesvik-programi/', 'program-ozellikleri/fiyatlandirma/', 'is-ortakligi/', 'iletisim/']) {
    await page.goto(s);
    await page.evaluate(() => document.querySelectorAll('.belir').forEach((e) => e.classList.add('belir--gorundu')));
    const sorunlar = await page.evaluate(() => {
      const out: string[] = [];
      for (const e of document.querySelectorAll<HTMLElement>('main *, footer *')) {
        const c = getComputedStyle(e);
        const zeminli = c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent';
        if (c.backgroundClip.includes('text') || (c as any).webkitBackgroundClip?.includes('text') || e.classList.contains('gecis-yazi')) continue;
        if (!zeminli || !e.getClientRects().length || e.closest('[aria-hidden="true"]') || c.overflowX === 'auto') continue;
        const metinli = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
        if (!metinli) continue;
        const kutu = e.getBoundingClientRect();
        const r = document.createRange();
        for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent!.trim()) { r.selectNodeContents(n); break; }
        const m = r.getBoundingClientRect();
        const sol = m.left - kutu.left, sag = kutu.right - m.right;
        if (e.scrollWidth > e.clientWidth + 1 || sol < 3.5 || sag < 3.5) out.push(`${e.tagName}.${[...e.classList].join('.')} "${e.textContent!.trim().slice(0, 20)}" sol=${sol.toFixed(1)} sağ=${sag.toFixed(1)}`);
      }
      return [...new Set(out)];
    });
    expect(sorunlar, `/${s}`).toEqual([]);
  }
});

// Düğme yazısı normal ve üzerine gelinmiş hâlde okunur kalır (WCAG AA 4,5:1).
test('düğmelerin yazı kontrastı normal ve hover hâlinde yeterlidir', async ({ page }, info) => {
  test.skip(info.project.name !== 'chromium-masaustu', 'Fareyle ölçülür.');
  test.setTimeout(120_000); // Her düğme iki kez ölçülür.
  const olc = () => page.evaluate(() => {
    const parca = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const L = ([r, g, b]: number[]) => { const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const zemin = (e: Element | null): number[] => { for (let x = e; x; x = x.parentElement) { const p = parca(getComputedStyle(x).backgroundColor); if (p.length === 3 || (p.length === 4 && p[3] > 0.5)) return p.slice(0, 3); } return [255, 255, 255]; };
    const e = document.querySelector('[data-olc]')!;
    const y = parca(getComputedStyle(e).color).slice(0, 3), z = zemin(e);
    const [a, b] = [L(y), L(z)].sort((m, n) => n - m);
    return (a + 0.05) / (b + 0.05);
  });
  for (const s of ['', 'is-ortakligi/', 'program-ozellikleri/fiyatlandirma/', 'kampanya/tesvik/']) {
    await page.goto(s);
    const sayi = await page.locator('main .dugme, footer .dugme').count();
    for (let i = 0; i < sayi; i++) {
      const d = page.locator('main .dugme, footer .dugme').nth(i);
      if (!(await d.isVisible())) continue;
      await d.evaluate((e) => { document.querySelectorAll('[data-olc]').forEach((x) => x.removeAttribute('data-olc')); e.setAttribute('data-olc', ''); });
      await page.mouse.move(0, 0);
      await d.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      const normal = await olc();
      await d.hover();
      await page.waitForTimeout(700);
      const ustunde = await olc();
      const ad = `/${s} ${(await d.innerText()).trim()}`;
      expect(normal, `${ad} normal`).toBeGreaterThanOrEqual(4.5);
      expect(ustunde, `${ad} hover`).toBeGreaterThanOrEqual(4.5);
    }
  }
});

test('ana menü düzeni: ürünler, çözümler, rehber, fiyatlar, iş ortaklığı, kurumsal', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Masaüstü menüsü.');
  await page.goto('');
  const adlar = await page.locator('.ust__liste > li > .ust__bag').allInnerTexts();
  expect(adlar.map((a) => a.trim())).toEqual(['Ürünler', 'Çözümler', 'Rehber', 'Fiyatlar', 'İş ortaklığı', 'Kurumsal']);
  const urunler = page.locator('#menu-0 a');
  await expect(urunler).toHaveCount(7);
  await expect(page.locator('#menu-0')).not.toContainText('Tanıtım videoları');
  const dugme = page.locator('[data-menu-dugme]').first();
  await dugme.focus();
  await page.keyboard.press('Enter');
  await expect(dugme).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(dugme).toHaveAttribute('aria-expanded', 'false');
  await expect(dugme).toBeFocused();
  const ortaklik = page.getByRole('button', { name: 'İş ortaklığı', exact: true });
  await ortaklik.hover();
  await expect(ortaklik).toHaveAttribute('aria-expanded', 'true');
  await expect(ortaklik).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.goto('is-ortakligi/');
  await expect(ortaklik).toHaveAttribute('data-gecerli', 'true');
  await expect(page.locator('#menu-4 a[aria-current="page"]')).toHaveText(/İş ortaklığı programı/);
});

// Logo yazısı yazı tipine bağlı değildir. Ana yazı tipi değişse de logo aynı kalır.
test('logo yazı tipinden bağımsızdır ve adı Segika’dır', async ({ page, baseURL }) => {
  await page.goto('');
  const logo = page.locator('.ust__logo svg[data-logo]');
  await expect(logo).toHaveAttribute('aria-label', 'Segika');
  await expect(logo.locator('text')).toHaveCount(0);
  const once = await logo.locator('.logo__yazi').boundingBox();
  // monospace değil: tarayıcı monospace için kök yazı boyunu 13 px yapar ve ölçüyü bozar.
  await page.addStyleTag({ content: ':root { --yazi-govde: Georgia, serif !important; } * { font-family: Georgia, serif !important; }' });
  const sonra = await logo.locator('.logo__yazi').boundingBox();
  expect(Math.abs(sonra!.width - once!.width)).toBeLessThan(0.5);
  await expect(page.locator('.ust__logo')).toHaveAttribute('href', new URL(baseURL!).pathname);
});

test('telefonda alt bilgi menü grupları kapalı akordeondur', async ({ page }, info) => {
  test.skip(!info.project.name.includes('telefon'), 'Telefon görünümü.');
  await page.goto('');
  const gruplar = page.locator('[data-alt-menu] details');
  await expect(gruplar).toHaveCount(4);
  for (let i = 0; i < 4; i++) await expect(gruplar.nth(i)).not.toHaveAttribute('open', '');
  const ilk = gruplar.first().locator('summary');
  await expect(ilk).toHaveText(/Ürünler/);
  expect((await ilk.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await ilk.click();
  await expect(gruplar.first()).toHaveAttribute('open', '');
  await expect(gruplar.first().locator('a').first()).toBeVisible();
});

test('masaüstünde alt bilgi menü grupları açıktır', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Masaüstü.');
  await page.goto('');
  await expect(page.locator('[data-alt-menu] details[open]')).toHaveCount(4);
  await expect(page.locator('[data-alt-menu] a', { hasText: 'Kariyer' })).toBeVisible();
});

test('alt menüde ok öğenin başındadır, zeminde iç boşluk vardır ve ok kesilmez', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('');
  const bag = page.locator('[data-alt-menu] a').first();
  await bag.scrollIntoViewIfNeeded();
  const olcu = await bag.evaluate((a) => {
    const ok = a.querySelector('.alt__sag-ok')!;
    const yazi = a.querySelector('span:not(.alt__sag-ok)')!;
    const r = a.getBoundingClientRect(), o = ok.getBoundingClientRect(), y = yazi.getBoundingClientRect();
    return { okOnce: o.right <= y.left, solBosluk: parseFloat(getComputedStyle(a).paddingLeft), icinde: o.left >= r.left && o.right <= r.right, solTasma: r.left - (a.parentElement as HTMLElement).getBoundingClientRect().left };
  });
  expect(olcu.okOnce).toBe(true);
  expect(olcu.solBosluk).toBeGreaterThanOrEqual(12);
  expect(olcu.icinde).toBe(true);
  expect(olcu.solTasma).toBeGreaterThanOrEqual(0);
});

// Yazı iki kat büyüyünce sayfa yana taşmaz ve yazı kesilmez. Her sayfa türünden bir örnek denenir.
const BUYUK_YAZI = [
  ['', 'hakkimizda/', 'iletisim/', 'program-ozellikleri/fiyatlandirma/', 'program-ozellikleri/sgk-tesvik-hesaplama/', 'kariyer/', 'danismanlik-hizmetleri/', 'danismanlik/insan-kaynaklari-yonetimi/', 'kimlik-bildirimi-programi/', 'sgk-tesvik-programi/'],
  ['blog/', 'blog/is-guvenligi-uzmani-ve-isyeri-hekimi-zorunlulugu/', 'wiki/', 'wiki/6331-sayili-is-sagligi-ve-guvenligi-kanunu/', 'sgk-tesvikleri/14857-sgk-tesvik/', 'sgk-isveren-rehberi/is-yeri-denetim-nedenleri/', 'sgk-isveren-rehberi/sgk-kontrol-listesi/', 'duyurular/', 'gizlilik/', 'sitemap.html'],
  ['kampanya/tesvik/', 'kampanya/otomasyon/', 'is-ortakligi/', 'is-ortakligi/kazanc-plani/', 'is-ortakligi/satis-rehberi/', 'is-ortakligi/kurallar/', 'is-ortakligi/marka-elcisi/', 'mailing/'],
];
// Yazı ayarı sayfa açılmadan önce büyükse sığmayan kelime hecesinden ve tireyle bölünür.
test('büyük yazıda sığmayan kelime hecesinden bölünür, normal yazıda metin değişmez', async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('masaustu'), 'Genişlik bu testte ayarlanır.');
  await page.setViewportSize({ width: 320, height: 700 });
  const baslik = page.locator('main h1');
  await page.goto('kampanya/tesvik/');
  await page.evaluate(() => document.fonts.ready.then(() => {}));
  expect(await page.locator('body').innerText()).not.toContain('\u00AD');
  await page.addInitScript(() => new MutationObserver((_, g) => {
    if (!document.documentElement) return;
    document.documentElement.style.fontSize = '200%';
    g.disconnect();
  }).observe(document, { childList: true }));
  await page.reload();
  await expect(baslik).toContainText('kaç\u00ADma\u00ADsın');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('büyük yazıda menü ekranı kaplar, kontrol listesi kendi kutusunda kayar, rehber araması çalışır', async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('masaustu'), 'Genişlik bu testte ayarlanır.');
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addInitScript(() => new MutationObserver((_, g) => {
    if (!document.documentElement) return;
    document.documentElement.style.fontSize = '200%';
    g.disconnect();
  }).observe(document, { childList: true }));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Sabit menünün atası kapsayıcı olursa bazı eski tarayıcılarda menü kapanır.
  await page.goto('sgk-isveren-rehberi/sgk-kontrol-listesi/');
  await page.locator('[data-mobil-dugme]').click();
  // Açılış hareketi bitince ölçülür.
  await expect.poll(async () => (await page.locator('[data-nav]').boundingBox())!.y + (await page.locator('[data-nav]').boundingBox())!.height).toBe(700);
  const menu = await page.locator('[data-nav]').evaluate((e) => {
    const atalar: string[] = [];
    for (let a = e.parentElement; a; a = a.parentElement) atalar.push(getComputedStyle(a).containerType);
    return { atalar: [...new Set(atalar)], genislik: e.clientWidth, tasma: e.scrollWidth - e.clientWidth, alt: e.getBoundingClientRect().bottom };
  });
  expect.soft(menu).toEqual({ atalar: ['normal'], genislik: 320, tasma: 0, alt: 700 });
  await page.keyboard.press('Escape');

  const tablo = await page.locator('[data-kontrol-tablosu]').evaluate((t) => ({
    tasan: [...t.querySelectorAll('th, td')].filter((h) => h.scrollWidth > h.clientWidth + 1).length,
    kayar: t.parentElement!.scrollWidth > t.parentElement!.clientWidth,
    sayfa: document.documentElement.scrollWidth,
  }));
  expect.soft(tablo).toEqual({ tasan: 0, kayar: true, sayfa: 320 });

  await page.goto('kategori/sgk-isveren-rehberi/');
  const kartlar = page.locator('[data-rehber-kayitlari] > li');
  await expect(kartlar.filter({ hasText: '\u00AD' }).first()).toBeAttached();
  const kelime = await kartlar.evaluateAll((l) => l.map((k) => k.textContent!.match(/[\p{L}\u00AD]*\u00AD[\p{L}\u00AD]*/u)?.[0]).find(Boolean)!.replaceAll('\u00AD', ''));
  const sayi = await kartlar.evaluateAll((l, k) => l.filter((e) => e.textContent!.replaceAll('\u00AD', '').includes(k)).length, kelime);
  await page.locator('[data-rehber-arama] [type="search"]').fill(kelime);
  expect(await kartlar.locator('visible=true').count()).toBeGreaterThan(0);
  expect(await kartlar.evaluateAll((l) => l.filter((e) => !(e as HTMLElement).hidden).length)).toBeGreaterThanOrEqual(sayi);
});

BUYUK_YAZI.forEach((sayfalar, i) => test(`yazı iki kat büyüyünce sayfa 320 px ekranda taşmaz (${i + 1})`, async ({ page }, info) => {
  test.skip(!info.project.name.endsWith('masaustu'), 'Genişlik bu testte ayarlanır.');
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const s of sayfalar) {
    await page.goto(s || './', { waitUntil: 'domcontentloaded' });
    const { genislik, kesik } = await page.evaluate(async () => {
      document.documentElement.style.fontSize = '200%';
      await document.fonts.ready;
      const kesik: string[] = [];
      const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
        const e = d.parentElement!;
        // Ekran okuyucu yazıları, süs maketleri ve kendi içinde kayan kutular sayılmaz.
        if (!d.textContent!.trim() || e.closest('script, style, .panel, [aria-hidden="true"]') || !e.checkVisibility({ visibilityProperty: true })) continue;
        let sinir = innerWidth, kayar = false, gorunur = true;
        for (let a: HTMLElement | null = e; a && a !== document.body; a = a.parentElement) {
          const tasma = getComputedStyle(a).overflowX;
          if (/auto|scroll/.test(tasma)) kayar = true;
          if (a.offsetWidth === 1 && tasma === 'hidden') gorunur = false;
          if (/hidden|clip/.test(tasma)) sinir = Math.min(sinir, a.getBoundingClientRect().right);
        }
        const aralik = document.createRange();
        aralik.selectNodeContents(d);
        if (gorunur && !kayar && [...aralik.getClientRects()].some((k) => k.right > sinir + 1 || k.left < -1)) kesik.push(`${e.className || e.tagName}: ${d.textContent!.trim().slice(0, 40)}`);
      }
      return { genislik: document.documentElement.scrollWidth, kesik };
    });
    expect.soft(genislik, `/${s} genişliği`).toBeLessThanOrEqual(320);
    expect.soft(kesik, `/${s} kesilen yazılar`).toEqual([]);
  }
}));
