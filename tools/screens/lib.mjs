// Ortak yardımcılar: açık Brave oturumuna bağlanır (CDP), 1200×750 @2x görüntü alır.
export const BASE = process.env.ORKO_BASE || 'https://karaca.orko.cloud';
import { chromium } from 'playwright-core';
export async function open() {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const page = ctx.pages().find(p => p.url().includes(new URL(BASE).host));
  await page.setViewportSize({ width: 1200, height: 750 });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 750, deviceScaleFactor: 2, mobile: false });
  page._cdp = cdp;
  return { b, page };
}
export async function go(page, path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
}
export async function nodes(page) {
  return page.evaluate(() => [...document.querySelectorAll('.react-flow__node')].map(n => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(n.style.transform); return { t: n.innerText.split('\n')[0], x: +m[1], y: +m[2], w: n.offsetWidth, h: n.offsetHeight }; }));
}
// put flow point (cx,cy) at pane fraction (fx,fy) with scale s; visual only
export async function setView(page, s, cx, cy, fx = 0.5, fy = 0.5) {
  await page.evaluate(({ s, cx, cy, fx, fy }) => { const p = document.querySelector('.react-flow'); const v = document.querySelector('.react-flow__viewport'); const r = p.getBoundingClientRect(); v.style.transform = `translate(${r.width * fx - cx * s}px, ${r.height * fy - cy * s}px) scale(${s})`; const bg = document.querySelector('.react-flow__background'); }, { s, cx, cy, fx, fy });
}
export async function mask(page, map) {
  await page.evaluate((map) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { for (const [a, b] of map) if (n.nodeValue.includes(a)) n.nodeValue = n.nodeValue.split(a).join(b); } }, map);
}

import { writeFileSync } from 'node:fs';
export async function snap(page, path) {
  await page.bringToFront().catch(() => {}); // sekme arka plandaysa ekran görüntüsü süresiz bekler
  await page._cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 750, deviceScaleFactor: 2, mobile: false });
  await page.waitForTimeout(250);
  const { data } = await page._cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(path, Buffer.from(data, 'base64'));
}

// Video: CDP screencast karelerini toplar, ffmpeg ile mp4/webm üretir. (HENÜZ DENENMEDİ.)
import { mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
export async function record(page, outBase, action, { fps = 30, maxGap = 0.9 } = {}) {
  const dir = outBase + '-frames'; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  await page._cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 750, deviceScaleFactor: 2, mobile: false });
  const frames = []; let n = 0; let paused = false; let cut = false;
  // ctl.pause()/resume(): arada kalan kareler videoya girmez (ör. onay penceresi).
  const ctl = { pause: () => { paused = true; }, resume: () => { paused = false; cut = true; } };
  const onFrame = async ({ data, metadata, sessionId }) => {
    if (!paused) { const f = `${dir}/${String(n++).padStart(5, '0')}.jpg`; writeFileSync(f, Buffer.from(data, 'base64')); frames.push({ f, t: metadata.timestamp, cut }); cut = false; }
    await page._cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  };
  page._cdp.on('Page.screencastFrame', onFrame);
  await page._cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 });
  await action(ctl);
  await page._cdp.send('Page.stopScreencast'); page._cdp.off('Page.screencastFrame', onFrame);
  // Kareler yalnızca ekran değişince gelir; bekleme süreleri maxGap ile kısaltılır.
  const base = (f) => f.split('/').pop();
  const dur = (i) => { const nx = frames[i + 1]; if (!nx) return 1.5; if (nx.cut) return 0.25; return Math.min(maxGap, Math.max(0.016, nx.t - frames[i].t)); };
  const list = frames.map((x, i) => `file '${base(x.f)}'\nduration ${dur(i).toFixed(3)}`).join('\n');
  writeFileSync(dir + '/list.txt', list + `\nfile '${base(frames.at(-1).f)}'\n`);
  const vf = `fps=${fps},scale=1920:1200:flags=lanczos`;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', dir + '/list.txt', '-vf', vf, '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', outBase + '.mp4']);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', outBase + '.mp4', '-c:v', 'libvpx-vp9', '-crf', '32', '-b:v', '0', outBase + '.webm']);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', frames.at(-1).f, outBase + '.png']); // kapak karesi; webp kodlayıcı bu ffmpeg'de yok
}

// Kalıcı maske: metin eşlemelerini ve gizlenecek öğeleri her yeniden çizimde uygular (video için şart).
// pairs: [eski, yeni, kip]; kip 1 = düğüm tam eşleşirse, 2 = içeriyorsa tüm düğümü değiştir (uzun metinler), boş = alt dizgi; kredi bakiyesi ($…) üst çubukta otomatik gizlenir.
export async function persistMask(page, pairs) {
  const fn = (pairs) => {
    window.__maskPairs = pairs;
    if (window.__maskOn) return; window.__maskOn = true;
    const apply = () => {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const v = n.nodeValue; const t = v.trim(); if (!t) continue;
        if (/^\$[\d.,]+$/.test(t) && n.parentElement?.closest('header')) { const el = n.parentElement.closest('a,button') || n.parentElement; if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; continue; }
        for (const [k, r, eq] of window.__maskPairs) { if (eq === 1 ? t === k : v.includes(k)) { const nv = eq === 2 ? r : eq === 1 ? v.replace(k, r) : v.split(k).join(r); if (nv !== v) n.nodeValue = nv; break; } }
      }
    };
    const start = () => { apply(); new MutationObserver(() => apply()).observe(document.body, { childList: true, subtree: true, characterData: true }); };
    document.body ? start() : addEventListener('DOMContentLoaded', start);
  };
  await page.addInitScript(fn, pairs);
  await page.evaluate(fn, pairs);
}
export async function snapClip(page, path, clip) {
  await page.bringToFront().catch(() => {});
  await page._cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 750, deviceScaleFactor: 2, mobile: false });
  await page.waitForTimeout(250);
  const { data } = await page._cdp.send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } });
  writeFileSync(path, Buffer.from(data, 'base64'));
}

export async function setLang(page, label) {
  const um = page.getByRole('button', { name: /user menu|kullanıcı menü/i }); if (await um.count()) await um.first().click(); else await page.locator('header button').last().click();
  await page.waitForTimeout(500);
  await page.getByRole('menuitem', { name: /^(Dil|Language)/ }).click(); await page.waitForTimeout(500);
  await page.getByRole('menuitemradio', { name: label }).click(); await page.waitForTimeout(1500);
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
}
// Tuvali gerçek fare tekerleğiyle hedef yüzdeye yakınlaştırır (araç çubuğundaki % etiketini okur).
export async function zoomTo(page, pct) {
  const box = await page.locator('.react-flow').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const cur = async () => +(await page.evaluate(() => { const m = /(\d+)%/.exec(document.querySelector('.react-flow')?.parentElement?.innerText || document.body.innerText); return m ? m[1] : 0; }));
  for (let i = 0; i < 40; i++) { const c = await cur(); if (Math.abs(c - pct) <= 2) break; await page.mouse.wheel(0, c < pct ? -25 : 25); await page.waitForTimeout(120); }
  return cur();
}
