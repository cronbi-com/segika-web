// Ürün grupları ve özellik sayfaları.
// Kaynak: segika.com ürün sayfaları, 1 Aralık 2026 Salı günü okundu.
// Ek bilgiler Segika destek ekibiyle yapılan toplantıdan alındı. Ayrıntı: docs/kaynaklar-ve-dogrulama.md, 16. bölüm.
// Ürün sırası müşterilerin kullanım sırasını izler: sağlık raporu, İŞKUR, kimlik bildirimi.
// Ayrıntılı eski metin src/icerik/aktarilan.json dosyasındadır.

export type Durum = 'iyi' | 'bekliyor' | 'uyari' | 'bilgi';
export type PanelSatiri = { bas: string; ad: string; alt: string; durum: string; tur: Durum };

export type Ozellik = {
  yol: string; // eski segika.com yolu ile aynıdır
  ad: string;
  ozet: string;
  maddeler: string[];
  video?: string;
};

export type UrunGrubu = {
  kod: string;
  kisa: string; // matris başlığı
  ad: string;
  yol: string;
  slogan: string;
  ozet: string;
  maddeler: string[];
  ozellikler: Ozellik[];
  panel: { baslik: string; satirlar: PanelSatiri[] };
  gorsel: string;
  paket: 'tesvik' | 'otomasyon';
};

