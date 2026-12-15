import { open, go, persistMask, snap, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const setText = (sel, v) => page.evaluate(({ sel, v }) => { const el = document.querySelector(sel); if (el) Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(el, v); }, { sel, v });
for (const [lang, label, name, model, img] of [['en', 'English', 'Image to Image', 'Image model', null], ['tr', 'Türkçe', 'Görsel Dönüştürme', 'Görsel modeli', 'Üretim talimatı açıkça değiştirmeyi istemedikçe ana nesneyi, ürün kimliğini, oranları, malzemeleri, logoları ve önemli görsel ayrıntıları koruyun.']]) {
  await go(page, '/'); await setLang(page, label);
  await persistMask(page, [['Demolarım', 'Karaca', 1], ['İmage to image', name, 1], ['gemini-3.1-flash-image', model, 2], ['vertex', model, 2]]);
  await go(page, '/projects/j55y9q3wgk/image-to-image/settings'); if (img) await setText('main textarea', img);
  console.log(lang, await page.evaluate(() => /gemini|vertex/i.test(document.querySelector('main').innerText)));
  await snap(page, `out2/${lang}/tplImage.png`);
}
await go(page, '/'); await b.close();
