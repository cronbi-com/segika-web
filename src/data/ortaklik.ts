// Segika iş ortaklığı programı.
// Kaynak: 19ekim deposu (/Users/w6x/Developer/19ekim-politikalar), 1 Aralık 2026 Salı günü okundu.
// - src/data/satisOrtakligi.ts: rol kartları (kim, kurallar, kimler)
// - src/data/politikalar/segika/{cozum,tavsiye,elci,kadrolu,oncu}.ts: görev, sınır ve adımlar
// - brosur/segika/metin.md: Segika'nın taahhütleri ve süreç
//
// Kazanç planı: kullanıcı 22 Aralık 2026 Salı günü oranların sitede açık yazılmasına karar verdi.
// Oranlar src/data/kazanc-plani.ts dosyasındadır ve yalnız kazanç planı sayfasında hesaplanır.
// Mali müşavir, avukat ve OSGB için plan meslek kurallarına uygunluk yazılı bildirilince geçerlidir (cozum.ts).
// Kazanç garantisi yoktur. Ölçülmemiş süre ve geri arama sözü yazılmaz.

export const MESLEK_NOTU = 'Ortaklık modeli meslek kurallarınıza uygunluk incelendikten sonra yazılı bildirilir.';

export type OrtakYolu = {
  kod: string;
  yol: string;
  ad: string;
  kisa: string;
  kim: string;
  seoAciklama: string;
  kimler: string[];
  kazanim: string[];
  gorev: string[];
  sinir: string[];
  adimlar: { baslik: string; metin: string }[];
  sekil: 'gunes' | 'kare' | 'cicek' | 'dalga';
};

