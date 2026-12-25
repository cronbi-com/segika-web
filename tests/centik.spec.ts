import { expect, test } from '@playwright/test';

// Yatay iPhone'da ekran çentiği yan kenardadır. Yazılar ve düğmeler çentiğin altında kalmaz.
// Çentik payını yalnız Chromium'un hata ayıklama ucu taklit eder. WebKit'te bu uç yoktur.
const PAY = 62;

for (const yol of ['', 'iletisim/', 'fiyatlar/', 'mailing/'])
  test(`yatay telefonda çentik /${yol} sayfasını örtmez`, async ({ browser, browserName, baseURL }) => {
    test.skip(browserName !== 'chromium', 'Çentik payını yalnız Chromium taklit eder.');
    const baglam = await browser.newContext({ viewport: { width: 874, height: 402 }, reducedMotion: 'reduce' });
    const sayfa = await baglam.newPage();
    const uc = await baglam.newCDPSession(sayfa);
    await uc.send('Emulation.setSafeAreaInsetsOverride', {
      insets: { left: PAY, leftMax: PAY, right: PAY, rightMax: PAY },
    });
    const yanit = await sayfa.goto(`${baseURL}${yol}`);
    expect(yanit?.status()).toBe(200);
    await expect(sayfa.locator('h1').first()).toBeVisible();

    const ortulen = await sayfa.evaluate((pay) => {
      // Logo şeridi ve kendi içinde kayan alan ekranın kenarından bilerek taşar.
      const kayan = (oge: Element | null): boolean => {
        if (oge?.closest('.ls')) return true;
        for (let o = oge; o && o !== document.body; o = o.parentElement) {
          if (o.scrollWidth > o.clientWidth + 1 && getComputedStyle(o).overflowX !== 'visible') return true;
        }
        return false;
      };
      const bulunan: string[] = [];
      const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
      const sag = document.documentElement.clientWidth - pay;
      while (gezgin.nextNode()) {
        const oge = gezgin.currentNode as HTMLElement;
        const yazi = [...oge.childNodes].some((d) => d.nodeType === 3 && d.textContent?.trim());
        const logo = oge.matches('header svg, header img');
        if ((!yazi && !logo) || !oge.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        if (oge.closest('script, style, noscript, [aria-hidden="true"]') || kayan(oge)) continue;
        const aralik = document.createRange();
        if (logo) aralik.selectNode(oge);
        else aralik.selectNodeContents(oge);
        const kutu = aralik.getBoundingClientRect();
        if (kutu.width <= 2 || oge.getBoundingClientRect().width <= 2 || kutu.right <= 0) continue;
        if (kutu.left < pay - 1 || kutu.right > sag + 1) {
          bulunan.push(`${oge.tagName.toLowerCase()}.${oge.className} ${Math.round(kutu.left)}-${Math.round(kutu.right)} ${oge.textContent?.trim().slice(0, 30)}`);
        }
      }
      return bulunan;
    }, PAY);
    expect(ortulen).toEqual([]);
    expect(await sayfa.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await baglam.close();
  });
