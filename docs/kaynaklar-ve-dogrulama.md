# Kaynaklar ve doğrulama notları

Bu not 1 Aralık 2026 Salı günü yazıldı.

## 1. Kaynaklar

1. **segika.com.** Site 1 Aralık 2026 Salı günü okundu. Site haritasındaki 63 adresin hepsi indirildi. Ana sayfa da indirildi.
2. **segika.com fiyat betiği.** Fiyat sayfasındaki betik 25 ile 500 çalışan arası 7 basamak içerir. Fiyatlar bu betikten alındı.
3. **segika.com görselleri.** Program ekran görüntüleri, 7 tanıtım videosu ve PDF broşür segika.com’dan alındı.
4. **Ekip taslakları.** Dört çevrimiçi taslak ve bir HTML dosyası incelendi. Taslaklardaki sayı ve iddia siteye alınmadı. Yalnız tasarım fikirleri kullanıldı.
5. **19ekim deposu.** İş ortaklığı ve kariyer sayfaları bu depodan gelir. Kullanılan dosyalar şunlardır:
   - `src/data/satisOrtakligi.ts`: rol kartları
   - `src/data/politikalar/segika/` klasöründeki `cozum.ts`, `tavsiye.ts`, `elci.ts`, `kadrolu.ts` ve `oncu.ts`: görev, sınır ve adımlar
   - `brosur/segika/metin.md`: Segika’nın taahhütleri
   Bütün veriler `src/data/ortaklik.ts` dosyasında toplanır.

## 2. Kullanıcı kararları

Bu kararlar 1 Aralık 2026 Salı günü verildi.

1. Kod MIT lisanslıdır. İçerik CC BY 4.0 lisanslıdır.
2. Fiyat kaydırıcısı 25 çalışandan 10.000 çalışana kadar gider. Aralar büyüdükçe genişler. Fiyatlar segika.com’dan gelir.
3. Form veriyi ileride uzak bir PHP sunucusuna gönderecek. Sunucu adresi şimdilik boştur.
4. Reklamlar için iki ayrı karşılama sayfası var: teşvik ve otomasyon.
5. İş ortaklığı için bir ana sayfa ve üç yol sayfası var: çözüm ortağı, arkadaşını getir ve marka elçisi. Ayrıca kariyer sayfası var.
6. Mali müşavir ve İK ortaklarına komisyon ya da kazanç sözü yazılmaz. `cozum.ts` bunu hukuki inceleme bitene kadar yasaklar. Sayfada bunun yerine şu cümle yazar: “Ortaklık modeli meslek kurallarınıza uygunluk incelendikten sonra yazılı bildirilir.” Bu kuralı `tests/erisim.spec.ts` denetler.
7. Marka elçisi sayfasında “Reklam” etiketinin zorunlu olduğu yazar. Elçinin komisyon oranı sayfada yazmaz. Oranı pazarlama sorumlusu yazılı bildirir.
8. Ortaklık el kitapçığı ve sunumu siteye konmadı. Bu belgeler çözüm ortağına oran yazar.
9. CRM masası siteye konmadı. Bu rol ekip içi bir çalışma yöntemidir.

## 3. Taslaklardan alınan tasarım fikirleri

Kullanıcı hangi parçayı beğendiğini yazdı. Uygulama şöyledir:

| Beğenilen parça | Sitedeki karşılığı |
|---|---|
| Ürün kartları (daha az yer kaplasın) | Ürün grubu sayfalarında sıkı özellik kartları |
| Cesur karşılama alanı | Ana sayfa ve karşılama sayfalarında büyük başlık |
| Fare ile değişen sekmeler | `UrunSekmeleri`: masaüstünde üzerine gelince değişir |
| Telefonda kaydırınca değişen sekmeler | `UrunSekmeleri`: telefonda kaydırınca değişir |
| Hareketli marka kenarı | `.kenar-canli`: yeşil, turkuaz ve mavi |
| Yönetici paneli bileşenleri | `YoneticiPaneli`: maskeli adlar ve durum rozetleri |
| Yatay akordeon | `SektorAkordeonu`: uydurma müşteri yorumu yok |
| İki sıralı logo şeridi | `LogoSeridi`: firma adları yazıyla |
| Hareketli çizgi çizimleri | `CizgiSekil` ve `AdimBantlari` |
| Fiyat kartları ve tablo alt alta | Fiyat sayfası: önce kartlar, sonra tablo |
| Kolay fiyat kaydırıcısı | Büyük düğmeler ve kaydırıcı birlikte |
| Modül matrisi, danışmanlık kartları, alt bilgi, adım listesi | `ModulMatrisi`, `DanismanlikKartlari`, `AltBilgi`, `Adimlar` |

## 4. Bilerek siteye alınmayanlar

- Taslaklardaki müşteri yorumları uydurmadır. Siteye alınmadı.
- “Türkiye’nin en büyük işlem hacmi” sözünün kaynağı yoktur. Siteye alınmadı.
- Eski sitenin çerez metni WordPress ve ölçüm araçlarını anlatıyordu. Yeni sitede bu araçlar yoktur. Çerez sayfası yeniden yazıldı.
- Firma logoları kullanılmadı. Firma adları yazıyla gösterildi.

## 5. Segika’nın doğrulaması gereken çelişkiler

Bu çelişkiler eski segika.com sayfalarındadır. Sitede ilgili sayfada “Doğrulama notu” görünür.

1. Sigortalı bildirimi bir sayfada “işe başladığı gün”, başka sayfada “1 gün önce” yazar.
2. Denetimi engelleme cezası üç sayfada üç farklıdır: 5, 10 ve 15 asgari ücret.
3. Sigortasız çalıştırmanın maliyeti bir sayfada 10 kat, başka sayfada 11 kat yazar.
4. 6111 teşvikinin sayfası 31.12.2020 tarihini anar. Teşvik hesaplama sayfası teşviki yürürlükte sayar.
5. 5746 teşvikinin sayfası 31.12.2023 tarihini anar. Teşvik hesaplama sayfası teşviki yürürlükte sayar.
6. İş yeri sicil numarası için geçici işyerine iki farklı kod yazar: 3 ve 4.
7. İletişim sayfası İstoç, Bağcılar adresini yazar. Kullanım koşulları ve eski çerez metni Şişli adresini yazar. Sitede İstoç adresi kullanıldı.
8. Eski çerez metninde e-posta “sgk@ex.comturksab.com” yazıyordu. Bu yazım hatası “sgk@turksab.com” olarak düzeltildi.
9. Fiyat: segika.com 100 çalışan için 4.800, 4.150 ve 6.850 TL yazar. 19ekim belgelerindeki 100 çalışan fiyatı farklıdır: 6.250, 5.400 ve 8.900 TL. Sitede kullanıcının kararıyla segika.com fiyatı kullanıldı.
10. Hakkımızda sayfası eskiden her ay 20.000’den fazla kimlik bildirimi derdi. Ana sayfa 6.000 derdi. 13 Aralık 2026 güncellemesinden sonra iki sayfa da 13.000 çalışan der.
11. Eski sayılar Temmuz 2025 verisiydi. Bu sayılar 13 Aralık 2026 Pazar günü yenilendi.

## 5.1 Segika istatistikleri

Kullanıcı 13 Aralık 2026 Pazar günü Segika’nın güncel aylık verilerini verdi. Kullanıcı bu sayıların gerçek Segika verisi olduğunu söyledi. Sayıların tek kaynağı `src/data/site.ts` içindeki `istatistikler` listesidir. Sitedeki bütün sayılar bu listeden gelir.

Kullanıcı sayıları kısaltmayla verdi. “M” milyon, “B” bin demektir. Eski segika.com da “B” harfini bin anlamında kullanır. Örneğin “61B+” kutusunun altında “61.000” yazar.

| Kullanıcının verisi | Sitedeki yazım | Anlamı |
| --- | --- | --- |
| 650M+ | 650 milyon TL+ | Her ay hesaplanan teşvik tutarı |
| 2.4M+ | 2,4 milyon+ | Her ay işlem yapılan çalışan |
| 100B+ | 100 bin+ | Her ay işlem yapılan sicil |
| 34B+ | 34 bin+ | Her ay işlem yapılan firma |
| 5.5B+ | 5,5 bin+ | Her ay tespit edilen iş kazası |
| 40B+ | 40 bin+ | Her ay iş kazası takibi yapılan sicil |
| 19B+ | 19 bin+ | Her ay otomatik onaylanan sağlık raporu |
| 23B+ | 23 bin+ | Her ay sağlık raporu onayı yapılan sicil |
| 13B+ | 13 bin+ | Her ay kimlik bildirimi yapılan çalışan |
| 1.5B+ | 1,5 bin+ | Her ay kimlik bildirimi yapılan işyeri |

Teşvik tutarının birimi Türk lirası kabul edildi. Sitenin önceki sürümü de eski tutarı “360 milyon TL+” diye yazıyordu.

Eski 360 milyon TL tutarının altında bir not vardı. Not, tutara yalnız 6111, 3294 ve 2828 teşviklerinin girdiğini söylüyordu. Yeni 650 milyon TL tutarı için böyle bir bilgi verilmedi. Bu yüzden not kaldırıldı.

Kullanıcı 14 Aralık 2026 Pazartesi günü bir sorunu bildirdi. Okur bu sayıların Segika’ya mı, SGK’ya mı ait olduğunu ayıramıyordu. Bu yüzden şu kurallar kondu:

1. Her sayının açıklamasında “Segika” geçer. Örneğin “teşviki Segika her ay hesaplar” yazılır. Birim testi bunu denetler.
2. Ana sayfa panosunun başlığı “Bu sayılar SGK’nın değil, Segika’nın.” olur.
3. Panoda bir kaynak notu durur. Not, sayıların SGK’nın Türkiye geneli verisi olmadığını söyler.
4. “Bu ölçekte çalışan SGK yazılımı çok azdır.” cümlesi kullanıcının kendi beyanıdır. Bu cümle bir pazar araştırmasına dayanmaz.

