import { open, snap } from './lib.mjs';
const { b, page } = await open();
const lang = process.argv[2];
// "İngilizce devam edelim mi?" giriş paragrafını yalnızca görüntüde gizle; konuşmayı başa kaydır
const info = await page.evaluate(() => {
  const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { n.nodeValue = n.nodeValue.replace(' Please reply only in English and keep it short.', '').replace(' Kısaca yaz.', ''); }
  let hid = 0; document.querySelectorAll('main p, main div').forEach(e => { if (e.children.length === 0 && /Shall we continue in English|İngilizce devam edelim mi/.test(e.textContent)) { e.style.display = 'none'; hid++; } });
  const els = [...document.querySelectorAll('main *')].filter(e => e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)); const sc = els.sort((a, b) => b.clientHeight - a.clientHeight)[0]; if (sc) sc.scrollTop = 0;
  return { hid, ch: sc?.clientHeight, sh: sc?.scrollHeight };
});
console.log(JSON.stringify(info));
await page.waitForTimeout(500); await snap(page, `out2/${lang}/flowPlay.png`);
await b.close();
