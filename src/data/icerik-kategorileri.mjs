// Blog ve wiki kategorileri. Denetim betiği ve sayfalar bu dosyayı ortak kullanır.
// Her kategorinin görseli public/gorsel/stok/<kod>.jpg dosyasıdır.

export const blogKategorileri = {
  'isveren-olmak': { ad: 'İşveren olmak ve şirket kurmak', aciklama: 'Şirket kurarken ve ilk çalışanı alırken yapılacak işler. İlk bildirimleri zamanında yapın.' },
  'ise-alim': { ad: 'İşe alım ve işe giriş', aciklama: 'İlandan ilk iş gününe kadar belgeler, sözleşme ve bildirimler. Eksik evrak ilk günü aksatmasın.' },
  'bordro-ucret': { ad: 'Bordro ve ücret', aciklama: 'Bordroyu doğru okuyun. Yanlış tutarı ödeme gününden önce yakalayın. Ücreti zamanında ödeyin.' },
  'izin-calisma-suresi': { ad: 'İzinler ve çalışma süreleri', aciklama: 'Yıllık izin, doğum izni, fazla çalışma ve tatil günleri. Her hakkı doğru hesaplayın. Anlaşmazlık hiç başlamasın.' },
  'isten-cikis': { ad: 'İşten çıkış ve tazminat', aciklama: 'İstifa, fesih, tazminat ve çıkış bildirimi. Çıkışı adım adım doğru yapın. Sonradan sürpriz masraf çıkmasın.' },
  'sgk-bildirimleri': { ad: 'SGK bildirimleri ve süreleri', aciklama: 'Hangi bildirim ne zaman ve nereye yapılır? Süre kaçmadan öğrenin.' },
  'tesvik-destek': { ad: 'Teşvikler ve devlet destekleri', aciklama: 'SGK, İŞKUR ve KOSGEB desteklerinin genel mantığı. Hakkınız olan desteği kaçırmayın.' },
  'isg': { ad: 'İş sağlığı ve güvenliği', aciklama: 'Risk değerlendirmesi, eğitim, muayene ve iş kazası. Önleminizi kazadan önce alın.' },
  'kvkk-ik': { ad: 'KVKK ve özlük dosyası', aciklama: 'Çalışan verisini doğru toplayın, saklayın ve koruyun. Tek bir veri hatası güveni sarsar.' },
  'zorunlu-belgeler': { ad: 'Zorunlu belgeler ve kayıtlar', aciklama: 'İşyerinde bulunması gereken belgeler, kuralları ve nedenleri. Denetim gelmeden eksiği tamamlayın.' },
  'mali-musavir': { ad: 'Mali müşavirler için', aciklama: 'Birçok müşterinin SGK ve bordro işini düzenli yürütün. Müşteri sayınız artsın, hata sayınız artmasın.' },
  'dijital-ik': { ad: 'İK’da düzen ve verimlilik', aciklama: 'Takvim, kontrol listesi, rapor ve otomasyonla İK işinde düzen kurun. Her ay aynı işi baştan yapmayın.' },
};

export const wikiKategorileri = {
  'isten-cikis-kodlari': { ad: 'SGK işten çıkış kodları', aciklama: 'Yanlış çıkış kodu çalışanın hakkını etkiler. Her kodun anlamını burada bulun.' },
  'eksik-gun-kodlari': { ad: 'Eksik gün nedeni kodları', aciklama: 'Prim günü 30’dan azsa nedeni kodla bildirilir. Doğru kodu burada bulun.' },
  'belge-turleri': { ad: 'SGK belge türleri', aciklama: 'Aylık prim ve hizmet belgesinde hangi belge türü seçilir? Doğru türü burada bulun.' },
  'sgk-terimleri': { ad: 'SGK terimleri', aciklama: 'SGK işlemlerinde sık geçen terimlerin anlamını bulun.' },
  'bordro-terimleri': { ad: 'Bordro terimleri', aciklama: 'Bordroda sık geçen terimleri sade dille öğrenin.' },
  'is-hukuku-terimleri': { ad: 'İş hukuku terimleri', aciklama: 'Sözleşme, izin, fesih ve tazminat terimlerinin anlamını öğrenin.' },
  'sirket-vergi-terimleri': { ad: 'Şirket ve vergi terimleri', aciklama: 'Şirket kuruluşu, defter ve beyanname terimlerini öğrenin.' },
  'isg-terimleri': { ad: 'İş sağlığı ve güvenliği terimleri', aciklama: 'İş sağlığı ve güvenliği (İSG) terimlerini sade dille öğrenin.' },
};

export const kitleler = {
  isveren: 'İşveren',
  ik: 'İK ve bordro',
  'mali-musavir': 'Mali müşavir',
  girisimci: 'Girişimci',
};

// Bu sluglar sayfa yollarıyla çakışır. İçerikte kullanılamaz.
export const ayrilmisSluglar = ['tum-yazilar', 'tum-maddeler', 'kategori', 'index'];
