import type { Page } from '@playwright/test';

/** Derlemede verilen sohbet adresi. Boşsa canlı destek kapalıdır. */
export const destekAdresi = process.env.PUBLIC_SEGIKA_CANLI_DESTEK_URL ?? '';

/** Sohbet sitesinin yanıtlarını taklit eder. Gerçek siteye istek gitmez. */
export async function destegiTaklitEt(page: Page, { acik = true, mesajlar = [] as object[] } = {}) {
  if (!destekAdresi) return;
  await page.route(`${new URL(destekAdresi).origin}/**`, (rota) => {
    const ayar = { ok: true, welcome: 'Merhaba.', privacy_url: '/gizlilik/', open: true, max_text: 2000 };
    const yoklama = { ok: true, cursor: '1', messages: mesajlar };
    return rota.fulfill({
      status: 200,
      headers: { 'access-control-allow-origin': new URL(page.url()).origin, 'access-control-allow-headers': 'content-type' },
      json: { message: !acik ? { ok: false } : rota.request().url().endsWith('.poll') ? yoklama : ayar },
    });
  });
}