export const ortakYollari: OrtakYolu[] = [
  {
    kod: 'cozum',
    yol: '/is-ortakligi/cozum-ortagi/',
    seoAciklama: 'Bordro, İK veya iş güvenliği hizmeti verenler için Segika çözüm ortaklığının başvuru adımlarını ve müşteri desteği kapsamını inceleyin.',
    ad: 'Çözüm ortağı',
    kisa: 'Mali müşavir, bordro bürosu, OSGB ve İK danışmanı için',
    kim: 'İşverene bordro, İK ya da iş güvenliği hizmeti verirsiniz. Segika’yı müşterinize önerirsiniz. Müşterinin desteğini siz verirsiniz.',
    kimler: ['Mali müşavir', 'Bordro bürosu', 'OSGB', 'Bağımsız İK danışmanı', 'İK dernekleri', 'OSB yönetimi', 'Sanayi ve ticaret odası', 'Muhasebe yazılımı bayisi (Luca, Mikro, ETA)', 'Özel istihdam bürosu', 'İş hukuku avukatı'],
    kazanim: [
      'Teşvik kontrolü mevcut hizmetinize eklenir. Müşterinize her ay yeni bir değer sunarsınız.',
      'Kurulum, eğitim ve destek sizin hizmetinizdir. Kendi hizmet bedeliniz teklifte ayrı yazar.',
      'Segika her müşteri firmayı yalnız bir ortağın kaydına yazar.',
      'Müşteri ilişkileri için müşteri takip yazılımını Segika sağlar.',
    ],
    gorev: [
      'İşverenin teşvik ve bordro takibi ihtiyacını öğrenin.',
      'Hukuk danışmanına meslek kurallarınızın bu ortaklığa izin verdiğini doğrulatın.',
      'Müşteri kaydını ortaklık sorumlusuna açtırın.',
      'Kabul edilen kapsamda müşteri desteğini verin.',
    ],
    sinir: [
      'Ürün fiyatını değiştiremezsiniz. Fiyat herkes için aynıdır.',
      'Teşvik tutarı garantisi veremezsiniz.',
      'Müşterinin SGK veya bordro sistemi şifresini istemeyin.',
      'Yasal dayanak yoksa çalışan bilgisini şirketle paylaşmayın.',
    ],
    adimlar: [
      { baslik: 'Programı ve destek kapsamını seçin.', metin: 'Ortaklık sorumlusu yapacağınız işi sizinle belirler. Müşteri desteğini siz üstlenirsiniz.' },
      { baslik: 'Mesleki uygunluğu doğrulatın.', metin: 'Mali müşavir, avukat ve OSGB meslek kurallarına bağlıdır. Uygunluk yazılmadan müşteriye ortaklıktan söz etmeyin.' },
      { baslik: 'İşverenin ihtiyacını konuşun.', metin: 'Mevcut hizmet ilişkiniz içinde teşvik ve bordro takibini sorun. Mesajdan önce kişinin iznini kontrol edin.' },
      { baslik: 'Müşteri kaydını kabul ettirin.', metin: 'Kayıtta çalışan sayısını ve paketi yazın. Kayıt kabul edilmeden müşteriyi kendinize ait saymayın.' },
      { baslik: 'Ürünü örnek veriyle gösterin.', metin: 'Gösterimde gerçek çalışan bilgisi kullanmayın. Teşvik tutarı için söz vermeyin.' },
      { baslik: 'Kurulumu yapın ve destek verin.', metin: 'Çözemediğiniz teknik sorunu Segika’nın teknik ekibine iletin.' },
    ],
    sekil: 'kare',
  },
  {
    kod: 'tavsiye',
    yol: '/is-ortakligi/arkadasini-getir/',
    seoAciklama: 'Segika kullanan firmalar için tavsiye programı. Segika’yı başka bir firmaya nasıl önerebileceğinizi ve başvuru adımlarını öğrenin.',
    ad: 'Arkadaşını getir',
    kisa: 'Segika’yı kullanan firmalar için',
    kim: 'Firmanız Segika’yı kullanır. Siz Segika’yı başka bir firmadaki İK ya da muhasebe yöneticisine önerirsiniz. Firma yıllık paket alırsa iki taraf da kazanır.',
    kimler: ['Mevcut Segika müşterisi', 'İK yöneticisi', 'Muhasebe yöneticisi', 'Aynı organize sanayi bölgesindeki firma', 'Grup şirketleri'],
    kazanim: [
      'Ödülünüz ücretsiz kullanımdır. Nakit ödeme değildir.',
      'Yeni müşteri 60 gün kullanmaya devam ederse Segika ücretsiz kullanımı hesabınıza yazar.',
      'Satış, sözleşme, kurulum ve desteği Segika yürütür. Siz yalnız tanıştırırsınız.',
    ],
    gorev: [
      'Segika kullanımını kendi deneyiminizle anlatın.',
      'Tavsiye karşılığı ödül alabileceğinizi karşı firmaya açıkça söyleyin.',
      'Firma ilgilenirse Segika’nın başvuru yolunu kendisi kullansın.',
      'Tavsiyenin firmanıza bağlandığını müşteri sorumlusundan doğrulayın.',
    ],
    sinir: [
      'Firmanızın çalışan veya bordro verisini örnek olarak paylaşmayın.',
      'Firmanızın teşvik tutarını başka firmaya göstermeyin.',
      'Şirket adına fiyat, indirim veya süre sözü vermeyin.',
      'Ödülünüzü karşı firmaya fiyat avantajı gibi anlatmayın.',
    ],
    adimlar: [
      { baslik: 'Önerin.', metin: 'Segika’yı kullandığınız gibi anlatın. Ödül alacağınızı da söyleyin.' },
      { baslik: 'Firma başvursun.', metin: 'İlgilenen firma Segika’nın başvuru formunu kendisi doldurur.' },
      { baslik: 'Tavsiye kaydedilsin.', metin: 'Müşteri sorumlusu tavsiyenin firmanıza bağlandığını doğrular.' },
      { baslik: 'Ödül yazılsın.', metin: 'Yeni müşteri 60 gün kullanmaya devam ederse ücretsiz kullanım hesabınıza yazılır.' },
    ],
    sekil: 'cicek',
  },
  {
    kod: 'elci',
    yol: '/is-ortakligi/marka-elcisi/',
    seoAciklama: 'Segika’yı sosyal medya, eğitim veya etkinliklerde tanıtmak isteyen içerik üreticileri ve eğitmenler için marka elçiliği başvurusunu inceleyin.',
    ad: 'Marka elçisi',
    kisa: 'İK ve bordro içerik üreticileri ve eğitmenler için',
    kim: 'Segika’yı sosyal medyada, eğitimde veya etkinlikte kendi bağlantınızla tanıtırsınız. Bağlantınızdan gelen müşteri ödeme yaparsa komisyon alırsınız.',
    kimler: ['İK içerik üreticisi', 'Bordro eğitmeni', 'SGK mevzuat yazarı', 'LinkedIn İK topluluğu', 'Muhasebe YouTube kanalı'],
    kazanim: [
      'Size özel bir bağlantı ya da kod verilir.',
      'Satışı, kurulumu ve müşteri desteğini Segika yürütür.',
      'Oranlar kazanç planında açık yazar. Geçerli oranı pazarlama sorumlusu size yazılı da bildirir.',
    ],
    gorev: [
      'Her ticari paylaşımın en başına “Reklam” yazın. Bu zorunludur.',
      'Yalnız Segika’nın onayladığı bilgiyi kullanın.',
      'Pazarlama sorumlusunun verdiği bağlantıyı veya kodu paylaşın.',
      'Başvuruların sizin kaydınıza ulaştığını kontrol edin.',
    ],
    sinir: [
      'Kullanmadığınız özelliği kullanmış gibi anlatamazsınız.',
      'İşverene teşvik tutarı veya kesin tasarruf vaat edemezsiniz.',
      'İçerikte gerçek çalışan veya bordro bilgisi gösteremezsiniz.',
      'Sahte yorum, satın alınmış başvuru ve toplu özel mesaj kullanmayın.',
    ],
    adimlar: [
      { baslik: 'Başvurun.', metin: 'Formu doldurun. Pazarlama sorumlusu sizinle görüşür.' },
      { baslik: 'Bağlantınızı alın.', metin: 'Size özel bağlantı ya da kod verilir.' },
      { baslik: '“Reklam” yazarak paylaşın.', metin: 'Her ticari paylaşımın en başına “Reklam” yazın.' },
      { baslik: 'Başvuruları izleyin.', metin: 'Bağlantınızdan gelen başvuruların kaydınıza ulaştığını kontrol edin.' },
    ],
    sekil: 'gunes',
  },
];

