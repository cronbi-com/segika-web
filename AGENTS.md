# Segika sitesi: proje talimatları

Bu dosya bu depoda çalışan herkes içindir. Ajanlar da bu dosyaya uyar.

## Yazı tipi kararı

- Kullanıcı 1 Aralık 2026 Salı günü ana yazı tipini Roboto yaptı. Bu karar yalnız bu site içindir.
- Ana yazı tipi tokenı `--yazi-govde` tokenıdır. Gövde, başlık, düğme, form, menü ve logo yazısı bu tokenı kullanır.
- Roboto siteden sunulur. Dosyalar `@fontsource-variable/roboto` paketinden gelir. Dış yazı tipi servisi kullanılmaz.
- Logo yazısı özel ve korunur. Logo Poppins Bold harflerinden yol (path) olarak çizilmiş bir SVG’dir. Ana yazı tipi değişse de logo değişmez. Lisans: `docs/lisanslar/Poppins-OFL-1.1.txt`.
- Özel yazı tipi `--yazi-es` tokenıdır. Bu sabit genişlikli sistem yazısıdır. Etiketlerde, baş harf rozetlerinde ve uygulama adres çubuğunda kullanılır. Kullanıcı bu yazının korunmasını istedi.

## Diğer kurallar

- Arayüz kuralları `README.md` dosyasında yazar. `scripts/ui-kapisi.mjs` bu kuralları denetler.
- Bütün denetimleri `npm run verify` komutu çalıştırır.
- Kaynaklar ve doğrulama notları `docs/kaynaklar-ve-dogrulama.md` dosyasındadır.

## Yarıçap sistemi

- Kullanıcı 1 Aralık 2026 Salı günü eş merkezli yarıçap sistemini zorunlu yaptı. Yönerge `/Users/w6x/Documents/rules ai/radius.md` dosyasındadır.
- Çapa 5 px’tir. Düğme, giriş, seçim ve menü öğesi 5 px alır.
- Dış kap yarıçapı `R = r_çocuk + min(d, 16)` ile bulunur. İç öğe yarıçapı `r = max(R − d, 2)` ile bulunur. En büyük değer 29’dur.
- İzinli değerler yalnız şunlardır: 0, 3, 5, 7, 9, 13, 17, 21, 25, 29. Daire ve hap öğeler `--r-tam` alır.
- Yarıçap yalnız `--r-*` tokenıyla yazılır. `scripts/ui-kapisi.mjs` ham değeri reddeder. `tests/yaricap.spec.ts` iç içe köşeleri tarayıcıda ölçer.
- Köşesine yuvarlak çocuk değmeyen metin kartı da çapa üzerinden hesaplanır: `5 + min(iç boşluk, 16)`.
- Köşesi yuvarlak kutunun kenarına renkli çizgi konmaz. Eski hareketli kenar çizgisi kaldırıldı. Vurgu artık renk değiştiren bir gölgedir (`.kenar-canli`).

## Hareket kararı

- Kullanıcı 1 Aralık 2026 Salı günü “Hareketi durdur” düğmesini sitenin her yerinden kaldırttı. Bu bilinçli bir karardır.
- Bu yüzden site WCAG 2.2 başarı ölçütü 2.2.2’yi (Duraklat, Durdur, Gizle) sağlamaz. Sitede WCAG 2.2 AA uyumu iddiası yazılmaz.
- İşletim sisteminde hareketi azaltma ayarı açıksa bütün animasyonlar durur. Bu kural kalıcı hareket sözleşmesinin parçasıdır ve kaldırılmaz.
- Ayrıntı `docs/erisilebilirlik.md` dosyasındadır.

## E-posta hazırlama sayfası