Panoda önce bir rozet oyunu vardı. Ziyaretçi kartlara baktıkça “7 / 7” gibi bir sayı artıyordu. “Teşvik avcısı” gibi rozet adları da vardı. Bu sayı gerçek bir veri değildi. Okur bunu uydurma bir sayı sandı. Bu yüzden oyun ve rozet adları kaldırıldı. Kartlarda artık yalnız işin adı yazar.

`src/icerik/canli-icerik.json` dosyası eski segika.com metnini taşır. Bu dosyadaki sayı kutuları da yeni sayılarla değiştirildi. `tests/istatistik.spec.ts` testi eski sayıların derlenmiş sitede kalmadığını denetler.

## 6. Eski adreslerin karşılığı

`docs/eski-adresler.txt` dosyasında segika.com’un 63 adresi vardır. `npm run baglanti` komutu her adresin yeni sitede açıldığını denetler. Eski adreslerin bazıları yönlendirmedir:

- `/blog/` ve `/kategori/duyurular/` adresleri `/duyurular/` adresine gider.
- `/gizlilik/` adresi `/kurallar/gizlilik-politikasi/` adresine gider.
- `/cerez-politikasi-ab/` adresi `/kurallar/cerez-ayarlari/` adresine gider.
- `/hizmetler/...` adresleri `/danismanlik/...` adreslerine gider.
- `/kategori/program-ozellikleri/` adresi ana sayfadaki ürün bölümüne gider.

## 7. Yapılan denetimler

Denetimler 1 Aralık 2026 Salı günü yapıldı.

| Denetim | Komut | Sonuç |
|---|---|---|
| Tip denetimi | `astro check` | pass: 0 hata, 0 uyarı |
| Arayüz kapısı | `node scripts/ui-kapisi.mjs` | pass |
| Birim testleri | `npm run birim` | pass: 11 test |
| Bağlantı ve eski adres | `npm run baglanti` | pass: 76 sayfa, kırık bağlantı yok, 63 eski adresin hepsi açılıyor |
| Tarayıcı testleri | `npx playwright test` | pass: 190 test |
| Canlı site, 320 px | Chromium ile 75 canlı sayfa | pass: hepsi 200 döndü, yatay taşma yok |
| Yalın Türkçe | `yalin-turkce-denetim.mjs` | pass: 0 hata, uyarılar incelendi |
| Bağımsız inceleme | `standards-reviewer` | 16 bulgu, aşağıdaki bölüme bakın |

Tarayıcı testleri şu profillerde çalıştı:

- Chromium masaüstü, 1366 px genişlik
- WebKit masaüstü, 1366 px genişlik
- Chromium telefon (Pixel 7 öykünmesi)
- WebKit telefon (iPhone 14 öykünmesi)

Masaüstü profilleri ayrıca 320, 360, 375 ve 390 px genişlikte denendi. Firefox kullanıcı kararıyla çalıştırılmadı.

Çalıştırılmayanlar:

- Gerçek iPhone ve Android cihaz: not_run
- Gerçek okur denemesi: not_run

## 8. Bağımsız incelemenin bulguları

İncelemeyi uygulayıcıdan ayrı bir ajan yaptı. Düzeltilen bulgular şunlardır. Her biri için önce başarısız olan test yazıldı. Testler `tests/erisim.spec.ts` dosyasındadır.

1. Telefon menüsü başlığın içine sıkışabiliyordu. Bulanık zemin ayrı katmana taşındı.
2. Menü açıkken odak sayfaya kaçıyordu. Menü dışı artık `inert` olur. Odak ilk öğeye gider. Escape menüyü kapatır ve odağı düğmeye döndürür.
3. Kapalı alt menüdeki bağlantılar odak alıyordu. Kapalı panel artık gizlidir.
4. Masaüstünde fareyle açılan menü tıklayınca kapanıyordu. Artık açık kalır.
5. Odak çizgisi yuvarlak düğmede eğri çiziliyordu. Odaklı öğenin alt köşeleri radiussuz olur. Koyu zeminde açık renk odak çizgisi kullanılır.
6. İçeriğe geç bağlantısı bütün metnin altını çizebiliyordu. Düzeltildi.
7. Fiyat adım düğmesi uçta odağı kaybediyordu. `disabled` yerine `aria-disabled` kullanıldı.
8. Telefonda sekme düğmeleri geçersiz `aria-selected` taşıyordu. Telefonda `aria-current` kullanılır.
9. Döngülü hareketi durdurmanın yolu yoktu. “Hareketi durdur” düğmesi eklendi. Kullanıcı bu düğmeyi sonra kaldırttı. Ayrıntı `docs/erisilebilirlik.md` dosyasındadır.
10. Ayrıca şu küçük bulgular düzeltildi: eksik `id`, akordeonun gizli metni, yapışık düğmenin odak alması, üç kez okunan fiyat, azaltılmış harekette sıra gecikmesi, betik yüklenmezse gizli kalan içerik ve alt menüde eksik `aria-current`.

## 9. Entegrasyon logoları

Logolar 1 Aralık 2026 Salı günü ekip taslağından alındı. Taslağın adresi şudur: https://ahmeetseker.github.io/segika-onizleme/v2/assets/int/

| Marka | Dosya | Segika ile bağı | Bağın kaynağı |
|---|---|---|---|
| Luca | `luca.png` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Logo | `logo.svg` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Mikro | `mikro.svg` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| ETA | `eta.png` | Bordro entegrasyonu | segika.com SGK entegrasyonu sayfası |
| Zirve | `zirve.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| Orca | `orca.png` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| SAP | `sap.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |
| Canias | `canias.svg` | Teşvik hesabı için veri alma | segika.com teşvik hesaplama sayfası |

Lisans durumu şöyledir:

- Bu logolar markalarının sahiplerine aittir. Açık lisanslı değildir.
- Sitede logolar yalnız uyumluluğu göstermek için kullanılır. Şeridin altında bu not yazar.
- Logoların özgün kaynağını taslağın yazarı bildirmedi. Segika, logoları markaların kendi basın kitinden almak isteyebilir.
- “Web API”, “Özel entegrasyon” ve “XML, TXT ve XLS dosyası” marka değildir. Bunlar için sade bir simge kullanıldı.
- Eski şeritte “Excel” yazıyordu. Kaynaklar Excel’i entegrasyon olarak anmaz. Kaynak yalnız dosyanın Excel olarak indirildiğini yazar. Bu yüzden Excel şeritten çıktı. Yerine dosya türleri yazıldı.

## 10. 1 Aralık 2026 Salı günkü ek kararlar

1. Ana yazı tipi Roboto oldu. Roboto siteden sunulur. Lisansı SIL Open Font License 1.1’dir ve `docs/lisanslar/` klasöründedir. Etiketlerdeki sabit genişlikli sistem yazısı özel yazı tipidir ve korundu.
2. Logodaki yeşil noktadan ve yazıdan kendiliğinden dalga yayılır. Dalga 2,4 saniyede bir tekrarlanır. Noktanın dalgası 0,7, yazının dalgası 0,3 opaklıkla başlar.
3. Vurgu renk geçişi tek bir tokendır: `--gecis-acik` ve `--gecis-koyu`. Kontrast `scripts/gecis-kontrast.mjs` ile ölçüldü. Açık zeminde en düşük oran 4,54:1, koyu zeminde 6,48:1 çıktı.
4. Fiyat kaydırıcısı 100 çalışandan başlar. 25 ve 50 çalışan fiyatları veride kaldı, sayfada gösterilmez.
5. 100 çalışan fiyatında iki kaynak farklıdır. segika.com 4.800, 4.150 ve 6.850 TL yazar. 19ekim deposu 6.250, 5.400 ve 8.900 TL yazar. Sitede segika.com fiyatı duruyor. Karar kullanıcıya bırakıldı.

## 11. 1 Aralık 2026 Salı günkü ikinci ek kararlar

1. Sitede 100 çalışandan az çalışanlı veri ve örnek yoktur. Değiştirilen yerler şunlardır:
   - Fiyat verisinden 25 ve 50 çalışan basamakları çıktı.
   - Formdaki çalışan sayısı seçenekleri “100’e kadar, 101–500, 501–2.000, 2.000’den fazla” oldu.
   - Eski fiyat sayfasının aktarılan metni silindi. Bu metinde “25 çalışan” yazıyordu ve sitede gösterilmiyordu.
   - Birim testlerindeki örnek değerler güncellendi.
2. Şu mevzuat eşikleri bilerek yerinde bırakıldı:
   - İŞKUR işgücü çizelgesi: özel sektörde 50 ve üstü çalışan, kamuda 1 ve üstü çalışan.
   - KOSGEB desteği: aynı anda 2 kişi yararlanabilir.
3. Rehber, teşvik, danışmanlık, özellik ve yasal sayfalarda bölümler akordeon oldu. “Bu sayfada” listesi kalktı. Eski `#b-N` adresleri ilgili bölümü açar.
4. Yarıçaplar eş merkezli sisteme bağlandı. Ayrıntı `AGENTS.md` dosyasındadır.
5. İş ortaklığı sayfasındaki adım bölümü seçili adımın ayrıntısını gösterir. Seçili adım koyu zeminle ve “Seçili adım” yazısıyla işaretlidir.
6. Alt bilgi dört katman oldu. Yeni katmanlar iş ortaklığı kartları ve kurumsal bilgilerdir. Çalışma saatleri hafta içi 09:00 ile 18:00 arasıdır. Hafta sonu kapalıdır. Kaynak: kullanıcı kararı, 1 Aralık 2026 Salı.

## 12. Şeritteki simgeler

Marka olmayan üç kutu Phosphor Icons simgesi taşır. Simgeler `@phosphor-icons/core` 2.1.1 paketinin “duotone” setinden alındı. Dosyalar `src/ikonlar/phosphor/` klasöründedir. Lisans MIT’dir ve metni `docs/lisanslar/Phosphor-MIT.txt` dosyasındadır.

