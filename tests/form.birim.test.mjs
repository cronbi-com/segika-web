import { test } from 'node:test';
import assert from 'node:assert/strict';
const { dogrula, mesajMetni, telefonGecerli } = await import('../src/scripts/form.ts');

test('eksik alanlar hata verir', () => {
  const h = dogrula({ ad: '', telefon: '12', eposta: 'yanlis', firma: '', calisan: '100’e kadar', ilgi: [], kaynak: 'x', onay: false });
  assert.deepEqual(Object.keys(h).sort(), ['ad', 'eposta', 'onay', 'telefon']);
});
test('geçerli form hata vermez', () => {
  assert.deepEqual(dogrula({ ad: 'Ayşe Yılmaz', telefon: '0555 142 71 71', eposta: '', firma: '', calisan: '100’e kadar', ilgi: [], kaynak: 'x', onay: true }), {});
});
test('telefon 10 ile 13 hane arasındadır', () => { assert.ok(telefonGecerli('+90 555 142 71 71')); assert.ok(!telefonGecerli('555 14')); });
test('mesaj metni boş alanları atlar', () => {
  const m = mesajMetni({ ad: 'A B', telefon: '05551427171', eposta: '', firma: '', calisan: '101–500', ilgi: ['Teşvik hesabı'], kaynak: 'x' });
  assert.ok(m.includes('Çalışan sayısı: 101–500'));
  assert.ok(!m.includes('E-posta'));
  assert.ok(!m.includes('Notlar:'));
});

test('iletişim formunda yazılan not hazır mesaja eklenir', () => {
  const m = mesajMetni({ ad: 'Ayşe Yılmaz', telefon: '05551427171', eposta: '', firma: '', calisan: '101–500', ilgi: [], kaynak: 'iletisim', not: 'İki sicil için teklif istiyorum.' });
  assert.ok(m.endsWith('Notlar: İki sicil için teklif istiyorum.'));
});

test('tavsiye formunun yedek mesajı başvuru amacını, kaynak sayfayı ve onayı taşır', () => {
  const m = mesajMetni({ ad: 'Ayşe Yılmaz', telefon: '05551427171', eposta: '', firma: '', calisan: '101–500', ilgi: [], kaynak: 'ortak-tavsiye', onay: true });
  assert.ok(m.includes('Arkadaşını getir başvurusu'));
  assert.ok(m.includes('Kaynak: /is-ortakligi/arkadasini-getir/'));
  assert.ok(m.includes('Geri arama onayı: Evet'));
});

test('telefon hata mesajındaki örnek, mesajın istediği biçime uyar', () => {
  const mesaj = dogrula({ ad: 'Ayşe Kaya', telefon: '12', eposta: '', firma: '', calisan: '', ilgi: [], kaynak: 'deneme', onay: true }).telefon;
  const ornek = mesaj.match(/Örneğin ([\d ]+)\./)[1];
  assert.ok(telefonGecerli(ornek));
  assert.doesNotMatch(mesaj, /10 haneyle/);
});
