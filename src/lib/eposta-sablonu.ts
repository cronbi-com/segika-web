// E-posta şablonu. Saf fonksiyonlar: aynı girdi her zaman aynı çıktıyı verir.
// Çıktı Outlook, Hotmail, Gmail ve Proton içindir. Bu yüzden:
// - Yerleşim tabloyla kurulur. Bütün stiller satır içidir. <style>, <script>, class ve <div> yoktur.
// - Tek tablo vardır, iç içe tablo yoktur. Genişlik akışkandır, en çok 600 px olur.
// - Her yazı en az 16 px olur.
// - Outlook'a özel gizli kod (MSO koşulu, VML) yoktur. Posta editörü yapıştırırken o kodu silebilir.
// - Dışarıdan resim yüklenmez. Logo e-postaya ek parça (CID) olarak girer.
// - Renkler burada sabit yazılır. E-postada CSS değişkeni çalışmaz. Değerler tokens.css ile aynıdır.
import { iletisim, olcekKaynagi, sosyal, uygulama } from '../data/site.ts';
import { EPOSTA_LOGOSU } from '../data/eposta-logo.ts';
import { EN_COK_KART, SITE_ADRESI, kartlar as tumKartlar, talepTesekkuru, urunTanitimlari } from '../data/mailing.ts';

export type Alici = { ad: string; soyad: string; unvan: string; firma: string };
export type Randevu = { tarih: string; saat: string; tur: string; baglanti?: string };
export type Girdi = {
  alici: Alici;
  konu: string;
  talep: boolean; // alıcı önce bilgi istediyse teşekkür cümlesi eklenir
  giris: string;
  kapanis: string;
  randevu: Randevu | null;
  kartlar: string[]; // kart kodları
  urunler: string[]; // ürün kodları
  gonderen: { ad: string; unvan: string; telefon: string };
};

export const ANA_DUGME = 'Ücretsiz deneyin';

const RENK = { zemin: '#f5f7f5', yuzey: '#ffffff', kart: '#eef3f1', nane: '#d7f2e1', murekkep: '#0f2326', soluk: '#4a5a5c', yesil: '#126a36', bag: '#0b6f6c', cizgi: '#d9e2df' };
const YAZI = 'font-family:Roboto,Arial,Helvetica,sans-serif';
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

const t = (s: string | undefined | null) => (s ?? '').replace(/\s+/g, ' ').trim();
const paragraflar = (s: string) => s.split(/\n+/).map(t).filter(Boolean);

export const kacis = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Yalnız https bağlantısı kabul edilir. Geçersiz bağlantı boş döner.
export const guvenliBaglanti = (s: string | undefined | null) => {
  try {
    const u = new URL(t(s));
    return u.protocol === 'https:' && u.hostname ? u.href : '';
  } catch {
    return '';
  }
};

export const selam = ({ ad, soyad }: Pick<Alici, 'ad' | 'soyad'>) => {
  const a = t(ad);
  const s = t(soyad);
  if (a && s) return `Sayın ${a} ${s},`;
  if (a) return `Merhaba ${a},`;
  if (s) return `Sayın ${s},`;
  return 'Merhaba,';
};

// Selamın üstündeki alıcı satırları. Unvan ve firma yoksa satır yazılmaz.
export const aliciSatirlari = (a: Alici) => {
  const ek = [t(a.unvan), t(a.firma)].filter(Boolean).join(', ');
  if (!ek) return [];
  return [[t(a.ad), t(a.soyad)].filter(Boolean).join(' '), ek].filter(Boolean);
};

// Firma adına ek gelmez. Böylece her firma adıyla cümle doğru okunur.
export const firmaCumlesi = (firma: string) => (t(firma) ? `Bu notu ${t(firma)} için hazırladık.` : 'Bu notu sizin için hazırladık.');

// Örnek: "18 Aralık 2026 Cuma günü, saat 14:30". Tarih geçersizse boş döner.
export const randevuMetni = (r: Randevu | null) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r?.tarih ?? '');
  if (!m) return '';
  const [yil, ay, gun] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(yil, ay - 1, gun));
  if (d.getUTCFullYear() !== yil || d.getUTCMonth() !== ay - 1 || d.getUTCDate() !== gun) return '';
  const tarih = `${gun} ${AYLAR[ay - 1]} ${yil} ${GUNLER[d.getUTCDay()]} günü`;
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(r!.saat ?? '') ? `${tarih}, saat ${r!.saat}` : tarih;
};

