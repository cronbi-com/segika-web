// E-posta şablonu: boş alanlar şablonu ve cümleyi bozmaz. Çıktı posta programlarına uygundur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { selam, aliciSatirlari, firmaCumlesi, randevuMetni, guvenliBaglanti, kacis, epostaHtml, epostaBelge, epostaMetin, epostaEml } from '../src/lib/eposta-sablonu.ts';
import { kitleler, kartlar, urunTanitimlari, varsayilanGirdi, EN_COK_KART, talepTesekkuru } from '../src/data/mailing.ts';
import { istatistikler, sosyal, olcekKaynagi } from '../src/data/site.ts';

const dolu = { ad: 'Ayşe', soyad: 'Yılmaz', unvan: 'İK Müdürü', firma: 'Örnek A.Ş.' };
const girdi = (ek = {}) => ({ ...varsayilanGirdi('mali-musavir'), ...ek });

test('selam satırı dört durumda da düzgün okunur', () => {
  assert.equal(selam({ ad: 'Ayşe', soyad: 'Yılmaz' }), 'Sayın Ayşe Yılmaz,');
  assert.equal(selam({ ad: 'Ayşe', soyad: '' }), 'Merhaba Ayşe,');
  assert.equal(selam({ ad: '', soyad: 'Yılmaz' }), 'Sayın Yılmaz,');
  assert.equal(selam({ ad: '  ', soyad: '' }), 'Merhaba,');
});

test('alıcı satırları boş alanı atlar', () => {
  assert.deepEqual(aliciSatirlari(dolu), ['Ayşe Yılmaz', 'İK Müdürü, Örnek A.Ş.']);
  assert.deepEqual(aliciSatirlari({ ...dolu, unvan: '' }), ['Ayşe Yılmaz', 'Örnek A.Ş.']);
  assert.deepEqual(aliciSatirlari({ ...dolu, firma: '' }), ['Ayşe Yılmaz', 'İK Müdürü']);
  // Yalnız ad varsa satır gerekmez. Ad zaten selamda geçer.
  assert.deepEqual(aliciSatirlari({ ...dolu, unvan: '', firma: '' }), []);
  assert.deepEqual(aliciSatirlari({ ad: '', soyad: '', unvan: '', firma: 'Örnek A.Ş.' }), ['Örnek A.Ş.']);
});

test('firma cümlesi firma adına ek getirmez', () => {
  assert.equal(firmaCumlesi('Örnek A.Ş.'), 'Bu notu Örnek A.Ş. için hazırladık.');
  assert.equal(firmaCumlesi('  '), 'Bu notu sizin için hazırladık.');
});

