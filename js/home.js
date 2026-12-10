/* Growstack — homepage motion: word reveals, staggered fades, drawn timeline, smooth scrolling.
   Calm under reduced motion. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const splitWords = (el) => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = (node) => [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = part; i.setAttribute('aria-hidden', 'true');
          w.append(i); frag.append(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    });
    walk(el);
    $$('.w > span', el).forEach((s, i) => { s.style.transitionDelay = (i * 0.05).toFixed(2) + 's'; });
  };
  if (!calm) $$('.h1, .h2, .book__title').forEach((h) => { splitWords(h); h.setAttribute('data-words', ''); h.setAttribute('data-in', ''); });

  ['.steps', '.split', '.stats'].forEach((g) => $$(g).forEach((wrap) => [...wrap.children].forEach((c, i) => c.style.setProperty('--i', i))));

  const show = (el) => el.classList.add('is-in');
  const items = [...$$('[data-in]'), ...$$('[data-line]')];
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach(show);
  requestAnimationFrame(() => $$('.hero [data-in]').forEach(show));

  const start = () => {
    if (calm || !window.Lenis) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { duration: 1.3 });
    }));
  };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