const imza = (g: Girdi['gonderen']) => [...(t(g.ad) ? [t(g.ad), t(g.unvan)] : []), t(g.telefon), 'Segika'].filter(Boolean);
const secilenKartlar = (g: Girdi) => g.kartlar.map((kod) => tumKartlar.find((k) => k.kod === kod)).filter((k) => !!k).slice(0, EN_COK_KART);
const secilenUrunler = (g: Girdi) => g.urunler.map((kod) => urunTanitimlari.find((u) => u.kod === kod)).filter((u) => !!u);
const adres = iletisim.adres.join(', ');
const siteYazi = SITE_ADRESI.replace('https://', '');

// --- HTML ---
// Tek tablo vardır. İç içe tablo yoktur: posta editörü iç tabloyu sağa kaydırıp taşırıyordu.
// Renkli kutunun yan boşluğunu hücrenin beyaz kenarlığı verir.
// Her yazı en az 16 px olur.
const satir = (ic: string, stil: string, ek = '') => `<tr><td${ek} style="${YAZI};${stil}">${ic}</td></tr>`;
const govde = `font-size:16px;line-height:26px;color:${RENK.murekkep}`;
const bag = (href: string, yazi: string, renk = RENK.bag) => `<a href="${kacis(href)}" style="color:${renk};text-decoration:underline">${yazi}</a>`;
const yanBosluk = `border-left:24px solid ${RENK.yuzey};border-right:24px solid ${RENK.yuzey}`;
// Renkli kutu: art arda gelen satırlar. Son satır alttaki beyaz boşluğu taşır.
const kutu = (satirlar: [ic: string, stil: string][], renk: string, bolum: string, alt: number) =>
  satirlar
    .map(([ic, stil], i) =>
      satir(ic, `${stil};background-color:${renk};${yanBosluk}${i === satirlar.length - 1 ? `;border-bottom:${alt}px solid ${RENK.yuzey}` : ''}`, ` bgcolor="${renk}" data-kutu="${bolum}"${i === 0 ? ` data-bolum="${bolum}"` : ''}`),
    )
    .join('');

const randevuHtml = (r: Randevu | null) => {
  const zaman = randevuMetni(r);
  if (!zaman) return '';
  const baglanti = guvenliBaglanti(r!.baglanti);
  const satirlar: [string, string][] = [
    ['Görüşme zamanı', `font-size:16px;line-height:24px;font-weight:bold;color:${RENK.yesil};padding:16px 20px 4px`],
    [kacis(zaman), `font-size:18px;line-height:26px;font-weight:bold;color:${RENK.murekkep};padding:0 20px 4px`],
  ];
  if (t(r!.tur)) satirlar.push([kacis(t(r!.tur)), `${govde};padding:0 20px 4px`]);
  if (baglanti) satirlar.push([bag(baglanti, 'Görüşme bağlantısını açın'), `${govde};padding:0 20px 4px`]);
  const son = satirlar[satirlar.length - 1];
  son[1] = son[1].replace(/padding:0 20px 4px$/, 'padding:0 20px 16px');
  return satir('&nbsp;', 'font-size:16px;line-height:8px;padding:0') + kutu(satirlar, RENK.nane, 'randevu', 16);
};

const kartHtml = (g: Girdi) =>
  secilenKartlar(g)
    .map((k) => {
      const satirlar: [string, string][] = [
        [kacis(k.baslik), `font-size:18px;line-height:26px;font-weight:bold;color:${RENK.murekkep};padding:16px 20px 4px`],
        [kacis(k.metin), `font-size:16px;line-height:25px;color:${RENK.murekkep};padding:0 20px ${k.sayiCumlesi ? '8px' : '16px'}`],
      ];
      if (k.sayiCumlesi) satirlar.push([kacis(k.sayiCumlesi), `font-size:16px;line-height:25px;font-weight:bold;color:${RENK.yesil};padding:0 20px 16px`]);
      return kutu(satirlar, RENK.kart, 'kart', 12);
    })
    .join('');

const urunHtml = (g: Girdi) => {
  const secilen = secilenUrunler(g);
  if (!secilen.length) return '';
  return (
    satir('Segika ile yapabilecekleriniz', `font-size:18px;line-height:26px;font-weight:bold;color:${RENK.murekkep};padding:16px 24px 8px`) +
    secilen
      .map((u) => satir(`${bag(u.href, `<strong>${kacis(u.ad)}</strong>`)}<br>${kacis(u.ozet)}`, `${govde};padding:0 24px 12px`, ' data-bolum="urun"'))
      .join('')
  );
};

