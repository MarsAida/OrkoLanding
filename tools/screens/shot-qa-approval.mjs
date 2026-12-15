import { open, go, persistMask, snap, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = {
  tr: { label: 'Türkçe', name: 'Trendyol Soru-Cevap', q: 'Bu tencere seti indüksiyon ocakta kullanılır mı?', prod: 'Çelik Tencere Seti, 9 Parça', a: 'Evet, set indüksiyon dahil tüm ocaklarda kullanılabilir.', basis: 'Ürün açıklamasındaki "indüksiyon uyumlu taban" bilgisine dayanılarak yanıtlandı.',
    labels: [['Review customer answer', 'Müşteri yanıtını inceleyin', 1], ['Customer question', 'Müşteri sorusu', 1], ['Customer answer', 'Yanıt taslağı', 1], ['Product', 'Ürün', 1], ['Enough information', 'Yeterli bilgi var mı', 1], ['Answer basis / review reason', 'Yanıtın dayanağı', 1], ['Sources', 'Kaynaklar', 1]],
    rows: [['Bu nevresim takımı çift kişilik mi?', 'Evet, çift kişiliktir; nevresim 200 × 220 cm ölçüsündedir.'], ['Bu tencere seti indüksiyon ocakta kullanılır mı?', 'Evet, set indüksiyon dahil tüm ocaklarda kullanılabilir.'], ['Hediye paketi yapıyor musunuz?', 'Sipariş notuna yazmanız yeterli; hediye paketiyle gönderiyoruz.'], ['Ürün bulaşık makinesinde yıkanır mı?', 'Evet, bulaşık makinesinde yıkanabilir.'], ['Kargo kaç günde gelir?', 'Siparişler iki iş günü içinde kargoya verilir.'], ['Setin içinde kaç parça var?', 'Set 12 parçadır: altı fincan ve altı tabak.'], ['Garanti süresi ne kadar?', 'Ürün iki yıl garantilidir.'], ['Rengi fotoğraftaki gibi mi?', 'Evet; ışığa göre küçük ton farkı olabilir.']] },
  en: { label: 'English', name: 'Trendyol Q&A', q: 'Does this cookware set work on an induction hob?', prod: 'Steel Cookware Set, 9 Pieces', a: 'Yes, the set works on all hobs, including induction.', basis: 'Answered from the "induction-compatible base" detail in the product description.',
    labels: [],
    rows: [['Is this duvet cover set a double?', 'Yes, it is a double; the duvet cover measures 200 × 220 cm.'], ['Does this cookware set work on an induction hob?', 'Yes, the set works on all hobs, including induction.'], ['Do you offer gift wrapping?', 'Just add a note to your order and we will gift-wrap it.'], ['Is it dishwasher safe?', 'Yes, it is dishwasher safe.'], ['How long does delivery take?', 'Orders ship within two business days.'], ['How many pieces are in the set?', 'The set has 12 pieces: six cups and six saucers.'], ['How long is the warranty?', 'The product has a two-year warranty.'], ['Is the colour the same as in the photo?', 'Yes; the shade may vary slightly with the light.']] },
};
const fillRows = (rows) => page.evaluate((rows) => { document.querySelectorAll('tbody tr').forEach((tr, i) => { const [q, a] = rows[i % rows.length]; const ps = tr.querySelectorAll('td p'); if (ps[0]) { ps[0].textContent = q; ps[0].title = q; } if (ps[1]) { ps[1].textContent = a; ps[1].title = a; ps[1].className = ps[0].className.replace('text-slate-900', 'text-slate-600'); } }); }, rows);
for (const lang of ['en', 'tr']) {
  const T = L[lang];
  await go(page, '/'); await setLang(page, T.label);
  await persistMask(page, [['Mars', 'Karaca', 1], ['trendyol template', T.name, 1], ['Battal boyu var mı', T.q, 1], ['Joena Pudra Çift Kişilik Battaniye', T.prod, 1], ['Ürün açıklamasında belirtilen 200x220', T.basis, 2], ...T.labels]);
  await go(page, '/projects/pt9jhrgzpj/plugins/inbox'); await page.waitForTimeout(1200);
  await page.locator('tbody tr').nth(1).locator('td').nth(1).click(); await page.waitForTimeout(1300);
  await fillRows(T.rows);
  await page.evaluate((a) => { const t = document.querySelector('[role=dialog] textarea'); if (t) Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(t, a); }, T.a);
  await page.waitForTimeout(300); await snap(page, `out2/${lang}/tplQa.png`); console.log(lang, 'inbox ok');
  await page.keyboard.press('Escape');
}
// Yorum özeti: çalıştır ve sonucu gör (keşif)
await go(page, '/projects/9gq77j9sfe/comment-summary/settings');
const ta = page.locator('main textarea').nth(1);
console.log('ta value:', JSON.stringify(await ta.inputValue()), 'ph:', (await ta.getAttribute('placeholder') || '').slice(0, 80));
await b.close();
