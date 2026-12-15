import { test, expect } from '@playwright/test';

// Eş merkezli yarıçap ölçümü. Yönerge: R = min(r + min(d, 16), 29). Kenara dayanan çocuk (d = 0) R alır.
// Köşesine 24 px'ten yakın görünür çocuğu olan her görünür kap ölçülür.
const sayfalar = ['', 'program-ozellikleri/fiyatlandirma/', 'iletisim/', 'is-ortakligi/', 'sgk-vizite-programi/', 'kampanya/tesvik/', 'sgk-isveren-rehberi/sgk-kontrol-listesi/', 'duyurular/', 'mailing/'];
const IZINLI = [0, 3, 5, 7, 9, 13, 17, 21, 25, 29];

for (const s of sayfalar) {
  test(`/${s} iç içe köşeler eş merkezli`, async ({ page }, info) => {
    test.skip(!info.project.name.startsWith('chromium'), 'Ölçüm Chromium’da yapılır.');
    await page.goto(s);
    await page.evaluate(() => document.querySelectorAll('.belir').forEach((e) => e.classList.add('belir--gorundu')));
    const sonuc = await page.evaluate((izinli) => {
      const gorunur = (e: Element) => {
        const c = getComputedStyle(e);
        const bg = c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent';
        return (bg || c.boxShadow !== 'none' || c.backgroundImage !== 'none') && c.display !== 'none' && c.visibility !== 'hidden';
      };
      const hatalar: string[] = [];
      const ad = (e: Element) => `${e.tagName.toLowerCase()}.${[...e.classList].join('.')}`;
      for (const e of document.querySelectorAll<HTMLElement>('main *')) {
        const r = parseFloat(getComputedStyle(e).borderTopLeftRadius);
        const kutu = e.getBoundingClientRect();
        if (!gorunur(e) || kutu.width < 1 || r >= Math.min(kutu.width, kutu.height) / 2 - 0.5) continue;
        if (r > 0 && !izinli.includes(Math.round(r))) hatalar.push(`${ad(e)}: izinsiz yarıçap ${r}`);
        let a = e.parentElement;
        while (a && a !== document.body && !gorunur(a)) a = a.parentElement;
        if (!a || a === document.body || a.tagName === 'MAIN') continue;
        const R = parseFloat(getComputedStyle(a).borderTopLeftRadius);
        const ak = a.getBoundingClientRect();
        if (R >= Math.min(ak.width, ak.height) / 2 - 0.5 || R === 0) continue;
        const d = Math.min(kutu.left - ak.left, kutu.top - ak.top);
        const dx = kutu.left - ak.left, dy = kutu.top - ak.top;
        if (dx > 24 || dy > 24 || dx < 0 || dy < 0) continue; // sol üst köşeye bitişik değil
        const beklenen = d < 0.5 ? R : Math.min(r + Math.min(d, 16), 29);
        if (r > 0 && Math.abs(R - beklenen) > 0.5) hatalar.push(`${ad(a)} R=${R} > ${ad(e)} r=${r} d=${Math.round(d)} beklenen ${beklenen}`);
      }
      return [...new Set(hatalar)];
    }, IZINLI);
    expect(sonuc).toEqual([]);
  });
}
