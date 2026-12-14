// Segika istatistikleri tek kaynaktan gelir. Kaynak: Segika yazılımının aylık verileri (Aralık 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { istatistikler, olcek, otomasyonOlcek } from '../src/data/site.ts';

const beklenen = {
  tesvikTutari: '650 milyon TL+',
  calisan: '2,4 milyon+',
  sicil: '100 bin+',
  firma: '34 bin+',
  isKazasiTespit: '5,5 bin+',
  isKazasiSicil: '40 bin+',
  raporOnay: '19 bin+',
  raporSicil: '23 bin+',
  kimlikCalisan: '13 bin+',
  kimlikIsyeri: '1,5 bin+',
};

test('on istatistik tek kaynakta ve doğru değerde', () => {
  assert.equal(istatistikler.length, 10);
  for (const [kod, deger] of Object.entries(beklenen)) {
    const i = istatistikler.find((x) => x.kod === kod);
    assert.ok(i, `${kod} yok`);
    assert.equal(i.deger, deger, kod);
    assert.ok(i.aciklama.length > 5);
    // Her açıklama işi yapanı söyler. Okur sayıyı SGK verisi sanmaz.
    assert.match(i.aciklama, /Segika/, i.kod);
  }
});

test('ölçek bandı ve otomasyon sayıları aynı kaynaktan türer', () => {
  assert.deepEqual(olcek.map((o) => o.deger), ['650 milyon TL+', '2,4 milyon+', '100 bin+', '34 bin+']);
  assert.deepEqual(otomasyonOlcek.map((o) => o.deger), ['40 bin+', '23 bin+', '19 bin+', '5,5 bin+', '1,5 bin+', '13 bin+']);
});
