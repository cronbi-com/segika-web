// Çok büyük yazıda satıra sığmayan kelimeyi hecesinden böler. Tarayıcılar Türkçe heceleri her cihazda bilmez.
// Yalnız ortadan bölünmüş kelimeye görünmez tire (U+00AD) konur. Tarayıcı tireyi gerekince gösterir.
// CSS güvencesi temel.css dosyasındaki "sayfa" sorgusudur. Betik çalışmazsa kelime yine bölünür.
const TIRE = '\u00AD';
const SINIR_REM = 16; // temel.css dosyasındaki sorguyla aynı sayıdır

const UNLU = /[aeıioöuüâîûAEIİOÖUÜÂÎÛ]/;
const HECE_BASI = /[bcçdfgğhjklmnpqrsştvwxyz](?=[aeıioöuüâîûAEIİOÖUÜÂÎÛ])/gi;

/** Türkçe hece kuralı: ünlüden önceki ünsüz yeni heceye geçer. İki uçta en az üç harf kalır. */
const hecele = (kelime: string) => kelime.replace(HECE_BASI, (harf, yer: number) => (yer >= 3 && yer <= kelime.length - 3 && UNLU.test(kelime.slice(0, yer)) ? TIRE + harf : harf));

const bol = () => {
  const kok = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const kap = document.querySelector<HTMLElement>('main .kap');
  if (!kap || kap.clientWidth > SINIR_REM * kok + 2 * parseFloat(getComputedStyle(kap).paddingLeft)) return;
  const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const aralik = document.createRange();
  const isler: [Text, string][] = [];
  for (let d = gezgin.nextNode() as Text | null; d; d = gezgin.nextNode() as Text | null) {
    if (!d.data.trim() || d.parentElement!.closest('script, style, table, code, [role="status"], [role="alert"]')) continue;
    let yeni = '', son = 0;
    for (const { 0: kelime, index } of d.data.matchAll(/\p{L}{5,}[.,:?!]?/gu)) {
      aralik.setStart(d, index);
      aralik.setEnd(d, index + kelime.length);
      const satirlar = new Set([...aralik.getClientRects()].filter((k) => k.width > 1).map((k) => Math.round(k.top)));
      if (satirlar.size < 2) continue;
      yeni += d.data.slice(son, index) + hecele(kelime);
      son = index + kelime.length;
    }
    if (son) isler.push([d, yeni + d.data.slice(son)]);
  }
  for (const [d, metin] of isler) d.data = metin;
};
document.fonts.ready.then(bol);
