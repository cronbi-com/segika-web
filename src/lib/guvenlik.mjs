import { createHash } from 'node:crypto';

// İlk çizimde gereken betiğin içeriği ve CSP özeti tek kaynaktan gelir.
export const baslangicBetigi = "document.documentElement.setAttribute('data-js','');setTimeout(function(){if(!document.documentElement.hasAttribute('data-belir'))document.documentElement.removeAttribute('data-js');},2500);";
/** @type {`sha256-${string}`} */
export const baslangicBetigiOzeti = `sha256-${createHash('sha256').update(baslangicBetigi).digest('base64')}`;

/** Adresin kökenini verir. Yalnız HTTPS ya da yerel geliştirme adresi kabul edilir. */
function koken(adres) {
  const url = new URL(adres);
  const yerel = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.username || url.password || url.hash || (url.protocol !== 'https:' && !(url.protocol === 'http:' && yerel))) {
    throw new Error('Form ve canlı destek adresi HTTPS veya yerel geliştirme adresi olmalıdır; kullanıcı bilgisi içeremez.');
  }
  return url.origin;
}

/** Sayfanın istek gönderebildiği adresler. Boş adres yok sayılır.
 * @returns {`connect-src ${string}`} */
export function baglantiKurali(...adresler) {
  return `connect-src ${["'self'", ...new Set(adresler.filter(Boolean).map(koken))].join(' ')}`;
}

/** Canlı destek için sohbet sitesinin adresi. Ayar boşsa kulakçık sayfaya hiç girmez. */
export const destekAdresi = (adres = '') => (adres ? koken(adres) : '');