| Kutu | Simge |
|---|---|
| Web API | `plugs-connected` |
| Özel entegrasyon | `puzzle-piece` |
| XML, TXT ve XLS dosyası | `file-xls` |

Simge rengi `--renk-turkuaz-koyu` tokenıdır. Bu renk beyaz zeminde 5,99:1 kontrast verir. Şeritteki sekiz markanın hepsinin logosu vardır. Eksik logo yoktur.

## 13. Vurgu rengi ve alt bilgi kararları

1. Gökkuşağı geçişi kaldırıldı. Kullanıcı 1 Aralık 2026 Salı günü kırmızı, pembe, magenta ve turuncu tonları istemedi.
2. Vurgu kelimesinin içinde renk bulutları yavaşça kayar. Zemin Segika yeşilidir. Bulutlar turkuaz, mavi ve laciverttir. Mor ve sarıya yakın yeşil de kullanıcı isteğiyle çıkarıldı.
3. Bütün renkler ve karışımları ölçüldü. Sonuçlar `scripts/gecis-kontrast.mjs` betiğindedir.
4. Alt bilgideki yasal bağlantı kabının zemini %35 siyahtır. Segika yeşili bu zeminde 7,24:1 kontrast verir.

## 14. Bölüm zeminleri

Kullanıcı 1 Aralık 2026 Salı günü bölüm zeminlerinin renksiz olmasını istedi. Zeminler artık çok açık soğuk gri tonlardır. Ardışık bölümler yine farklı ton alır. Küçük yazının en düşük kontrastı 4,91:1’dir.

## 15. Logo ve vurgu rengi (1 Aralık 2026 Salı)

1. Logo segika.com’daki özgün logoyla aynıdır. Kaynak dosya `https://www.segika.com/wp-content/uploads/2025/12/segika-logo-512b.png` adresindedir.
2. Harfler Poppins Bold yazı tipinden yol olarak çizildi. Poppins’in lisansı SIL Open Font License 1.1’dir. Metni `docs/lisanslar/Poppins-OFL-1.1.txt` dosyasındadır.
3. Noktanın rengi özgün logodan ölçüldü: `#2CBC63`. Bu renk sitedeki `--renk-yesil` tokenıdır.
4. Karşılaştırma görseli `docs/logo-karsilastirma.png` dosyasındadır.
5. Vurgu bulutunun renkleri şunlardır. Zemin ve büyük bulut yeşildir, en geniş payı bunlar alır.

| Renk | Açık zeminde | Koyu zeminde | Pay |
|---|---|---|---|
| Segika yeşili | `#146F39` | `#2CBC63` | Zemin, en geniş |
| Spotify yeşili | `#0D7437` | `#1DB954` | Büyük bulut |
| Turkuaz | `#0B6F6C` | `#6FDCD6` | Küçük bulut |
| Camgöbeği | `#0E6A80` | `#5FD4EE` | Küçük bulut |
| Parlament mavisi | `#1F3A68` | `#9DB7E6` | En küçük bulut |

Ham Spotify ve Segika yeşili açık zeminde 2,0 ile 2,6:1 kontrast verir. Bu yüzden açık zeminde koyu karşılıkları kullanılır. Bütün renkler ve karışımları ölçüldü. Açık zeminde en düşük oran 4,81:1, koyu zeminde 5,06:1’dir.

## 16. Segika destek ekibi toplantısı (1 Aralık 2026 Salı)

Segika destek ekibinden bir çalışanla toplantı yapıldı. Toplantı kaydı otomatik yazıya döküldü. Kayıttaki bazı kelimeler bozuk. Örneğin "MKY" MYK demektir. "Micron" Mikro muhasebe yazılımıdır. Kayıttan doğrudan alıntı yapılmadı.

Siteye şu bilgiler eklendi:

1. Müşterilerin en çok kullandığı iş sağlık raporu onayıdır. İkinci sırada İŞKUR çizelgesi, üçüncü sırada kimlik bildirimi gelir. Ürün sırası buna göre değişti.
2. Elle onayda SMS kodu yetkilinin telefonuna gider. Segika ile bu kod beklenmez. Onay gece de yapılır.
3. Kimlik bildirimi her gece kendiliğinden gider.
4. İŞKUR çizelgesi tek tuşla hazırlanır ve gönderilir. İŞKUR sitesine şifre yazılmaz.
5. Segika iş kazasını onaylamaz. SGK buna izin vermez. Segika yalnız yetkiliyi e-postayla uyarır.
6. SGK ekranlarının çoğu Segika'dan kısa bağlantıyla, şifre yazmadan açılır. Çalışan bu oranı yaklaşık yüzde 95 diye verdi. Sitede oran yazılmadı.
7. MYK belgesi teşvik süresini 6 aya kadar uzatabilir. Bu bilgiyi kullanıcı 1 Aralık 2026 Salı günü doğruladı.

Şu bilgiler siteye eklenmedi:

- "3 çalışan yerine 1 çalışan" sözü ölçülmemiş bir tahmindir.
- "10 kişinin kimlik bildirimi elle 1 saat sürer" sözü de tahmindir. Zaman hesaplayıcı için ölçüm gerekir.
- Entegrasyon güncellemesinin dolarla ücretlendirilmesi bir iş kararıdır. Yayın için Segika onayı gerekir.
- Kullanıcı bordro listesinin ve logoların aynen kalmasına karar verdi. ETA listede kalır.

İŞKUR çizelgesi sınırı İŞKUR'un kendi sayfasından doğrulandı: https://www.iskur.gov.tr/isveren/isgucu-cizelgesi/ (1 Aralık 2026 Salı günü okundu). Aynı ilde en az 10 işçi çalıştıran özel sektör işvereni çizelgeyi her ay verir. En az 1 işçi çalıştıran kamu kurumu da verir. Çizelge, takip eden ayın sonuna kadar girilir. Dayanak 4904 sayılı Kanunun 21. maddesidir.

## 17. Blog ve wiki (1 Aralık 2026 Salı)

Blog ve wiki maddelerini yardımcı ajanlar yazdı. Her ajan bilgiyi resmî kaynakla karşılaştırdı. Kaynakların çoğu mevzuat.gov.tr'deki kanun metinleridir. Kod listeleri SGK'nın kendi belgelerinden alındı. Plan `docs/icerik-plani.md` dosyasındadır. Yazım kuralları `docs/icerik-yazim-brifi.md` dosyasındadır.

Ajanların bildirdiği önemli noktalar şunlardır:

1. 7578 sayılı Kanun doğum iznini ve babalık iznini değiştirdi. Değişiklik 1 Mayıs 2026 Cuma günü yürürlüğe girdi. Yazılar yeni süreleri kullanır.
2. 5510 sayılı Kanundaki prim indirimi bugün 2 puandır. İmalat sektöründe 5 puandır. Ana sayfadaki "5 puanlık prim indirimi" sözü segika.com'dan gelir. Bu söz uzmanla yeniden kontrol edilmelidir.
3. Yeni İSG eğitim yönetmeliği 2 Nisan 2026 tarihinde yayımlandı. Eğitim süreleri bu yönetmeliğe göre yazıldı.
4. SGK işten ayrılış formunda ve SGK'nın kod listesinde bazı kodlar farklıdır. Örneğin 29, 36 ve 41 kodları yalnız formda vardır. Kod 29 maddesi bu farkı anlatır.
5. Resmî kaynakta görülmeyen kodlar yazılmadı. Bunlar işten çıkış kodu 06 ve 07 ile eksik gün kodu 02, 13, 23, 24 ve 25'tir.
6. Oran ve tutar yazılmadı. Doğrulanamayan süreler de yazılmadı. Okur bu durumlarda resmî kaynağa ya da uzmana yönlendirildi.

Görseller StockSnap kaynağındandır ve lisansları CC0'dır. Kaynak bilgisi `src/data/stok-gorseller.json` dosyasındadır. İlk denemede rawpixel görselleri seçildi. Bu görsellerde filigran vardı. Bu yüzden hepsi kaldırıldı.

İçerik bir iş hukuku uzmanınca okunmadı. Yayından sonra uzman okuması önerilir.

## 18. Kimlik bildirimi sayfasının aktarım kontrolü (3 Aralık 2026)

Kaynak: https://www.segika.com/program-ozellikleri/otomatik-kimlik-bildirimi/
Yeni sayfa aynı `/program-ozellikleri/otomatik-kimlik-bildirimi/` yolundadır.
Ana açıklama metni ve program ekranı mevcut aktarımda bulundu; metin korundu.
Emniyet ve Jandarma görselleri ilgili akordeon bölümlerine eklendi.

Aşağıdaki dosyaların kaynak kökü `https://www.segika.com/wp-content/uploads/2025/07/`, yeni kökü `/gorsel/urun/` olur:

| Dosya | Kullanım |
|---|---|
| `sgk-otomatik-kimlik-bildirimi-1000x528-1.jpg` | Mevcut program ekranı |
| `sgk-emniyet-kimlik-bildirimi-logo.png` | Emniyet Kimlik Bildirimi bölümü |
| `sgk-jandarma-kimlik-bildirimi-logo.png` | Jandarma Kimlik Bildirim bölümü |
| `sgk-otomatik-kimlik-bildirimi-800.jpg` | Open Graph ve Twitter paylaşım görseli |

Canlı kaynak iki ayrı description ve og:description içeriyor. Yeni sayfada
tek açıklama kullanılır. Kaynaktaki yazım hataları ve “hata riskini sıfırlar”
iddiası meta açıklamasına alınmadı. Kaynak başlık ve robots politikası taşındı.
Yalnız bu sayfada etkin SEO kaydı `src/data/sayfa-seo.ts` içindedir.
Ortak şablon ve yerleşimdeki SEO desteği diğer geliştiricinin değişiklikleriyle
birleştirilirken dikkate alınmalıdır.

