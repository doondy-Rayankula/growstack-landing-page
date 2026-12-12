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

  ['.dl', '.tl', '.split', '.stats'].forEach((g) => $$(g).forEach((wrap) => [...wrap.children].forEach((c, i) => c.style.setProperty('--i', i))));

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

  // Engagement tabs
  const tabs = $$('.eng__tab'), panels = $$('.eng__panel');
  if (tabs.length) {
    const DUR = 7000; let cur = 0, timer = null, auto = !calm;
    const go = (i, focus) => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { const on = k === cur; t.classList.toggle('is-on', on); t.classList.remove('is-run'); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => p.classList.toggle('is-on', k === cur));
      if (focus) tabs[cur].focus();
      if (auto) { void tabs[cur].offsetWidth; tabs[cur].style.setProperty('--dur', DUR + 'ms'); tabs[cur].classList.add('is-run'); clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR); }
    };
    const stop = () => { auto = false; clearTimeout(timer); tabs.forEach((t) => t.classList.remove('is-run')); };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => { stop(); go(k); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); stop(); go(cur + d, true); }
      });
    });
    const eng = $('.eng');
    if (auto && 'IntersectionObserver' in window) {
      const eio = new IntersectionObserver(([en]) => { if (en.isIntersecting && auto) { go(cur); } else clearTimeout(timer); }, { threshold: 0.4 });
      eio.observe(eng);
      eng.addEventListener('mouseenter', () => { if (auto) { clearTimeout(timer); tabs[cur].classList.remove('is-run'); } });
      eng.addEventListener('mouseleave', () => { if (auto) go(cur); });
    }
  }

  // background photo settle-in
  const bgs = $$('.disc, .how');
  if ('IntersectionObserver' in window && !calm) {
    const bio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-seen'); bio.unobserve(e.target); } }), { threshold: 0.2 });
    bgs.forEach((el) => bio.observe(el));
  } else bgs.forEach((el) => el.classList.add('is-seen'));

  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