// Düğme bir bağlantıdır. İç tablo kullanılmaz.
const dugmeHtml = () =>
  satir(
    `<a href="${uygulama.kayit}" style="display:inline-block;${YAZI};background-color:${RENK.yesil};color:#ffffff;border-radius:5px;padding:13px 26px;font-size:16px;line-height:22px;font-weight:bold;text-decoration:none">${ANA_DUGME}</a>`,
    'font-size:16px;line-height:22px;padding:12px 24px 20px',
  );

const altHtml = (g: Girdi) => {
  const kucuk = `font-size:16px;line-height:25px;color:${RENK.soluk}`;
  const sayiVar = secilenKartlar(g).some((k) => k.sayi);
  return (
    satir(bag(`${SITE_ADRESI}/`, siteYazi) + sosyal.map((s) => ` &nbsp; ${bag(s.href, s.ad)}`).join(''), `${kucuk};padding:20px 24px 8px;border-top:1px solid ${RENK.cizgi}`) +
    satir(`Segika, ${kacis(adres)}<br>${bag(iletisim.telefonHref, iletisim.telefon)} &nbsp; ${bag(`mailto:${iletisim.eposta}`, iletisim.eposta)}`, `${kucuk};padding:0 24px 8px`) +
    (sayiVar ? satir(kacis(olcekKaynagi), `${kucuk};padding:0 24px 8px`) : '') +
    satir(`Bu e-postaları almak istemiyorsanız ${bag(`mailto:${iletisim.eposta}`, 'bize yazın')}.`, `${kucuk};padding:0 24px 24px`)
  );
};

// Logo. Resim görünmezse yerinde "Segika" yazısı (alt) durur. Ekran okuyucu adı bir kez okur.
// Windows'taki Outlook CSS ölçüsüne bakmaz. width ve height yazılmazsa logoyu iki kat büyük gösterir.
const logoHtml = (resim: string) =>
  `<a href="${SITE_ADRESI}/" style="display:block;text-decoration:none">` +
  `<img src="${resim}" width="144" height="56" alt="Segika" style="display:block;border:0;${YAZI};font-size:28px;line-height:56px;font-weight:bold;color:${RENK.murekkep}"></a>`;

// E-postanın gövdesi. Posta editörüne bu parça yapıştırılır.
// Pano ek parça taşıyamaz. Bu yüzden kopyada resim HTML'in içindedir. SOGo gönderirken onu CID parçasına çevirir.
export const epostaHtml = (g: Girdi, logo = EPOSTA_LOGOSU) => {
  const ust = aliciSatirlari(g.alici);
  const ic =
    satir(
      logoHtml(logo),
      // Resmin kendi boşluğu 16 ve 12 pikseldir. Logo yine yazıyla aynı hizada başlar.
      `padding:12px 8px 4px;border-bottom:1px solid ${RENK.cizgi}`,
    ) +
    (ust.length ? satir(ust.map(kacis).join('<br>'), `font-size:16px;line-height:25px;color:${RENK.soluk};padding:20px 24px 0`) : '') +
    satir(kacis(selam(g.alici)), `${govde};font-weight:bold;padding:20px 24px 8px`) +
    [...(g.talep ? [talepTesekkuru] : []), ...paragraflar(g.giris), firmaCumlesi(g.alici.firma)].map((p) => satir(kacis(p), `${govde};padding:0 24px 12px`)).join('') +
    randevuHtml(g.randevu) +
    kartHtml(g) +
    urunHtml(g) +
    dugmeHtml() +
    paragraflar(g.kapanis).map((p) => satir(kacis(p), `${govde};padding:0 24px 12px`)).join('') +
    satir(imza(g.gonderen).map(kacis).join('<br>'), `${govde};padding:4px 24px 24px`) +
    altHtml(g);
  // Tablo ekranı doldurur, en çok 600 px genişler. Eski Outlook width niteliğini okur.
  return `<table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0" bgcolor="${RENK.yuzey}" style="width:100%;max-width:600px;margin:0 auto;border-collapse:separate;border-spacing:0;background-color:${RENK.yuzey}">${ic}</table>`;
};

// Tam belge. .eml taslağı ve indirilen dosya bu sürümü kullanır.
export const epostaBelge = (g: Girdi, logo?: string) =>
  `<!doctype html>\n<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${kacis(t(g.konu))}</title></head><body style="margin:0;padding:0;background-color:${RENK.zemin}">${epostaHtml(g, logo)}</body></html>`;

