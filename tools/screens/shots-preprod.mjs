import { open, go, persistMask, snap, snapClip, setView, setLang } from './lib.mjs';
const { b, page } = await open();
page.on('dialog', async d => { await d.accept(); });
const L = {
  tr: { label: 'Türkçe', collapse: 'Akış kenar çubuğunu daralt', debug: /^Hata Ayıkla$/, ph: /test etmek için bir ileti/, run: /Testi çalıştır/, anyway: /yine de/i, done: /Hata Ayıkla\s*\n\s*(Tamamlandı|Başarısız)/, q: 'Hediye için çay seti önerir misin?', questions: /^Sorular$/, sending: /^Gönderim$/, newp: /Yeni Proje/,
    persona: 'Sen yardımsever bir mağaza asistanısın. Adın Laila. Soruları açık ve kısa yanıtla; emin olmadığın konuda müşteriyi ekibe yönlendir.',
    inputs: { 'Quality': 'Kalite', 'Value for Money': 'Fiyat-performans', 'Customer Support': 'Müşteri desteği', 'Overall Experience': 'Genel deneyim', 'Profanity': 'Küfür', 'Advertising': 'Reklam', 'Political': 'Siyasi içerik', 'Rating Consistency': 'Puan tutarlılığı' },
    mask: [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['Survey', 'Çalışan Memnuniyeti Anketi', 1], ['trendyol template', 'Trendyol Soru-Cevap', 1], ['Chatbot Deneme 100', 'Mağaza Asistanı', 1], ['Yorum analiz dene', 'Ürün Yorum Analizi', 1],
      ['Merhaba, ben Karaca', '“Merhaba, ben şirketimizin yapay zekâ destekli sesli asistanıyım. Kısa bir memnuniyet anketi yapıyoruz; yanıtlarınız gizli kalacak. Uygun musunuz?”'],
      ['Kademe: Mavi Yaka, Beyaz', 'Birim: Mağaza, Depo, Genel Merkez, Yöneticiler'], ['İlgi, İstişare', 'İletişim, Gelişim, İş yükü, Bağlılık'], ['Kademe: Mavi Yaka', 'Birim: Mağaza'], ['KADEME', 'BİRİM', 1], ['Kademe', 'Birim', 1],
      ['Mavi Yaka', 'Mağaza', 1], ['Beyaz Yaka – Giriş Seviyesi', 'Depo', 1], ['Orta Düzey Yöneticiler', 'Genel Merkez', 1], ['Üst Düzey Yöneticiler', 'Yöneticiler', 1],
      ['Öncelikle, bugün', 'Bugün kendinizi nasıl hissediyorsunuz?'], ['Bizim için önemli olan', 'Yöneticinizle iletişiminizi 1 ile 5 arasında nasıl değerlendirirsiniz?'], ['İlgi', 'İletişim', 1]] },
  en: { label: 'English', collapse: 'Collapse flow sidebar', debug: /^Debug$/, ph: /message to test/, run: /Run test/, anyway: /Debug anyway/, done: /Debug\s*\n\s*(Completed|Failed)/, q: 'Can you suggest a tea set as a gift?', questions: /^Questions$/, sending: /^Sending$/, newp: /New Project/,
    persona: null, inputs: { 'Paketleme': 'Packaging' },
    mask: [['New Flow', 'Aida Flow'], ['Mars', 'Karaca', 1], ['Survey', 'Employee Satisfaction Survey', 1], ['trendyol template', 'Trendyol Q&A', 1], ['Chatbot Deneme 100', 'Store Assistant', 1], ['Yorum analiz dene', 'Product Review Analysis', 1],
      ['Merhaba, ben Karaca', '“Hello, I’m our company’s AI voice assistant. We’re running a short satisfaction survey and your answers stay confidential. Is now a good time?”'],
      ['Kademe: Mavi Yaka, Beyaz', 'Unit: Stores, Warehouse, Head office, Managers'], ['İlgi, İstişare', 'Communication, Growth, Workload, Engagement'], ['Kademe: Mavi Yaka', 'Unit: Stores'], ['KADEME', 'UNIT', 1], ['Kademe', 'Unit', 1],
      ['Mavi Yaka', 'Stores', 1], ['Beyaz Yaka – Giriş Seviyesi', 'Warehouse', 1], ['Orta Düzey Yöneticiler', 'Head office', 1], ['Üst Düzey Yöneticiler', 'Managers', 1],
      ['Öncelikle, bugün', 'How are you feeling today?'], ['Bizim için önemli olan', 'On a scale of 1 to 5, how would you rate communication with your manager?'], ['İlgi', 'Communication', 1]] },
};
const setInputs = (map, persona) => page.evaluate(({ map, persona }) => {
  const set = (el, v) => Object.getOwnPropertyDescriptor(el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set.call(el, v);
  document.querySelectorAll('main input').forEach(i => { if (map[i.value]) set(i, map[i.value]); });
  if (persona) { const t = document.querySelector('main textarea'); if (t) set(t, persona); }
}, { map, persona });
const FLOW = '/projects/bfw7srd6qv/flow';
for (const lang of ['en', 'tr']) {
  const T = L[lang]; const out = (n) => `out2/${lang}/${n}.png`;
  await go(page, '/'); await setLang(page, T.label); await persistMask(page, T.mask);
  // 1 flowBuild (kayıtlı düzen; toparlama YOK)
  await go(page, FLOW); await setView(page, 0.435, 937, 900); await page.waitForTimeout(300); await snap(page, out('flowBuild'));
  // 2 hero: yalnızca tuval
  await page.getByRole('button', { name: T.collapse }).click(); await page.waitForTimeout(600);
  const pane = await page.locator('.react-flow').boundingBox();
  await setView(page, 0.75, 844, 904, 420 / pane.width, 110 / pane.height); await page.waitForTimeout(300);
  await snapClip(page, out('hero'), { x: pane.x, y: pane.y, width: 800, height: 500 });
  // 3 flowDebug
  await page.getByRole('button', { name: T.debug }).click(); await page.waitForTimeout(1000);
  await page.getByPlaceholder(T.ph).fill(T.q); await page.getByRole('button', { name: T.run }).click();
  let r = 'timeout';
  for (let i = 0; i < 90; i++) { await page.waitForTimeout(700); const any = page.getByRole('button', { name: T.anyway }); if (await any.count()) { await any.first().click(); continue; } const t = await page.evaluate(() => document.body.innerText); const m = T.done.exec(t); if (m && i > 2) { r = m[1]; break; } }
  await page.waitForTimeout(1500); await setView(page, 0.36, 844, 760); await page.waitForTimeout(300); await snap(page, out('flowDebug')); console.log(lang, 'debug', r);
  // 4 şablonlar
  await go(page, '/projects/q37aqhamck/agent/settings'); await page.getByText(T.questions).first().click(); await page.waitForTimeout(900); await snap(page, out('tplSurvey'));
  await go(page, '/projects/pt9jhrgzpj/ecommerce-qa/settings'); await page.getByText(T.sending).first().click(); await page.waitForTimeout(900); await snap(page, out('tplQa'));
  await go(page, '/projects/43np5whyvn/agent/settings'); await setInputs({}, T.persona); await snap(page, out('tplAgent'));
  await go(page, '/projects/qxfm9mm873/comment-analysis/settings'); await setInputs(T.inputs, null); await snap(page, out('tplAnalysis'));
  await go(page, '/'); await page.getByRole('button', { name: T.newp }).first().click(); await page.waitForTimeout(1500); await snap(page, out('tplGallery')); await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  console.log(lang, 'done');
}
await go(page, '/');
await b.close();
