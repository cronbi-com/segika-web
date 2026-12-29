type Baglanti = { ad: string; yol: string };
type ArsivSunumu = { giris: string; baglantilar?: Baglanti[] };

const tumDuyurular = { ad: 'Tüm duyurular', yol: '/duyurular/' };
const blog = { ad: 'Blog', yol: '/blog/' };
const yazarArsivi = { ad: 'Segika yazı arşivi', yol: '/author/admin/' };
const bannerGirisi = 'Segika’nın tanıtım arşivinde otomatik kimlik bildirimi, SGK sağlık raporu onayı ve işlem hacmiyle ilgili yayınları inceleyin.';
const tumTanitimlar = [{ ad: 'Tüm tanıtımlar', yol: '/portfolio-items/' }];

export const arsivSunumu: Record<string, ArsivSunumu | undefined> = {
  '/portfolio-items/': { giris: bannerGirisi },
  '/portfolio_category/banner/': { giris: bannerGirisi, baglantilar: tumTanitimlar },
  '/portfolio_skills/anasayfa-banner/': { giris: bannerGirisi, baglantilar: tumTanitimlar },
  '/portfolio_skills/banner/': { giris: bannerGirisi, baglantilar: tumTanitimlar },
  '/kategori/program-ozellikleri/': {
    giris: 'SGK teşvik hesaplama, sağlık raporu takibi, kimlik bildirimi ve İK araçları hakkında Segika’nın program özelliklerini inceleyin.',
    baglantilar: [{ ad: 'Paketler ve fiyatlar', yol: '/program-ozellikleri/fiyatlandirma/' }],
  },
  '/author/admin/': {
    giris: 'Segika’nın program özellikleri, SGK işveren rehberi ve danışmanlık yazıları bir arada.',
    baglantilar: [tumDuyurular, blog],
  },
  '/author/ahmet-seker/': {
    giris: 'Ahmet Şeker’in yazı arşivi.',
    baglantilar: [yazarArsivi, tumDuyurular],
  },
  '/kategori/duyurular/': {
    giris: 'Duyurular kategorisinin arşivi. Segika’nın genel duyuru akışına ayrıca ulaşabilirsiniz.',
    baglantilar: [tumDuyurular],
  },
  '/kategori/danismanlik/': {
    giris: 'İnsan kaynakları yönetimi, işe alım ve iş hukuku danışmanlığı hakkında Segika’nın hizmetlerini inceleyin.',
    baglantilar: [{ ad: 'Danışmanlık görüşmesi isteyin', yol: '/danismanlik-hizmetleri/' }],
  },
  '/kategori/kurallar/': { giris: 'Segika’nın kullanım koşulları, gizlilik politikası ve çerez ayarlarına buradan ulaşabilirsiniz.' },
  '/kategori/uncategorized/': {
    giris: 'Kategori atanmamış Segika yazılarının arşivi.',
    baglantilar: [blog, tumDuyurular],
  },
};
