// Kaynak: ilgili segika.com/konu/ arşivleri, 3 Aralık 2026.
// Kayıt sırası korunur. MYK ve kimlik özeti içeriklerine göre düzeltildi.
export interface KonuArsivi {
  baslik: string;
  giris: string;
  ustYol?: { ad: string; yol: string };
  yazilar: { baslik: string; yol: string; ozet: string }[];
}

export const konuArsivleri: Record<string, KonuArsivi> = {
  "iskur-araclari": {
    "baslik": "İŞKUR Araçları",
    "giris": "İŞKUR işgücü çizelgesi hazırlama ve otomatik bildirim hakkında yazılar.",
    "ustYol": {
      "ad": "İŞKUR Bildirimi Programı",
      "yol": "/iskur-bildirimi-programi/"
    },
    "yazilar": [
      {
        "baslik": "İşkur İşgücü Çizelgesi Otomatik Bildirimi",
        "yol": "/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/",
        "ozet": "SGK verilerini kullanarak İŞKUR işgücü çizelgesi otomatik bildirimi yapmak, artık dakikalar alıyor ve hatasız gerçekleşiyor. “SGK’dan İŞKUR’a Tek Tuş” avantajıyla manuel yükünüzü hafifletin, yasal uyum ve işgücü yönetiminde yeni bir çağa adım atın."
      },
      {
        "baslik": "İşkur İşgücü Çizelgesi",
        "yol": "/program-ozellikleri/iskur-isgucu-cizelgesi/",
        "ozet": "SGK’dan alınan güvenilir verilerle, İŞKUR’un istediği biçimde otomatik işgücü çizelgesi oluşturmak hiç bu kadar kolay olmamıştı."
      }
    ]
  },
  "insan-kaynaklari-araclari": {
    "baslik": "İnsan Kaynakları Araçları",
    "giris": "Maaş, tazminat, deneme süresi ve insan kaynakları raporları hakkında yazılar.",
    "ustYol": {
      "ad": "İnsan Kaynakları Araçları",
      "yol": "/insan-kaynaklari-araclari/"
    },
    "yazilar": [
      {
        "baslik": "Deneme ve İş Güvencesi Takibi",
        "yol": "/program-ozellikleri/deneme-ve-is-guvencesi-takibi/",
        "ozet": "İş Kanunu'ndaki 2 aylık deneme ve 6 aylık iş güvencesi sürelerini otomatik takip edin."
      },
      {
        "baslik": "SGK Entegrasyonu",
        "yol": "/program-ozellikleri/sgk-entegrasyonu/",
        "ozet": "SGK Otomasyon yazılımımız, Luca, Logo, Mikro ve Eta gibi yaygın bordro programlarıyla tam entegrasyon sunarken; web API altyapısı sayesinde tüm diğer yazılımlarınıza da sorunsuz bağlanır."
      },
      {
        "baslik": "İnsan Kaynakları Raporları",
        "yol": "/program-ozellikleri/insan-kaynaklari-raporlari/",
        "ozet": "İnsan kaynakları raporları sayesinde verileri derlemek yerine strateji geliştirmeye odaklanın."
      },
      {
        "baslik": "Çalışan Maaş Hesaplama",
        "yol": "/program-ozellikleri/calisan-maas-hesaplama/",
        "ozet": "Çalışan maaş hesaplama için brüt ya da net tutarı girin ve  maaş hesaplamasını anında oluşturun."
      },
      {
        "baslik": "Çalışan Tazminat Hesaplama",
        "yol": "/program-ozellikleri/calisan-tazminat-hesaplama/",
        "ozet": "Çalışan tazminat hesaplama ile istediğiniz işyerinin birden fazla çalışan seçerek tazminat hesaplamasını kolaylıkla yapmanızı sağlar."
      }
    ]
  },
  "myk-belge-sorgulama": {
    "baslik": "MYK Belge Sorgulama",
    "giris": "Mesleki yeterlilik belgesi sorgulama, belge süresi ve işyeri bazlı MYK analizi hakkında yazılar.",
    "ustYol": {
      "ad": "MYK Analizi ve Takibi",
      "yol": "/program-ozellikleri/myk-analizi-ve-takibi/"
    },
    "yazilar": [
      {
        "baslik": "MYK Analizi ve Takibi",
        "yol": "/program-ozellikleri/myk-analizi-ve-takibi/",
        "ozet": "MYK Analizi ve Takibi, şirketlerin Mesleki Yeterlilik Kurumu süreçlerini tek ekrandan yönetmesini sağlar. Çalışanların belgeleri, belge süre sonları ve belgesi olmayanlar raporlanır."
      }
    ]
  },
  "raporlar": {
    "baslik": "SGK ve İK Raporları",
    "giris": "SGK ve insan kaynakları raporları hakkında yazılar.",
    "yazilar": [
      {
        "baslik": "SGK Entegrasyonu",
        "yol": "/program-ozellikleri/sgk-entegrasyonu/",
        "ozet": "SGK Otomasyon yazılımımız, Luca, Logo, Mikro ve Eta gibi yaygın bordro programlarıyla tam entegrasyon sunarken; web API altyapısı sayesinde tüm diğer yazılımlarınıza da sorunsuz bağlanır."
      },
      {
        "baslik": "İnsan Kaynakları Raporları",
        "yol": "/program-ozellikleri/insan-kaynaklari-raporlari/",
        "ozet": "İnsan kaynakları raporları sayesinde verileri derlemek yerine strateji geliştirmeye odaklanın."
      },
      {
        "baslik": "İşkur İşgücü Çizelgesi",
        "yol": "/program-ozellikleri/iskur-isgucu-cizelgesi/",
        "ozet": "SGK’dan alınan güvenilir verilerle, İŞKUR’un istediği biçimde otomatik işgücü çizelgesi oluşturmak hiç bu kadar kolay olmamıştı."
      },
      {
        "baslik": "SGK Yardımcı Araçlar ve Raporlar",
        "yol": "/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/",
        "ozet": "SGK yardımcı araçlar ve raporlar, borç sorgulamadan teşvik denetimine, asgari ücret desteğinden e-borcu yoktur belgesine kadar birçok işlemi kolaylıkla yapmanızı sağlar. SGK’nın karmaşık yapısına entegre çözümlerimizle yanınızdayız."
      },
      {
        "baslik": "SGK İşe Giriş Çıkış Listesi",
        "yol": "/program-ozellikleri/sgk-ise-giris-cikis-listesi/",
        "ozet": "SGK  işe giriş çıkış listesi; tüm işyerlerinizin personel hareketlerini tek bir panelden, hızlı ve eksiksiz şekilde raporlayın. Aylık sicil bazlı raporlamadan TC kimlik numarası ile bireysel takibe, PDF ve Excel formatlarında çıktı almaya kadar her şey tek sistemde."
      },
      {
        "baslik": "SGK Hizmet Listesi",
        "yol": "/program-ozellikleri/sgk-hizmet-listesi/",
        "ozet": "SGK Hizmet Listesi sayesinde yalnızca bir işyeri değil, aynı anda tüm işyerlerinizin hizmet listelerine tek panelden ulaşabilir, toplu olarak rapor alabilir ve ihtiyaç halinde Excel formatında dışa aktarım gerçekleştirebilirsiniz."
      },
      {
        "baslik": "SGK Tahakkuk Raporu",
        "yol": "/program-ozellikleri/sgk-tahakkuk-raporu/",
        "ozet": "SGK Tahakkuk Raporu Modülü, zaman kazandırır, hata riskini azaltır ve iş süreçlerinizi profesyonelce yönetmenizi sağlar. Tüm SGK yükümlülüklerinizi tek sistemden takip edin, işinize odaklanın."
      },
      {
        "baslik": "SGK Sağlık Raporu Takibi",
        "yol": "/program-ozellikleri/sgk-saglik-raporu-takibi/",
        "ozet": "SGK sağlık raporu takip programı ile tüm sicilleriniz için SGK’dan tek tek girip takip ve işlem yapmanıza gerek bırakmadan personellere ait iş görmezlik raporlarını tek panelden almanızı sağlar."
      },
      {
        "baslik": "SGK Teşvik Raporları",
        "yol": "/program-ozellikleri/sgk-tesvik-raporlari/",
        "ozet": "SGK teşvik raporları, verilerinizi zahmetsizce yakalamak ve analiz etmek için işlerinizi kolaylaştırır. Verilere dayalı kararlar almanızı sağlar."
      }
    ]
  },
  "sgk-otomasyon": {
    "baslik": "SGK Otomasyon",
    "giris": "Kimlik bildirimi, rapor onayı, İŞKUR ve belge takibi hakkında yazılar.",
    "yazilar": [
      {
        "baslik": "MYK Analizi ve Takibi",
        "yol": "/program-ozellikleri/myk-analizi-ve-takibi/",
        "ozet": "MYK Analizi ve Takibi, şirketlerin Mesleki Yeterlilik Kurumu süreçlerini tek ekrandan yönetmesini sağlar. Çalışanların belgeleri, belge süre sonları ve belgesi olmayanlar raporlanır."
      },
      {
        "baslik": "Deneme ve İş Güvencesi Takibi",
        "yol": "/program-ozellikleri/deneme-ve-is-guvencesi-takibi/",
        "ozet": "İş Kanunu'ndaki 2 aylık deneme ve 6 aylık iş güvencesi sürelerini otomatik takip edin."
      },
      {
        "baslik": "Otomatik Kimlik Bildirimi",
        "yol": "/program-ozellikleri/otomatik-kimlik-bildirimi/",
        "ozet": "Segika, SGK verilerini kullanarak işe giren ve işten çıkan personelin kimlik bildirimlerini Emniyet veya Jandarmaya otomatik gönderir."
      },
      {
        "baslik": "İşkur İşgücü Çizelgesi Otomatik Bildirimi",
        "yol": "/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/",
        "ozet": "SGK verilerini kullanarak İŞKUR işgücü çizelgesi otomatik bildirimi yapmak, artık dakikalar alıyor ve hatasız gerçekleşiyor. “SGK’dan İŞKUR’a Tek Tuş” avantajıyla manuel yükünüzü hafifletin, yasal uyum ve işgücü yönetiminde yeni bir çağa adım atın."
      },
      {
        "baslik": "SGK Sağlık Raporu Otomatik Onaylama",
        "yol": "/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/",
        "ozet": "SGK sağlık raporlarını manuel olarak onaylamaya gerek kalmadan sağlık raporu otomasyon sistemimiz sayesinde, işletmeler hem zaman kazanıyor hem de insan hatasını minimize ediyor. Üstelik, SMS onay sürecine gerek kalmadan tüm SGK sağlık raporları sistem tarafından otomatik olarak gerçekleştiriliyor."
      }
    ]
  },
  "sgk-yardimci-araclar": {
    "baslik": "SGK Yardımcı Araçlar",
    "giris": "SGK yardımcı araçları, hizmet listesi, işe giriş–çıkış ve tahakkuk raporları hakkında yazılar.",
    "yazilar": [
      {
        "baslik": "SGK Yardımcı Araçlar ve Raporlar",
        "yol": "/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/",
        "ozet": "SGK yardımcı araçlar ve raporlar, borç sorgulamadan teşvik denetimine, asgari ücret desteğinden e-borcu yoktur belgesine kadar birçok işlemi kolaylıkla yapmanızı sağlar. SGK’nın karmaşık yapısına entegre çözümlerimizle yanınızdayız."
      },
      {
        "baslik": "SGK İşe Giriş Çıkış Listesi",
        "yol": "/program-ozellikleri/sgk-ise-giris-cikis-listesi/",
        "ozet": "SGK  işe giriş çıkış listesi; tüm işyerlerinizin personel hareketlerini tek bir panelden, hızlı ve eksiksiz şekilde raporlayın. Aylık sicil bazlı raporlamadan TC kimlik numarası ile bireysel takibe, PDF ve Excel formatlarında çıktı almaya kadar her şey tek sistemde."
      },
      {
        "baslik": "SGK Hizmet Listesi",
        "yol": "/program-ozellikleri/sgk-hizmet-listesi/",
        "ozet": "SGK Hizmet Listesi sayesinde yalnızca bir işyeri değil, aynı anda tüm işyerlerinizin hizmet listelerine tek panelden ulaşabilir, toplu olarak rapor alabilir ve ihtiyaç halinde Excel formatında dışa aktarım gerçekleştirebilirsiniz."
      },
      {
        "baslik": "SGK Tahakkuk Raporu",
        "yol": "/program-ozellikleri/sgk-tahakkuk-raporu/",
        "ozet": "SGK Tahakkuk Raporu Modülü, zaman kazandırır, hata riskini azaltır ve iş süreçlerinizi profesyonelce yönetmenizi sağlar. Tüm SGK yükümlülüklerinizi tek sistemden takip edin, işinize odaklanın."
      }
    ]
  }
};
