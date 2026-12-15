import { open, go, persistMask, snap, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
// 1) Yorum özeti demo projesi (preprod'da gerçek proje oluşturur)
await go(page, '/'); await setLang(page, 'Türkçe');
let sumPath = process.argv[2];
if (!sumPath) {
  await go(page, '/organizations/dgszryck4c/templates/comment-summary/setup?name=Yorum%20%C3%96zeti');
  await page.getByRole('button', { name: /Proje oluştur/ }).click();
  await page.waitForURL(/\/projects\/[a-z0-9]+\//, { timeout: 40000 });
  await page.waitForTimeout(2500); sumPath = new URL(page.url()).pathname; console.log('CREATED', sumPath);
}
const setText = (sel, v) => page.evaluate(({ sel, v }) => { const el = document.querySelector(sel); if (el) Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(el, v); }, { sel, v });
const L = {
  tr: { label: 'Türkçe', voiceStep: /^Ses$/, mask: [['Mars', 'Karaca', 1], ['Demolarım', 'Karaca', 1], ['İmage to image', 'Görsel Dönüştürme', 1], ['Yorum Özeti', 'Yorum Özeti', 1], ['openai', 'Sağlayıcı', 1], ['gpt-realtime-2.1', 'Gerçek zamanlı ses modeli', 1], ['gemini-3.1-flash-image · vertex', 'Görsel modeli', 1]],
    sum: 'Özetleri kısa, sıcak ve abartısız yazın. Şimdiki zaman ve üçüncü çoğul kişi kullanın; yorum yazanlardan "müşteriler" diye söz edin.',
    img: 'Üretim talimatı açıkça değiştirmeyi istemedikçe ana nesneyi, ürün kimliğini, oranları, malzemeleri, logoları ve önemli görsel ayrıntıları koruyun.' },
  en: { label: 'English', voiceStep: /^Voice$/, mask: [['Mars', 'Karaca', 1], ['Demolarım', 'Karaca', 1], ['İmage to image', 'Image to Image', 1], ['Yorum Özeti', 'Comment Summary', 1], ['openai', 'Provider', 1], ['gpt-realtime-2.1', 'Realtime voice model', 1], ['gemini-3.1-flash-image · vertex', 'Image model', 1]], sum: null, img: null },
};
for (const lang of ['en', 'tr']) {
  const T = L[lang];
  await go(page, '/'); await setLang(page, T.label); await persistMask(page, T.mask);
  await go(page, '/organizations/dgszryck4c/templates/voice-agent/setup?name=' + encodeURIComponent(lang === 'tr' ? 'Sesli Asistan' : 'Voice Agent'));
  await page.getByText(T.voiceStep).first().click(); await page.waitForTimeout(900); await snap(page, `out2/${lang}/tplVoice.png`);
  await go(page, sumPath); if (T.sum) await setText('main textarea', T.sum); await snap(page, `out2/${lang}/tplSummary.png`);
  await go(page, '/projects/j55y9q3wgk/image-to-image/settings'); if (T.img) await setText('main textarea', T.img); await snap(page, `out2/${lang}/tplImage.png`);
  console.log(lang, 'ok');
}
await go(page, '/'); await b.close();
