// Tanıtım videosu: promo.html'i kare kare işler (30 fps), ffmpeg ile mp4 üretir.
// Brave'i sRGB renk profiliyle başsız açar (renkler marka değerleriyle birebir çıksın diye).
import { chromium } from 'playwright-core';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
const lang = process.argv[2] || 'tr', out = process.argv[3] || path.join(here, `orko-promo-${lang}.mp4`), only = process.argv[4];
// TEMPLATE=agent|qa verilirse template.html (şablon videosu), yoksa promo.html (platform videosu) işlenir.
const tpl = process.env.TEMPLATE, pageFile = tpl ? 'template.html' : 'promo.html', query = `?lang=${lang}` + (tpl ? `&id=${tpl}` : '');
const FPS = 30, PORT = 9333, tmp = path.join(process.env.TMPDIR || '/tmp', `orko-promo-${tpl || 'main'}-${lang}`);
rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
const brave = spawn('/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', ['--headless=new', `--remote-debugging-port=${PORT}`, '--force-color-profile=srgb', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${tmp}/profile`, 'about:blank'], { stdio: 'ignore' });
let b; for (let i = 0; i < 40; i++) { try { b = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`); break; } catch { await new Promise(r => setTimeout(r, 300)); } }
try {
  const page = await b.contexts()[0].newPage(); await page.setViewportSize({ width: 1080, height: 1350 });
  await page.goto('file://' + path.join(here, pageFile) + query); await page.waitForFunction('window.READY === true'); await page.waitForLoadState('networkidle');
  const dur = await page.evaluate('window.DUR');
  if (only) { for (const t of only.split(',')) { await page.evaluate((t) => window.render(t), +t); await page.screenshot({ path: `${out}-${t}.png` }); } }
  else {
    const n = Math.round(dur * FPS);
    for (let f = 0; f < n; f++) { await page.evaluate((t) => window.render(t), f / FPS); await page.screenshot({ path: `${tmp}/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 96 }); }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', `${tmp}/%05d.jpg`, '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
    console.log('wrote', out, n, 'frames');
  }
} finally { await b?.close().catch(() => {}); brave.kill(); }
