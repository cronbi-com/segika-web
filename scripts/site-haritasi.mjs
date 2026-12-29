// Derlemeden sonra kanonik sayfalardan XML ve HTML site haritalarını üretir.
import fs from 'node:fs';
import path from 'node:path';

// Bu kayıtlar 4 Aralık 2026'da canlı sitemap-misc.xml, post-sitemap.xml ve
// page-sitemap.xml dosyalarının URL kayıtlarından alınmıştır.
const eski = JSON.parse(fs.readFileSync(new URL('../src/icerik/eski-site-haritasi.json', import.meta.url), 'utf8'));
const site = process.env.SITE_URL ?? 'https://cronbi-com.github.io';
const taban = (process.env.SITE_BASE ?? '/segikaraca').replace(/\/$/, '');
const dist = path.resolve(process.argv[2] ?? 'dist');
const htmlYolu = '/sitemap.html';
const htmlDosyasi = path.join(dist, htmlYolu);
const htmlSablonu = path.join(htmlDosyasi, 'index.html');
const yaz = (dosya, icerik) => fs.writeFileSync(path.join(dist, dosya), icerik);

const xmlKacis = (deger) => String(deger)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const adres = (yol) => new URL(taban + yol, site).href;

const HTML_HARITA = /(<div id="harita-bolumleri"[^>]*>)[\s\S]*?(<\/div>)/;
const TARIH = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/;
function guncellemeTarihi(html) {
  for (const ozellik of ['article:modified_time', 'og:updated_time']) {
    const tarih = html.match(new RegExp(`<meta property="${ozellik}" content="([^"]+)"`))?.[1];
    if (tarih && TARIH.test(tarih) && Number.isFinite(Date.parse(tarih))) return tarih;
  }
  for (const [, icerik] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const veri = JSON.parse(icerik);
    const yazi = [veri].flat().find((oge) => oge?.['@type'] === 'Article');
    const tarih = yazi?.dateModified ?? yazi?.datePublished;
    if (typeof tarih === 'string' && TARIH.test(tarih) && Number.isFinite(Date.parse(tarih))) return tarih;
  }
}

const kayitlar = new Map();
function ekle(yol, html) {
  const bas = html.split('</head>', 1)[0];
  if (/<meta\b[^>]*\b(?:name="(?:robots|googlebot)"[^>]*\bcontent="[^"]*\b(?:noindex|none)\b|http-equiv="refresh")/i.test(bas)) return;
  const url = adres(yol);
  const kanonik = bas.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (kanonik !== url) return;
  const baslik = bas.match(/<title>([^<]*)<\/title>/)?.[1].replace(/ \| Segika$/, '') || xmlKacis(yol);
  const lastmod = eski[yol]?.lastmod ?? guncellemeTarihi(html);
  kayitlar.set(yol, { yol, url, baslik, lastmod, changefreq: eski[yol]?.changefreq, priority: eski[yol]?.priority });
}

function gez(klasor) {
  for (const oge of fs.readdirSync(klasor, { withFileTypes: true })) {
    const dosya = path.join(klasor, oge.name);
    if (dosya === htmlDosyasi) continue;
    if (oge.isDirectory()) gez(dosya);
    else if (oge.name === 'index.html') {
      const parcalar = path.relative(dist, klasor).split(path.sep).filter(Boolean);
      const yol = parcalar.length ? `/${parcalar.join('/')}/` : '/';
      ekle(yol, fs.readFileSync(dosya, 'utf8'));
    }
  }
}
gez(dist);

// Astro'nun dizin biçimindeki şablonunu, eski .html adresinde düz dosya olarak sun.
const sablonDizinMi = fs.existsSync(htmlSablonu);
const sablon = fs.readFileSync(sablonDizinMi ? htmlSablonu : htmlDosyasi, 'utf8')
  .replaceAll(`"${adres(htmlYolu + '/')}"`, `"${adres(htmlYolu)}"`);
if (!HTML_HARITA.test(sablon)) throw new Error('HTML site haritasında bağlantı alanı bulunamadı.');
ekle(htmlYolu, sablon);

const eksik = Object.keys(eski).filter((yol) => !kayitlar.has(yol));
if (eksik.length) throw new Error(`Kanonik site haritasında eksik eski adresler: ${eksik.join(', ')}`);
const tumu = [...kayitlar.values()].sort((a, b) => a.yol.localeCompare(b.yol, 'tr'));

