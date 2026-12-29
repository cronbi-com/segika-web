// Arama metinleri: uzunluk sınırı ve Segika sayılarının tek kaynakla uyumu.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { istatistikler } from '../src/data/site.ts';

const seo = JSON.parse(fs.readFileSync(new URL('../src/icerik/gecis-seo.json', import.meta.url), 'utf8'));
const sayfalar = Object.entries(seo);

test('arama başlıkları ve açıklamaları sınırın içinde ve tektir', () => {
  for (const [yol, { title, description }] of sayfalar) {
    assert.ok(title.length <= 60, `${yol}: başlık ${title.length} karakter`);
    assert.ok(description.length <= 155, `${yol}: açıklama ${description.length} karakter`);
    assert.match(description, /\.$/, `${yol}: açıklama nokta ile bitmeli`);
  }
  for (const [yol, { title, ogTitle }] of sayfalar) {
    if (ogTitle) assert.equal(ogTitle, title, `${yol}: paylaşım kartı başlığı eski kalmış`);
  }
  for (const alan of ['title', 'description']) {
    assert.equal(new Set(sayfalar.map(([, s]) => s[alan])).size, sayfalar.length, `${alan} tekrar ediyor`);
  }
});

test('açıklamalardaki Segika sayıları site.ts ile aynıdır', () => {
  const izinli = new Set(istatistikler.map(({ deger }) => deger.match(/[\d,]+ (?:bin|milyon)/)[0]));
  for (const [yol, { title, description }] of sayfalar) {
    for (const sayi of `${title} ${description}`.toLocaleLowerCase('tr-TR').match(/[\d,]+ (?:bin|milyon)/g) ?? []) {
      assert.ok(izinli.has(sayi), `${yol}: “${sayi}” site.ts içinde yok`);
    }
  }
});