Eski medya URL'lerinin üretimde aynı dosyayı sunması veya birebir HTTP 301 ile
yönlenmesi hâlâ yayın görevidir; yerel dosyaların eklenmesi bu işi tamamlamaz.
Canlının tekrar eden danışmanlık alanları ve işlem hacmi bölümü bu sayfaya
eklenmedi; mevcut tasarım ve daha önceki içerik kararları korundu.

Doğrulama: tip, arayüz ve içerik denetimi geçti; 16 birim testi geçti.
Önizleme derlemesinde 620 sayfada kırık iç bağlantı bulunmadı ve mevcut
63 eski adres kontrolü geçti. Tarayıcı paketi 470 başarılı, 206 atlanan
testle tamamlandı. İlk `verify` çalışmasında Astro önizleme sürecinin erken
çıkışı nedeniyle testler başlamadı; önizleme hazırken tarayıcı paketi ayrıca
çalıştırıldı. Kimlik sayfası 390 ve 1366 px genişlikte yatay taşmadı;
iki kurum görseli yüklendi ve akordeonlardan açıldı. Ayrı üretim derlemesinde
canonical, og:url, og:image ve kök görsel yolları doğrulandı.

## 19. Akordeon içerik boşluğu (3 Aralık 2026)

Kullanıcının Emniyet ve Jandarma görselleri için bildirdiği başlığa bitişme
sorunu ortak `AkordeonMetin` bileşeninde düzeltildi. İçerik dört tarafta
`--b-4` (16 px) boşluk alır. HTML olarak eklenen ilk ve son öğenin dış
boşluğu da sınırlandırılır; böylece metin ve görsel bölümlerinde aynı iç
boşluk korunur. Başlık ile kurum görseli arası tarayıcıda 0 px'ten 16 px'e
çıktı. Masaüstünde ve 390 px telefonda yatay taşma görülmedi.

Bu işin önce/sonra ekran görüntüleri ve kontrol günlüğü depo dışındaki
`/tmp/segika-bosluk-inceleme/` klasöründedir; son temizlikte kaldırılacaktır.
`npm run verify` başarılı tamamlandı: 16 birim testi ve 470 tarayıcı testi
geçti; 206 tarayıcı testi mevcut koşulları gereği atlandı.

## 20. Kimlik bildirimi grubu (3 Aralık 2026)

Kaynak ve yeni üretim yolları aynıdır:

- https://www.segika.com/kimlik-bildirimi-programi/
- https://www.segika.com/program-ozellikleri/otomatik-kimlik-bildirimi/
- https://www.segika.com/portfolio-items/ab-otomatik-kimlik-bildirimi/

Ürün ana sayfasının mevcut paneli, ekranı, özellik kartı ve işlem sayıları
korundu. Kaynakta bulunan açıklama, tanıtım videosu ve Emniyet/Jandarma
bölümleri ortak tasarım tokenlarıyla eklendi. Video mevcut
`/video/segika-otomatik-kimlik-bildirimi.webm` dosyasını kullanır.
Kaynak video URL'si `/wp-content/uploads/2026/02/segika-otomatik-kimlik-bildirimi.webm` olur.

Eksik banner sayfası yönlendirmesiz içerik üretir. Kaynak başlık, slogan,
açıklama ve `/kimlik-bildirimi-programi/` adresine giden “İnceleyin” hedefi
taşındı. Dekoratif çizim, kaynak `/wp-content/uploads/2025/08/kimlik-bildirimi4.svg`
adresinden `/gorsel/urun/kimlik-bildirimi4.svg` dosyasına indirildi; kaynakta
arka plan olduğundan yeni kullanımda alt metni boştur. Banner adresi eski
adres denetimine eklendi.

Ana sayfanın mevcut `sgk-otomatik-kimlik-bildirimi-1280x781-1.png` dosyası
(kaynak: `/wp-content/uploads/2025/08/`) video kapağı ve paylaşım görseli
olarak kullanılır. İki kurum görselinin kaynak/yeni yol eşlemesi 18. bölümdedir.
Yeni dosya gerekmeyen görseller yeniden indirilmedi.

Üç sayfa ayrı SEO kaydı kullanır. Ana sayfanın kaynak başlık ve kısa
açıklaması taşındı. Bannerın kaynak meta açıklamasında kimlik yerine sağlık
raporundan söz edildiği için açıklama düzeltildi. Banner paylaşımında küçük
ortak logo yerine aynı ürünün mevcut görseli kullanıldı. PNG/JPEG türleri
ve boyutları eşleşir. Kaynakta birden fazla kez bulunan meta alanları yeni
sayfada tektir.

Üç yerel URL'nin yönlendirmesiz HTTP 200 yanıtı, gerçek gövdesi, medya
istekleri ve site haritasında bulunması doğrulandı. Ayrı üretim derlemesinde
canonical ve og:url her sayfanın kendi segika.com adresini gösterir.
Eski medya URL'lerinin sunucu/CDN düzeyinde korunması yayın görevi olarak
devam eder; bu paket canlı sunucuda değişiklik yapmaz.

Önce/sonra görüntüleri, kaynak HTML'leri ve üretim kontrol çıktısı
`/tmp/segika-kimlik-paket/` altında tutulur; son temizlikte kaldırılacaktır.
`npm run verify` geçti: 16 birim testi, 470 başarılı ve 206 atlanan tarayıcı
testi; kırık iç bağlantı yok, 64 eski adres kontrolü başarılı. Ana sayfa ve
banner 320 ve 390 px genişlikte yatay taşmadı; kurum görselleri yüklendi.

Kullanıcının boş alan ve hizalama geri bildirimi üzerine tek özellikli ürün
gruplarında kart tam genişliğe yayıldı. Masaüstünde başlık/özet ile mevcut
maddeler iki sütuna ayrılır; tek özellikte bütün maddeler gösterilir.
Tek ekran görüntüsü bulunan özellik sayfalarında görsel en çok 60 rem
genişlikte ortalanır; birden çok ekranın mevcut ızgarası korunur. Kimlik
ana sayfasındaki kurum kartlarında başlık, amblem ve açıklama ortalandı.
320 px telefonda bu düzenler yatay taşmadı. Bu düzenlemenin görüntüleri ve
kontrol günlüğü `/tmp/segika-kimlik-duzen/` altındadır; son temizlikte silinir.

“Diğer Segika ürünleri” kartları masaüstünde 3, tablette 2, telefonda 1
sütun kullanır. Bütün satırlar eşit yüksekliktedir; bağlantı kutuları satırı
doldurur. 1440, 768 ve 320 px genişliklerde altı kartın yükseklikleri eşit
ölçüldü ve yatay taşma görülmedi. Bu işin ekran görüntüsü ve kontrol
günlüğü `/tmp/segika-diger-urunler/` altındadır; son temizlikte silinir.

## 21. Vizite grubu (3 Aralık 2026)

Canlı kaynakları okunup aynı üretim yolunda hazırlanan altı sayfa:

- `/sgk-vizite-programi/`
- `/program-ozellikleri/sgk-saglik-raporu-takibi/`
- `/program-ozellikleri/sgk-saglik-raporu-otomatik-onaylama/`
- `/program-ozellikleri/sgk-is-kazasi-takibi/`
- `/konu/sgk-vizite-sistemi/`
- `/portfolio-items/ab-otomatik-saglik-raporu-onaylama/`

Kaynak kökü `https://www.segika.com` olur. Ürün ana sayfasının mevcut
paneli, özellik kartları ve tarihli işlem sayıları korunur. Kaynak açıklama,
tanıtım videosu ve üç ayrıntı bölümü eklendi. İş kazası metni mevcut destek
toplantısı kararına göre takip/e-posta uyarısını anlatır; Segika'nın iş kazasını
onayladığı söylenmez. Üç özellik sayfasının ana metni zaten aktarılmıştı.
İş kazası metnindeki oynatıcıdan kalmış İngilizce hata cümlesi kaldırıldı.

Vizite özelliklerinde dosya adına göre görsel elemesi kaldırıldı. Sağlık
raporu takibindeki onaylı ve onay bekleyen ekranlar artık üçüncü sorgulama
görseliyle birlikte gösterilir. Üç ekranlı ızgarada son görsel ortalanır.

Konu arşivi canlıdaki üç kaydı aynı sırada listeler: otomatik onaylama,
iş kazası takibi, sağlık raporu takibi. Kaynakta sayfalama yoktur.
Bannerın başlığı, açıklaması ve `/sgk-vizite-programi/` adresine giden
“İnceleyin” hedefi taşındı. Her iki eksik yol gerçek içerik üretir ve eski
adres denetimine eklendi. Arşivin canonical ve og:url değerleri kendi
arşiv adresini gösterir. Altı sayfanın SEO verisi `src/data/sayfa-seo.ts`
dosyasındadır. Yinelenen meta alanları tekleştirilir; bannerın küçük ortak
logo paylaşım görseli yerine ilgili ürünün görseli kullanılır.

Yeni dosyaların kaynak ve servis eşlemesi:

| Kaynak yol | Yeni servis yolu | Kullanım |
|---|---|---|
| `/wp-content/uploads/2025/08/sgk-vizite-programi-1280x629-1.png` | `/gorsel/urun/sgk-vizite-programi-1280x629-1.png` | Ana sayfa paylaşımı |
| `/wp-content/uploads/2025/07/sgk-saglik-raporu-takibi-800.jpg` | `/gorsel/urun/sgk-saglik-raporu-takibi-800.jpg` | Takip paylaşımı |
| `/wp-content/uploads/2025/07/sgk-saglik-raporu-otomatik-onaylama-800.jpg` | `/gorsel/urun/sgk-saglik-raporu-otomatik-onaylama-800.jpg` | Onay, arşiv ve banner paylaşımı |
| `/wp-content/uploads/2025/07/sgk-is-kazasi-takibi-800.jpg` | `/gorsel/urun/sgk-is-kazasi-takibi-800.jpg` | İş kazası paylaşımı |
| `/wp-content/uploads/2025/08/sgk-saglik-raporu-otomatik-onaylama-svg.png` | `/gorsel/urun/sgk-saglik-raporu-otomatik-onaylama-svg.png` | Bannerın dekoratif çizimi, boş alt |
| `/wp-content/uploads/2025/08/sgk-otomatik-saglik-raporu-onaylama.webm` | `/video/sgk-otomatik-saglik-raporu-onaylama.webm` | Onay özellik sayfasının kaynak videosu |
| `/wp-content/uploads/2025/07/sgk-is-kazasi-bildirimi.webm` | `/video/sgk-is-kazasi-bildirimi.webm` | İş kazası özellik sayfasının kaynak videosu |