// Ortaklığın genel adımları. Kaynak: politikalar/segika/{cozum,tavsiye,elci}.ts ve brosur/segika/metin.md.
// Süre yazılmaz. Kaynakta ölçülmüş süre yoktur.
export const ortaklikAdimlari = [
  { baslik: 'Görüşme isteyin.', metin: 'Formu doldurun. Ortaklık sorumlusu sizinle görüşür.', kim: 'Siz başvurursunuz. Ortaklık sorumlusu görüşür.', ayrinti: ['Formda adınızı, telefonunuzu ve firmanızı yazın.', 'İlgilendiğiniz yolu görüşmede söyleyin.'] },
  { baslik: 'Yolunuzu seçin.', metin: 'Yapacağınız işi ortaklık sorumlusu sizinle yazılı belirler.', kim: 'Ortaklık sorumlusu ve siz.', ayrinti: ['Her ortak tek programla çalışır.', 'İki programı birlikte istiyorsanız ortaklık sorumlusu yazılı karar verir.', 'Mali müşavir, avukat ve OSGB önce meslek kurallarına uygunluğu doğrulatır.'] },
  { baslik: 'Müşteri kaydını açtırın.', metin: 'Segika her firmayı yalnız bir ortağın kaydına yazar.', kim: 'Ortaklık sorumlusu kaydı açar.', ayrinti: ['Kayıtta çalışan sayısını ve paketi yazın.', 'Ortaklık sorumlusu aynı firmanın başka kaydını kontrol eder.', 'Kayıt kabul edilmeden müşteri size ait sayılmaz. Kabul yanıtını saklayın.'] },
  { baslik: 'Ürünü örnek veriyle gösterin.', metin: 'Gerçek çalışan bilgisi kullanmayın. Teşvik tutarı için söz vermeyin.', kim: 'Çözüm ortağı yolunda siz gösterirsiniz. Diğer yollarda satışı Segika yürütür.', ayrinti: ['Örnek bordro verisiyle teşvik ve otomasyon adımlarını gösterin.', 'Fiyat herkes için aynıdır. İndirim sözü vermeyin.'] },
  { baslik: 'Kurulum ve destek.', metin: 'Teknik sorunları Segika çözer.', kim: 'Çözüm ortağı yolunda desteği siz verirsiniz. Diğer yollarda Segika verir.', ayrinti: ['Segika müşteri takip yazılımını sağlar.', 'Çözemediğiniz teknik sorunu Segika’nın teknik ekibine iletin.'] },
];

// Segika'nın ortaklara verdiği sözler. Kaynak: brosur/segika/metin.md, 10. bölüm.
export const segikaTaahhutleri = [
  'Segika ürünü, fiyat tablosunu ve teklifi hazırlar.',
  'Segika her müşteriyi yalnız bir ortağın kaydına yazar.',
  'Segika müşteri takip yazılımını sağlar.',
  'Segika teknik sorunları çözer.',
  'Segika tahsilatı doğrular ve ödemeyi yapar.',
];

