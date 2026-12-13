import { open, go, persistMask, record, snap, setLang, zoomTo } from './lib.mjs';
const LANG = process.argv[2] || 'en';
const T = LANG === 'en'
  ? { collapse: 'Collapse flow sidebar', tidy: 'Tidy layout', debug: /^Debug$/, ph: /message to test/, run: /Run test/, anyway: /Debug anyway/, done: /Debug\s*\n\s*(Completed|Failed)/, okWord: 'Completed', q: 'Can you suggest a tea set as a gift?' }
  : { collapse: 'Akış kenar çubuğunu daralt', tidy: 'Düzeni toparla', debug: /^Hata Ayıkla$/, ph: /test etmek için bir ileti/, run: /Testi çalıştır/, anyway: /yine de/i, done: /Hata Ayıkla\s*\n\s*(Tamamlandı|Başarısız)/, okWord: 'Tamamlandı', q: 'Hediye için çay seti önerir misin?' };
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
await persistMask(page, [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1]]);
await go(page, '/'); await setLang(page, LANG === 'en' ? 'English' : 'Türkçe');
await go(page, '/projects/bfw7srd6qv/flow');
await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(500);
await page.getByRole('button', { name: T.tidy }).click(); await page.waitForTimeout(1500);
const runOnce = async (ctl) => {
  await page.getByRole('button', { name: T.run }).click(); await page.waitForTimeout(250); ctl?.pause();
  let r = 'timeout';
  for (let i = 0; i < 80; i++) {
    await page.waitForTimeout(700);
    const any = page.getByRole('button', { name: T.anyway }); if (await any.count()) { await any.first().click(); console.log('confirmed'); await page.waitForTimeout(400); ctl?.resume(); ctl = null; continue; }
    if (ctl && i === 3) { ctl.resume(); ctl = null; }
    const t = await page.evaluate(() => document.body.innerText); const m = T.done.exec(t); if (m && i > 2) { r = m[1]; break; }
  }
  return r;
};
// ön çalıştırma (onay adımı videoya girmesin)
await page.getByRole('button', { name: T.debug }).click(); await page.waitForTimeout(1000);
await page.getByPlaceholder(T.ph).fill(T.q);
console.log('pre-run:', await runOnce());
await go(page, '/projects/bfw7srd6qv/flow');
await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(500);
await page.getByRole('button', { name: T.tidy }).click(); await page.waitForTimeout(1500);
let res;
await record(page, `vid/${LANG}-flowDebug`, async (ctl) => {
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: T.debug }).click(); await page.waitForTimeout(1200);
  console.log('zoom', await zoomTo(page, 36)); await page.waitForTimeout(500);
  const box = page.getByPlaceholder(T.ph); await box.click(); await box.pressSequentially(T.q, { delay: 45 }); await page.waitForTimeout(500);
  res = await runOnce(ctl); await page.waitForTimeout(3000);
});
console.log('recorded run:', res);
await snap(page, `out/${LANG}/flowDebug.png`);
const t = await page.evaluate(() => document.body.innerText); console.log(t.slice(t.search(T.run)).replace(/\n+/g, ' | ').slice(0, 600));
await b.close();
