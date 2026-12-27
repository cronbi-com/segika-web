// Blog ve wiki içeriğinin kurallara uyduğunu ve yeterli sayıda olduğunu denetler.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { denetle } from '../scripts/icerik-denetimi.mjs';

const dosyalar = (tur) => {
  const k = path.resolve('src/icerik', tur);
  return fs.readdirSync(k).filter((f) => f.endsWith('.json')).map((f) => path.join(k, f));
};
const say = (liste) => liste.reduce((t, d) => t + JSON.parse(fs.readFileSync(d, 'utf8')).length, 0);

test('bütün blog ve wiki maddeleri içerik kurallarına uyar', () => {
  const { hatalar } = denetle([...dosyalar('blog'), ...dosyalar('wiki')]);
  assert.deepEqual(hatalar.slice(0, 5), []);
});

test('blogda en az 200, wikide en az 250 madde vardır', () => {
  assert.ok(say(dosyalar('blog')) >= 200, `blog: ${say(dosyalar('blog'))}`);
  assert.ok(say(dosyalar('wiki')) >= 250, `wiki: ${say(dosyalar('wiki'))}`);
});

test('denetim kısa, kaynaksız ve tutar içeren maddeyi reddeder', () => {
  const gecici = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR ?? '/tmp'), 'icerik-'));
  const klasor = path.join(gecici, 'blog');
  fs.mkdirSync(klasor);
  const dosya = path.join(klasor, 'isg.json');
  fs.writeFileSync(dosya, JSON.stringify([{ slug: 'deneme', baslik: 'Deneme', ozet: 'Kısa.', kitle: ['ik'], etiketler: ['a', 'b'], bolumler: [{ baslik: 'A', paragraflar: ['Ceza 5.000 TL olur.'] }, { baslik: 'B', paragraflar: ['Kısa.'] }], kaynaklar: [{ ad: 'X', url: 'https://ornek.com/' }] }]));
  const { hatalar } = denetle([dosya]);
  assert.ok(hatalar.some((h) => h.includes('en az 100')));
  assert.ok(hatalar.some((h) => h.includes('resmî olmalı')));
  assert.ok(hatalar.some((h) => h.includes('para tutarı')));
  fs.rmSync(gecici, { recursive: true });
});

test('site metinleri kaynağı olmayan “yüzlerce firma” sözünü taşımaz', () => {
  const metinler = fs.readdirSync('src', { recursive: true })
    .map((d) => path.join('src', d))
    .filter((d) => /\.(astro|json|mjs|ts|tsx)$/.test(d));
  assert.ok(metinler.length > 50);
  assert.deepEqual(metinler.filter((d) => /yüzlerce (firma|şirket|muhasebe)/i.test(fs.readFileSync(d, 'utf8'))), []);
});
