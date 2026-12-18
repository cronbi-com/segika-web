// /mailing sayfasının hazır metinleri.
// Sayılar src/data/site.ts dosyasından, ürün metinleri src/data/urunler.ts dosyasından gelir.
// Bu dosyaya kaynağı olmayan sayı ya da iddia yazılmaz.
// Kimlik bildirimi için otel sözü yazılmaz. Komisyon ya da kazanç sözü yazılmaz.
import { entegrasyonlar, istatistik } from './site.ts';
import { urunler } from './urunler.ts';
import type { Girdi } from '../lib/eposta-sablonu.ts';

export const SITE_ADRESI = 'https://www.segika.com';
export const EN_COK_KART = 3;

export type Kart = { kod: string; baslik: string; metin: string; sayi?: string; sayiCumlesi?: string };
export type UrunTanitimi = { kod: string; ad: string; ozet: string; href: string };
export type KitleKodu = 'mali-musavir' | 'ik-yonetici' | 'ik-calisan' | 'muhasebe-muduru';
export type Kitle = { ad: string; konu: string; giris: string; kapanis: string; kartlar: string[]; urunler: string[] };

const urun = (kod: string) => {
  const u = urunler.find((x) => x.kod === kod);
  if (!u) throw new Error(`Bilinmeyen ürün: ${kod}`);
  return u;
};
const sayili = (kod: string) => {
  const i = istatistik(kod);
  return { sayi: i.deger, sayiCumlesi: `${i.deger} ${i.aciklama}.` };
};
const urunKarti = (kod: string, istatistikKodu?: string): Kart => ({
  kod,
  baslik: urun(kod).slogan,
  metin: urun(kod).ozet,
  ...(istatistikKodu ? sayili(istatistikKodu) : {}),
});
// Özellik metni ürün verisinden gelir. Yol değişirse derleme durur.
const ozellik = (yol: string) => {
  const o = urunler.flatMap((u) => u.ozellikler).find((x) => x.yol === yol);
  if (!o) throw new Error(`Bilinmeyen özellik: ${yol}`);
  return o;
};
const isKazasi = ozellik('/program-ozellikleri/sgk-is-kazasi-takibi/');
const deneme = ozellik('/program-ozellikleri/deneme-ve-is-guvencesi-takibi/');
const liste = (adlar: readonly string[]) => `${adlar.slice(0, -1).join(', ')} ve ${adlar.at(-1)}`;

// Değer kartları. Gönderen en çok EN_COK_KART kart seçer.
export const kartlar: Kart[] = [
  urunKarti('tesvik', 'tesvikTutari'),
  urunKarti('vizite', 'raporOnay'),
  urunKarti('iskur'),
  urunKarti('kimlik', 'kimlikCalisan'),
  urunKarti('araclar', 'sicil'),
  // Segika iş kazasını SGK'ya kendisi bildirmez. Yetkiliyi uyarır.
  { kod: 'is-kazasi', baslik: 'İş kazası kaydını kaçırmayın.', metin: `${isKazasi.ozet} ${isKazasi.maddeler[0]}` },
  { kod: 'ik', baslik: urun('ik').slogan, metin: `${deneme.ozet} ${deneme.maddeler[0]}` },
  urunKarti('myk'),
  {
    kod: 'bordro',
    baslik: 'Bordro programınızla çalışır.',
    metin: `Segika ${liste([...entegrasyonlar.bordro, ...entegrasyonlar.veriAlma])} programlarından veri alır.`,
  },
  { kod: 'firma', baslik: 'Segika her ay kullanılıyor.', metin: `${istatistik('calisan').deger} ${istatistik('calisan').aciklama}.`, ...sayili('firma') },
];

export const urunTanitimlari: UrunTanitimi[] = urunler.map((u) => ({ kod: u.kod, ad: u.ad, ozet: u.ozet, href: `${SITE_ADRESI}${u.yol}` }));

// Alıcı önce bilgi istediyse bu cümle giriş metninden önce gelir.
export const talepTesekkuru = 'Segika hakkında bilgi istediğiniz için teşekkür ederiz.';

const kapanis =
  'Segika’yı kısa bir çevrim içi tanıtımda gösterebiliriz. Çalışan sayınıza göre fiyat teklifi de hazırlarız.\nUygun zamanı yazmak için bu e-postayı yanıtlayabilirsiniz.';

// Kitleye göre hazır metinler. Gönderen bu metinleri sayfada değiştirebilir.
export const kitleler: Record<KitleKodu, Kitle> = {
  'mali-musavir': {
    ad: 'Mali müşavir',
    konu: 'Müşterilerinizin SGK teşvikleri tek panelde',
    giris: 'Her müşterinin SGK teşvikini elle izlemek zaman alır.\nSegika yürürlükteki teşvikleri çalışan bazında hesaplar. Bütün sicilleri tek panelde görürsünüz.',
    kapanis,
    kartlar: ['tesvik', 'araclar', 'bordro'],
    urunler: ['tesvik', 'araclar'],
  },
  'ik-yonetici': {
    ad: 'İK süreç yöneticisi',
    konu: 'Aylık SGK işlerini Segika hazırlasın',
    giris: 'SGK işleri İK ekibinde her ay tekrar eder.\nSegika sağlık raporlarını otomatik onaylar. Aylık İŞKUR çizelgesini de SGK verisinden hazırlar.',
    kapanis,
    kartlar: ['vizite', 'iskur', 'ik'],
    urunler: ['vizite', 'iskur', 'ik'],
  },
  'ik-calisan': {
    ad: 'İK çalışanı',
    konu: 'Sağlık raporu ve İŞKUR işleri için kısa bir not',
    giris: 'Sağlık raporu onayı ve İŞKUR çizelgesi her ay zaman alır.\nSegika sağlık raporlarını otomatik onaylar. İŞKUR çizelgesini hazırlar, siz onay verirsiniz.',
    kapanis,
    kartlar: ['vizite', 'iskur', 'kimlik'],
    urunler: ['vizite', 'iskur'],
  },
  'muhasebe-muduru': {
    ad: 'Muhasebe müdürü',
    konu: 'SGK teşvik hesabı için kısa bir not',
    giris: 'Segika yürürlükteki teşvikleri çalışan bazında hesaplar.\nBildirilen ve hesaplanan teşvik arasındaki farkı raporda görürsünüz. Borç ve tahakkuk bilgisini de tek yerden alırsınız.',
    kapanis,
    kartlar: ['tesvik', 'araclar', 'firma'],
    urunler: ['tesvik', 'araclar'],
  },
};

export const gorusmeTurleri = ['Telefon görüşmesi', 'Çevrim içi görüşme', 'Yüz yüze görüşme'] as const;

export const varsayilanGirdi = (kod: KitleKodu): Girdi => {
  const k = kitleler[kod];
  return {
    alici: { ad: '', soyad: '', unvan: '', firma: '' },
    konu: k.konu,
    talep: false,
    giris: k.giris,
    kapanis: k.kapanis,
    randevu: null,
    kartlar: [...k.kartlar],
    urunler: [...k.urunler],
    gonderen: { ad: '', unvan: '', telefon: '' },
  };
};
