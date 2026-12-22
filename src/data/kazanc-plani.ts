// Segika iş ortaklığı kazanç planı.
// Kaynak: 19ekim deposu, src/data/kazancPlani.ts (Segika kalıcı kuralları ve proje varsayılanları).
// Dosya 22 Aralık 2026 Salı günü okundu. Kullanıcı aynı gün oranların sitede açık yazılmasına karar verdi.
// Oranlar ciro üzerinden yüzdedir. K1, K2 ve K3 aylık ciro kotalarıdır.
// Ulaşılan seviyenin oranı cironun tamamına uygulanır.
// Bu dosya tarayıcıda da çalışır. Bu yüzden yalnız sade veri ve saf işlev içerir.
import { fiyatBul, paketler, type PaketKodu } from './fiyat.ts';

export type Katki = 'tanistir' | 'kapatir';

export type KatkiPlani = {
  kod: Katki;
  ad: string;
  kisa: string;
  aciklama: string;
  /** K1, K2 ve K3 için aylık ciro eşiği (TL). */
  esikler: [number, number, number];
  /** K0, K1, K2 ve K3 seviyesinde ilk 12 ayın oranı. */
  oranlar: [number, number, number, number];
  /** 13. aydan sonraki dönemlerin oranı. Müşteri ödemeye devam ederse geçerlidir. */
  sonraki: { donem: string; oran: number }[];
};

export const katkilar: Record<Katki, KatkiPlani> = {
  tanistir: {
    kod: 'tanistir',
    ad: 'Tanıştırma',
    kisa: 'Tanıştırırım',
    aciklama: 'Müşteriyi Segika’ya yönlendirirsiniz. Satışı Segika kapatır. Müşteri satın alırsa pay kazanırsınız. Müşteri satın almazsa pay yoktur.',
    esikler: [30_000, 70_000, 100_000],
    oranlar: [0, 0.07, 0.1, 0.15],
    sonraki: [
      { donem: '13. ay ile 24. ay arası', oran: 0.05 },
      { donem: '25. ay ile 36. ay arası', oran: 0.025 },
    ],
  },
  kapatir: {
    kod: 'kapatir',
    ad: 'Satışı kapatma',
    kisa: 'Satışı kapatırım',
    aciklama: 'Müşteriyi yalnız tanıştırmazsınız. Ürünü siz gösterirsiniz ve satışı siz kapatırsınız. Kurulum ve ilk eğitim de sizin işinizdir.',
    esikler: [30_000, 70_000, 120_000],
    oranlar: [0.15, 0.2, 0.25, 0.3],
    sonraki: [
      { donem: '13. ay ile 24. ay arası', oran: 0.1 },
      { donem: '25. ay ile 36. ay arası', oran: 0.07 },
      { donem: '37. ay ile 48. ay arası', oran: 0.05 },
    ],
  },
};

export const seviyeAdlari = ['K0', 'K1', 'K2', 'K3'] as const;

// Hesapta kullanılan paket fiyatı: 100 çalışana kadar, aylık liste fiyatı.
export const HESAP_CALISAN = 100;
export const hesapPaketleri = paketler.map((p) => ({ kod: p.kod, ad: p.ad, fiyat: fiyatBul(p.kod, HESAP_CALISAN) ?? 0 }));
export const paketFiyati = (kod: PaketKodu) => hesapPaketleri.find((p) => p.kod === kod)?.fiyat ?? 0;

/** Ulaşılan seviye: 0 (K0) ile 3 (K3) arası. */
export const seviyeBul = (katki: Katki, ciro: number): 0 | 1 | 2 | 3 => {
  const { esikler } = katkilar[katki];
  let s = 0;
  for (const e of esikler) { if (ciro >= e) s += 1; else break; }
  return s as 0 | 1 | 2 | 3;
};

export type Hesap = {
  ciro: number;
  seviye: 0 | 1 | 2 | 3;
  oran: number;
  aylik: number;
  /** Bir üst seviyenin eşiği. En üst seviyede null olur. */
  sonrakiEsik: number | null;
  /** Bir üst seviyeye kalan aylık ciro. */
  kalan: number;
  /** K1 kotası tamamlanmadıysa 13. aydan sonra pay yoktur. */
  kotaTamam: boolean;
  donemler: { ad: string; kisa: string; oran: number; tutar: number }[];
  toplam: number;
};

/** Aylık ciro sabit kalırsa kazanç. Örnek hesaptır, kazanç sözü değildir. */
export const hesapla = (katki: Katki, ciro: number): Hesap => {
  const p = katkilar[katki];
  const seviye = seviyeBul(katki, ciro);
  const oran = p.oranlar[seviye];
  const aylik = Math.round(ciro * oran);
  const esikler: readonly number[] = p.esikler;
  const sonrakiEsik = esikler[seviye] ?? null;
  const kotaTamam = seviye >= 1;
  const donemler = [
    { ad: 'İlk 12 ay', kisa: '1. yıl', oran, tutar: aylik * 12 },
    ...p.sonraki.map((s, i) => ({ ad: s.donem, kisa: `${i + 2}. yıl`, oran: kotaTamam ? s.oran : 0, tutar: kotaTamam ? Math.round(ciro * 12 * s.oran) : 0 })),
  ];
  return { ciro, seviye, oran, aylik, sonrakiEsik, kalan: sonrakiEsik === null ? 0 : sonrakiEsik - ciro, kotaTamam, donemler, toplam: donemler.reduce((t, d) => t + d.tutar, 0) };
};

/** 13700 → "13.700 TL" */
export const tl = (n: number) => `${Math.round(n).toLocaleString('tr-TR')} TL`;
/** 0.025 → "%2,5" */
export const yuzde = (n: number) => `%${(Math.round(n * 1000) / 10).toLocaleString('tr-TR')}`;

// Planın kuralları. Kaynak: kazancPlani.ts içindeki KUMULATIF_KURALI, KOTA_KURALI ve paylaşım kararları.
export const planKurallari = [
  { baslik: 'Oran cironun tamamına uygulanır.', metin: 'Ulaştığınız seviyenin oranı o ayki cironun tamamı için geçerlidir. Yalnız eşiği aşan kısım için değildir.' },
  { baslik: 'K1 kotası sonraki yılları açar.', metin: 'İlk 12 ayda K1 kotasını tamamlamazsanız 13. aydan sonra pay almazsınız.' },
  { baslik: 'Pay tahsil edilen satıştan doğar.', metin: 'Müşteri ödeme yapınca pay oluşur. Müşteri ödemezse ya da ayrılırsa pay durur.' },
  { baslik: 'Tanıştırma 6 ay geçerlidir.', metin: 'Tanıştırdığınız müşteri 6 ay içinde satın almazsa tanıştırma payı oluşmaz.' },
  { baslik: 'Aynı satışta iki ortak varsa pay bölünür.', metin: 'Biri tanıştırır, diğeri satışı kapatırsa tanıştıranın payı kapatanın payından düşülür.' },
  { baslik: 'Kazanç garantisi yoktur.', metin: 'Bu sayfadaki hesap örnektir. Segika hiçbir ortağa kazanç sözü vermez.' },
];
