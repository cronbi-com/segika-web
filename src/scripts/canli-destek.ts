// Canlı destek kütüphanesini sitenin kendi düğmesine bağlar. Kütüphane bir kez kurulur.
interface Durum { hazir: boolean; acik: boolean; okunmamis: number }
interface Destek { baslat(secenek: object): void; ac(): void }

const dugme = document.querySelector<HTMLButtonElement>('[data-destek-ac]');
const betik = document.querySelector<HTMLScriptElement>('[data-destek-betigi]');
const kutuphane = () => (window as unknown as { CronbiDestek?: Destek }).CronbiDestek;

if (dugme && betik) {
  const sayi = dugme.querySelector<HTMLElement>('[data-destek-sayi]')!;

  // Kütüphanenin hata yazısı alttaki çubuğu kapatmasın diye çubuğun üstüne alınır.
  const uyariyiYukariAl = () => {
    const golge = document.querySelector('cronbi-destek')?.shadowRoot;
    if (!golge?.adoptedStyleSheets || golge.adoptedStyleSheets.length) return;
    const stil = new CSSStyleSheet();
    stil.replaceSync('.kok > [role="alert"] { bottom: calc(var(--cubuk-alan, 0px) + var(--ks-satir, 0px) + 16px) !important; }');
    golge.adoptedStyleSheets = [stil];
  };

  const beklemeyiBitir = () => document.querySelector('[data-destek-bekliyor]')?.removeAttribute('data-destek-bekliyor');

  // Olay sonradan okunamaz. Bu yüzden dinleyici, kütüphane başlamadan önce eklenir.
  window.addEventListener('cronbi-destek:durum', (e) => {
    const { hazir, acik, okunmamis } = (e as CustomEvent<Durum>).detail;
    beklemeyiBitir();
    dugme.hidden = !hazir;
    dugme.setAttribute('aria-expanded', String(acik));
    dugme.toggleAttribute('data-okunmamis', okunmamis > 0);
    sayi.hidden = !okunmamis;
    sayi.textContent = okunmamis > 9 ? '9+' : String(okunmamis || '');
    if (okunmamis) dugme.setAttribute('aria-label', `Canlı destek, ${okunmamis} yeni mesaj`);
    else dugme.removeAttribute('aria-label');
    if (hazir) uyariyiYukariAl();
  });
  dugme.addEventListener('click', () => kutuphane()?.ac());

  const basla = () => kutuphane()?.baslat({ site: 'segika', sohbet: dugme.dataset.sohbet, tema: 'acik', dil: 'tr', kulakcik: false });
  if (kutuphane()) basla();
  else {
    betik.addEventListener('load', basla, { once: true });
    betik.addEventListener('error', beklemeyiBitir, { once: true });
  }
}
