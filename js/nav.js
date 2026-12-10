/* Growstack AI — home corner controls: shrink to round buttons once scrolled, light text over dark sections,
   slides away while scrolling down and comes back on any scroll up */
(() => {
  'use strict';
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;
  let lastY = window.scrollY, ticking = false;
  const overDark = () => {
    const y = nav.offsetHeight / 2;
    const els = document.elementsFromPoint(window.innerWidth / 2, y);
    const hit = els.find((el) => !nav.contains(el));
    return !!(hit && hit.closest('[data-dark]'));
  };
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    nav.classList.toggle('is-mini', y > 80);
    nav.classList.toggle('is-dark', overDark());
    if (Math.abs(y - lastY) > 6) nav.classList.toggle('is-away', y > lastY && y > 400);
    if (y <= 400) nav.classList.remove('is-away');
    lastY = y;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
