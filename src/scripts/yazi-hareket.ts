// Yazı hareketleri: sayı sayacı, kelime kelime belirme ve çizilen vurgu çizgisi.
// Hepsi görünür olunca bir kez çalışır. Hareket azaltıldıysa son hâl hemen görünür.
const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const egri = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2); // cubic-bezier(.65,0,.35,1) yaklaşığı
const sureMs = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sure-sayac')) || 1400;

// 1. Sayı sayacı. Gerçek değer HTML’de yazar. Ekran okuyucu onu okur. Sayan kopya aria-hidden taşır.
const say = (e: HTMLElement) => {
  const hedef = Number(e.dataset.sayac);
  const kopya = e.querySelector<HTMLElement>('[data-sayac-kopya]');
  if (!kopya || Number.isNaN(hedef) || azalt) return;
  const ondalik = (e.dataset.ondalik ?? '0') === '1';
  const bicim = (n: number) => (ondalik ? n.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : Math.round(n).toLocaleString('tr-TR'));
  const baslangic = performance.now();
  const sure = sureMs();
  const adim = (an: number) => {
    const t = Math.min(1, (an - baslangic) / sure);
    kopya.textContent = bicim(hedef * egri(t));
    if (t < 1) requestAnimationFrame(adim);
  };
  requestAnimationFrame(adim);
};

const gozcu = new IntersectionObserver((girdiler) => {
  for (const g of girdiler) {
    if (!g.isIntersecting) continue;
    const e = g.target as HTMLElement;
    gozcu.unobserve(e);
    if (e.dataset.sayac !== undefined) say(e);
    e.classList.add('yh--gorundu');
  }
}, { threshold: 0.3 });

document.querySelectorAll<HTMLElement>('[data-sayac], .kelime-belir, .cizgi-vurgu').forEach((e) => {
  if (azalt) { e.classList.add('yh--gorundu'); return; }
  // Sayaç sıfırdan başlar. Böylece son değer önce görünüp sonra sıfıra düşmez.
  // JavaScript yoksa HTML’deki son değer görünür.
  const kopya = e.dataset.sayac !== undefined ? e.querySelector<HTMLElement>('[data-sayac-kopya]') : null;
  if (kopya && !Number.isNaN(Number(e.dataset.sayac))) kopya.textContent = (e.dataset.ondalik ?? '0') === '1' ? (0).toLocaleString('tr-TR', { minimumFractionDigits: 1 }) : '0';
  gozcu.observe(e);
});