- Kullanıcı 15 Aralık 2026 Salı günü `/mailing/` sayfasını istedi. Sayfa ekibin iç aracıdır.
- Sayfa e-posta göndermez. Gönderen kişi e-postayı kopyalar ve Mailcow posta ekranına yapıştırır.
- Sayfa menüye, alt bilgiye ve site haritasına girmez. Robots değeri `noindex, nofollow, noarchive, nosnippet` olur.
- Yapay zekâ tarayıcıları için `robots.txt` kuralını `scripts/site-haritasi.mjs` yazar.
- Alıcı bilgisi yalnız tarayıcının belleğinde durur. Adres çubuğuna, sunucuya ve tarayıcı deposuna yazılmaz.
- E-posta şablonu `src/lib/eposta-sablonu.ts` dosyasındadır. Hazır metinler `src/data/mailing.ts` dosyasındadır.
- E-posta HTML'i tabloyla kurulur ve bütün stiller satır içidir. `<style>`, `<script>`, `class` ve `<div>` kullanılmaz.
- E-posta dışarıdan resim yüklemez. Yalnız logo resmi vardır. Logo PNG'dir ve `src/data/eposta-logo.ts` dosyasındadır.
- İndirilen `.eml` dosyasında logo ek parçadır (CID). HTML'in içine yazılan resmi Outlook engeller ve uyarı verir.
- Pano ek parça taşıyamaz. Bu yüzden kopyalanan görünümde logo HTML'in içindedir. SOGo gönderirken onu CID parçasına çevirir.
- Logonun `alt` yazısı “Segika” olur. Posta programı resmi göstermezse bu yazı logonun yerine geçer. Safari ailesi bu yazı yerine boş çerçeve gösterir.
- `public/gorsel/eposta/segika-logo.png` silinmez. Eskiden gönderilmiş e-postalar bu resmi kullanır.
- E-posta tek tablodur. İç içe tablo kullanılmaz, çünkü posta editörü iç tabloyu sağa kaydırıp taşırır.
- E-postadaki her yazı en az 16 px olur. Bu, kullanıcının 15 Aralık 2026 Salı günkü kararıdır.
- E-posta akışkandır ve en çok 600 px genişler. Outlook'a özel gizli kod yazılmaz, çünkü posta editörü o kodu silebilir.
- E-postada yazı tipi sırası `Roboto, Arial, Helvetica, sans-serif` olur. En küçük yazı 14 px olur.
- E-postadaki sayılar yalnız `src/data/site.ts` dosyasından gelir. Sayı kullanan e-posta kaynak notunu da taşır.
- Kimlik bildirimi için otel sözü yazılmaz. Bu kural e-posta metinlerinde de geçerlidir.
- Şablon gerçek posta programlarında denenmeden “bütün programlarda doğru görünür” denmez.

## İş ortaklığı sayfaları

- Kullanıcı 22 Aralık 2026 Salı günü kazanç oranlarının sitede açık yazılmasına karar verdi. Bu karar eski “komisyon yazılmaz” kuralının yerine geçer.
- Oranlar yalnız `src/data/kazanc-plani.ts` dosyasından gelir. Sayfaya elle oran yazılmaz. Kaynak 19ekim deposundaki Segika kazanç planıdır.
- Oran geçen her sayfada iki not durur. Birinci not kazanç garantisi olmadığını söyler. İkinci not mali müşavir, avukat ve OSGB için meslek kuralı notudur (`MESLEK_NOTU`).
- Arkadaşını getir yolunun ödülü ücretsiz kullanımdır. Bu yola nakit pay yazılmaz.
- Oyunlaştırma planın kendi kuralıdır: seviyeler aylık ciroyla açılır. Puan, sıralama tablosu ve çekiliş kullanılmaz.
- Sayfalar ana sayfanın bileşen diliyle kurulur. Ortak bileşenler şunlardır: `SeritKartlar`, `YatayAkordeon`, `Matris`, `SimgeKartlari`, `AdimBantlari` ve `IstatistikPanosu`.
- Grafikler ECharts ile çizilir. Kütüphane yalnız kazanç planı sayfasında ve bölüm ekrana yaklaşınca yüklenir.
- 19ekim deposundaki tanıtım dosyaları siteden indirilmez. Bu, kullanıcının 22 Aralık 2026 Salı günkü kararıdır.
- Satış rehberindeki sözler `src/data/satis-rehberi.ts` dosyasındadır. Sayılar `src/data/site.ts` dosyasından gelir.

<!-- eposta:basla -->
## E-posta kuralı: test edilmiş standart

Bu kural proje sahibinin 29 Aralık 2026 Salı günkü kalıcı kararıdır. Kural e-posta ile ilgili bütün geliştirmelerde geçerlidir. Şablon, imza, otomasyon, bildirim ve gönderim kodu buna dahildir.

- İşe başlamadan önce [e-posta standardı](https://github.com/cronbi-com/cronbi-chat/blob/main/docs/EPOSTA-STANDARDI.md) belgesini okuyun ve uygulayın.
- Belgedeki kurallar denendi ve karara bağlandı. Onları baştan tartışmayın.
- Yeni bir yöntemi önce gerçek posta programında deneyin. Sonra kararı proje sahibine sorun.
- Logoyu beyaz zeminli PNG yapın ve e-postaya CID ile ekleyin. SVG, `data:image` ve dış resim göndermeyin.
- Resme marka adını taşıyan `alt` yazısı, `width` ve `height` yazın.
- Logo eklenirken hata çıkarsa e-posta yine gitsin.
- E-posta 320 pikselde taşmasın ve koyu modda okunsun. Yazı en az 14 piksel olsun.
- Düz metin sürümünü ve abonelikten çıkma bağlantısını koruyun.
- Dış resmi ve `data:image` resmini yakalayan bir test bulunsun.
- Deneme e-postasını müşteriye göndermeyin.
- Denenmeyen posta programlarını PR metnine yazın.
<!-- eposta:bitir -->
