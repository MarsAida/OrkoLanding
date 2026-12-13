import { open, go, persistMask, snap, setLang } from './lib.mjs';
// Şablon galerisi: pencerenin arkasındaki bulanık gri uygulama yerine düz açık zemin.
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
for (const [lang, label, btn] of [['en', 'English', /New Project/], ['tr', 'Türkçe', /Yeni Proje/]]) {
  await go(page, '/'); await setLang(page, label); await persistMask(page, [['Mars', 'Karaca', 1]]);
  await go(page, '/'); await page.getByRole('button', { name: btn }).first().click(); await page.waitForTimeout(1500);
  const info = await page.evaluate(() => {
    const dlg = document.querySelector('[role=dialog]'); if (!dlg) return 'no dialog';
    // dialog dışındaki her şeyi gizle, arka planı düz yap
    let n = 0; document.querySelectorAll('body *').forEach(el => { const cs = getComputedStyle(el); if (cs.position === 'fixed' && !el.contains(dlg) && !dlg.contains(el) && el !== dlg) { el.style.background = '#F1F5F4'; el.style.backdropFilter = 'none'; n++; } });
    document.querySelectorAll('body > *').forEach(el => { if (!el.contains(dlg) && el.querySelector('header, main, nav')) el.style.visibility = 'hidden'; });
    document.body.style.background = '#F1F5F4';
    return 'overlays ' + n;
  });
  console.log(lang, info);
  await page.waitForTimeout(300); await snap(page, `out2/${lang}/tplGallery.png`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
}
await go(page, '/'); await b.close();