export const urunler: UrunGrubu[] = [
  {
    kod: 'tesvik',
    kisa: 'TŞV',
    ad: 'SGK Teşvik Programı',
    yol: '/sgk-tesvik-programi/',
    slogan: 'Hiçbir çalışanın teşviki kaçmasın.',
    ozet: 'Segika yürürlükteki teşvikleri çalışan bazında hesaplar. Raporları da hazırlar.',
    maddeler: ['Teşvik hesaplama', 'Teşvik raporları', 'Teşvik simülasyonu', 'Potansiyel teşvik sorgulama'],
    gorsel: 'sgk-tesvik-programi-1280x813-1.png',
    paket: 'tesvik',
    panel: {
      baslik: 'Teşvik özeti (örnek veri)',
      satirlar: [
        { bas: '05510', ad: '5 puanlık prim indirimi', alt: 'Çalışan bazında kontrol', durum: 'Uygun', tur: 'iyi' },
        { bas: '06111', ad: 'Genç ve kadın istihdamı', alt: 'Çalışan bazında kontrol', durum: 'Uygun', tur: 'iyi' },
        { bas: '14857', ad: 'Engelli istihdamı', alt: 'Çalışan bazında kontrol', durum: 'Uygun', tur: 'iyi' },
        { bas: '16322', ad: 'Yatırım belgesi', alt: 'Belge bilgisi gerekli', durum: 'Kontrol', tur: 'uyari' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/sgk-tesvik-hesaplama/',
        ad: 'SGK teşvik hesaplama',
        ozet: 'Segika yürürlükteki teşvikleri her çalışan için ayrı hesaplar.',
        maddeler: [
          'Hesap dört yolla yapılır. Örneğin bordro dosyasını yükleyebilirsiniz.',
          'XML, TXT ve XLS dosyası yüklenebilir.',
          'Luca, Zirve, Orca, Mikro, Logo, ETA, SAP ve Canias’tan veri alınabilir.',
          'Geçmiş dönem için karşılaştırma ve kayıp tespiti yapılabilir.',
        ],
      },
      {
        yol: '/program-ozellikleri/sgk-tesvik-raporlari/',
        ad: 'SGK teşvik raporları',
        ozet: 'Bildirilen ve hesaplanan teşvik arasındaki farkı görürsünüz.',
        maddeler: [
          'Rapor personel bazında hazırlanır.',
          'Firma ve firma grubu için dönemler arası rapor alınır.',
          'Teşvikli personel raporu teşvikin bitiş tarihini gösterir.',
          'Raporlar Excel olarak indirilir.',
        ],
      },
      {
        yol: '/program-ozellikleri/sgk-tesvik-simulasyonu/',
        ad: 'SGK teşvik simülasyonu',
        ozet: 'İşe giriş ve çıkışın teşvike etkisini önceden görürsünüz.',
        maddeler: [
          'Simülasyon personel ortalamasını gösterir.',
          'Yeni işe alımın etkisini hesaplar.',
          'İşten çıkışın kaybını hesaplar.',
          'Sonuç bilgilendirme amaçlıdır.',
        ],
      },
      {
        yol: '/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/',
        ad: 'Potansiyel teşvik sorgulama',
        ozet: 'Adayı işe almadan önce teşvik kazancını öğrenirsiniz.',
        maddeler: [
          'Sorgu adayın hangi teşvikten yararlanacağını gösterir.',
          'Teşvik süresi ve tutarı görünür.',
          'Toplu sorgulama ile bütün adaylar tek listede görünür.',
        ],
      },
      {
        yol: '/program-ozellikleri/sgk-entegrasyonu/',
        ad: 'SGK entegrasyonu',
        ozet: 'Bordro programınızdaki veri Segika’ya kendiliğinden gelir.',
        maddeler: [
          'Luca, Logo, Mikro ve ETA ile bağlantı vardır.',
          'Başka yazılımlar Web API ile bağlanır.',
          'Elle veri aktarımı gerekmez.',
        ],
      },
      {
        yol: '/program-ozellikleri/sektorler/',
        ad: 'Sektörel faydalar',
        ozet: 'Şartları sağlayan her özel sektör işletmesi teşvik alabilir.',
        maddeler: [
          'Prim belgesi zamanında verilmelidir.',
          'SGK’ya borç olmamalıdır.',
          'Kayıt dışı personel çalıştırılmamalıdır.',
        ],
      },
    ],
  },
  {
    kod: 'vizite',
    kisa: 'VZT',
    ad: 'SGK Vizite Programı',
    yol: '/sgk-vizite-programi/',
    slogan: 'Sağlık raporları SMS onayı beklemez.',
    ozet: 'Segika sağlık raporlarını otomatik onaylar. İş kazası kayıtlarını da takip eder.',
    maddeler: ['Sağlık raporu takibi', 'Otomatik rapor onayı', 'İş kazası takibi', 'Mahsuplaşma onayı ve raporu'],
    gorsel: 'sgk-saglik-raporu-otomatik-onaylama-824x639-1.jpg',
    paket: 'otomasyon',
    panel: {
      baslik: 'Sağlık raporları (örnek veri)',
      satirlar: [
        { bas: 'MK', ad: 'M*** K***', alt: 'İstirahat raporu, 3 gün', durum: 'Onaylandı', tur: 'iyi' },
        { bas: 'AY', ad: 'A*** Y***', alt: 'İstirahat raporu, 2 gün', durum: 'Onaylandı', tur: 'iyi' },
        { bas: 'SD', ad: 'S*** D***', alt: 'Mahsuplaşma', durum: 'Onay bekliyor', tur: 'bekliyor' },
        { bas: 'İK', ad: 'İş kazası kaydı', alt: 'Bildirim süresi: 3 iş günü', durum: 'İnceleme', tur: 'uyari' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/sgk-saglik-raporu-takibi/',
        ad: 'Sağlık raporu takibi',
        ozet: 'Onaylı ve onay bekleyen bütün raporlar tek ekranda görünür.',
        maddeler: [
          'Raporlar sicil bazında listelenir.',
          'Rapor tipi ve tarihleri görünür.',
          'İş kazası kayıtları da sorgulanır.',
        ],
      },
      {
        yol: '/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/',
        ad: 'Sağlık raporu otomatik onaylama',
        ozet: 'Segika yeni raporu fark eder ve kurala göre onaylar.',
        maddeler: [
          'Elle onayda SMS kodu yetkilinin telefonuna gider. Çalışan bu kodu bekler.',
          'Segika SGK web servisleriyle çalışır. SMS kodunu beklemezsiniz.',
          'Onay gece de kendiliğinden yapılır.',
          'Her onay kayıt altına alınır.',
          'Firmaya özel kural tanımlanabilir.',
          'İsterseniz raporları tek tek elle onaylarsınız.',
        ],
        video: 'sgk-otomatik-saglik-raporu-onaylama.webm',
      },
      {
        yol: '/program-ozellikleri/sgk-is-kazasi-takibi/',
        ad: 'İş kazası takibi',
        ozet: 'Yeni iş kazası kaydı çıkınca yetkiliye e-posta gider.',
        maddeler: [
          'İş kazası SGK’ya en geç 3 iş günü içinde bildirilir.',
          'Segika sicilleri düzenli tarar.',
          'Uyarı İK, iş güvenliği veya hukuk birimine gider.',
          'Segika iş kazasını sizin yerinize onaylamaz. SGK buna izin vermez.',
          'Onayı yetkili kişi kendisi verir. Segika bu onayın unutulmamasını sağlar.',
        ],
        video: 'sgk-is-kazasi-bildirimi.webm',
      },
    ],
  },
  {
    kod: 'iskur',
    kisa: 'İŞK',
    ad: 'İŞKUR Bildirimi Programı',
    yol: '/iskur-bildirimi-programi/',
    slogan: 'SGK’dan İŞKUR’a tek tuş.',
    ozet: 'Segika aylık işgücü çizelgesini SGK verisinden hazırlar. Siz onay verirsiniz.',
    maddeler: ['İşgücü çizelgesi', 'Otomatik bildirim', 'Toplu bildirim'],
    gorsel: 'sgk-iskur-isgucu-cizelgesi-raporu-1000x815-1.jpg',
    paket: 'otomasyon',
    panel: {
      baslik: 'İşgücü çizelgesi (örnek veri)',
      satirlar: [
        { bas: '01', ad: 'Merkez işyeri', alt: 'Aylık çizelge hazır', durum: 'Onay bekliyor', tur: 'bekliyor' },
        { bas: '02', ad: 'Depo işyeri', alt: 'Aylık çizelge hazır', durum: 'Gönderildi', tur: 'iyi' },
        { bas: '03', ad: 'Şube işyeri', alt: 'Aylık çizelge hazır', durum: 'Gönderildi', tur: 'iyi' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/iskur-isgucu-cizelgesi/',
        ad: 'İŞKUR işgücü çizelgesi',
        ozet: 'Çizelge cinsiyet ve meslek koduna göre hazırlanır.',
        maddeler: [
          'Dayanak 4857 sayılı İş Kanunu 30. maddedir.',
          'Diğer dayanak 4904 sayılı Kanun 21. maddedir.',
          'Aynı ilde en az 10 işçi çalıştıran özel sektör işvereni çizelgeyi her ay verir.',
          'Kamu kurumu en az 1 işçi çalıştırıyorsa çizelgeyi verir.',
          'Çizelge, takip eden ayın sonuna kadar İŞKUR’a girilir.',
          'Çizelge sicil bazında ve aylık hazırlanır.',
          'Veri Excel olarak alınır.',
        ],
      },
      {
        yol: '/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/',
        ad: 'İşgücü çizelgesi otomatik bildirimi',
        ozet: 'Segika çizelgeyi hazırlar ve İŞKUR’a gönderir.',
        maddeler: [
          'Siz yalnız onay verirsiniz.',
          'Çizelge tek tuşla hazırlanır. Tek tuşla gönderilir.',
          'İŞKUR sitesine girip şifre yazmazsınız.',
          'Bütün işyerleri tek seferde gönderilir.',
          'Her işyeri için ayrı form gerekmez.',
        ],
        video: 'segika-otomatik-iskur-is-gucu-cizelgesi-bildirimi.webm',
      },
    ],
  },
  {
    kod: 'kimlik',
    kisa: 'KML',
    ad: 'Kimlik Bildirimi Programı',
    yol: '/kimlik-bildirimi-programi/',
    slogan: 'Kimlik bildirimi kendiliğinden gider.',
    ozet: 'Segika işe giriş ve çıkışları SGK verisinden izler. Bildirimi Emniyete veya Jandarmaya gönderir.',
    maddeler: ['Emniyet kimlik bildirimi', 'Jandarma kimlik bildirimi', 'Personel hareketi takibi'],
    gorsel: 'sgk-otomatik-kimlik-bildirimi-1000x528-1.jpg',
    paket: 'otomasyon',
    panel: {
      baslik: 'Kimlik bildirimleri (örnek veri)',
      satirlar: [
        { bas: 'G', ad: 'İşe giriş, Kadıköy', alt: 'Kentsel bölge', durum: 'Emniyet', tur: 'bilgi' },
        { bas: 'Ç', ad: 'İşten çıkış, Gebze', alt: 'Kırsal bölge', durum: 'Jandarma', tur: 'bilgi' },
        { bas: 'G', ad: 'İşe giriş, Bağcılar', alt: 'Kentsel bölge', durum: 'Gönderildi', tur: 'iyi' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/otomatik-kimlik-bildirimi/',
        ad: 'Otomatik kimlik bildirimi',
        ozet: 'Kentsel bölgede bildirim Emniyete gider. Kırsal bölgede Jandarmaya gider.',
        maddeler: [
          'Segika SGK verisini anlık çeker.',
          'İşe giren ve çıkan çalışan her gece kendiliğinden bildirilir.',
          'Bildirim için SMS kodu beklemezsiniz.',
          'Çalışanı sık değişen fabrikalarda çok zaman kazandırır.',
          'Birden fazla şube tek panelden yönetilir.',
          'Rapor PDF veya Excel olarak alınır.',
        ],
        video: 'segika-otomatik-kimlik-bildirimi.webm',
      },
    ],
  },
  {
    kod: 'araclar',
    kisa: 'ARÇ',
    ad: 'SGK Araçları ve Raporlar',
    yol: '/sgk-araclari-ve-raporlar/',
    slogan: 'Bütün siciller tek panelde.',
    ozet: 'Borç, emanet, tahakkuk ve hizmet listesi tek yerden alınır. SGK ekranlarının çoğu Segika’dan açılır.',
    maddeler: ['İşe giriş çıkış listesi', 'Hizmet listesi', 'Tahakkuk raporu', 'Borç ve emanet raporu'],
    gorsel: 'sgk-ise-giris-cikis-listesi-1280x824-1.png',
    paket: 'otomasyon',
    panel: {
      baslik: 'Sicil durumu (örnek veri)',
      satirlar: [
        { bas: '01', ad: 'Borç sorgulama', alt: 'Bütün siciller', durum: 'Borç yok', tur: 'iyi' },
        { bas: '02', ad: 'Emanet raporu', alt: 'Geçmiş dönem alacakları', durum: 'Hazır', tur: 'iyi' },
        { bas: '03', ad: 'Hatalı teşvik sorgulama', alt: 'SGK tespiti', durum: 'İnceleme', tur: 'uyari' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/sgk-ise-giris-cikis-listesi/',
        ad: 'İşe giriş çıkış listesi',
        ozet: 'Bütün işyerlerinin personel hareketi tek panelde görünür.',
        maddeler: ['Rapor aylık ve sicil bazındadır.', 'TC kimlik numarasıyla geçmiş aranır.', 'Bildirgeler PDF olarak alınır.'],
      },
      {
        yol: '/program-ozellikleri/sgk-hizmet-listesi/',
        ad: 'SGK hizmet listesi',
        ozet: 'Hizmet listesi saniyeler içinde alınır.',
        maddeler: ['Bir veya birçok işyeri için alınır.', 'Liste Excel’e aktarılır.'],
      },
      {
        yol: '/program-ozellikleri/sgk-tahakkuk-raporu/',
        ad: 'SGK tahakkuk raporu',
        ozet: 'Tahakkuk raporu tek tuşla hazırlanır.',
        maddeler: ['Rapor kanun ve teşvik koduna göre ayrılır.', 'Toplu rapor alınır.', 'Rapor Excel’e aktarılır.'],
      },
      {
        yol: '/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/',
        ad: 'SGK yardımcı araçlar',
        ozet: 'Borç, emanet ve e-borcu yoktur yazısı tek yerden alınır.',
        maddeler: [
          'İşyeri borç sorgulama',
          'Emanet raporu',
          'E-borcu yoktur yazısı',
          'Asgari ücret desteği raporu',
          'Müfredat kartı',
          'Hatalı teşvik sorgulama',
          'SGK ekranlarına kısa bağlantıyla, şifre yazmadan geçersiniz.',
        ],
      },
    ],
  },
  {
    kod: 'ik',
    kisa: 'İK',
    ad: 'İnsan Kaynakları Araçları',
    yol: '/insan-kaynaklari-araclari/',
    slogan: 'Deneme süresi dolmadan haber alın.',
    ozet: 'Maaş, tazminat ve deneme süresi hesabını Segika yapar. Elle hesap ekibinizin gününü almaz.',
    maddeler: ['Deneme ve iş güvencesi takibi', 'Tazminat hesaplama', 'Maaş hesaplama', 'İK raporları'],
    gorsel: 'sgk-tazminat-hesaplama-1000x782-1.jpg',
    paket: 'otomasyon',
    panel: {
      baslik: 'Süre takibi (örnek veri)',
      satirlar: [
        { bas: 'EK', ad: 'E*** K***', alt: 'Deneme süresine 8 gün kaldı', durum: 'Uyarı', tur: 'uyari' },
        { bas: 'NB', ad: 'N*** B***', alt: 'İş güvencesi, 6. ay', durum: 'Takipte', tur: 'bekliyor' },
        { bas: 'OT', ad: 'O*** T***', alt: 'Tazminat tablosu', durum: 'Hazır', tur: 'iyi' },
      ],
    },
    ozellikler: [
      {
        yol: '/program-ozellikleri/deneme-ve-is-guvencesi-takibi/',
        ad: 'Deneme ve iş güvencesi takibi',
        ozet: '2 aylık deneme ve 6 aylık iş güvencesi süresi takip edilir.',
        maddeler: [
          'Süreye 10 günden az kalan çalışan bulunur.',
          'Kontrol her hafta kendiliğinden yapılır.',
          'Rapor yöneticiye e-postayla gider.',
        ],
        video: 'segika-deneme-suresi-ve-is-guvencesi-takibi.webm',
      },
      {
        yol: '/program-ozellikleri/calisan-tazminat-hesaplama/',
        ad: 'Çalışan tazminat hesaplama',
        ozet: 'Kıdem, ihbar ve izin tazminatı tek tabloda hesaplanır.',
        maddeler: ['Veri SGK ve bordrodan gelir.', 'Birden fazla çalışan seçilebilir.', 'Tablo Excel’e aktarılır.'],
      },
      {
        yol: '/program-ozellikleri/calisan-maas-hesaplama/',
        ad: 'Çalışan maaş hesaplama',
        ozet: 'Brütten nete ve netten brüte maaş hesaplanır.',
        maddeler: ['SGK ve vergi kesintileri ayrı görünür.', 'Oranlar değişince hesap güncellenir.', 'Tablo Excel’e aktarılır.'],
      },
      {
        yol: '/program-ozellikleri/insan-kaynaklari-raporlari/',
        ad: 'İnsan kaynakları raporları',
        ozet: 'Aktif çalışan, devir hızı ve demografi raporu alınır.',
        maddeler: ['Aktif çalışanlar raporu', 'Turnover (devir hızı) raporu', 'Çalışan demografisi'],
      },
    ],
  },
  {
    kod: 'myk',
    kisa: 'MYK',
    ad: 'MYK Analizi ve Takibi',
    yol: '/program-ozellikleri/myk-analizi-ve-takibi/',
    slogan: 'Süresi dolan MYK belgesini önceden görün.',
    ozet: 'Segika çalışanların MYK belgesini sorgular. Belge, teşvik süresini 6 aya kadar uzatabilir.',
    maddeler: ['MYK belge sorgulama', 'İşyeri bazlı MYK analizi'],
    gorsel: 'segika-mesleki-yeterlilik-kurumu-belge-sorgulama-1403x848-1.jpg',
    paket: 'otomasyon',
    panel: {
      baslik: 'MYK belgeleri (örnek veri)',
      satirlar: [
        { bas: 'HA', ad: 'H*** A***', alt: 'Kaynakçı', durum: 'Geçerli', tur: 'iyi' },
        { bas: 'BS', ad: 'B*** S***', alt: 'Forklift operatörü', durum: 'Süre doluyor', tur: 'uyari' },
      ],
    },
    ozellikler: [],
  },
];

// MYK grubunun tek sayfası kendi özellik sayfasıdır.
export const mykOzellik: Ozellik = {
  yol: '/program-ozellikleri/myk-analizi-ve-takibi/',
  ad: 'MYK analizi ve takibi',
  ozet: 'Segika son aylık bildirgeyi indirir. Fiilen çalışan herkes için MYK sorgusu yapar.',
  maddeler: [
    'Belge numarası ve bitiş tarihi görünür.',
    'Belgesi olmayan çalışan raporlanır.',
    'İşe alım adayının belgesi de sorgulanır.',
    'Çalışanın MYK belgesi varsa teşvik süresi 6 aya kadar uzayabilir.',
    'Segika belgeyi TC kimlik numarasıyla sorgular. Uzayan süreyi kaçırmazsınız.',
  ],
  video: 'segika-mesleki-yeterlilik-kurumu-analizi-ve-takibi.webm',
};

// "Hangi iş hangi modülde" matrisi. Kaynak: segika.com fiyat sayfasındaki modül listesi.
export const isler: { is: string; moduller: string[] }[] = [
  { is: 'Teşvik hesaplama ve raporlama', moduller: ['tesvik'] },
  { is: 'Sağlık raporu onayı', moduller: ['vizite'] },
  { is: 'İş kazası takibi', moduller: ['vizite'] },
  { is: 'Emniyet ve Jandarma bildirimi', moduller: ['kimlik'] },
  { is: 'İŞKUR işgücü çizelgesi', moduller: ['iskur'] },
  { is: 'SGK borç sorgulama', moduller: ['araclar'] },
  { is: 'Hizmet listesi ve tahakkuk', moduller: ['araclar'] },
  { is: 'İşe giriş çıkış raporu', moduller: ['araclar', 'ik'] },
  { is: 'Tazminat ve maaş hesaplama', moduller: ['ik'] },
  { is: 'MYK belge takibi', moduller: ['myk'] },
];

export const tumOzellikler = (): Ozellik[] => [...urunler.flatMap((u) => u.ozellikler), mykOzellik];
