// Sitenin bütün sabit bilgileri bu dosyadadır.
// Her bilginin kaynağı yanında yazar. Kaynağı olmayan bilgi buraya eklenmez.

export const iletisim = {
  // Kaynak: https://www.segika.com/iletisim/ (1 Aralık 2026 Salı günü okundu)
  ofisAdi: 'İstanbul merkez ofis',
  adres: ['İstoç Ticaret Merkezi', 'Öksüzoğulları Plaza Kat 4 No 41', 'Mahmutbey, Bağcılar, İstanbul'],
  telefon: '(0212) 909 99 41',
  telefonHref: 'tel:+902129099941',
  gsm: '(0555) 142 71 71',
  gsmHref: 'tel:+905551427171',
  eposta: 'sgk@turksab.com',
  whatsapp: 'https://wa.me/905551427171',
  // Kaynak: kullanıcı kararı, 1 Aralık 2026 Salı. Hafta sonu çalışılmaz.
  saatler: ['Hafta içi 09:00 ile 18:00 arası'],
} as const;

export const sosyal = [
  // Kaynak: segika.com alt bilgisi
  { ad: 'LinkedIn', href: 'https://www.linkedin.com/company/sgktesvik/' },
  { ad: 'Instagram', href: 'https://www.instagram.com/sgktesvikcom/' },
  { ad: 'Facebook', href: 'https://www.facebook.com/sgktesvikcom' },
] as const;

export const uygulama = {
  // Kaynak: segika.com üst bar düğmeleri
  kayit: 'https://app.segika.com/register',
  giris: 'https://app.segika.com/login',
} as const;

// Segika istatistikleri. Bütün sitedeki sayılar bu tek listeden gelir.
// Kaynak: Segika yazılımının aylık işlem verileri. Kullanıcı 13 Aralık 2026 Pazar günü verdi.
// Kısaltmalar: M milyon, B bin demektir. Örnek: "100B+" 100 bin+ sicil olarak yazılır.
// Teşvik tutarının birimi Türk lirasıdır.
export const olcekKaynagi = 'Segika yazılımının aylık işlem verileri, Aralık 2026.';

export type Istatistik = {
  kod: string;
  deger: string; // ekranda görünen değer
  aciklama: string; // sayının altındaki kısa açıklama
  grup: 'genel' | 'vizite' | 'iskazasi' | 'kimlik';
  ikon: string;
};

export const istatistikler: Istatistik[] = [
  { kod: 'tesvikTutari', deger: '650 milyon TL+', aciklama: 'teşvik her ay hesaplanır', grup: 'genel', ikon: 'hesap' },
  { kod: 'calisan', deger: '2,4 milyon+', aciklama: 'çalışan için her ay işlem', grup: 'genel', ikon: 'insan' },
  { kod: 'sicil', deger: '100 bin+', aciklama: 'sicil için her ay işlem', grup: 'genel', ikon: 'belge' },
  { kod: 'firma', deger: '34 bin+', aciklama: 'firma için her ay işlem', grup: 'genel', ikon: 'rapor' },
  { kod: 'raporOnay', deger: '19 bin+', aciklama: 'sağlık raporu her ay otomatik onaylanır', grup: 'vizite', ikon: 'kalp' },
  { kod: 'raporSicil', deger: '23 bin+', aciklama: 'sicilde her ay rapor onayı', grup: 'vizite', ikon: 'rapor' },
  { kod: 'isKazasiTespit', deger: '5,5 bin+', aciklama: 'iş kazası her ay tespit edilir', grup: 'iskazasi', ikon: 'kalkan' },
  { kod: 'isKazasiSicil', deger: '40 bin+', aciklama: 'sicilde her ay iş kazası takibi', grup: 'iskazasi', ikon: 'kalkan' },
  { kod: 'kimlikCalisan', deger: '13 bin+', aciklama: 'çalışan için her ay kimlik bildirimi', grup: 'kimlik', ikon: 'insan' },
  { kod: 'kimlikIsyeri', deger: '1,5 bin+', aciklama: 'işyeri için her ay kimlik bildirimi', grup: 'kimlik', ikon: 'kimlik' },
];

export const istatistik = (kod: string): Istatistik => {
  const i = istatistikler.find((x) => x.kod === kod);
  if (!i) throw new Error(`Bilinmeyen istatistik: ${kod}`);
  return i;
};

// Ölçek bandının dört ana sayısı.
export const olcek = ['tesvikTutari', 'calisan', 'sicil', 'firma'].map(istatistik);

// Ürün sayfalarındaki otomasyon sayıları. Sıra: vizite (4), kimlik (2).
export const otomasyonOlcek = ['isKazasiSicil', 'raporSicil', 'raporOnay', 'isKazasiTespit', 'kimlikIsyeri', 'kimlikCalisan'].map(istatistik);

// Kaynak: segika.com/sgk-tesvik-programi ve program-ozellikleri/sgk-teşvik-hesaplama.
export const entegrasyonlar = {
  bordro: ['Luca', 'Logo', 'Mikro', 'ETA'],
  veriAlma: ['Zirve', 'Orca', 'SAP', 'Canias'],
  diger: ['Web API', 'Özel entegrasyon'],
} as const;
