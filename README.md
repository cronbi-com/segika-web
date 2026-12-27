# Segika web sitesi

Bu depo Segika’nın web sitesidir. Segika, SGK teşvik hesabını ve SGK bildirimlerini otomatik yapan bir programdır.

Canlı site: https://www.segika.com/

Yerel geliştirme varsayılan olarak `/segikaraca/` tabanını kullanır. Üretim
yayınında depo değişkenleriyle `SITE_URL=https://www.segika.com`, `SITE_BASE=/`
verilir.

## Site neyle yapıldı

- Site [Astro](https://astro.build) 7.4 ile statik olarak derlenir.
- Arayüz kütüphanesi yoktur. Etkileşimler küçük TypeScript betikleridir.
- Ana yazı tipi Roboto’dur. Etiketlerdeki sabit genişlikli yazı özel yazı tipidir ve korunur.
- Site GitHub Pages’ta yayınlanır. Yayını `.github/workflows/pages.yml` yapar.

## Çalıştırma

Node 22.23.4 veya üstü gerekir.

```bash
npm ci
```

```bash
npm run dev
```

Geliştirme adresi `http://localhost:4321/segikaraca/` olur.

## Denetimler

Her denetimi tek komut çalıştırır:

```bash
npm run verify
```

Bu komut sırayla şunları yapar:

1. `astro check` tip denetimini yapar.
2. `scripts/ui-kapisi.mjs` arayüz kurallarını denetler.
3. `npm run birim` birim testlerini çalıştırır.
4. `npm run build` siteyi derler, eski medya yollarını hazırlar ve CSP politikasını betiklerden önce yerleştirir.
5. `npm run baglanti` kırık bağlantıları, eski segika.com adreslerini ve medya SHA-256 değerlerini denetler.
6. `npm run guvenlik` kaynak ve yayın çıktısını; `npm run audit` bilinen bağımlılık açıklarını denetler.
7. `playwright test` işlev ve güvenlik senaryolarını Chromium ve WebKit’te çalıştırır.

Firefox testi kullanıcı kararıyla çalıştırılmaz.

## Arayüz kuralları

Bu kuralları `scripts/ui-kapisi.mjs` denetler. Kural bozulursa denetim başarısız olur.

- Renk, boşluk, süre ve eğri yalnız `src/styles/tokens.css` dosyasında tanımlanır.
- Hareket eğrisi `cubic-bezier(.65, 0, .35, 1)` olur. `linear` ve `transition: all` kullanılmaz.
- Hareketin azaltılmasını isteyen kullanıcıda döngülü hareket durur.
- Odak için çevreleyen halka kullanılmaz. Klavye odağı alttaki çizgiyle görünür. Odak modunu yalnız Tab tuşu açar.
- Okunabilir yazı 14 CSS px altına inmez.
- Köşesi yuvarlak kutunun tek kenarına renkli vurgu çizgisi konmaz.
- Hareketli marka kenarı (`.kenar-canli`) kullanıcının açık isteğiyle eklendi. Bu kenar kutunun bütün çevresini döner.
- Site önce 320 px telefon ekranına göre kurulur.

## İçerik nereden geliyor

- Sitenin sabit bilgileri `src/data/` klasöründedir. Her bilginin kaynağı dosyada yazar.
- Eski segika.com rehber, teşvik ve yasal metinleri `src/icerik/aktarilan.json` dosyasındadır.
- Kaynakların ve kararların listesi `docs/kaynaklar-ve-dogrulama.md` dosyasındadır.

## Form

İletişim, iş ortaklığı (Arkadaşını getir dahil), kariyer, danışmanlık ve kampanya sayfalarındaki başvuru formları, derlemede `PUBLIC_SEGIKA_CRM_FORM_URL` verilirse aynı aracı servis üzerinden MOGEM CRM’e gönderilir. Başvuru yolunu ve amacını CRM’deki form ayrıntılarından görebilirsiniz. Adres boşsa veya gönderim doğrulanamazsa WhatsApp ve e-posta seçenekleri çıkar. Yeni başvuru sayfalarını `src/data/form-kaynaklari.ts` dosyasına ekleyin.

MOGEM'de `CRM Lead` üzerinde iki özel alan gerekir.

| Alan adı | Tür | Ayar |
| --- | --- | --- |
| `custom_segika_basvuru_id` | Data | Benzersiz. Aynı başvurunun ikinci kez kaydedilmesini önler. |
| `custom_segika_form_ayrintilari` | Long Text | Kaynak sayfa, başvuru amacı, firma, çalışan aralığı, konu, not ve geri arama onayı. |

Servis kullanıcısına `CRM Lead` oluşturma ve oluşturduğu kayıtları okuma izni verilir. Anahtarı ve sırrı repo dışında, yalnız kullanıcıya açık bir ortam dosyasında `SEGIKA_CRM_API_KEY` ve `SEGIKA_CRM_API_SECRET` olarak saklayın. Kaynağın varsayılan değeri MOGEM'deki `Segika Web Sitesi` kaydıdır. `SEGIKA_CRM_LEAD_SOURCE` ve `SEGIKA_CRM_LEAD_STATUS` verilirse MOGEM'deki kayıt adlarıyla eşleşmelidir. Durum ayarı boşsa CRM kendi başlangıç durumunu seçer.

MOGEM'in sahiplik süzgeciyle çalışan servis hesabını `SEGIKA_CRM_LEAD_OWNER` olarak ayarlayın. Bu ayar, servisin kendi oluşturduğu kaydı başvuru kodundan doğrulamasını sağlar.

Yerel test için servisi ve siteyi ayrı terminallerde çalıştırın.

```bash
node --env-file="$HOME/.config/segika/crm.env" scripts/crm-formu.mjs
PUBLIC_SEGIKA_CRM_FORM_URL=http://127.0.0.1:8784/api/segika/iletisim npm run build
```

Servis varsayılan olarak `127.0.0.1:8784` üzerinde `http://127.0.0.1:8754` kökenine izin verir ve `https://mogem.cronbi.com` adresine bağlanır. Başka bir yerel site kullanıyorsanız `SEGIKA_FORM_ORIGINS` değerini o sitenin kökenine ayarlayın. Formun gösterdiği başvuru kodunu CRM Adaylar kaydındaki Segika Başvuru ID alanıyla karşılaştırın.

Aracı servis aynı sunucudaki OpenLiteSpeed ters vekilinin arkasında çalışıyorsa `SEGIKA_FORM_LOCAL_PROXY=1` ile istemci başına istek sınırını etkinleştirin. `SEGIKA_FORM_ORIGINS` değerine sitenin gerçek kökenini girin. GitHub Pages derlemesine herkese açık HTTPS form adresini `SEGIKA_CRM_FORM_URL` depo değişkeniyle verin. Siteyi yayımlamadan önce aracı servisi güncelleyin. Mevcut `/api/segika/iletisim` adresi tüm kayıtlı form kaynaklarını kabul eder.

## Canlı destek

“Canlı destek” düğmesi ziyaretçiyi ekibe bağlar. Ekip Raven kanalından yanıtlar.

- Dar ekranda “WhatsApp” ve “Canlı destek” düğmeleri altta tek bir çubukta durur. Çubuk yazıların üstüne gelmez.
- Ekran en az 80rem (1280 px) genişse çubuk kalkar. “Canlı destek” sağ kenarda, WhatsApp sağ alt köşede durur.
- Düğmeler `src/components/IletisimCubugu.astro` dosyasındadır. Çubuğun yüksekliği `--cubuk-alan` tokenıdır.
- Altta sabit duran yeni bir öğe eklerseniz öğeyi `--cubuk-alan` kadar yukarı alın.

- “Canlı destek” düğmesi, `SEGIKA_CANLI_DESTEK_URL` depo değişkeni doluysa görünür. Değer sohbet sitesinin adresidir. Örnek: `https://chat.cronbi.com`.
- Değişken boşsa ya da sohbet sitesi kapalıysa yalnız WhatsApp düğmesi görünür.
- Panelin dosyaları `public/canli-destek/` klasöründedir. Dosyalar cronbi-com/cronbi-chat deposundan gelir. Dosyaları burada elle değiştirmeyin.
- Dosyalar bu siteden sunulur. Sitenin güvenlik kuralı dış adresten kod yüklemez. Yalnız mesajlar sohbet sitesine gider.
- Panelin renkleri `src/styles/temel.css` dosyasındaki `--cronbi-destek-*` değişkenlerinden gelir.

## segika.com alan adına geçiş

Site bugün `cronbi-com.github.io/segikaraca/` adresindedir. segika.com bu siteye bağlanırken alan adı, medya arşivi ve form servisi birlikte değerlendirilir.

1. GitHub depo değişkenlerinde `SITE_URL=https://www.segika.com` ve `SITE_BASE=/` verilir. İş akışı bu değerleri derleme, bağlantı kontrolü ve tarayıcı testlerinde birlikte kullanır.
2. DNS kaydı GitHub Pages’a yönlendirilir.

İçerik adresleri ve doğrulanmış eski medya yolları korunur. DNS değişikliğinden önce özel alan adı/HTTPS, CRM API yönlendirmesi, üretim köken izinleri ve gerçek form kabulü ayrıca doğrulanır. Yayın güvenliği ayrıntıları `docs/guvenlik-ve-teslim.md` dosyasındadır.

## Lisans

Kod MIT lisanslıdır. Yazılı içerik CC BY 4.0 lisanslıdır. Ayrıntılar `LICENSE` ve `LICENSE-ICERIK.md` dosyalarındadır.


## Fiyat ve eski medya koruması

Fiyat hesaplayıcısı 100 çalışanla açılır, alt sınırı 50'dir. Ana sayfa ve fiyat
sayfası aynı veriyi kullanır. Sabit karşılaştırma tablosu 100 çalışanı gösterir.

`src/icerik/eski-medya.json`, 91 kaynak sayfa taraması ile önceki medya haritasının
birleşiminden gelen 386 yolu içerir. Dosya içeriği SHA-256 ve bayt sayısıyla
kayıtlıdır. Kaynakta aynı dosyayı çoğaltmak yerine 64 eski yol için çıktı
`node scripts/eski-medya.mjs` ile derlemede hazırlanır. Diğer dosyalar
`public/wp-content/uploads/` altında eski konumlarıyla korunur. WordPress gerekmez.

Yeni medya dosyası eklendiğinde kaynağı ve özeti doğrulanmalı; kayıt otomatik
olarak farklı dosyaya çevrilmemelidir. `node scripts/eski-medya.mjs --kontrol`
üretim çıktısındaki eski yolları değiştirmeden denetler. Uyumluluk kopyaları
`astro dev` çıktısı yerine `npm run build` ve `npm run preview` ile kontrol edilir.
Bu harita, eski sunucunun tamamının veya tüm dış bağlantıların envanteri değildir.


## Eski sayfa adresleri ve bağlantı denetimi

`/portfolio-items/` eski Portfolio listeleme sayfasıdır; üç tanıtımın
mevcut kart tasarımıyla kendi adresinde sunulur. Banner kategori/beceri
arşivlerinden “Tüm tanıtımlar” bağlantısıyla erişilir.

`docs/eski-adresler.txt` doğrulanmış eski sayfa yollarını benzersiz tutar.
Bu liste, eski WordPress'in tüm URL dökümü değildir. Yeni bulunan gerçek
eski sayfalar bu listeye ve ilgili SEO/tarayıcı testine eklenmelidir. Sadece
klasör adından türetilmiş adresler, eski sayfa kanıtı olmadan eklenmez.

Bağlantı kapısı HTML'yi `parse5` ile ayrıştırır. Göreli bağlantıları, sorgu
parametrelerini, kodlanmış karakterleri ve kendi alan adına ait tam URL'leri
çözer. `segika.com` ve `www.segika.com` eski bağlantıları yerel önizlemede
aynı site yoluna eşlenir; gerçek harici alan adları bu dosya denetiminden
ayrı tutulur. `href`, `src` ve `poster` hedefleri kontrol edilir. Dizin
bulunması yeterli değildir: sayfa için `index.html` karşılığı gerekir.

Site haritası ve bağlantı testlerinin yeşil olması yalnız kayıtlı/keşfedilen
adreslerin doğrulandığını gösterir. Geçmişte bağlantısı kalmamış adresler
için Search Console 404 kayıtları, erişim kayıtları veya eski WordPress URL
dökümüyle envanter ayrıca tamamlanmalıdır.
