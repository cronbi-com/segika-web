// Satış rehberi: ortağın müşteriye söyleyeceği sözler.
// Kaynak: 19ekim deposu, src/data/degerOnerisiSegika.ts (kullanıcı kararı 14 Aralık 2026 Pazartesi).
// Dosya 22 Aralık 2026 Salı günü okundu. Her söz segika.com sayfalarındaki bir özelliğe dayanır.
// Sayılar src/data/site.ts dosyasından gelir. Kimlik bildirimi için otel sözü yazılmaz.
import { istatistik } from './site.ts';

// "34 bin+" → "34 binden fazla". Ek, sayının son kelimesine göre seçilir.
const fazla = (kod: string) => {
  const d = istatistik(kod).deger.replace('+', '');
  const ek = d.endsWith('TL') ? '’den' : d.endsWith('milyon') ? 'dan' : 'den';
  return `${d}${ek} fazla`;
};

export const ortakNokta = 'Müşterinize yazılım anlatmayın. Kasada kalan parayı, kaçmayan süreyi ve geri kazanılan saati anlatın.';

// İlk 30 saniye: görüşmeyi açan beş cümle.
export const ilkOtuzSaniye = [
  { baslik: 'Derdi sorun.', metin: '“Teşviklerinizi şu an kim kontrol ediyor?”' },
  { baslik: 'Parayı söyleyin.', metin: '“Kaçan teşvik, fazladan ödenen primdir. Segika her çalışanınızı teşviklerle tek tek karşılaştırır.”' },
  { baslik: 'Günlük derdi ekleyin.', metin: '“Sağlık raporlarını kim onaylıyor? Segika bunu SMS kodu beklemeden, gece de yapar.”' },
  { baslik: 'Güven verin.', metin: `“${fazla('firma')} firma bu işi her ay Segika’ya veriyor.”` },
  { baslik: 'Randevu isteyin.', metin: '“Uzmanımız bunu ekranda canlı göstersin. Yarın 11.00 mi uygun, perşembe 15.00 mi?”' },
];

// Güçlü sözler. Her kartta söz ve sözün dayandığı güç vardır.
export const gucluSozler = [
  { etiket: 'Teşvik', ikon: 'hesap', ton: 'g', baslik: 'Hakkınız olan teşvik kasanızda kalsın.', soz: 'Kaçan teşvik, fazladan ödenen primdir. Segika her çalışanınızı teşviklerle tek tek karşılaştırır.', guc: `Segika her ay ${fazla('tesvikTutari')} teşviki hesaplar.` },
  { etiket: 'Ceza', ikon: 'kalkan', ton: 'r', baslik: 'Yanlış teşviki SGK’dan önce siz görün.', soz: 'SGK yanlış kullanılan teşviki gecikme cezasıyla geri ister. Segika hatalı teşviki önceden bulur.', guc: 'İşveren ceza gelmeden düzeltme fırsatı bulur.' },
  { etiket: 'İşe alım', ikon: 'insan', ton: 'b', baslik: 'İşe almadan önce teşviki bilin.', soz: 'Adayı işe almadan önce sorgulayın. Segika adayın hangi teşvikten yararlanacağını gösterir.', guc: 'Toplu sorguda bütün adaylar tek listede görünür.' },
  { etiket: 'Sağlık raporu', ikon: 'kalp', ton: 'm', baslik: 'Sağlık raporu sabahı beklemesin.', soz: 'Elle onayda SMS kodu yöneticinize gider. Segika raporu kod beklemeden onaylar.', guc: `Segika her ay ${fazla('raporOnay')} raporu kendiliğinden onaylar.` },
  { etiket: 'İş kazası', ikon: 'kalkan', ton: 'turuncu', baslik: 'Hiçbir iş kazası kaydı gözden kaçmasın.', soz: 'Yeni iş kazası kaydı çıkınca Segika yetkiliye hemen e-posta gönderir.', guc: `Segika her ay ${fazla('isKazasiSicil')} sicilde iş kazasını takip eder.` },
  { etiket: 'Kimlik bildirimi', ikon: 'kimlik', ton: 'mor', baslik: 'İşe giren her çalışan aynı gece bildirilsin.', soz: 'Segika işe giren ve çıkan çalışanı her gece Emniyete ya da Jandarmaya bildirir.', guc: 'Fabrikada personel çok değişir. Bu iş elle yapılırsa kolay unutulur.' },
  { etiket: 'İŞKUR', ikon: 'cizelge', ton: 'c', baslik: 'İŞKUR çizelgesi tek tuşla gitsin.', soz: 'Segika aylık işgücü çizelgesini SGK verisinden hazırlar. Siz yalnız onay verirsiniz.', guc: 'Aynı ilde en az 10 işçi çalıştıran işveren bu çizelgeyi her ay verir.' },
  { etiket: 'Bordro', ikon: 'baglanti', ton: 'y', baslik: 'Bordronuzdaki veri kendiliğinden gelsin.', soz: 'Segika Luca, Mikro ve ETA ile bağlantı kurar. Aynı veriyi ikinci kez elle yazmazsınız.', guc: 'Başka yazılımlar da Web API ile bağlanır.' },
  { etiket: 'Güven', ikon: 'rapor', ton: 'g', baslik: `${fazla('firma')} firma bu işi Segika’ya veriyor.`, soz: `Segika her ay ${fazla('calisan')} çalışanın SGK işini yürütür.`, guc: 'Yeni bir programı ilk deneyen müşteriniz olmaz.' },
];