test('16 boş-dolu birleşimin hiçbiri bozuk metin üretmez', () => {
  const alanlar = ['ad', 'soyad', 'unvan', 'firma'];
  for (let m = 0; m < 16; m++) {
    const alici = Object.fromEntries(alanlar.map((a, i) => [a, m & (1 << i) ? dolu[a] : '']));
    const g = girdi({ alici });
    // Logonun base64 yazısı rastgele harflerdir. İçinde “NaN” geçebilir, bu yüzden aranmaz.
    for (const cikti of [epostaHtml(g).replace(/base64,[^"]+/, ''), epostaMetin(g)]) {
      const ad = `birleşim ${m}`;
      assert.doesNotMatch(cikti, /undefined|null|NaN|\{[a-z]+\}/, ad);
      assert.doesNotMatch(cikti, / ,|,,|, ,|Sayın ,|Merhaba ,|\(\)|  için/, ad);
      assert.doesNotMatch(cikti, /<td[^>]*>\s*<\/td>|<p[^>]*>\s*<\/p>/, ad);
    }
    assert.ok(epostaMetin(g).startsWith(aliciSatirlari(alici).concat('', selam(alici)).join('\n').trimStart()), `selam ${m}`);
  }
});

test('randevu yalnız geçerli tarih varsa görünür', () => {
  assert.equal(randevuMetni(null), '');
  assert.equal(randevuMetni({ tarih: '', saat: '14:30', tur: 'Telefon görüşmesi' }), '');
  assert.equal(randevuMetni({ tarih: '2026-02-31', saat: '', tur: '' }), '');
  assert.equal(randevuMetni({ tarih: '2026-12-18', saat: '14:30', tur: '' }), '18 Aralık 2026 Cuma günü, saat 14:30');
  assert.equal(randevuMetni({ tarih: '2026-12-18', saat: '', tur: '' }), '18 Aralık 2026 Cuma günü');
  assert.equal(randevuMetni({ tarih: '2026-12-18', saat: '25:99', tur: '' }), '18 Aralık 2026 Cuma günü');

  const yok = epostaHtml(girdi({ randevu: null }));
  assert.doesNotMatch(yok, /data-bolum="randevu"/);
  assert.doesNotMatch(epostaMetin(girdi({ randevu: null })), /Görüşme/);
  const var_ = girdi({ randevu: { tarih: '2026-12-18', saat: '14:30', tur: 'Çevrim içi görüşme', baglanti: 'https://meet.example.com/abc' } });
  assert.match(epostaHtml(var_), /data-bolum="randevu"/);
  assert.match(epostaHtml(var_), /18 Aralık 2026 Cuma günü, saat 14:30/);
  assert.match(epostaHtml(var_), /href="https:\/\/meet\.example\.com\/abc"/);
  assert.match(epostaMetin(var_), /Çevrim içi görüşme/);
});

test('bağlantı yalnız https olabilir', () => {
  assert.equal(guvenliBaglanti('https://meet.example.com/a?b=1'), 'https://meet.example.com/a?b=1');
  for (const kotu of ['javascript:alert(1)', 'http://example.com', 'data:text/html,x', ' ', 'meet.example.com', 'https://']) assert.equal(guvenliBaglanti(kotu), '', kotu);
  const g = girdi({ randevu: { tarih: '2026-12-18', saat: '', tur: '', baglanti: 'javascript:alert(1)' } });
  assert.doesNotMatch(epostaHtml(g), /javascript:/);
});

test('kullanıcı metni HTML olarak çalışmaz', () => {
  assert.equal(kacis(`<b>"a"&'b'</b>`), '&lt;b&gt;&quot;a&quot;&amp;&#39;b&#39;&lt;/b&gt;');
  const kotu = '<img src=x onerror=alert(1)><script>alert(2)</script>';
  const g = girdi({
    alici: { ad: kotu, soyad: kotu, unvan: kotu, firma: kotu },
    konu: kotu, giris: kotu, kapanis: kotu,
    gonderen: { ad: kotu, unvan: kotu, telefon: kotu },
    randevu: { tarih: '2026-12-18', saat: '14:30', tur: kotu, baglanti: `https://a.example/"><script>` },
  });
  const html = epostaHtml(g);
  assert.doesNotMatch(html, /<script|<img src=x|<img[^>]*onerror/);
  assert.equal((html.match(/<img/g) ?? []).length, 1, 'yalnız logo görseli vardır');
  assert.match(html, /&lt;script&gt;/);
});

test('kartlar 0 ile 3 arasında çalışır, fazlası kesilir', () => {
  for (let n = 0; n <= 5; n++) {
    const html = epostaHtml(girdi({ kartlar: kartlar.slice(0, n).map((k) => k.kod) }));
    assert.equal((html.match(/data-bolum="kart"/g) ?? []).length, Math.min(n, EN_COK_KART), `${n} kart`);
  }
  assert.doesNotMatch(epostaHtml(girdi({ kartlar: [], urunler: [] })), /data-bolum="(kart|urun)"/);
  assert.doesNotMatch(epostaHtml(girdi({ kartlar: ['yok-boyle-kart'] })), /data-bolum="kart"/);
});

test('sayı kullanan kart kaynak notunu getirir, sayısız e-postada not yok', () => {
  const sayili = kartlar.find((k) => k.sayi);
  const sayisiz = kartlar.find((k) => !k.sayi);
  assert.ok(epostaHtml(girdi({ kartlar: [sayili.kod] })).includes(kacis(olcekKaynagi)));
  assert.ok(epostaMetin(girdi({ kartlar: [sayili.kod] })).includes(olcekKaynagi));
  assert.ok(!epostaHtml(girdi({ kartlar: [sayisiz.kod] })).includes(kacis(olcekKaynagi)));
});

test('kart sayıları yalnız site verisinden gelir', () => {
  const degerler = new Set(istatistikler.map((i) => i.deger));
  for (const k of kartlar) if (k.sayi) assert.ok(degerler.has(k.sayi), k.kod);
  for (const k of Object.values(kitleler)) {
    assert.ok(k.kartlar.length <= EN_COK_KART);
    for (const kod of k.kartlar) assert.ok(kartlar.some((x) => x.kod === kod), kod);
    for (const kod of k.urunler) assert.ok(urunTanitimlari.some((x) => x.kod === kod), kod);
  }
  assert.deepEqual(Object.keys(kitleler), ['mali-musavir', 'ik-yonetici', 'ik-calisan', 'muhasebe-muduru']);
});

test('hazır metinlerde yasak söz yok', () => {
  const hepsi = JSON.stringify({ kitleler, kartlar, urunTanitimlari });
  assert.doesNotMatch(hepsi, /otel|hotel|komisyon|kazanç|garanti/i);
  for (const kod of Object.keys(kitleler)) assert.doesNotMatch(epostaHtml(varsayilanGirdi(kod)) + epostaMetin(varsayilanGirdi(kod)), /otel|hotel|komisyon/i, kod);
});

test('HTML posta programlarına uygundur', () => {
  const g = girdi({ alici: dolu, kartlar: kartlar.slice(0, 3).map((k) => k.kod), urunler: urunTanitimlari.map((u) => u.kod), randevu: { tarih: '2026-12-18', saat: '14:30', tur: 'Telefon görüşmesi', baglanti: '' } });
  const html = epostaHtml(g);
  assert.doesNotMatch(html, /<style|<script|<link|<iframe|<form|<svg|class=|<div/i);
  // Tek tablo vardır. İç içe tablo posta editöründe sağa kayıp taşıyordu.
  assert.equal(html.match(/<table/g).length, 1);
  assert.match(html, /^<table[^>]*width="600"[^>]*style="width:100%;max-width:600px;/);
  for (const tablo of html.match(/<table[^>]*>/g)) assert.match(tablo, /role="presentation"/, tablo);
  // Bütün bağlantılar mutlak ve güvenlidir.
  for (const a of html.match(/<a [^>]*>/g)) assert.match(a, /href="(https:\/\/|tel:\+|mailto:)[^"]+"/, a);
  for (const s of sosyal) assert.ok(html.includes(`href="${s.href}"`), s.ad);
  assert.ok(html.includes('href="https://www.segika.com/"'));
  // Yazı tipi yedeği ve en küçük yazı boyu.
  assert.match(html, /font-family:Roboto,Arial,Helvetica,sans-serif/);
  for (const boy of html.match(/font-size:(\d+)px/g)) assert.ok(Number(boy.match(/\d+/)[0]) >= 16, boy);
  assert.ok(Buffer.byteLength(epostaBelge(g)) < 100 * 1024, 'Gmail 102 KB üstünü keser.');
  assert.match(epostaBelge(g), /^<!doctype html>\s*<html lang="tr"/);
});

// Dışarıdan resim yüklenirse alıcı “resimler görünmüyor” uyarısı görür.
const YASAK = /\sbackground\s*=|url\s*\(|@import|<link|<svg|\ssrcset\s*=|<(picture|source|video|audio|iframe|object|embed)\b/i;
const logoyuDenetle = (html, adres) => {
  assert.doesNotMatch(html, YASAK);
  const resimler = html.match(/<img[^>]*>/g);
  assert.equal(resimler.length, 1);
  assert.match(resimler[0], adres);
  // Resim görünmezse yerinde marka adı yazar. Ölçü yazılmazsa Windows'taki Outlook logoyu iki kat büyük gösterir.
  assert.match(resimler[0], /\swidth="144" height="56" alt="Segika"/);
  // Marka adı logonun yanında ikinci kez yazılmaz.
  assert.match(html, /<img[^>]*><\/a><\/td>/);
};
// .eml dosyasının parçaları: tür, başlıklar ve çözülmüş içerik.
const parcalariAyir = (eml) =>
  eml
    .split(/\r\n--[^\r\n]+/)
    .filter((p) => /base64/i.test(p))
    .map((p) => {
      const [baslik, govde] = p.split('\r\n\r\n');
      return { tur: baslik.match(/Content-Type: ([^;\r\n]+)/)[1], baslik, icerik: Buffer.from(govde.replace(/\r\n/g, ''), 'base64') };
    });

test('hiçbir e-posta dışarıdan resim yüklemez, logo dosyada ek parçadır', () => {
  const hepsi = { alici: dolu, kartlar: kartlar.slice(0, 3).map((k) => k.kod), urunler: urunTanitimlari.map((u) => u.kod), randevu: { tarih: '2026-12-18', saat: '14:30', tur: 'Telefon görüşmesi', baglanti: 'https://meet.example.com/abc' } };
  const girdiler = Object.keys(kitleler).flatMap((kod) => [varsayilanGirdi(kod), { ...varsayilanGirdi(kod), ...hepsi }]);
  for (const g of girdiler) {
    // Kopyalanan HTML. Pano ek parça taşıyamaz. Resim burada HTML'in içindedir, SOGo gönderirken onu ek parçaya çevirir.
    logoyuDenetle(epostaHtml(g), /\ssrc="data:image\/png;base64,[A-Za-z0-9+/=]+"/);

    // İndirilen dosya bir e-postadır. HTML'in içine yazılan resmi Outlook engeller ve uyarı verir.
    const parcalar = parcalariAyir(epostaEml(g));
    assert.deepEqual(parcalar.map((p) => p.tur), ['text/plain', 'text/html', 'image/png']);
    const html = parcalar[1].icerik.toString();
    assert.doesNotMatch(html, /data:image/);
    logoyuDenetle(html, /\ssrc="cid:[^"]+"/);
    const { baslik, icerik: veri } = parcalar[2];
    assert.equal(baslik.match(/Content-ID: <([^>]+)>/)[1], html.match(/src="cid:([^"]+)"/)[1]);
    assert.match(baslik, /Content-Disposition: inline/);
    assert.equal(veri.subarray(1, 4).toString(), 'PNG');
    assert.ok(veri.length < 40_000);
    // Resim iki kat büyüktür: 280x80.
    assert.deepEqual([veri.readUInt32BE(16), veri.readUInt32BE(20)], [288, 112]);
  }
});

test('düz metin sürümü aynı bilgiyi taşır', () => {
  const g = girdi({ alici: dolu, gonderen: { ad: 'Mehmet Demir', unvan: 'Satış Uzmanı', telefon: '0555 000 00 00' } });
  const metin = epostaMetin(g);
  assert.doesNotMatch(metin, /<[a-z/]|&[a-z]+;/);
  assert.match(metin, /^Ayşe Yılmaz\nİK Müdürü, Örnek A\.Ş\.\n\nSayın Ayşe Yılmaz,\n/);
  assert.ok(metin.includes('Bu notu Örnek A.Ş. için hazırladık.'));
  assert.ok(metin.includes('Mehmet Demir\nSatış Uzmanı\n0555 000 00 00'));
  assert.ok(metin.includes('https://www.segika.com/'));
  assert.doesNotMatch(metin, /\n{4,}/);
});

test('gönderen boşsa imza yalnız Segika olur', () => {
  const metin = epostaMetin(girdi({ gonderen: { ad: '', unvan: '', telefon: '' } }));
  assert.match(metin, /\nSegika\n/);
  assert.doesNotMatch(epostaHtml(girdi({ gonderen: { ad: '', unvan: 'Uzman', telefon: '' } })), /<br>\s*<br>\s*<br>/);
});

test('.eml taslağı iki sürümü de taşır', () => {
  const g = girdi({ alici: dolu, konu: 'Teşvik notu: şğüöçı' });
  const eml = epostaEml(g);
  assert.match(eml, /^MIME-Version: 1\.0\r\n/);
  assert.match(eml, /\r\nX-Unsent: 1\r\n/);
  assert.match(eml, /\r\nContent-Type: multipart\/alternative; boundary="([^"]+)"\r\n/);
  const konu = eml.match(/\r\nSubject: =\?UTF-8\?B\?([^?]+)\?=\r\n/);
  assert.equal(Buffer.from(konu[1], 'base64').toString(), 'Teşvik notu: şğüöçı');
  const [metin, belge] = parcalariAyir(eml).map((p) => p.icerik.toString());
  assert.equal(metin, epostaMetin(g));
  assert.equal(belge.replace(/src="[^"]+"/, ''), epostaBelge(g).replace(/src="[^"]+"/, ''));
  // Resim HTML'in ekidir. Bu yüzden ikisi aynı kabın içindedir ve resim ayrı bir ek gibi görünmez.
  assert.match(eml, /multipart\/related; type="text\/html"; boundary="[^"]+"\r\n\r\n--[^\r\n]+\r\nContent-Type: text\/html/);
  assert.match(eml, /text\/plain; charset=UTF-8[\s\S]*text\/html; charset=UTF-8/);
  for (const satir of eml.split('\r\n')) assert.ok(satir.length <= 78, 'satır 78 karakteri aşmaz');
  assert.doesNotMatch(eml, /\r\n(To|From|Bcc):/);
});

test('uzun konu birden çok parçaya bölünür ve eksiksiz çözülür', () => {
  const konu = 'Şirketinizin çalışanları için yürürlükteki bütün SGK teşviklerini tek panelde görün: çğıöşü '.repeat(2).trim();
  const eml = epostaEml(girdi({ konu }));
  const baslik = eml.match(/\r\nSubject: ((?:=\?UTF-8\?B\?[^?]+\?=(?:\r\n )?)+)\r\n/)[1];
  const parcalar = [...baslik.matchAll(/=\?UTF-8\?B\?([^?]+)\?=/g)].map((m) => Buffer.from(m[1], 'base64').toString());
  assert.ok(parcalar.length > 2);
  assert.equal(parcalar.join(''), konu);
});

test('konu satırı başlık enjeksiyonuna kapalıdır', () => {
  const eml = epostaEml(girdi({ konu: 'Merhaba\r\nBcc: kotu@example.com' }));
  assert.doesNotMatch(eml, /\r\nBcc:/);
});

test('bilgi talebi işaretliyse teşekkür cümlesi girişten önce gelir', () => {
  const ilkCumle = kitleler['mali-musavir'].giris.split('\n')[0];
  for (const uret of [epostaHtml, epostaMetin]) {
    const acik = uret(girdi({ talep: true }));
    assert.ok(acik.includes(talepTesekkuru), 'teşekkür cümlesi vardır');
    assert.ok(acik.indexOf(talepTesekkuru) < acik.indexOf(ilkCumle), 'teşekkür girişten önce gelir');
    assert.ok(!uret(girdi({ talep: false })).includes(talepTesekkuru));
    assert.ok(!uret(girdi()).includes(talepTesekkuru), 'kutu kapalı başlar');
  }
});

test('iş kazası ve deneme süresi kartları kaynaktaki bilgiyi taşır', () => {
  const kart = (kod) => kartlar.find((k) => k.kod === kod);
  assert.match(kart('is-kazasi').metin, /yetkiliye e-posta gider/);
  assert.match(kart('is-kazasi').metin, /3 iş günü/);
  assert.match(kart('ik').metin, /10 günden az/);
  // Segika iş kazasını SGK'ya kendisi bildirmez. Kesin söz yazılmaz.
  assert.doesNotMatch(JSON.stringify(kartlar), /sıfır|otomatik olarak bildirilir/i);
});

test('kapanış metni tanıtım ve fiyat teklifi önerir', () => {
  for (const k of Object.values(kitleler)) {
    assert.match(k.kapanis, /tanıtım/);
    assert.match(k.kapanis, /fiyat teklifi/);
  }
});