Ana sayfa videosu kaynakta `/wp-content/uploads/2026/02/segika-sgk-otomatik-saglik-raporu-onaylama.webm`
adresindedir; mevcut `/video/segika-sgk-otomatik-saglik-raporu-onaylama.webm`
kullanılır. Ana sayfa kapağı, mevcut `sgk-vizite-programi-1280x669-1.png`
dosyasıdır (kaynak klasörü `/wp-content/uploads/2025/08/`). Ayrıntı kartları
ve ekranlar, kaynak `/wp-content/uploads/2025/07/` klasöründen önceden
alınmış aynı adlı `/gorsel/urun/` dosyalarını kullanır; tekrar indirilmedi.
Anlamlı görsellerin kaynak alt metinleri korunur.

Eski medya adreslerinin üretimde aynı dosyayı sunması veya birebir HTTP 301
ile yönlenmesi yayın görevidir. Bu paket canlı sunucu kurallarını değiştirmez.
Kaynak HTML'leri, önce/sonra görüntüleri, üretim kontrol derlemesi ve günlükler
`/tmp/segika-vizite-paket/` altındadır; son temizlikte kaldırılacaktır.

Doğrulama: altı sayfa 1440, 768 ve 320 px genişliklerde HTTP 200 ile açıldı,
birer H1 içerdi ve yatay taşmadı. Medya istekleri, arşivdeki gerçek kayıtlar
ve sıraları, banner hedefi, tek meta açıklaması ve site haritası kontrol edildi.
Ayrı üretim derlemesinde altı canonical ve og:url doğru kök adresi gösterdi.
`npm run verify` geçti: 16 birim testi, 470 başarılı ve 206 atlanan tarayıcı
testi; kırık iç bağlantı yok, 66 eski adres denetimi başarılı.


## 22. Teşvik programı grubu (3 Aralık 2026)

Kaynak kökü `https://www.segika.com` olmak üzere aynı üretim yollarında
sekiz sayfa karşılaştırıldı: `/sgk-tesvik-programi/`,
`/program-ozellikleri/sgk-tesvik-hesaplama/`,
`/program-ozellikleri/sgk-tesvik-raporlari/`,
`/program-ozellikleri/sgk-tesvik-simulasyonu/`,
`/program-ozellikleri/sgk-potansiyel-tesvik-sorgulama/`,
`/program-ozellikleri/sgk-entegrasyonu/`,
`/program-ozellikleri/sektorler/` ve `/konu/sgk-tesvik-hesaplama/`.

Altı özellik sayfasındaki mevcut uzun paragraflar kaynakta bulundu; metinler
korundu. Kaynaktaki tarih, oran ve tutarların güncel mevzuat olarak yeniden
onaylandığı anlamına gelmez; mevcut doğrulama notları korunur. Ana sayfaya
kaynağın hesaplama, raporlama ve entegrasyon açıklamaları ile üç gerçek ekran
kartı eklendi. Mevcut panel, özellik kartları, logo şeridi ve tarihli sayılar
korundu. Sağdaki ürün görüntüsü kaynak ana sayfanın görseli oldu.

Hesaplama sayfasındaki dört içerik ikonu ilgili alt başlıklara eklendi.
Rapor sayfasında dört görsel sınırı kaldırıldı; beşinci personel raporu artık
sunulur. Teşvik grubunda aktarılan gerçek ekranlar dosya adına göre elenmez.
Sektörlerde mevcut yatay akordeon korunur; ayrıntılı on iki sektör açıklaması
kendi kaynak görselleriyle `AkordeonMetin` içinde sunulur. Alt metinler,
boşluk tokenları ve mevcut yarıçap sistemi korunur.

Konu arşivinde kaynak sırasıyla altı kayıt vardır: fiyatlandırma, sektörler,
simülasyon, potansiyel sorgulama, raporlar, hesaplama. Kaynakta sayfalama yoktur.
Kayıt başlıkları ve özetleri taşındı; kartlar gerçek ilgili sayfalara bağlanır.
Fiyatlandırma kaydı kaynak `/program-ozellikleri/fiyatlandirma/` yolunu kullanır.
Bu hedefteki mevcut HTML yönlendirmesinin gerçek içerikle değiştirilmesi
Ahmet'in kapsamındaki ortak geçiş işidir; bu pakette değiştirilmedi.

Sekiz sayfanın başlık/açıklama ve paylaşım görselleri SEO kayıtlarına eklendi.
Arşivde kendi canonical ve og:url adresi, görünür içeriğe uygun açıklama ve
ilgili ürünün paylaşım görseli kullanılır. Görsel boyutları gerçek dosyalardan
okundu. Aynı meta alanı bir kez üretilir.

Medya eşlemesi (tekrar eden dosya tek servis dosyasıdır):

| Kaynak URL | Yeni servis yolu |
|---|---|
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-ozeti-1000x983-1.jpg` | `/gorsel/urun/sgk-tesvik-hesaplama-ozeti-1000x983-1.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-i02-800.jpg` | `/gorsel/urun/sgk-tesvik-hesaplama-i02-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-raporlari-i01-800.jpg` | `/gorsel/urun/sgk-tesvik-raporlari-i01-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-simulasyonu-i01-800.jpg` | `/gorsel/urun/sgk-tesvik-simulasyonu-i01-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-potansiyel-tesvik-sorgulama-i01-800.jpg` | `/gorsel/urun/sgk-potansiyel-tesvik-sorgulama-i01-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-entegrasyon-800.jpg` | `/gorsel/urun/sgk-entegrasyon-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-tesvik-sektorler-800.jpg` | `/gorsel/urun/sgk-tesvik-sektorler-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-i-kazanc-128.png` | `/gorsel/urun/sgk-tesvik-hesaplama-i-kazanc-128.png` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-i-maliyet-128.png` | `/gorsel/urun/sgk-tesvik-hesaplama-i-maliyet-128.png` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-i-sgk-araclari-128.png` | `/gorsel/urun/sgk-tesvik-hesaplama-i-sgk-araclari-128.png` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-hesaplama-i-entegrasyon-128.png` | `/gorsel/urun/sgk-tesvik-hesaplama-i-entegrasyon-128.png` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-tesvik-programi-1280x813-1.png` | `/gorsel/urun/sgk-tesvik-programi-1280x813-1.png` |

Ana sayfanın diğer üç ekranı ve sektörlerin on iki görseli zaten projedeydi;
kaynak dosya adı ve alt metniyle kullanıldı, tekrar indirilmedi. Eski medya
adreslerinin üretimde korunması sunucu/CDN yayın görevi olarak devam eder.

Doğrulama: sekiz adres yönlendirmesiz HTTP 200, birer H1, tek açıklama,
çalışan medya istekleri ve doğru site haritası kaydıyla açıldı. 1440, 768 ve
320 px genişlikte yatay taşma görülmedi. Beş rapor ekranı, on iki sektör
görseli ve altı arşiv kaydının sırası kontrol edildi. Üretim kök derlemesinde
canonical, og:url, og:image ve gerçek görsel boyutları doğrulandı.
`npm run verify` geçti: 16 birim testi, 470 başarılı ve 206 atlanan tarayıcı
testi. Kırık iç bağlantı yok; 67 eski adres kontrolü başarılı.

Kaynak HTML'leri, medya eşleme kaydı, önce/sonra görüntüleri, üretim kontrol
çıktısı ve günlükler `/tmp/segika-tesvik-paket/` altındadır. Son temizlikte
kaldırılacaktır. Commit veya canlı sunucu değişikliği yapılmadı.


## 23. SGK araçları ve raporlar grubu (3 Aralık 2026)

Kaynak kökü `https://www.segika.com` olmak üzere aynı üretim yollarında
ana ürün sayfası, beş özellik sayfası ve üç konu arşivi hazırlandı:

- `/sgk-araclari-ve-raporlar/`
- `/program-ozellikleri/insan-kaynaklari-raporlari/`
- `/program-ozellikleri/sgk-hizmet-listesi/`
- `/program-ozellikleri/sgk-ise-giris-cikis-listesi/`
- `/program-ozellikleri/sgk-tahakkuk-raporu/`
- `/program-ozellikleri/sgk-yardimci-araclar-ve-raporlar/`
- `/konu/raporlar/`
- `/konu/sgk-otomasyon/`
- `/konu/sgk-yardimci-araclar/`

Beş özellik sayfasının mevcut uzun paragrafları kaynakla eşleşti ve korundu.
Yardımcı araçlar sayfasının dört görsel sınırı kaldırıldı; altı gerçek ekran
artık gösterilir. Ana sayfaya kaynaktaki altı ayrıntı başlığı, açıklaması,
ekranı ve ilgili bağlantısı eklendi. Kaynaktaki dört işlem sayısı mevcut
merkezi veriden ve tarih/kaynak notuyla gösterilir; “en büyük” iddiası eklenmez.
Ana sayfa görseli kaynağın `sgk-ise-giris-cikis-listesi-1280x824-1.png`
dosyasıdır; aynı dosya paylaşımda da kullanılır.