const XML_BASLIK = '<?xml version="1.0" encoding="UTF-8"?>';
const XML_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const XML_ALANLAR = ['lastmod', 'changefreq', 'priority'];
function xmlHarita(kayitlar) {
  const satirlar = kayitlar.map((kayit) => {
    const alanlar = XML_ALANLAR.filter((alan) => kayit[alan] !== undefined)
      .map((alan) => `<${alan}>${xmlKacis(kayit[alan])}</${alan}>`).join('');
    return `  <url><loc>${xmlKacis(kayit.url)}</loc>${alanlar}</url>`;
  });
  return `${XML_BASLIK}\n<urlset xmlns="${XML_NS}">\n${satirlar.join('\n')}\n</urlset>\n`;
}

yaz('sitemap.xml', xmlHarita(tumu));
// Önceki dizin adresi de güncel haritanın tamamına ulaşır.
yaz('sitemap_index.xml', `${XML_BASLIK}\n<sitemapindex xmlns="${XML_NS}">\n  <sitemap><loc>${xmlKacis(adres('/sitemap.xml'))}</loc></sitemap>\n</sitemapindex>\n`);

const eskiHaritalar = [
  ['sitemap-misc', 'Genel sayfalar'],
  ['page-sitemap', 'Segika sayfaları'],
  ['post-sitemap', 'Program özellikleri ve SGK yazıları'],
];
const ekHaritalar = [
  ['avada_portfolio-sitemap', '/portfolio-items/'],
  ['category-sitemap', '/kategori/'],
  ['portfolio_category-sitemap', '/portfolio_category/'],
  ['author-sitemap', '/author/'],
];
for (const [dosya, onEk] of ekHaritalar) {
  yaz(`${dosya}.xml`, xmlHarita(tumu.filter(({ yol }) => yol.startsWith(onEk))));
}

const bolumler = [
  ['segika', 'Segika ve hizmetler', ({ yol }) => !/^\/(?:blog|wiki|konu|kategori|duyurular)(?:\/|$)/.test(yol) && yol !== htmlYolu],
  ['duyurular', 'Duyurular ve arşivler', ({ yol }) => /^\/(?:konu|kategori|duyurular)(?:\/|$)/.test(yol)],
  ['blog', 'Blog', ({ yol }) => yol.startsWith('/blog/')],
  ['wiki', 'Wiki', ({ yol }) => yol.startsWith('/wiki/')],
];
const htmlListe = (kayitlar) =>
  `<ul>${kayitlar.map(({ url, baslik }) => `<li><a href="${xmlKacis(new URL(url).pathname)}">${baslik}</a></li>`).join('')}</ul>`;
const htmlBolum = (id, baslik, kayitlar) =>
  `<section id="${id}" aria-labelledby="${id}-baslik"><h2 id="${id}-baslik">${baslik}</h2>${htmlListe(kayitlar)}</section>`;
const htmlMenu = `<nav aria-label="Site haritası bölümleri">${bolumler.map(([id, baslik]) => `<a href="#${id}">${baslik}</a>`).join('')}</nav>`;
const htmlGuncelle = (icerik) => sablon.replace(HTML_HARITA, (_, bas, son) => bas + icerik + son);

for (const [dosya, baslik] of eskiHaritalar) {
  const kayitlar = tumu.filter(({ yol }) => eski[yol]?.harita === dosya);
  yaz(`${dosya}.xml`, xmlHarita(kayitlar));
  // Eski .html bağlantılarını, aynı kayıtların gezilebilir sürümü olarak koru.
  yaz(`${dosya}.html`, htmlGuncelle(htmlBolum('eski-harita', baslik, kayitlar)));
}

const html = htmlGuncelle(htmlMenu + bolumler.map(([id, baslik, alan]) => htmlBolum(id, baslik, tumu.filter(alan))).join(''));
if (sablonDizinMi) {
  fs.unlinkSync(htmlSablonu);
  fs.rmdirSync(htmlDosyasi);
}
yaz(htmlYolu, html);

// robots.txt yalnız alan adının kökünde okunur.
// /mailing/ ekibin iç aracıdır. Sayfa noindex taşır. Yapay zekâ tarayıcılarına ayrıca kapatılır.
// Arama motorları sayfadaki noindex etiketini okuyabilsin diye genel kural açık kalır.
const yzTarayicilari = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'CCBot', 'Bytespider', 'Amazonbot', 'Applebot-Extended', 'meta-externalagent', 'cohere-ai'];
const yzKurali = `${yzTarayicilari.map((ad) => `User-agent: ${ad}`).join('\n')}\nDisallow: /mailing/\n`;
if (!taban) yaz('robots.txt', `User-agent: *\nAllow: /\n\n${yzKurali}\nSitemap: ${adres('/sitemap.xml')}\n`);
console.log(`Site haritası: ${tumu.length} kanonik adres (${Object.keys(eski).length} eski adres korundu).`);
