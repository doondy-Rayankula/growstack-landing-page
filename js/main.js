/* Growstack AI — motion & interaction
   - GSAP + ScrollTrigger for reveals, parallax and the ecosystem diagram.
   - Lenis for smooth scrolling.
   - Everything degrades to a static, fully visible page (no JS, CDN failure, reduced motion). */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const canAnimate = !reduced && !!gsap && !!ScrollTrigger && root.classList.contains('motion');

  if (!canAnimate) root.classList.remove('motion');

  /* ------------------------------------------------------------------
   * Word splitting for headline reveals.
   * Walks child nodes so inline elements (e.g. <em>) keep their styling.
   * ------------------------------------------------------------------ */
  function splitWords(el) {
    const label = el.textContent.replace(/\s+/g, ' ').trim();
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const outer = document.createElement('span');
            outer.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    el.setAttribute('aria-label', label);
    $$('.w', el).forEach((w) => w.setAttribute('aria-hidden', 'true'));
    return $$('.w > span', el);
  }

  /* ------------------------------------------------------------------
   * Smooth scrolling
   * ------------------------------------------------------------------ */
  let lenis = null;
  if (canAnimate && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const header = $('[data-header]');
  const headerHeight = () => header.offsetHeight;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const top = id === 'top';
    if (lenis) lenis.scrollTo(top ? 0 : target, { offset: top ? 0 : -headerHeight() + 1 });
    else window.scrollTo({ top: top ? 0 : target.getBoundingClientRect().top + window.scrollY - headerHeight() + 1, behavior: reduced ? 'auto' : 'smooth' });
    // Move focus for keyboard users without jumping the scroll position
    if (!top) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
  });

  /* ------------------------------------------------------------------
   * Header + frame index state (works with or without GSAP)
   * ------------------------------------------------------------------ */
  const frames = $$('[data-frame]');
  const darkZones = $$('[data-dark]');
  const frameIndex = $('[data-frame-index]');
  const frameNum = $('[data-frame-num]');
  const frameName = $('[data-frame-name]');
  let ticking = false;

  const isDarkAt = (y) => darkZones.some((z) => {
    const r = z.getBoundingClientRect();
    return r.top <= y && r.bottom > y;
  });

  function updateChrome() {
    ticking = false;
    const vh = window.innerHeight;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    header.classList.toggle('is-dark', isDarkAt(headerHeight() / 2));

    const indexY = vh - 34;
    frameIndex.classList.toggle('is-dark', isDarkAt(indexY));

    // Current frame = last frame whose top has passed 55% of the viewport
    let current = frames[0];
    frames.forEach((f) => { if (f.getBoundingClientRect().top <= vh * 0.55) current = f; });
    if (frameNum.textContent !== current.dataset.frame) {
      frameNum.textContent = current.dataset.frame;
      frameName.textContent = current.dataset.frameLabel;
    }
    // Hide the index once the footer reaches it, so it never overlaps footer text
    const footerTop = $('.footer').getBoundingClientRect().top;
    frameIndex.style.opacity = footerTop < vh - 10 ? '0' : '';
  }
  const requestChrome = () => { if (!ticking) { ticking = true; requestAnimationFrame(updateChrome); } };
  window.addEventListener('scroll', requestChrome, { passive: true });
  window.addEventListener('resize', requestChrome, { passive: true });
  updateChrome();


  /* ------------------------------------------------------------------
   * Ecosystem diagram: connections are measured from the real layout
   * (rows -> hub -> destinations) and drawn in pixels, so they always land
   * exactly on their targets at any width.
   * ------------------------------------------------------------------ */
  const system = $('[data-system]');
  const wireSvg = system ? $('[data-wires]', system) : null;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const wires = { in: [], out: [] };

  function buildWires() {
    if (!wireSvg) return;
    const make = (cls) => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('pathLength', '1');
      if (cls) path.setAttribute('class', cls);
      wireSvg.appendChild(path);
      return path;
    };
    $$('.layer', system).forEach(() => wires.in.push(make('')));
    $$('.destination', system).forEach(() => wires.out.push(make('is-out')));
    layoutWires();
  }

  function layoutWires() {
    if (!wireSvg || !wires.in.length) return;
    const sys = system.getBoundingClientRect();
    if (!sys.width) return;
    wireSvg.setAttribute('viewBox', '0 0 ' + sys.width + ' ' + sys.height);
    const hub = $('.hub', system).getBoundingClientRect();
    const hubY = hub.top + hub.height / 2 - sys.top;
    const f = (n) => n.toFixed(1);
    const curve = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2;
      return 'M' + f(x1) + ' ' + f(y1) + ' C ' + f(mx) + ' ' + f(y1) + ', ' + f(mx) + ' ' + f(y2) + ', ' + f(x2) + ' ' + f(y2);
    };
    const layersBox = $('.layers', system).getBoundingClientRect();
    $$('.layer', system).forEach((layer, i) => {
      const r = layer.getBoundingClientRect();
      wires.in[i].setAttribute('d', curve(layersBox.right - sys.left + 16, r.top + r.height / 2 - sys.top, hub.left - sys.left - 10, hubY));
    });
    $$('.destination__name', system).forEach((name, i) => {
      const r = name.getBoundingClientRect();
      wires.out[i].setAttribute('d', curve(hub.right - sys.left + 10, hubY, r.left - sys.left - 16, r.top + r.height / 2 - sys.top));
    });
  }

  buildWires();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { layoutWires(); if (canAnimate) ScrollTrigger.refresh(); }, 150);
  });
  if (document.fonts) document.fonts.ready.then(layoutWires);

  /* ------------------------------------------------------------------
   * Static fallback: show the diagram fully lit and stop here
   * ------------------------------------------------------------------ */
  const layers = $$('.layer');
  if (!canAnimate) {
    layers.forEach((l) => l.classList.add('is-lit'));
    initUtilities();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const EASE = 'power3.out';

  /* ------------------------------------------------------------------
   * Frame 01 — entrance (under 1.5s total)
   * ------------------------------------------------------------------ */
  const introTitle = $('#intro-title');
  const introWords = splitWords(introTitle);
  // CSS starts words at translateY(110%); hand that over to GSAP's yPercent so offsets don't stack
  gsap.set(introWords, { y: 0, yPercent: 150 });
  const intro = gsap.timeline({ defaults: { ease: EASE }, delay: 0.1 });
  intro
    .to('.intro__eyebrow', { opacity: 1, y: 0, duration: 0.5 }, 0)
    .to(introWords, { yPercent: 0, duration: 0.5, stagger: 0.035 }, 0.05)
    .to('.founder__block', { scaleY: 1, duration: 0.7, ease: 'power3.inOut' }, 0.1)
    // clip-path is removed once revealed so the portrait isn't kept on a clipped compositing layer
    .to('.founder__figure', {
      clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'power2.inOut',
      onComplete: () => gsap.set('.founder__figure', { clipPath: 'none' }),
    }, 0.3)
    .to(['.intro__lede', '.intro .text-link', '.founder__caption'], { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.55)
    .to('.intro__foot', { opacity: 1, y: 0, duration: 0.5 }, 0.8);

  /* ------------------------------------------------------------------
   * Scroll reveals (everything not part of the intro)
   * ------------------------------------------------------------------ */
  $$('[data-reveal="words"]:not([data-intro])').forEach((el) => {
    const words = splitWords(el);
    gsap.set(words, { y: 0, yPercent: 150 });
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, duration: 0.5, ease: EASE, stagger: 0.03 }),
    });
  });

  ScrollTrigger.batch('[data-reveal="fade"]:not([data-intro])', {
    start: 'top 88%', once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, ease: EASE, stagger: 0.08 }),
  });

  $$('[data-reveal="clip"]:not([data-intro])').forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'power2.inOut' }),
    });
  });

  /* ------------------------------------------------------------------
   * Subtle parallax inside image frames
   * ------------------------------------------------------------------ */
  $$('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax) || 6;
    gsap.fromTo(el, { yPercent: -amount }, {
      yPercent: amount, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  const founderParallax = $('[data-founder-parallax]');
  if (founderParallax) {
    gsap.to(founderParallax, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: '.intro', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  /* ------------------------------------------------------------------
   * Frame 03 — draw the connections as the diagram scrolls through
   * ------------------------------------------------------------------ */
  const desktopDiagram = window.matchMedia('(min-width: 861px)');
  if (system) {
    const hub = $('.hub', system);
    const destinations = $$('.destination', system);
    gsap.set([...wires.in, ...wires.out], { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set([hub, ...destinations], { opacity: 0.35 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: system,
        start: desktopDiagram.matches ? 'top 75%' : 'top 85%',
        end: desktopDiagram.matches ? 'bottom 55%' : 'bottom 70%',
        scrub: 0.6,
      },
    });
    // Each layer lights up as its connection draws (and dims again when scrolling back)
    wires.in.forEach((path, i) => tl.to(path, { strokeDashoffset: 0, duration: 1 }, i * 0.5));
    tl.to(hub, { opacity: 1, duration: 0.4 }, 2.2)
      .to(wires.out, { strokeDashoffset: 0, duration: 1, stagger: 0.2 }, 2.5)
      .to(destinations, { opacity: 1, duration: 0.4, stagger: 0.2 }, 3.1);
    tl.eventCallback('onUpdate', () => {
      const t = tl.time();
      layers.forEach((layer, i) => layer.classList.toggle('is-lit', t >= i * 0.5 + 0.15));
    });
  }

  /* ------------------------------------------------------------------
   * Frame 04 — image opens from an inset to full width
   * ------------------------------------------------------------------ */
  const visionMedia = $('[data-vision-media]');
  if (visionMedia) {
    gsap.fromTo(visionMedia, { clipPath: 'inset(0% 7% 0% 7%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: visionMedia, start: 'top 90%', end: 'top 30%', scrub: true },
    });
  }

  // Fonts change line lengths: recalculate trigger positions once they're in
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  initUtilities();

  /* ------------------------------------------------------------------
   * Portfolio company view.
   * Cards open a full-screen detail view instead of leaving the site.
   * - Shareable URLs: #turgo, #b2bdata, #pipey, #voicecab
   * - Browser Back closes the view; closing restores the exact scroll position
   * - Esc closes, focus stays inside the view, focus returns to the card
   * - Content comes from js/companies.js
   * ------------------------------------------------------------------ */
  function initCompanies() {
    const DATA = window.GROWSTACK_COMPANIES || {};
    const keys = Object.keys(DATA);
    const view = $('[data-company-view]');
    if (!view || !keys.length) return;

    const q = (sel) => $(sel, view);
    const scroller = q('.company__scroll');
    const body = q('[data-company-body]');
    const img = q('[data-company-img]');
    const blockers = [$('main'), $('.footer'), header, frameIndex].filter(Boolean);
    const baseTitle = document.title;
    let current = null;
    let openedByPush = false;
    let savedY = 0;
    let lastTrigger = null;

    const cardFor = (key) => $('.card[data-company="' + key + '"]');

    function render(key) {
      const d = DATA[key];
      const card = cardFor(key);
      const cardImg = card ? card.querySelector('.card__img') : null;
      if (cardImg) { img.src = cardImg.currentSrc || cardImg.src; img.alt = cardImg.alt; }
      img.classList.toggle('is-colour', !!(cardImg && cardImg.classList.contains('card__img--colour')));
      body.style.setProperty('--accent', d.accent);

      const logo = q('[data-company-logo]');
      logo.src = d.logo;
      q('[data-company-logo-wrap]').classList.toggle('is-tile', !!d.logoTile);
      q('[data-company-index]').textContent = d.index;
      q('[data-company-category]').textContent = d.category;
      q('[data-company-name]').textContent = d.name;
      q('[data-company-headline]').textContent = d.headline;
      q('[data-company-desc]').textContent = d.description;

      const caps = q('[data-company-caps]');
      caps.textContent = '';
      d.capabilities.forEach((c) => { const li = document.createElement('li'); li.textContent = c; caps.appendChild(li); });

      q('[data-company-ceo]').textContent = d.ceo.name;
      q('[data-company-ceo-title]').textContent = d.ceo.title;
      const li = q('[data-company-linkedin]');
      li.href = d.ceo.linkedin;
      li.setAttribute('aria-label', d.ceo.name + ' on LinkedIn (opens in a new tab)');
      const photo = q('[data-company-photo]');
      const initials = q('[data-company-initials]');
      if (d.ceo.photo) {
        photo.src = d.ceo.photo; photo.alt = 'Portrait of ' + d.ceo.name;
        photo.hidden = false; initials.hidden = true;
      } else {
        initials.textContent = d.ceo.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2);
        photo.hidden = true; initials.hidden = false;
      }
      q('[data-company-team]').textContent = String(d.team);

      const cta = q('[data-company-cta]');
      cta.href = d.website;
      q('[data-company-cta-label]').textContent = 'Visit ' + new URL(d.website).hostname.replace(/^www\./, '');

      const i = keys.indexOf(key);
      const prev = keys[(i - 1 + keys.length) % keys.length];
      const next = keys[(i + 1) % keys.length];
      q('[data-company-prev]').dataset.target = prev;
      q('[data-company-next]').dataset.target = next;
      q('[data-company-prev-name]').textContent = DATA[prev].name;
      q('[data-company-next-name]').textContent = DATA[next].name;

      document.title = d.name + ' — Growstack AI portfolio';
    }

    function lock(on) {
      root.classList.toggle('company-open', on);
      blockers.forEach((el) => { el.inert = on; });
      if (lenis) { if (on) lenis.stop(); else lenis.start(); }
    }

    function staggerIn(delay) {
      if (!canAnimate) return;
      gsap.fromTo($$('[data-stagger]', view), { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06, delay: delay || 0 });
    }

    // The card image grows from its place in the grid into the detail view
    function fly(fromImg) {
      const a = fromImg.getBoundingClientRect();
      const b = img.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const clone = document.createElement('img');
      clone.src = fromImg.currentSrc || fromImg.src;
      clone.alt = '';
      clone.className = 'company-fly' + (img.classList.contains('is-colour') ? ' is-colour' : '');
      Object.assign(clone.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
      document.body.appendChild(clone);
      gsap.set(img, { opacity: 0 });
      gsap.to(clone, {
        left: b.left, top: b.top, width: b.width, height: b.height, duration: 0.7, ease: 'power3.inOut',
        onComplete: () => { gsap.set(img, { opacity: 1 }); clone.remove(); },
      });
    }

    function open(key, opts) {
      const o = opts || {};
      if (!DATA[key]) return;
      const wasOpen = !view.hidden;
      if (!wasOpen) savedY = window.scrollY;
      current = key;
      render(key);
      if (o.push) { history.pushState({ company: key }, '', '#' + key); openedByPush = true; }
      scroller.scrollTop = 0;
      if (wasOpen) { staggerIn(0); return; }

      view.hidden = false;
      lock(true);
      if (canAnimate) {
        gsap.fromTo(view, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out' });
        const fromImg = o.fromCard ? o.fromCard.querySelector('.card__img') : null;
        if (fromImg) fly(fromImg);
        staggerIn(0.25);
      }
      requestAnimationFrame(() => q('[data-company-close]').focus({ preventScroll: true }));
    }

    function close(opts) {
      const o = opts || {};
      if (view.hidden) return;
      if (!o.fromPop) {
        if (openedByPush && history.state && history.state.company) {
          history.back(); // popstate below finishes the close
          return;
        }
        history.replaceState(null, '', location.pathname + location.search);
      }
      openedByPush = false;
      const returnTo = (lastTrigger && document.contains(lastTrigger)) ? lastTrigger : cardFor(current);
      const finish = () => {
        view.hidden = true;
        if (canAnimate) gsap.set(view, { opacity: 1 });
        lock(false);
        window.scrollTo(0, savedY);
        if (lenis) lenis.scrollTo(savedY, { immediate: true, force: true });
        if (returnTo) returnTo.focus({ preventScroll: true });
        document.title = baseTitle;
        current = null;
      };
      if (canAnimate) gsap.to(view, { opacity: 0, duration: 0.3, ease: 'power1.in', onComplete: finish });
      else finish();
    }

    // Cards: open the detail view (modifier-clicks still open the product site in a new tab)
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.card[data-company]');
      if (!card || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      lastTrigger = card;
      open(card.dataset.company, { fromCard: card, push: true });
    });

    q('[data-company-close]').addEventListener('click', () => close());
    ['[data-company-prev]', '[data-company-next]'].forEach((sel) => {
      q(sel).addEventListener('click', (e) => {
        const key = e.currentTarget.dataset.target;
        history.replaceState({ company: key }, '', '#' + key);
        open(key);
        q('[data-company-close]').focus({ preventScroll: true });
      });
    });

    window.addEventListener('popstate', () => {
      const key = location.hash.slice(1);
      if (DATA[key]) open(key);
      else close({ fromPop: true });
    });

    view.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', view)
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Shared link straight to a company
    const initial = location.hash.slice(1);
    if (DATA[initial]) open(initial);
  }

  /* ------------------------------------------------------------------
   * Utilities: copy email, toast, year
   * ------------------------------------------------------------------ */
  function initUtilities() {
    const toast = $('[data-toast]');
    let toastTimer;
    const showToast = (msg) => {
      toast.textContent = msg;
      toast.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2000);
    };

    $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
        showToast('Email address copied');
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      } catch {
        showToast(value);
      }
    }));

    const year = $('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    initCompanies();
  }
})();

/* Header — floating: minimise once scrolled away from the top, restore at the top */
(() => {
  'use strict';
  const header = document.querySelector('.header--float');
  if (!header) return;
  const TOP = 80;
  let ticking = false;
  const update = () => { ticking = false; header.classList.toggle('is-mini', window.scrollY > TOP); };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