// Hangi söz kime? Kaynak: degerOnerisiSegika.ts içindeki alıcı tipleri (S1–S4).
export const aliciKolonlari = [
  { kisa: 'İŞV', ad: 'Küçük ve orta işveren' },
  { kisa: 'İK', ad: 'İnsan kaynakları sorumlusu' },
  { kisa: 'MM', ad: 'Mali müşavir' },
  { kisa: 'ŞUBE', ad: 'Çok şubeli ya da vardiyalı işletme' },
];
export const sozMatrisi = [
  { ad: 'Teşvik farkını görün', dolu: [true, true, true, false] },
  { ad: 'Hatalı teşviki önceden bulun', dolu: [true, false, true, false] },
  { ad: 'İşe almadan önce teşviki bilin', dolu: [true, true, false, true] },
  { ad: 'İş kazası kaydını kaçırmayın', dolu: [false, true, false, true] },
  { ad: 'Kimlik bildirimi her gece gitsin', dolu: [false, false, false, true] },
  { ad: 'İŞKUR çizelgesi tek tuşla gitsin', dolu: [true, true, true, false] },
  { ad: 'MYK belgesini tek ekranda görün', dolu: [false, true, false, true] },
  { ad: 'Sağlık raporu kod beklemesin', dolu: [false, true, false, true] },
  { ad: 'Bordro verisi kendiliğinden gelsin', dolu: [false, true, true, false] },
  { ad: 'Bütün şubeleri tek panelden izleyin', dolu: [false, false, false, true] },
  { ad: 'Müşterilerinizi toplu sorgulayın', dolu: [false, false, true, false] },
];

// Kime nereden başlanır? Kaynak: SEGIKA_BASLANGIC_NOTU ve kategori girişleri.
export const baslangicKartlari = [
  { ad: 'İşveren ve mali müşavir', ozet: 'Teşvikle başlayın. Konu, işverenin cebinde kalacak paradır.', maddeler: ['Teşvik farkını gösterin.', 'Hatalı teşvik riskini anlatın.', 'Toplu sorguyu gösterin.'] },
  { ad: 'İnsan kaynakları sorumlusu', ozet: 'Sağlık raporu ve iş kazasıyla başlayın. Bu işler her gün tekrar eder.', maddeler: ['Rapor onayını gösterin.', 'İş kazası uyarısını anlatın.', 'İŞKUR çizelgesini gösterin.'] },
  { ad: 'Fabrika ve çok şubeli işletme', ozet: 'Kimlik bildirimiyle başlayın. Personel çok değişir.', maddeler: ['Gece bildirimini anlatın.', 'Tek paneli gösterin.', 'MYK belge takibini gösterin.'] },
];

// Söylenmeyecek sözler. Kaynak: degerOnerisiSegika.ts içindeki risk satırları ve eski sözler listesi.
export const demeyin = [
  { yanlis: '“Tek kuruşunuz boşa gitmez.”', dogru: '“Segika her çalışanınızı teşviklerle tek tek karşılaştırır. Kaçan teşviki size gösterir.”' },
  { yanlis: '“Yasal uyumu garanti altına alır.”', dogru: '“Bildirim süresi gelmeden Segika işi yapar ya da yetkiliye haber verir.”' },
  { yanlis: '“Ceza hiç gelmez.”', dogru: '“Segika hatayı gösterir. Düzeltmeyi işveren yapar.”' },
  { yanlis: '“Segika iş kazasını onaylar.”', dogru: '“Segika yeni kaydı bulur ve yetkiliye haber verir. Onayı yetkili kişi verir.”' },
  { yanlis: '“Şu kadar teşvik alırsınız.”', dogru: '“Tutar çalışana ve döneme göre değişir. Segika sizin verinizle hesaplar.”' },
];