// Her ortak için geçerli kurallar. Kaynak: satisOrtakligi.ts ve rol dosyaları.
export const ortakKurallari = [
  'Fiyat herkes için aynıdır. Ortak fiyatı değiştiremez ve indirim veremez.',
  'Ortak müşteriden ödeme almaz. Müşteri ödemeyi Segika’ya yapar.',
  'Ortak teşvik tutarı için söz vermez.',
  'Ortak iletişim izni olmayan kişiye ileti göndermez.',
  'Segika ortağa kazanç garantisi vermez.',
];

// Kariyer. Kaynak: satisOrtakligi.ts (kadrolu ve oncu kartları), politikalar/segika/{kadrolu,oncu}.ts.
export const kariyerRolleri = [
  {
    kod: 'kadrolu',
    ad: 'Kadrolu satış uzmanı',
    kisa: 'Maaşlı ve sigortalı çalışırsınız.',
    kim: 'Segika’nın SGK’lı çalışanısınız. İşverenlere Segika’yı gösterirsiniz. Satışı yapar ve müşteri listenizi yönetirsiniz. Kotayı aşınca cironun %10’unu prim olarak alırsınız.',
    kimler: ['Yazılım satış temsilcisi', 'Bordro yazılımı satışçısı', 'Muhasebe yazılımı satışçısı', 'SGK bilgili satış uzmanı'],
    kurallar: [
      'Müşteri desteğini Segika’nın destek uzmanı verir.',
      'Müşteri ilişkileri için müşteri takip yazılımını Segika sağlar.',
      'Prim, müşteri ödeyince ve iade süresi geçince ödenir.',
      'Görev ve prim koşulları iş sözleşmesinin ekinde yazar.',
    ],
  },
  {
    kod: 'oncu',
    ad: 'Öncü satış ortağı',
    kisa: 'Öğrenciler ve yeni mezunlar için.',
    kim: 'Bordro takibinde zorlanan işvereni bulursunuz ve ürün gösterimi ayarlarsınız. Bu çalışma maaşlı iş değildir.',
    kimler: ['İK öğrencisi', 'Muhasebe öğrencisi', 'Çalışma ekonomisi mezunu', 'İşletme öğrencisi', 'Yeni mezun'],
    kurallar: [
      'Segika ortağa kazanç garantisi vermez.',
      'Segika başarılı ortağı kadro görüşmesine çağırabilir. Bu davet işe alınma sözü değildir.',
      'Ortak müşteriden ödeme almaz. Ortak indirim de veremez.',
      'Ürün gösterimi yapacaksanız önce eğitimi tamamlarsınız.',
    ],
  },
];

// Katkı bantları. Kaynak: 19ekim kazancPlani.ts (iki katkı türü) ve KazancPlaniBolumu.tsx metinleri.
export const katkiBantlari = [
  { baslik: 'Tanıştırın.', metin: 'Müşteriyi Segika’ya yönlendirirsiniz. Satışı Segika kapatır. Müşteri satın alırsa pay kazanırsınız.', sekil: 'halka' as const },
  { baslik: 'Satışı kapatın.', metin: 'Ürünü siz gösterirsiniz. Kurulumu ve ilk eğitimi de siz yaparsınız. Payınız %15 ile başlar.', sekil: 'merdiven' as const },
  { baslik: 'Müşteri kaldıkça kazanın.', metin: 'Müşteri ödemeye devam ederse payınız sürer. Satışı kapatan ortağın payı 48. aya kadar devam eder.', sekil: 'grafik' as const },
];

