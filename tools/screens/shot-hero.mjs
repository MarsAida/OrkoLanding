import { open, go, persistMask, snapClip, setView, setLang } from './lib.mjs';
// Hero: yalnızca tuval, 608×380 CSS (2×). Sağ alt ~240×220 bölge konuşma kartının altında kalır; yönlendirici ve iki dal onun solunda/üstünde.
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = { tr: { label: 'Türkçe', collapse: 'Akış kenar çubuğunu daralt' }, en: { label: 'English', collapse: 'Collapse flow sidebar' } };
for (const lang of ['en', 'tr']) {
  const T = L[lang];
  await go(page, '/'); await setLang(page, T.label); await persistMask(page, [['Mars', 'Karaca', 1], ['New Flow', 'Aida Flow'], ['Gemini Balanced', 'Balanced'], ['Gemini Smart', 'Smart'], ['Gemini Live Api', 'Live'], ['Gemini', 'Model']]);
  await go(page, '/projects/bfw7srd6qv/flow');
  await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(700);
  const pane = await page.locator('.react-flow').boundingBox();
  await setView(page, 0.68, 844, 904, 290 / pane.width, 60 / pane.height); await page.waitForTimeout(300);
  await page.evaluate(() => { document.querySelectorAll('.react-flow__node').forEach(n => { const r = n.getBoundingClientRect(); const p = document.querySelector('.react-flow').getBoundingClientRect(); if (r.left < p.left + 8 && r.right > p.left) n.style.visibility = 'hidden'; }); });
  await snapClip(page, `out2/${lang}/hero.png`, { x: pane.x, y: pane.y, width: 608, height: 380 });
  console.log(lang, 'ok');
}
await go(page, '/');
await b.close();
