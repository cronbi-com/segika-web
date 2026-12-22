// Kazanç planı: seviye, oran ve dönem hesabı. Kaynak değerler 19ekim kazanç planındaki Segika kurallarıdır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { katkilar, seviyeBul, hesapla, paketFiyati, tl, yuzde } from '../src/data/kazanc-plani.ts';

test('seviye aylık ciro eşiğinde açılır', () => {
  assert.equal(seviyeBul('kapatir', 29_999), 0);
  assert.equal(seviyeBul('kapatir', 30_000), 1);
  assert.equal(seviyeBul('kapatir', 70_000), 2);
  assert.equal(seviyeBul('kapatir', 119_999), 2);
  assert.equal(seviyeBul('kapatir', 120_000), 3);
  assert.equal(seviyeBul('tanistir', 100_000), 3);
});

test('ulaşılan seviyenin oranı cironun tamamına uygulanır', () => {
  // Kaynaktaki örnek: satışı kapatan 1.000.000 TL ciroda K3 seviyesindedir ve 300.000 TL alır.
  const h = hesapla('kapatir', 1_000_000);
  assert.equal(h.seviye, 3);
  assert.equal(h.oran, 0.3);
  assert.equal(h.aylik, 300_000);
  assert.equal(h.sonrakiEsik, null);
});

test('on müşteri ve en kapsamlı paket K1 seviyesindedir', () => {
  const ciro = 10 * paketFiyati('tesvikOtomasyon');
  assert.equal(ciro, 68_500);
  const h = hesapla('kapatir', ciro);
  assert.equal(h.seviye, 1);
  assert.equal(h.aylik, 13_700);
  assert.equal(h.kalan, 1_500);
  assert.deepEqual(h.donemler.map((d) => d.tutar), [164_400, 82_200, 57_540, 41_100]);
});

test('K1 kotası tamamlanmazsa 13. aydan sonra pay yoktur', () => {
  const h = hesapla('kapatir', 20_000);
  assert.equal(h.kotaTamam, false);
  assert.equal(h.aylik, 3_000);
  assert.deepEqual(h.donemler.slice(1).map((d) => d.tutar), [0, 0, 0]);
});

test('yalnız tanıştıran K1 altında pay almaz', () => {
  assert.equal(hesapla('tanistir', 29_000).aylik, 0);
  assert.equal(hesapla('tanistir', 30_000).aylik, 2_100);
  assert.deepEqual(katkilar.tanistir.sonraki.map((s) => s.oran), [0.05, 0.025]);
});

test('para ve yüzde Türkçe biçimde yazılır', () => {
  assert.equal(tl(13_700), '13.700 TL');
  assert.equal(yuzde(0.025), '%2,5');
  assert.equal(yuzde(0.3), '%30');
});