Üç arşiv ortak `[konu].astro` şablonu ve `src/data/konu-arsivleri.ts`
verisinden üretilir. Kaynak sırası korunarak Raporlar'da 9, Otomasyon'da 5,
Yardımcı Araçlar'da 4 kayıt vardır. Kaynaklarda sayfalama yoktur. Bütün kartlar
ilgili gerçek sayfalara bağlanır. Otomasyon arşivindeki MYK kaydı kaynakta
hatalı biçimde deneme/iş güvencesi süresini anlatıyordu; mevcut MYK sayfasındaki
belge takibi içeriğine göre düzeltildi. Kimlik özeti daha önce gözden geçirilmiş
kimlik sayfasının açıklamasıyla uyumlu hale getirildi.

Yardımcı araçlar sayfasındaki eski bölüm adresleri korunur:
`#borc-sorgulama`, `#emanet-raporu`, `#borcu-yoktur`,
`#asgari-ucret-destegi`, `#mufredat-karti`, `#hatali-tesvik-sorgulama`.
`AkordeonMetin` bileşenine isteğe bağlı başlık çapaları eklendi; doğrudan eski
çapayla açılan sayfada ilgili bölüm açılır. Mevcut `#b-N` adresleri de çalışır.

Dokuz sayfanın SEO kaydı eklendi. Arşiv canonical/og:url değerleri kendi
adreslerini gösterir; açıklamalar görünür içerikle uyumludur. Meta görselinin
gerçek dosya boyutları kullanılır. Medya eşlemesi:

| Kaynak URL | Yeni servis yolu |
|---|---|
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-entegrasyon-800.jpg` | `/gorsel/urun/sgk-entegrasyon-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-mesleki-yeterlilik-kurumu-belge-sorgulama-800x800-1.jpg` | `/gorsel/urun/segika-mesleki-yeterlilik-kurumu-belge-sorgulama-800x800-1.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-yardimci-araclar-ve-raporlar-800.jpg` | `/gorsel/urun/sgk-yardimci-araclar-ve-raporlar-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-insan-kaynaklari-raporlari-800.jpg` | `/gorsel/urun/sgk-insan-kaynaklari-raporlari-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-hizmet-listesi-800.jpg` | `/gorsel/urun/sgk-hizmet-listesi-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-ise-giris-cikis-listesi-800.jpg` | `/gorsel/urun/sgk-ise-giris-cikis-listesi-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-tahakkuk-raporu-800.jpg` | `/gorsel/urun/sgk-tahakkuk-raporu-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-ise-giris-cikis-listesi-1280x824-1.png` | `/gorsel/urun/sgk-ise-giris-cikis-listesi-1280x824-1.png` |

Altı ana sayfa ekranı ve özelliklerin içerik görselleri kaynak
`/wp-content/uploads/2025/07/` klasöründen önceden alınmış aynı adlı
`/gorsel/urun/` dosyalarını kullanır; tekrar indirilmedi. İnsan Kaynakları
Raporları kaynağında özel ekran görüntüsü yoktur; ortak istatistik ikonları
ve danışmanlık görselleri yeni bir ürün ekranı olarak eklenmedi.

Kaynak HTML'leri, medya eşlemesi, önce/sonra görüntüleri, üretim kontrol
çıktısı ve günlükler `/tmp/segika-araclar-paket/` altındadır; son temizlikte
kaldırılacaktır. Eski medya URL'lerinin sunucu/CDN düzeyinde korunması
üretim yayın görevidir; canlı sunucuda değişiklik yapılmadı.

Doğrulama: dokuz sayfanın HTTP 200 yanıtı, tek H1 ve açıklaması, medya
istekleri ve site haritası kaydı kontrol edildi. Arşivlerin 9/5/4 kaydı ve
kaynak sıraları eşleşti. 1440, 768 ve 320 px genişliklerde yatay taşma yok.
Altı eski bölüm çapası ve mevcut `#b-3` adresi ilgili akordeonu açtı.
Üretim kök derlemesinde canonical, og:url ve paylaşım görsellerinin gerçek
boyutları doğrulandı. `npm run verify` geçti: 16 birim testi, 470 başarılı ve
206 atlanan tarayıcı testi; kırık iç bağlantı yok, 70 eski adres kontrolü başarılı.

## 24. SGK teşvik kanunları grubu (3 Aralık 2026)

Kaynak kökü `https://www.segika.com` olmak üzere kategori
`/kategori/sgk-tesvikleri/` ve `/sgk-tesvikleri/` altındaki
`14857-sgk-tesvik/`, `2828-sgk-tesvik/`, `3294-sgk-tesvik/`,
`5510-sgk-tesvik/`, `5746-sgk-tesvik/`, `6111-sgk-tesvik/` ve
`6322-sgk-tesvik/` sayfaları karşılaştırıldı.

Yedi ayrıntı sayfasının mevcut metin ve tabloları kaynakla eşleşti;
yeniden yazılmadı. Kaynakta görülen eski tarih, oran ve tutarlar güncel
mevzuat olarak onaylanmadı. Görünür doğrulama notları genişletildi:

- 6111 metni 31.12.2020 işe alım sınırı, 5746 metni 31.12.2023 tarihi içerir.
- 5510 metninde 5 puan ifadesi ve eski prim tabloları bulunur.
- 2828 tablosunda yılı belirtilmeyen 959,40 TL örneği vardır.
- Diğer sayfalardaki prim oranları, süre, bölge ve koşullar da ayrıca
  doğrulanması gereken kaynak içerik olarak işaretlendi.

Notlar bir uzmanın çalışma başlattığı iddiasını taşımaz; doğrulama gereğini
belirtir. Bu paket mevzuat araştırması veya hukuki güncellik onayı değildir.
Kaynak oranları, süreleri ve parasal örnekleri yayına uygun hale getirecek
uzman değerlendirmesi içerik aktarımından ayrı bir iştir.

Kategori sayfasında kaynak sırası ve yedi özet korundu: 5510, 6322, 5746,
2828, 3294, 14857, 6111. “Yürürlükteki teşvikler” başlığı yerine “Teşvik
sayfaları” kullanılır; kaynak listesinin güncel yararlanma onayı olmadığı
açıklanır. Geçmiş kodlar için de bugünkü yürürlük hakkında kesin hüküm
verilmez. İç içe rozetleri etkileyen geniş `span` seçicisi doğrudan liste
satırlarıyla sınırlandırıldı.

Sekiz SEO kaydı eklendi. 5510 meta açıklaması güncelliği doğrulanmamış
5 puan iddiasını tanıtım cümlesi olarak yinelemez. Canonical ve og:url
her sayfanın kendi üretim yolunu gösterir. Kaynaktaki ortak paylaşım görseli
tek dosya olarak kullanılır:
`https://www.segika.com/wp-content/uploads/2025/07/sgk-tesvik-logo-512b.png`
→ `/gorsel/urun/sgk-tesvik-logo-512b.png`. Gerçek boyutları dosyadan okundu.
Ortak görünür SVG logo değiştirilmedi. Kaynaklarda özel ürün ekranı yoktur;
ortak istatistik/danışmanlık görselleri ayrıntı görseli olarak eklenmedi.

Doğrulama: sekiz sayfa HTTP 200 ile açıldı; 1440, 768 ve 320 px genişlikte
yatay taşma görülmedi. Yedi sayfanın toplam 15 tablosu ve uyarıları kontrol
edildi. Telefonda bütün akordeonlar açıkken de sayfa taşmadı; tablolar kendi
kaydırma kaplarında kaldı. Kaynak sırası, tek H1/açıklama, site haritası,
üretim canonical/og:url ve ortak görsel isteği doğrulandı.
`npm run verify` geçti: 16 birim testi, 470 başarılı ve 206 atlanan tarayıcı
testi. Kırık iç bağlantı yok; mevcut 70 eski adres kontrolü başarılı.

Kaynak HTML'leri, önce/sonra görüntüleri, üretim kontrol derlemesi ve
günlükler `/tmp/segika-kanunlar-paket/` altındadır; son temizlikte silinir.
Canlı sunucu, commit veya GitHub işlemi yapılmadı.


## 25. İK araçları ve MYK grubu (3 Aralık 2026)

Kaynak kökü `https://www.segika.com` olmak üzere aynı üretim yollarında
altı sayfa hazırlandı:

- `/program-ozellikleri/calisan-maas-hesaplama/`
- `/program-ozellikleri/calisan-tazminat-hesaplama/`
- `/program-ozellikleri/deneme-ve-is-guvencesi-takibi/`
- `/program-ozellikleri/myk-analizi-ve-takibi/`
- `/konu/insan-kaynaklari-araclari/`
- `/konu/myk-belge-sorgulama/`

Dört özellik sayfasının ana metni ve gerçek ekranları zaten aktarılmıştı;
kaynakla karşılaştırıldı. Deneme takibinde bitişik olarak iki kez yazılmış
giriş cümlesi tekleştirildi. Deneme ve MYK metinlerinde video oynatıcısından
kalan İngilizce hata cümlesi kaldırıldı; cümledeki HTML kodlanmış kesme
karakteri de dikkate alındı. Aynı kalıntı önceki iş kazası sayfasında da
bulundu ve temizlendi. Çalışan videoları mevcut dosyalarından sunulur;
yeniden indirilmedi. Ürün açıklamalarının aktarımı güncel mevzuat onayı
veya bu web sitesine maaş/tazminat hesaplama motoru eklenmesi değildir.

İK arşivi kaynak sırasıyla beş kaydı, MYK arşivi tek kaydı listeler. Kaynakta
sayfalama yoktur. MYK arşivinde yanlışlıkla deneme/iş güvencesi anlatılan
özet, mevcut MYK belge takibi açıklamasına göre düzeltildi. Arşivler ortak
veri ve şablonu kullanır. İK arşivinin üst yolu İK ürün sayfasına, MYK
arşivininki MYK özellik sayfasına gider. Tek kayıtlı arşiv geniş ve ortalanmış
bir kart gösterir; önceki arşivlerin üst yol davranışı korunur.

Altı sayfanın SEO kaydı eklendi. Arşiv açıklamaları kendi içeriğini özetler;
canonical ve og:url kendi adreslerini gösterir. Paylaşım görsellerinin
boyutları gerçek dosyalardan okundu. Medya eşlemesi:

