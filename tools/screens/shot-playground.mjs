import { open, go, persistMask, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
await page.bringToFront();
await go(page, '/'); await setLang(page, 'Türkçe'); await persistMask(page, [['Mars', 'Karaca', 1]]);
await go(page, '/projects/bfw7srd6qv/playground');
await page.getByRole('button', { name: /Sohbeti Sıfırla/ }).click().catch(() => {}); await page.waitForTimeout(1500);
await page.getByPlaceholder(/İleti yazın/).first().fill('Annem için 2.000 TL civarı bir çay seti önerir misin? Kısaca yaz.'); await page.getByRole('button', { name: /^Gönder$/ }).click();
let last = 0, stable = 0;
for (let i = 0; i < 40; i++) { await page.waitForTimeout(1500); const n = await page.evaluate(() => document.querySelector('main').innerText.length + document.querySelectorAll('main img').length * 50); if (n === last && n > 250) stable++; else stable = 0; last = n; if (stable >= 4) break; }
console.log('answered', last);
await b.close();
