import { open, go, persistMask, snap, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = { tr: { label: 'Türkçe', ph: /İleti yazın/, send: /^Gönder$/, q: 'Annem için hediye arıyorum, 2.000 TL civarı bir çay seti önerir misin?', w: 'Mağaza Asistanı' }, en: { label: 'English', ph: /Type a message|Write a message|message/i, send: /^Send$/, q: 'I am looking for a gift for my mom. Can you suggest a tea set around 2,000 TL?', w: 'Store Assistant' } };
for (const lang of (process.argv[2] ? [process.argv[2]] : ['tr'])) {
  const T = L[lang];
  await go(page, '/'); await setLang(page, T.label);
  await persistMask(page, [['Mars', 'Karaca', 1], ['Chatbot Deneme 100', T.w, 1], ['orko_wpk_', 'orko_wpk_••••••••', 2]]);
  await go(page, '/projects/bfw7srd6qv/playground');
  const box = page.getByPlaceholder(T.ph).first(); await box.fill(T.q); await page.getByRole('button', { name: T.send }).click();
  for (let i = 0; i < 40; i++) { await page.waitForTimeout(1500); const busy = await page.evaluate(() => !!document.querySelector('[class*=animate-pulse], [class*=typing], [aria-busy=true]')); const txt = await page.evaluate(() => document.querySelector('main').innerText.length); if (i > 6 && !busy && txt > 300) break; }
  await page.waitForTimeout(2500);
  await snap(page, `out2/${lang}/flowPlay.png`);
  console.log(lang, (await page.evaluate(() => document.querySelector('main').innerText)).replace(/\n+/g, ' | ').slice(0, 700));
  await go(page, '/projects/43np5whyvn/plugins/widget'); await page.waitForTimeout(800); await snap(page, `out2/${lang}/flowWidget.png`);
}
await go(page, '/'); await b.close();