// --- Düz metin ---
export const epostaMetin = (g: Girdi) => {
  const zaman = randevuMetni(g.randevu);
  const baglanti = guvenliBaglanti(g.randevu?.baglanti);
  const sayiVar = secilenKartlar(g).some((k) => k.sayi);
  const urunlerMetni = secilenUrunler(g).map((u) => `${u.ad}\n${u.ozet}\n${u.href}`);
  const bloklar = [
    aliciSatirlari(g.alici).join('\n'),
    selam(g.alici),
    g.talep ? talepTesekkuru : '',
    ...paragraflar(g.giris),
    firmaCumlesi(g.alici.firma),
    zaman ? ['Görüşme zamanı', zaman, t(g.randevu!.tur), baglanti].filter(Boolean).join('\n') : '',
    ...secilenKartlar(g).map((k) => [k.baslik, k.metin, k.sayiCumlesi].filter(Boolean).join('\n')),
    ...(urunlerMetni.length ? ['Segika ile yapabilecekleriniz', ...urunlerMetni] : []),
    `${ANA_DUGME}\n${uygulama.kayit}`,
    ...paragraflar(g.kapanis),
    imza(g.gonderen).join('\n'),
    ['--', `${SITE_ADRESI}/`, ...sosyal.map((s) => `${s.ad}: ${s.href}`), `Segika, ${adres}`, iletisim.telefon, iletisim.eposta].join('\n'),
    sayiVar ? olcekKaynagi : '',
    `Bu e-postaları almak istemiyorsanız bize yazın: ${iletisim.eposta}`,
  ];
  return `${bloklar.filter(Boolean).join('\n\n')}\n`;
};

// --- .eml taslağı ---
const base64 = (s: string) => {
  let ikili = '';
  for (const b of new TextEncoder().encode(s)) ikili += String.fromCharCode(b);
  return btoa(ikili);
};
const sar = (s: string) => s.match(/.{1,76}/g)?.join('\r\n') ?? '';
// Konu RFC 2047 ile kodlanır. Uzun konu birden çok parçaya bölünür.
const konuBasligi = (konu: string) => {
  const parcalar: string[] = [];
  let parca = '';
  const kodlayici = new TextEncoder();
  for (const harf of t(konu.replace(/[\u0000-\u001f\u007f]/g, ' ')) || 'Segika') {
    if (kodlayici.encode(parca + harf).length > 39) {
      parcalar.push(parca);
      parca = '';
    }
    parca += harf;
  }
  parcalar.push(parca);
  return parcalar.map((p) => `=?UTF-8?B?${base64(p)}?=`).join('\r\n ');
};

// Outlook ve Thunderbird bu dosyayı gönderilmemiş taslak olarak açar (X-Unsent).
// Alıcı ve gönderen adresi dosyaya yazılmaz. Gönderen kişi adresi posta programında yazar.
// Logo HTML'in ekidir (multipart/related). HTML'in içine yazılan resmi Outlook engeller ve uyarı verir.
const LOGO_CID = 'segika-logo';
export const epostaEml = (g: Girdi) => {
  const sinir = '=_segika_eposta_sinir';
  const icSinir = '=_segika_govde';
  const parca = (sinirAdi: string, basliklar: string[], icerik: string) =>
    `--${sinirAdi}\r\n${[...basliklar, 'Content-Transfer-Encoding: base64'].join('\r\n')}\r\n\r\n${sar(icerik)}\r\n`;
  return (
    `MIME-Version: 1.0\r\nX-Unsent: 1\r\nSubject: ${konuBasligi(g.konu)}\r\nContent-Type: multipart/alternative; boundary="${sinir}"\r\n\r\n` +
    parca(sinir, ['Content-Type: text/plain; charset=UTF-8'], base64(epostaMetin(g))) +
    `--${sinir}\r\nContent-Type: multipart/related; type="text/html"; boundary="${icSinir}"\r\n\r\n` +
    parca(icSinir, ['Content-Type: text/html; charset=UTF-8'], base64(epostaBelge(g, `cid:${LOGO_CID}`))) +
    parca(icSinir, ['Content-Type: image/png; name="segika.png"', 'Content-Disposition: inline; filename="segika.png"', `Content-ID: <${LOGO_CID}>`], EPOSTA_LOGOSU.split(',')[1]) +
    `--${icSinir}--\r\n--${sinir}--\r\n`
  );
};
