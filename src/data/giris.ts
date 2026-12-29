// Ana sayfa giriş slaytları. Her slayt ayrı bir işi anlatır.
// Sayılar src/data/site.ts içindeki istatistik listesinden gelir. Burada sayı yazılmaz.
// Yazım kuralı: kısa cümle, günlük kelime, özne başta, yüklem sonda.
import { istatistik, type Istatistik } from './site';

export type GirisSlayti = {
  kod: string;
  ad: string; // denetim düğmesinin adı
  ust: string; // üst etiket
  baslik: string; // *yıldızlı* bölüm renkli vurgu alır
  metin: string;
  sayi?: Istatistik;
  panel: 'tesvik' | 'vizite' | 'kimlik' | 'iskur' | 'araclar'; // sağdaki ürün ekranı
};

export const girisSlaytlari: GirisSlayti[] = [
  {
    kod: 'tesvik',
    ad: 'Teşvik',
    ust: 'SGK teşvikleri',
    baslik: 'Hakkınız olan teşvik *kasanızda* kalsın.',
    metin: 'Kaçan teşvik, fazladan ödenen primdir. Segika her çalışanı yedi teşvik için tek tek kontrol eder. Kaçan teşviki size gösterir.',
    sayi: istatistik('tesvikTutari'),
    panel: 'tesvik',
  },
  {
    kod: 'guven',
    ad: 'Güven',
    ust: 'Segika’ya güvenenler',
    baslik: `${istatistik('firma').deger} firma işini her ay Segika’ya *emanet* ediyor.`,
    metin: `Segika her ay ${istatistik('calisan').deger} çalışanın SGK işini yürütür. Sıra sizin firmanızda.`,
    sayi: istatistik('calisan'),
    panel: 'araclar',
  },
  {
    kod: 'rapor',
    ad: 'Sağlık raporu',
    ust: 'Sağlık raporu onayı',
    baslik: 'Gece gelen rapor *sabahı* beklemesin.',
    metin: 'Elle onayda SMS kodu yöneticinize gider. Segika raporu kodu beklemeden onaylar. Siz uyurken iş yürür.',
    sayi: istatistik('raporOnay'),
    panel: 'vizite',
  },
  {
    kod: 'kaza',
    ad: 'İş kazası',
    ust: 'İş kazası takibi',
    baslik: 'Tek bir kaza kaydı bile *gözden kaçmasın*.',
    metin: 'Yeni kayıt çıkınca Segika yetkiliye hemen e-posta gönderir. Bildirim için 3 iş gününüz boşa gitmez.',
    sayi: istatistik('isKazasiSicil'),
    panel: 'vizite',
  },
  {
    kod: 'kimlik',
    ad: 'Kimlik bildirimi',
    ust: 'Kimlik bildirimi',
    baslik: 'Kapıdan giren her çalışan *aynı gece* bildirilsin.',
    metin: 'Bildirilmeyen çalışan ceza riski doğurur. Segika giren ve çıkan çalışanı her gece Emniyete ya da Jandarmaya bildirir. Saatler size kalır.',
    sayi: istatistik('kimlikCalisan'),
    panel: 'kimlik',
  },
  {
    kod: 'iskur',
    ad: 'İŞKUR çizelgesi',
    ust: 'İŞKUR işgücü çizelgesi',
    baslik: 'Çizelge *tek tuşla* yola çıksın.',
    metin: 'Segika çizelgeyi hazırlar ve İŞKUR’a gönderir. İŞKUR sitesine girmezsiniz. Şifre de yazmazsınız.',
    panel: 'iskur',
  },
];