| Kaynak URL | Yeni servis yolu |
|---|---|
| `https://www.segika.com/wp-content/uploads/2025/12/deneme-suresi-takibi-veis-guvencesi-takibi-800.jpg` | `/gorsel/urun/deneme-suresi-takibi-veis-guvencesi-takibi-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-mesleki-yeterlilik-kurumu-belge-sorgulama-800x800-1.jpg` | `/gorsel/urun/segika-mesleki-yeterlilik-kurumu-belge-sorgulama-800x800-1.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-calisan-maas-hesaplama-800.jpg` | `/gorsel/urun/sgk-calisan-maas-hesaplama-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/08/sgk-calisan-tazminat-hesaplama-800.jpg` | `/gorsel/urun/sgk-calisan-tazminat-hesaplama-800.jpg` |

Maaş ve tazminat ekranlarının kaynak klasörü `/wp-content/uploads/2025/08/`,
deneme ekranınınki `/wp-content/uploads/2025/12/`, MYK ekranınınki
`/wp-content/uploads/2026/02/` olur. Kaynaktaki aynı adlı mevcut
`/gorsel/urun/` dosyaları ve alt metinler kullanıldı. Deneme videosu
`/wp-content/uploads/2026/02/segika-deneme-suresi-ve-is-guvencesi-takibi.webm`,
MYK videosu `/wp-content/uploads/2026/02/segika-mesleki-yeterlilik-kurumu-analizi-ve-takibi.webm`
kaynağından önceden alınmış aynı adlı `/video/` dosyalarıdır.
Eski medya adreslerinin üretimde korunması sunucu/CDN yayın görevidir.

Kaynak HTML'leri, medya eşlemesi, önce/sonra görüntüleri, üretim kontrol
çıktısı ve günlükler `/tmp/segika-ik-myk-paket/` altındadır; son temizlikte
kaldırılacaktır. Canlı sunucu, commit veya GitHub işlemi yapılmadı.

Doğrulama: altı sayfa 1440, 768 ve 320 px genişliklerde HTTP 200 ile açıldı;
tek H1 ve meta açıklaması vardı, yatay taşma görülmedi. Arşivlerin kaynak
sıraları, 5/1 kayıt sayıları ve MYK kartının ortalanması doğrulandı. Medya
istekleri, temizlenen metinler, site haritası ve üretim canonical/og:url
adresleri kontrol edildi. `npm run verify` son metin temizliğinden sonra da
geçti: 16 birim testi, 470 başarılı ve 206 atlanan tarayıcı testi; kırık iç
bağlantı yok, 72 eski adres kontrolü başarılı.


## 26. İŞKUR ve tanıtım/medya grubu (3 Aralık 2026)

Kaynak kökü `https://www.segika.com` olmak üzere aynı üretim yollarında
son beş sayfa tamamlandı: `/iskur-bildirimi-programi/`,
`/program-ozellikleri/iskur-isgucu-cizelgesi/`,
`/program-ozellikleri/iskur-isgucu-cizelgesi-otomatik-bildirimi/`,
`/konu/iskur-araclari/` ve
`/program-ozellikleri/tanitim-videolari-ve-brosur/`.

İŞKUR ana sayfasına kaynak açıklamaları, mevcut tanıtım videosu ve iki
ayrıntı kartı eklendi. Kaynakta bu sayfaya yanlışlıkla konmuş kimlik bildirimi
istatistikleri İŞKUR işlem sayısı olarak taşınmadı. İki özellik sayfasının
metinleri zaten aktarılmıştı. Çizelge metnindeki özel sektör için 50 çalışan
ifadesi, daha önce özellik özetine uygulanmış 10 işçi düzeltmesiyle çelişiyordu.
İŞKUR'un resmî https://www.iskur.gov.tr/isveren/isgucu-cizelgesi/ sayfası
3 Aralık 2026 tarihinde yeniden okundu: aynı ilde en az 10 işçisi bulunan
özel sektör işvereni, en az 1 işçisi bulunan kamu işvereni ve takip eden ayın
sonu bildirim süresi gövde metninde de tutarlı hale getirildi. İlgili bölüme
resmî kaynak bağlantısı eklendi. Engelli istihdamındaki 50 işçi eşiği bu
çizelge bildirimi eşiğiyle karıştırılmamalıdır.

İŞKUR arşivi kaynak sırasıyla otomatik bildirim ve çizelge hazırlama kayıtlarını
listeler. İki kart masaüstünde alanı eşit paylaşır; diğer arşiv düzenleri korunur.
Beş sayfanın SEO kayıtları eklendi. Tanıtım sayfasında küçük ortak logo yerine
mevcut tanıtım kapağı paylaşım görselidir. Kaynak videolar ve PDF'nin her biri
uzaktan okunup SHA-256 ile yerel dosyalarla karşılaştırıldı: yedi video ve
broşürün sekizi de birebir eşleşti. Dosyalar tekrar indirilmedi.

Tanıtım videosu sırası korunur. Her video kendi ürün ekranını kapak olarak
kullanır; kapaklar mevcut yerel dosyalardır. Yedinci video tablet ve masaüstünde
aynı genişlikte ortalanır. Oynatma kullanıcı kontrolündedir; otomatik başlatma
ve döngü eklenmedi. Broşür `/belge/segika-brosur.pdf` yolundan indirilir.

Paylaşım görsellerinin kaynak/servis eşlemesi:

| Kaynak URL | Yeni servis yolu |
|---|---|
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-iskur-isgucu-cizelgesi-raporu-1000x815-1.jpg` | `/gorsel/urun/sgk-iskur-isgucu-cizelgesi-raporu-1000x815-1.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-iskur-isgucu-cizelgesi-raporu-otomatik-bildirimi-800.jpg` | `/gorsel/urun/sgk-iskur-isgucu-cizelgesi-raporu-otomatik-bildirimi-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/07/sgk-iskur-isgucu-cizelgesi-raporu-800.jpg` | `/gorsel/urun/sgk-iskur-isgucu-cizelgesi-raporu-800.jpg` |
| `https://www.segika.com/wp-content/uploads/2025/12/segika-logo-130x40-1.png` | `/gorsel/urun/sgk-otomasyon-programi-tanitim-videosu-740x416-1.jpg` |

Doğrulanan kaynak videolar ve broşür:

| Kaynak URL | Yeni servis yolu | Bayt |
|---|---|---:|
| `https://www.segika.com/wp-content/uploads/2025/12/segika-brosur.pdf` | `/belge/segika-brosur.pdf` | 882660 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-sgk-otomasyon-programi.webm` | `/video/segika-sgk-otomasyon-programi.webm` | 16130821 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-sgk-otomatik-saglik-raporu-onaylama.webm` | `/video/segika-sgk-otomatik-saglik-raporu-onaylama.webm` | 6209618 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-sgk-otomatik-is-kazasi-bildirimi.webm` | `/video/segika-sgk-otomatik-is-kazasi-bildirimi.webm` | 3037731 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-otomatik-kimlik-bildirimi.webm` | `/video/segika-otomatik-kimlik-bildirimi.webm` | 5208405 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-otomatik-iskur-is-gucu-cizelgesi-bildirimi.webm` | `/video/segika-otomatik-iskur-is-gucu-cizelgesi-bildirimi.webm` | 2038845 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-mesleki-yeterlilik-kurumu-analizi-ve-takibi.webm` | `/video/segika-mesleki-yeterlilik-kurumu-analizi-ve-takibi.webm` | 5456971 |
| `https://www.segika.com/wp-content/uploads/2026/02/segika-deneme-suresi-ve-is-guvencesi-takibi.webm` | `/video/segika-deneme-suresi-ve-is-guvencesi-takibi.webm` | 6597920 |

Son beş sayfa 1440, 768 ve 320 px genişliklerde HTTP 200 ile açıldı ve yatay
taşmadı. `npm run verify` geçti: 16 birim testi, 470 başarılı ve 206 atlanan
tarayıcı testi. Teşvik kategorisi de eski adres denetimine dahil edilerek
kapsam 74 adrese çıkarıldı; bağlantı denetimi yeniden geçti.

## 27. Ali kapsamının toplu teslim kontrolü ve yayın işleri

`docs/ali-url-ve-medya-haritasi.json` dosyası kullanıcı HTML planındaki Ali'ye
ait 45 yolu ve bu sayfalardan bulunan 339 eski medya yolunu listeler. 94 medya
yolu aynı adlı yerel dosyayla eşleşir. Diğerleri alternatif boyutlar ve ortak
alan görsellerini de içerir; yayın sırasında mevcut `/wp-content/uploads/`
arşivinden korunmalıdır. Bu dosya sunucu/CDN kuralı uygulamaz ve bir medya
URL'sinin üretimde çalıştığına dair kanıt yerine geçmez.

Toplu doğrulama: 45 adres hem `/segikaraca/` önizleme tabanında hem üretim
kök derlemesinde gerçek gövdeyle HTTP 200 verdi; HTML yönlendirmesi bulunmadı.
Her sayfanın tek H1, tek meta açıklaması, kendi canonical/og:url adresi ve
paylaşım görseli kontrol edildi. İki ortamdaki 156 medya isteği HTTP 200 döndü.
45 sayfa × iki ortam × iki ekran genişliği (1440/320 px) = 180 tarayıcı
kontrolünde yatay taşma görülmedi. Kalıcı eski adres kontrolü Ali'nin 45 yolunun
tamamını kapsar. Bu sonuç diğer geliştiricinin 46 sayfasının kabulü değildir.

Yayın ve birleştirme öncesi kalan ortak işler:

- Ahmet'in çalışmalarıyla birleşince 91 kaynak adresin tamamı birlikte
  doğrulanmalı; ona ait yönlendirme, fiyatlandırma ve site haritası işleri bitmeli.
