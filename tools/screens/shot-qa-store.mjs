import { writeFileSync } from 'node:fs';
import { open, go, persistMask, snap, setView, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = { tr: { label: 'Türkçe', collapse: 'Akış kenar çubuğunu daralt', store: 'Karaca Mağaza' }, en: { label: 'English', collapse: 'Collapse flow sidebar', store: 'Karaca Store' } };
const size = async (w, h) => { await page.setViewportSize({ width: w, height: h }); await page._cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: false }); await page.waitForTimeout(500); };
const straighten = () => page.evaluate(() => {
  const pos = (n) => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(n.style.transform); return { x: +m[1], y: +m[2], w: n.offsetWidth, h: n.offsetHeight }; };
  const all = [...document.querySelectorAll('.react-flow__node')]; const A = all.find(n => n.innerText.startsWith('API Request')), C = all.find(n => n.innerText.startsWith('Clock'));
  const a = pos(A), c = pos(C); const cx = c.x + c.w / 2; const d = cx - (a.x + a.w / 2); if (Math.abs(d) < 1.5) return;
  A.style.transform = `translate(${a.x + d}px, ${a.y}px)`; const y1 = a.y + a.h;
  document.querySelectorAll('.react-flow__edge path').forEach(p => { const m = /^M\s*([-\d.]+)[ ,]([-\d.]+)/.exec(p.getAttribute('d') || ''); if (m && Math.abs(+m[2] - y1) < 8 && Math.abs(+m[1] - (a.x + a.w / 2)) < 8) p.setAttribute('d', `M${cx},${+m[2]} L${cx},${c.y}`); });
});
for (const lang of ['en', 'tr']) {
  const T = L[lang];
  await size(1200, 750); await go(page, '/'); await setLang(page, T.label);
  await persistMask(page, [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['trendyol template', lang === 'tr' ? 'Trendyol Soru-Cevap' : 'Trendyol Q&A', 1]]);
  // QA: Mağaza adımı (ilk adım), satıcı bilgisi örnek değerle
  await go(page, '/projects/pt9jhrgzpj/ecommerce-qa/settings');
  await page.evaluate((store) => { const set = (el, v) => Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, v); const ins = [...document.querySelectorAll('main input')].filter(i => i.type !== 'radio' && i.type !== 'checkbox'); if (ins[0]) set(ins[0], store); if (ins[1]) set(ins[1], '123456'); }, T.store);
  await snap(page, `out2/${lang}/tplQa.png`);
  // Hero: küçük pencere, tam uygulama
  await size(960, 600); await go(page, '/projects/bfw7srd6qv/flow');
  await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(700);
  const pane = await page.locator('.react-flow').boundingBox();
  await setView(page, 0.37, 844, 46, (620 - pane.x) / pane.width, (84 - pane.y) / pane.height); await page.waitForTimeout(300); await straighten();
  const { data } = await page._cdp.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`out2/${lang}/hero.png`, Buffer.from(data, 'base64'));
  console.log(lang, 'ok', JSON.stringify(pane));
}
await size(1200, 750); await go(page, '/');
await b.close();
