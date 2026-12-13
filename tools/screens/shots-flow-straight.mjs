import { open, go, persistMask, snap, setView, setLang, nodes } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = {
  tr: { label: 'Türkçe', collapse: 'Akış kenar çubuğunu daralt', debug: /^Hata Ayıkla$/, ph: /test etmek için bir ileti/, run: /Testi çalıştır/, anyway: /yine de/i, done: /Hata Ayıkla\s*\n\s*(Tamamlandı|Başarısız)/, q: 'Hediye için çay seti önerir misin?' },
  en: { label: 'English', collapse: 'Collapse flow sidebar', debug: /^Debug$/, ph: /message to test/, run: /Run test/, anyway: /Debug anyway/, done: /Debug\s*\n\s*(Completed|Failed)/, q: 'Can you suggest a tea set as a gift?' },
};
const zoomNow = () => page.evaluate(() => +/scale\(([\d.]+)\)/.exec(document.querySelector('.react-flow__viewport').style.transform)[1]);
// Başlangıç düğümünü altındaki düğümle aynı eksene çeker (gerçek sürükleme, KAYDETMEDEN).
// Yalnızca görüntüde: başlangıç düğümünü alttaki düğümün eksenine kaydırır ve aradaki çizgiyi düzleştirir.
// (TR arayüzde "BAŞLANGIÇ" rozeti düğümü genişlettiği için çizgi eğri çıkıyor.) Her snap'ten hemen önce çağır.
async function straighten() {
  const r = await page.evaluate(() => {
    const pos = (n) => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(n.style.transform); return { x: +m[1], y: +m[2], w: n.offsetWidth, h: n.offsetHeight }; };
    const all = [...document.querySelectorAll('.react-flow__node')];
    const A = all.find(n => n.innerText.startsWith('API Request')), C = all.find(n => n.innerText.startsWith('Clock'));
    const a = pos(A), c = pos(C); const cx = c.x + c.w / 2; const d = cx - (a.x + a.w / 2);
    if (Math.abs(d) < 1.5) return 'ok ' + d.toFixed(2);
    A.style.transform = `translate(${a.x + d}px, ${a.y}px)`;
    const y1 = a.y + a.h, y2 = c.y; let hit = 0;
    document.querySelectorAll('.react-flow__edge path').forEach(p => { const m = /^M\s*([-\d.]+)[ ,]([-\d.]+)/.exec(p.getAttribute('d') || ''); if (m && Math.abs(+m[2] - y1) < 8 && Math.abs(+m[1] - (a.x + a.w / 2)) < 8) { p.setAttribute('d', `M${cx},${+m[2]} L${cx},${y2}`); hit++; } });
    return 'fixed ' + d.toFixed(2) + ' paths ' + hit;
  });
  console.log('straighten:', r);
}
for (const lang of ['en', 'tr']) {
  const T = L[lang]; const out = (n) => `out2/${lang}/${n}.png`;
  await go(page, '/'); await setLang(page, T.label); await persistMask(page, [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['Gemini Balanced', 'Balanced'], ['Gemini Smart', 'Smart'], ['Gemini Live Api', 'Live'], ['Gemini', 'Model']]);
  await go(page, '/projects/bfw7srd6qv/flow');
  await setView(page, 0.40, 1010, 820); await page.waitForTimeout(300); await straighten(); await snap(page, out('flowBuild'));
  await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(600);
  await page.getByRole('button', { name: T.debug }).click(); await page.waitForTimeout(1000);
  await page.getByPlaceholder(T.ph).fill(T.q); await page.getByRole('button', { name: T.run }).click();
  let r = 'timeout';
  for (let i = 0; i < 90; i++) { await page.waitForTimeout(700); const any = page.getByRole('button', { name: T.anyway }); if (await any.count()) { await any.first().click(); continue; } const t = await page.evaluate(() => document.body.innerText); const m = T.done.exec(t); if (m && i > 2) { r = m[1]; break; } }
  await page.waitForTimeout(1500); await setView(page, 0.36, 844, 760); await page.waitForTimeout(300); await straighten(); await snap(page, out('flowDebug')); console.log(lang, 'debug', r);
}
await go(page, '/');
await b.close();