- Canlı `/wp-content/uploads/` dosyaları sunucu/CDN'de eski adreslerinde
  korunmalı veya doğrulanmış birebir HTTP 301 kuralları uygulanmalı. Haritadaki
  bütün eski medya adresleri gerçek üretim ortamında kontrol edilmeli.
- `formAdresi` hâlâ boş; mevcut WhatsApp/e-posta alternatifi çalışır. Canlı
  teklif teslim kanalının beklenen davranışı yayın öncesinde doğrulanmalı.
- Teşvik metinlerindeki eski oran, tutar ve tarihler için 24. bölümdeki uzman
  incelemesi tamamlanmalı; içerik aktarımı mevzuat onayı olarak sunulmamalı.
- Üretim kök ayarları, robots/indeksleme, uygulama giriş/kayıt bağlantıları,
  form akışları ve geri dönüş yedeği birleşmiş sürümde yayın provasında denenmeli.

Commit, push, main'e birleştirme, DNS veya canlı sunucu değişikliği yapılmadı.

### Son temizlik

Bu oturumun 19 geçici yolu ve 35 tarayıcı kayıt dosyası kaldırıldı.
Karşılaştırma görüntüleri, kaynak HTML kopyaları, geçici üretim derlemeleri,
test raporları ve yerel `dist/` çıktısı dahil yaklaşık 1,087 GB mantıksal
dosya boyutu temizlendi; bu sayı dosya sistemi fiziksel alan tasarrufu ölçümü
değildir. Önceki bölümlerde `/tmp/segika-*` altında tutulduğu yazan geçici
kanıtlar artık bulunmaz; doğrulama sonuçları bu belgede kalıcı kaydedilmiştir.
Test için açılan 4378 ve 4380 portları kapatıldı. Kullanıcının 4321 portundaki
geliştirme sunucusu çalışmaya devam eder.

Kullanıcının eklediği HTML planı korunur. Kullanılan kaynaklar, medya dosyaları,
proje bağımlılıkları ve aktif geliştirme önbelleği korunur. Bu çalışmada eklenen
medya dosyalarının tamamının kaynak kod/veride kullanıldığı kontrol edildi.
URL ve medya haritası kalıcı yayın belgesidir; geçici çıktı değildir.


## 28. Ali ve güncel main birleştirmesi (4 Aralık 2026)

Kullanıcının başlattığı `origin/main` (`b601d66`) birleştirmesinde yedi
çakışmalı dosya birlikte değerlendirildi. Akordeonun 16 px içerik boşluğu ve
eski bölüm çapaları, hizmet başlıkları diziniyle birleştirildi. Ali'nin tek
özellik kartı, eşit ürün kartları, sektör görselleri ve konu arşivi düzenleri
korundu. Bannerların kaynak arşiv başlıkları ve ayrıntı içerikleri birlikte
korundu. Ahmet'in danışmanlık, rehber, politika, arşiv ve yapılandırılmış veri
çalışmaları dahil edildi.

İki SEO veri kümesi `src/lib/gecis.ts` içinde birleştirildi; Ali'nin 45
sayfasındaki doğrulanmış kayıtlar önceliklidir. Ortak sekiz konu adresinin
iki şablondan üretilmesi engellendi. Gelen SEO/arşiv testleri birleşmiş meta
verisine ve korunan özel konu şablonlarına uyarlandı. Otomatik birleşen
`aktarilan.json` karşılaştırmasında Ali kapsamındaki kayıtların değişmediği,
İŞKUR içerik düzeltmesinin korunduğu görüldü.

Doğrulama sonuçları:

- `npm run verify`: 17 birim testi ve 563 tarayıcı testi başarılı; 241
  tarayıcı testi kendi çalışma koşulları gereği atlandı.
- Derlenen 643 HTML sayfasında kırık iç bağlantı yok. Birleşmiş eski adres
  listesindeki 101 adresin tamamının dosya karşılığı var.
- Birleşmiş 91 SEO adresi, hem `/segikaraca/` altında hem
  `SITE_BASE=/`, `SITE_URL=https://www.segika.com` kök derlemesinde gerçek
  gövdeyle HTTP 200 verdi. Her birinde tek H1, title, açıklama,
  canonical/og:url ve paylaşım görseli denetlendi; HTML yönlendirmesi yok.
- Her ortamda 162 farklı medya isteği başarılı oldu (toplam 324).
  Main ile gelen 51 eski `/wp-content/uploads/` dosyasının önizleme
  adresleri de HTTP 200 verdi. Bu, haritadaki 339 eski medya adresinin
  tamamının korunmuş olduğu anlamına gelmez; yayın kontrolü hâlâ gerekli.
- Kimlik ana/detay sayfaları 1440 ve 320 px genişlikte kontrol edildi:
  yatay taşma yok, ürün kartlarının yükseklikleri eşit, amblem kartları
  ortalı ve akordeon iç boşluğu 16 px. Tek özellik kartı masaüstünde
  iki sütunlu geniş düzenini koruyor.

Bu işlem main'e yayın değildir. Kullanıcının üç Ali commit'i korunur;
birleştirme commit'ini ve push'u kullanıcı yapar. Kök HTML planı ve kişisel
Markdown raporu yerel dışlama listesinde tutulur; commit kapsamına alınmaz.
Bu doğrulamaya ait geçici kök derlemesi, görüntü, günlükler ve test çıktıları
son kontrolden sonra temizlenir. 4321 portundaki geliştirme sunucusu korunur.
27. bölümdeki canlı medya, form teslim kanalı, uzman içerik incelemesi ve
üretim yayın provası işleri devam eder; birleşmiş adreslerin yerel kontrolü
bu bölümde tamamlanmıştır.

## 29. 50 çalışan, eski medya ve güvenlik çalışması (5 Aralık 2026)

Kullanıcının yeni kararı: fiyat hesaplayıcısı 100 kişiyle açılır ve 50 kişiye
indirilebilir. Önceki 100 alt sınırı kararı bu alan için değişmiştir. Eski
fiyat sayfasındaki 50 basamağı doğrulandı: otomasyon 2.550, teşvik 3.000,
birlikte 4.250 TL/ay. 100 fiyatları ve 500 üstü teklif akışı korunur.

Medya envanteri 91 kaynak sayfanın HTML/srcset/inline CSS taramasıyla
386 yola genişletildi. 268 küçük/asıl dosya (8.244.373 bayt) korunur;
64 yol mevcut dosyadan derlemede hazırlanır. Eski medya SHA-256/baytları
ile doğrulanır. Yeni yollar değil, eski yollar HTTP 200 ile aynı dosyayı
sunar. Başlangıçtaki 298 canlı 404 ölçümü tarihsel kanıttır; yeni kod henüz
yayımlanmadığından canlıda düzelmiş olduğu iddia edilmez.

Astro 7.4.14 güvenlik güncellemesi, hash temelli CSP, yayın güvenlik kapısı,
form servisi yanıt başlıkları, yerel kötü girdi testleri, bağımlılık denetimi
ve SHA ile sabitlenmiş GitHub Actions adımları eklendi. Uygulama ayrıntıları,
sınırlar ve son doğrulama sonuçları `docs/guvenlik-ve-teslim.md` içindedir.
CRM köken/bağlantı ayarları ve alan adı değişikliği bu tur uygulanmaz.


## 30. Portfolio arşiv kökü ve URL denetimi düzeltmesi (7 Aralık 2026)

Canlı HTTP taramasında /portfolio-items/ 404 verdi. Arama motorunun eski
Portfolio arşiv kaydı üç mevcut tanıtımı listeliyordu; detaylar taşınmış,
arşiv kökü önceki listede bulunmamıştı. Yeni index sayfası ortak GecisArsivi
bileşenini ve banner arşivinin aynı veri/görsellerini kullanır. SEO başlığı
eski kayıttaki “Portfolio Archive SGK Otomasyon Yazılımı” olarak korunur;
açıklama, canonical, paylaşım etiketleri ve CollectionPage şeması eklenir.
Banner arşivlerine köke erişim bağlantısı kondu. Yeni medya indirilmedi.

Eski URL listesi tekilleştirildi: önceki 101 satır 91 benzersiz yoldu;
Portfolio köküyle 92 oldu. Önceki 101 sayısı benzersiz adres sayısı değildi.
Bağlantı kapısı parse5 HTML ayrıştırıcısıyla kendi alan adına ait mutlak
URL'leri, www/apex adreslerini, göreli yolları ve HTML kaçışlarını denetler.
Eksik arşiv kökü, mutlak kırık link, taban yolundan çıkış ve sahte harici
host için birim testleri eklendi.

Son npm run verify: 36 birim testi ve 667 tarayıcı testi geçti; 257 test
kapsam koşulları gereği atlandı. Tip kontrolü: 0 hata/uyarı/ipucu. Derleme:
650 HTML, 637 canonical adres. Bağlantı kapısı: 0 kırık, 92 benzersiz eski
sayfada 0 eksik. Medya kapısı 386 dosyayı doğruladı. Güvenlik kapısı ve
npm audit bulgu üretmedi. Üretim kökü provasında yeni arşiv HTTP 200,
canonical/og:url doğru; 92 eski sayfa HTTP 200 ve sitemap'te yeni yol var.
Mobil 320 px ve masaüstü görünümü ayrıca kontrol edildi.

Yeni düzeltmeler yereldedir; bu kayıt canlı yayının değiştiği anlamına
gelmez. Kullanıcı önce yerel sayfayı inceleyecek; commit/push/yayın onun
onayından sonra. Eski WordPress tam URL dökümü ve Search Console kayıtları
depoda/bağlı araçlarda yok; bunların tamamının incelendiği iddia edilmez.
Ek döküm gelirse yeni adresler ayrıca doğrulanır.

Kaynak: https://www.segika.com/portfolio-items/ (7 Aralık'ta doğrudan 404;
eski arama kaydında arşiv içeriği mevcut). Çalışan detaylar ve banner
arşivi: src/icerik/gecis-arsiv.json.
