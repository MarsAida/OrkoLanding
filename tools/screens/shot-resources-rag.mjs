import { open, go, persistMask, snap, setView, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
await page.bringToFront();
const L = {
  tr: { label: 'Türkçe', steps: /^Adımlar$/, who: 'Karaca ekibi', rows: [['İade ve değişim koşulları', 'Ürünler teslimattan itibaren 14 gün içinde iade edilebilir; kullanılmamış ve ambalajı açılmamış olmalıdır.'], ['Kargo ve teslimat süreleri', 'Siparişler iki iş günü içinde kargoya verilir; büyük ürünlerde randevulu teslimat yapılır.'], ['Garanti süreleri', 'Küçük ev aletleri iki yıl, çelik tencere setleri beş yıl garantilidir.'], ['Hediye paketi', 'Sipariş notuna yazıldığında ürünler hediye paketiyle gönderilir.'], ['Mağaza çalışma saatleri', 'Mağazalar hafta içi ve cumartesi 10.00–22.00, pazar 11.00–21.00 arasında açıktır.'], ['Bakım ve temizlik önerileri', 'Porselen ürünler bulaşık makinesinde yıkanabilir; döküm ürünler elde yıkanmalıdır.'], ['Kampanya koşulları', 'Kampanyalar stoklarla sınırlıdır ve başka indirimlerle birleştirilemez.']] },
  en: { label: 'English', steps: /^Steps$/, who: 'Karaca team', rows: [['Returns and exchanges', 'Products can be returned within 14 days of delivery, unused and in unopened packaging.'], ['Shipping and delivery times', 'Orders ship within two business days; large items are delivered by appointment.'], ['Warranty periods', 'Small appliances carry a two-year warranty, steel cookware sets five years.'], ['Gift wrapping', 'Products are gift-wrapped when requested in the order note.'], ['Store opening hours', 'Stores are open 10:00–22:00 Monday to Saturday and 11:00–21:00 on Sunday.'], ['Care and cleaning', 'Porcelain is dishwasher safe; cast iron should be washed by hand.'], ['Campaign terms', 'Campaigns are limited to stock and cannot be combined with other discounts.']] },
};
for (const lang of ['en', 'tr']) {
  const T = L[lang];
  await go(page, '/'); await setLang(page, T.label);
  await persistMask(page, [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['Gemini Balanced', 'Balanced'], ['Gemini Smart', 'Smart'], ['Gemini Live Api', 'Live'], ['Gemini', 'Model'], ['Unify MCP', lang === 'tr' ? 'Sipariş MCP' : 'Orders MCP'], ['Aida MCP', lang === 'tr' ? 'Katalog MCP' : 'Catalog MCP'], ['connectly-mcp.krc.local', 'orders.example.com', 2], ['aida-mcp.krc.local', 'catalog.example.com', 2], ['krc.local', 'example.com', 2]]);
  // Kaynaklar
  await go(page, '/projects/bfw7srd6qv/flow');
  await page.getByText(T.steps).first().click(); await page.waitForTimeout(500);
  await page.getByText(/^MCP$/).first().click().catch(() => {}); await page.waitForTimeout(500);
  await page.evaluate(() => { document.querySelectorAll('*').forEach(e => { if (e.scrollTop > 0 && e.closest('.react-flow') == null) e.scrollTop = 0; }); });
  await setView(page, 0.5, 844, 1000, 0.5, 0.5); await page.waitForTimeout(400);
  console.log(lang, 'leak:', await page.evaluate(() => /krc\.local|Gemini|Unify/i.test(document.body.innerText)));
  await snap(page, `out2/${lang}/flowResources.png`);
  // Bilgi bankası
  await go(page, '/projects/bfw7srd6qv/rag'); await page.waitForTimeout(800);
  const n = await page.evaluate(({ rows, who }) => {
    const tb = document.querySelector('tbody'); const tpl = tb.querySelector('tr'); const all = [...tb.querySelectorAll('tr')];
    while (tb.children.length < rows.length) tb.appendChild(tpl.cloneNode(true));
    const leaf = (td) => { let e = td; while (e.children.length) e = [...e.children].find(c => c.textContent.trim()) || e.children[0]; return e; };
    [...tb.children].forEach((tr, i) => { const c = tr.children; const [t, body] = rows[i]; const a = leaf(c[1]); a.textContent = t; a.title = t; const bb = leaf(c[2]); bb.textContent = body; bb.title = body; leaf(c[5]).textContent = who; leaf(c[6]).textContent = who; });
    return tb.children.length;
  }, { rows: T.rows, who: T.who });
  console.log(lang, 'rows', n, 'name leak:', await page.evaluate(() => /Akbulut|deneme son/i.test(document.querySelector('main').innerText)));
  await snap(page, `out2/${lang}/flowRag.png`);
}
await go(page, '/'); await b.close();
