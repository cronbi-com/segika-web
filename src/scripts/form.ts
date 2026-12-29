// Başvuru formunun davranışı.
// Doğrulama tarayıcıda yapılır. Hata mesajı alanın altında görünür.
// Sunucu adresi varsa veri JSON olarak gönderilir. Yoksa WhatsApp ve e-posta seçeneği çıkar.

import { formKaynaklari } from '../data/form-kaynaklari.ts';

export type FormVerisi = {
  ad: string;
  telefon: string;
  eposta: string;
  firma: string;
  calisan: string;
  ilgi: string[];
  kaynak: string;
  not?: string;
};

export const telefonGecerli = (t: string) => {
  const rakam = t.replace(/\D/g, '');
  return rakam.length >= 10 && rakam.length <= 13;
};
export const epostaGecerli = (e: string) => e === '' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

export const dogrula = (v: FormVerisi & { onay: boolean }) => {
  const hatalar: Record<string, string> = {};
  if (v.ad.trim().length < 3) hatalar.ad = 'Adınızı ve soyadınızı yazın.';
  if (!telefonGecerli(v.telefon)) hatalar.telefon = 'Telefon numaranızı alan koduyla yazın. Örneğin 0555 142 71 71.';
  if (!epostaGecerli(v.eposta.trim())) hatalar.eposta = 'E-posta adresinizi kontrol edin. Örneğin adiniz@firma.com.';
  if (!v.onay) hatalar.onay = 'Devam etmek için onay kutusunu işaretleyin.';
  return hatalar;
};

export const mesajMetni = (v: FormVerisi & { onay?: boolean }) => {
  const form = formKaynaklari.get(v.kaynak);
  return [
    form ? `Merhaba, Segika’ya iletmek istediğim talep: ${form.amac}.` : 'Merhaba, Segika hakkında bilgi almak istiyorum.',
    form && `Kaynak: ${form.yol}`,
    `Ad soyad: ${v.ad}`,
    `Telefon: ${v.telefon}`,
    v.eposta && `E-posta: ${v.eposta}`,
    v.firma && `Firma: ${v.firma}`,
    `Çalışan sayısı: ${v.calisan}`,
    v.ilgi.length ? `İlgilendiğim konu: ${v.ilgi.join(', ')}` : '',
    v.onay && 'Geri arama onayı: Evet',
    v.not && `Notlar: ${v.not}`,
  ]
    .filter(Boolean)
    .join('\n');
};

export const calisanAraliklari = ['100’e kadar', '101–500', '501–2.000', '2.000’den fazla'];
export const ilgiAdi: Record<string, string> = { tesvik: 'Teşvik hesabı', otomasyon: 'SGK otomasyonu', danismanlik: 'Danışmanlık' };

export const formuBagla = (form: HTMLFormElement) => {
  const sonuc = form.querySelector<HTMLElement>('[data-sonuc]')!;
  const adres = form.dataset.adres ?? '';
  const dugme = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  let basvuru: { icerik: string; id: string } | undefined;

  const oku = () => {
    const fd = new FormData(form);
    const not = String(fd.get('not') ?? '').trim();
    return {
      ad: String(fd.get('ad') ?? ''),
      telefon: String(fd.get('telefon') ?? ''),
      eposta: String(fd.get('eposta') ?? ''),
      firma: String(fd.get('firma') ?? ''),
      calisan: String(fd.get('calisan') ?? ''),
      ilgi: fd.getAll('ilgi').map((x) => ilgiAdi[String(x)] ?? String(x)),
      kaynak: form.dataset.kaynak ?? '',
      ...(not && { not }),
      onay: fd.get('onay') === 'on',
    };
  };

  const hatalariGoster = (hatalar: Record<string, string>) => {
    form.querySelectorAll<HTMLElement>('[data-hata-icin]').forEach((p) => {
      const ad = p.dataset.hataIcin!;
      p.textContent = hatalar[ad] ?? '';
      form.querySelector<HTMLInputElement>(`[name="${ad}"]`)?.setAttribute('aria-invalid', String(Boolean(hatalar[ad])));
    });
  };

  const yedekSecenek = (v: FormVerisi & { onay: boolean }, giris: string) => {
    const metin = mesajMetni(v);
    const wa = `${form.dataset.wa}?text=${encodeURIComponent(metin)}`;
    const posta = `mailto:${form.dataset.eposta}?subject=${encodeURIComponent(formKaynaklari.get(v.kaynak)?.amac ?? 'Segika bilgi talebi')}&body=${encodeURIComponent(metin)}`;
    sonuc.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = giris;
    const sira = document.createElement('div');
    sira.className = 'dugme-sira';
    for (const [href, ad, sinif] of [[wa, 'WhatsApp ile gönderin', 'dugme dugme--ana'], [posta, 'E-posta ile gönderin', 'dugme dugme--ikincil']]) {
      const a = document.createElement('a');
      a.href = href; a.textContent = ad; a.className = sinif;
      sira.append(a);
    }
    sonuc.append(p, sira);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (dugme.disabled) return;
    sonuc.textContent = '';
    const v = oku();
    const hatalar = dogrula(v);
    hatalariGoster(hatalar);
    const ilk = Object.keys(hatalar)[0];
    if (ilk) {
      form.querySelector<HTMLInputElement>(`[name="${ilk}"]`)?.focus();
      return;
    }
    if (!adres) {
      yedekSecenek(v, 'Başvurunuz henüz gönderilmedi. Hazır mesajı WhatsApp ya da e-postayla bize gönderin.');
      return;
    }
    dugme.disabled = true;
    sonuc.textContent = 'Başvurunuz gönderiliyor.';
    try {
      const icerik = JSON.stringify(v);
      if (basvuru?.icerik !== icerik) basvuru = { icerik, id: crypto.randomUUID() };
      const yanit = await fetch(adres, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, basvuruId: basvuru.id }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!yanit.ok) throw new Error(String(yanit.status));
      const kayit = await yanit.json();
      if (kayit?.ok !== true || kayit.basvuruId !== basvuru.id) throw new Error('Geçersiz başvuru yanıtı');
      if (JSON.stringify(oku()) === icerik) form.reset();
      basvuru = undefined;
      sonuc.textContent = `Başvurunuz bize ulaştı. Segika ekibi sizi arayacak. Başvuru kodunuz ${kayit.basvuruId}.`;
    } catch {
      yedekSecenek(v, 'Başvurunuzun ulaştığını doğrulayamadık. Yeniden deneyin ya da hazır mesajı WhatsApp veya e-postayla gönderin.');
    } finally {
      dugme.disabled = false;
    }
  });
};
