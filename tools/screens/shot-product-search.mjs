import { open, go, persistMask, snap, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
for (const [lang, label, name] of [['en', 'English', 'Product Search'], ['tr', 'Türkçe', 'Ürün Arama']]) {
  await go(page, '/'); await setLang(page, label); await persistMask(page, [['Mars', 'Karaca', 1], ['Search Engine', name, 1]]);
  await go(page, '/projects/2d8f2cxjyh/product-search/settings'); await snap(page, `out2/${lang}/tplSearch.png`); console.log(lang);
}
await go(page, '/'); await b.close();