// Kimler ortak olur? Her panel bir meslek grubudur. Metinler segika.com özellik sayfalarına ve 19ekim rol kartlarına dayanır.
export const ortakMeslekleri = [
  { ad: 'Mali müşavir', metin: 'Birçok işverenin SGK işi sizden geçer. Segika bütün müşterilerinizin teşvikini toplu sorgular.', cizim: 'grafik' },
  { ad: 'Bordro bürosu', metin: 'Her ay yüzlerce bordro hazırlarsınız. Segika bordro programınıza bağlanır. Aynı veriyi ikinci kez yazmazsınız.', cizim: 'kare' },
  { ad: 'OSGB', metin: 'İş kazası SGK’ya en geç 3 iş günü içinde bildirilir. Segika yeni kaydı görünce yetkiliye e-posta gönderir.', cizim: 'kalkan' },
  { ad: 'İK danışmanı', metin: 'Sağlık raporu, kimlik bildirimi ve İŞKUR çizelgesi her ay tekrar eder. Segika bu işleri kendiliğinden yürütür.', cizim: 'iplik' },
  { ad: 'Muhasebe yazılımı bayisi', metin: 'Müşteriniz Luca, Mikro ya da ETA kullanır. Segika bu programlarla bağlantı kurar.', cizim: 'disli' },
  { ad: 'İş hukuku avukatı', metin: 'SGK yanlış kullanılan teşviki gecikme cezasıyla geri ister. Segika hatalı teşviki önceden bulur ve gösterir.', cizim: 'dalga' },
  { ad: 'İçerik üreticisi ve eğitmen', metin: 'İK ve bordro kitlenize Segika’yı kendi bağlantınızla anlatırsınız. Satışı ve desteği Segika yürütür.', cizim: 'megafon' },
  { ad: 'Segika müşterisi', metin: 'Segika’yı zaten kullanıyorsunuz. Deneyiminizi tanıdığınız bir yöneticiyle paylaşırsınız. Ödülünüz ücretsiz kullanımdır.', cizim: 'cicek' },
];

// Hangi işi kim yapar? Kaynak: politikalar/segika/{cozum,tavsiye,elci}.ts ve brosur/segika/metin.md.
export const isBolumuKolonlari = [
  { kisa: 'ÇÖZ', ad: 'Çözüm ortağı' },
  { kisa: 'ARK', ad: 'Arkadaşını getir' },
  { kisa: 'ELÇ', ad: 'Marka elçisi' },
  { kisa: 'SEG', ad: 'Segika' },
];
export const isBolumu = [
  { ad: 'Müşteriyi tanıştırma', dolu: [true, true, true, false] },
  { ad: 'İşverenin ihtiyacını konuşma', dolu: [true, false, false, false] },
  { ad: 'Ürünü örnek veriyle gösterme', dolu: [true, false, false, false] },
  { ad: 'Fiyat ve teklif', dolu: [false, false, false, true] },
  { ad: 'Sözleşmeyi hazırlama', dolu: [false, false, false, true] },
  { ad: 'Kurulum ve ilk eğitim', dolu: [true, false, false, false] },
  { ad: 'Müşteri desteği', dolu: [true, false, false, false] },
  { ad: 'Teknik sorun çözümü', dolu: [false, false, false, true] },
  { ad: 'Tahsilat ve ödeme', dolu: [false, false, false, true] },
];
export const isBolumuNotu = 'Arkadaşını getir ve marka elçisi yollarında ürün gösterimini, kurulumu ve müşteri desteğini de Segika yapar.';

// Her yolun kazancı. Çözüm ortağı ve marka elçisi kazanç planını kullanır. Arkadaşını getir yolunun ödülü ücretsiz kullanımdır (tavsiye.ts).
export const yolKazanci: Record<string, { katki: 'tanistir' | 'kapatir' | null; baslik: string; metin: string }> = {
  cozum: { katki: 'kapatir', baslik: 'Satışı kapatan ortağın seviyeleri', metin: 'Ürünü siz gösterir ve desteği siz verirsiniz. Bu yüzden satışı kapatma oranları geçerlidir. Kazancınızı vergi durumunuza uygun belgeyle alırsınız.' },
  elci: { katki: 'tanistir', baslik: 'Tanıştıran ortağın seviyeleri', metin: 'Bağlantınızdan gelen müşteri ödeme yaparsa pay kazanırsınız. Satışı Segika kapatır. Bu yüzden tanıştırma oranları geçerlidir.' },
  tavsiye: { katki: null, baslik: 'Ödülünüz ücretsiz kullanımdır.', metin: 'Yeni müşteri yıllık paket alır ve 60 gün kullanmaya devam ederse Segika ücretsiz kullanımı hesabınıza yazar. Ödül nakit ödeme değildir.' },
};

// Kurallar sayfası. Yapılmayan işler, yol sınırlarından ve ortak kurallarından derlenir.
export const yapilmayanlar = [
  'Fiyat, indirim veya özel paket sözü vermeyin. Fiyat herkes için aynıdır.',
  'Teşvik tutarı veya kesin tasarruf sözü vermeyin.',
  'Müşteriden ödeme almayın. Müşteri ödemeyi Segika’ya yapar.',
  'Gerçek çalışan veya bordro verisini örnek olarak göstermeyin.',
  'Sahte yorum, satın alınmış başvuru ve toplu özel mesaj kullanmayın.',
  'Kullanmadığınız bir özelliği kullanmış gibi anlatmayın.',
];
