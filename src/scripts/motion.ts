/*
 * Sayfa geneli hareket: görünüme girme, sayan rakamlar ve gezinme çubuğunun küçülmesi.
 *
 * <html> sınıfları Base düzenindeki satır içi betikle, ilk boyamadan önce konur:
 *   .js      betik çalışıyor (gizleme stilleri yalnızca bunun altında geçerli)
 *   .motion  hareket açık; `prefers-reduced-motion: reduce` ya da `?static` varsa yerine .still
 */
const root = document.documentElement;
export const motionOn = root.classList.contains('motion');

/* ---- Gezinme çubuğu: 80px kaydırınca küçülür, alt çizgi belirir ---- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
if (nav) {
  let ticking = false;
  const update = () => {
    nav.classList.toggle('is-compact', window.scrollY > 80);
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    },
    { passive: true },
  );
  update();
}

/* ---- Sayan rakamlar ---- */
const formatter = new Intl.NumberFormat(root.lang || undefined);

function count(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const out = el.querySelector<HTMLElement>('[data-count-value]');
  if (!out || !Number.isFinite(target)) return;
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const duration = 800;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    out.textContent = prefix + formatter.format(Math.round(target * eased)) + suffix;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- Görünüme girme ---- */
if (motionOn) {
  document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
    Array.from(group.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
        observer.unobserve(el);
      }
    },
    { threshold: 0.15 },
  );

  document
    .querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-stagger]')
    .forEach((el) => observer.observe(el));
}
