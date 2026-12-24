import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cspyiOneAl, htmlGuvenlikBulgulari, gizliBilgiBulgulari } from '../scripts/guvenlik-denetimi.mjs';
import { baglantiKurali, destekAdresi } from '../src/lib/guvenlik.mjs';

const betik = 'window.guvenli=true';
const hash = createHash('sha256').update(betik).digest('base64');
const politika = `default-src 'self';base-uri 'none';object-src 'none';form-action 'self';script-src 'self' 'sha256-${hash}'`;
const meta = `<meta http-equiv="content-security-policy" content="${politika}">`;
const belge = `<html><head><meta charset="utf-8"><meta name="referrer" content="strict-origin-when-cross-origin"><script>${betik}</script>${meta}</head><body></body></html>`;

test('CSP karakter kodlamasından sonra, çalıştırılan betikten önce yerleşir', () => {
  const html = cspyiOneAl(belge);
  assert.ok(html.indexOf('charset') < html.indexOf('content-security-policy'));
  assert.ok(html.indexOf('content-security-policy') < html.indexOf('<script>'));
  assert.deepEqual(htmlGuvenlikBulgulari(html), []);
  assert.throws(() => cspyiOneAl('<html><head></head></html>'), /tek bir/);
  assert.throws(() => cspyiOneAl(belge.replace('</head>', meta + '</head>')), /tek bir/);
});

test('yeni inline betik, olay işleyicisi ve kodlanmış javascript adresi yakalanır', () => {
  const html = cspyiOneAl(belge).replace('</body>', '<script>window.kotu=true</script><a onclick="alert(1)" href="jav&#x61;script:alert(1)">Bağ</a></body>');
  const bulgular = htmlGuvenlikBulgulari(html);
  assert.ok(bulgular.includes('Özeti doğrulanmayan inline betik'));
  assert.ok(bulgular.includes('Inline olay işleyicisi'));
  assert.ok(bulgular.includes('Çalıştırılabilir bağlantı'));
  assert.ok(htmlGuvenlikBulgulari(cspyiOneAl(belge).replace("script-src 'self'", "script-src 'self' 'unsafe-inline'" )).includes('Geniş betik çalıştırma izni'));
});

test('anahtar taraması değerini döndürmeden anahtar türünü bildirir', () => {
  assert.deepEqual(gizliBilgiBulgulari(['ghp_', 'a'.repeat(40)].join('')), ['GitHub erişim anahtarı']);
  assert.deepEqual(gizliBilgiBulgulari(['AKIA', 'A'.repeat(16)].join('')), ['AWS erişim anahtarı']);
  assert.deepEqual(gizliBilgiBulgulari(['-----BEGIN', ' PRIVATE KEY-----'].join('')), ['özel anahtar']);
  assert.deepEqual(gizliBilgiBulgulari('SEGIKA_CRM_API_KEY=ortam_degiskeni'), []);
});

test('form CSP bağlantısı yalnız geçerli HTTPS veya yerel kökeni kullanır', () => {
  assert.equal(baglantiKurali(''), "connect-src 'self'");
  assert.equal(baglantiKurali('https://www.segika.com/api/segika/iletisim'), "connect-src 'self' https://www.segika.com");
  assert.equal(baglantiKurali('http://127.0.0.1:8784/api/segika/iletisim'), "connect-src 'self' http://127.0.0.1:8784");
  for (const adres of ['javascript:alert(1)', 'http://dis.example/api', 'https://kullanici:anahtar@dis.example/api', 'https://dis.example/api#parca']) {
    assert.throws(() => baglantiKurali(adres));
  }
});

test('canlı destek adresi form adresinin yanına yalnız kökeniyle eklenir', () => {
  assert.equal(baglantiKurali('https://api.segika.com/api/segika/iletisim', 'https://chat.ornek.com/raven'), "connect-src 'self' https://api.segika.com https://chat.ornek.com");
  assert.equal(baglantiKurali('', 'https://chat.ornek.com'), "connect-src 'self' https://chat.ornek.com");
  assert.equal(baglantiKurali('https://a.ornek.com/x', 'https://a.ornek.com/y'), "connect-src 'self' https://a.ornek.com");
  assert.throws(() => baglantiKurali('', 'http://chat.ornek.com'));
});

test('canlı destek adresi boşsa kulakçık kapalı kalır', () => {
  assert.equal(destekAdresi(''), '');
  assert.equal(destekAdresi(undefined), '');
  assert.equal(destekAdresi('https://chat.ornek.com/raven'), 'https://chat.ornek.com');
});
