import { open, go, persistMask, snap, setView, setLang } from './lib.mjs';
// Akış editörü (vitrin): solda adım paleti, tuvalde yönlendirici ve dalları yakından. Kayıtlı düzen, toparlama yok.
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
for (const [lang, label] of [['en', 'English'], ['tr', 'Türkçe']]) {
  await go(page, '/'); await setLang(page, label);
  await persistMask(page, [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['Gemini Balanced', 'Balanced'], ['Gemini Smart', 'Smart'], ['Gemini Live Api', 'Live'], ['Gemini', 'Model']]);
  await go(page, '/projects/bfw7srd6qv/flow');
  await setView(page, 0.6, 844, 1010, 0.5, 0.5); await page.waitForTimeout(300); await snap(page, `out2/${lang}/flowBuild.png`); console.log(lang);
}
await go(page, '/'); await b.close();
