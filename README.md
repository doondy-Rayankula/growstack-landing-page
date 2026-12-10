# Growstack AI — Landing Page

The marketing site for **Growstack AI**, an investment and venture-building platform that builds and backs specialised AI businesses forming one connected go-to-market stack.

Live preview: https://growstack-gtm-stack.vercel.app

## What's on the site

**Home (`index.html`, styles in `css/home.css`, script in `js/home.js`)** — its own LEGO-brick design, four frames:

1. **Neerja Bhatia** — hero with her brick portrait: helping B2B companies market and sell, and automating their go-to-market.
2. **Marketing & sales** — two brick cards: what we do for marketing and for sales.
3. **GTM automation** — Turgo, ChatGPT or Claude as three bricks on a baseplate, plus what runs on its own.
4. **Let's talk** — email, contact form, a link to the investor page, and the "growth stack" brick tower.

**Investors (`investors/index.html`, served at `/investors`)** — the original landing page: introduction, portfolio (four companies with their CEOs), ecosystem, investment vision and contact. Company detail views open from the portfolio (`/investors/#turgo`, `#b2bdata`, `#voicecab`, `#pipey`).

**Contact (`contact.html`)** — contact form and direct email.

## Tech

Plain HTML, CSS and JavaScript — no build step.

- Animation: [GSAP](https://gsap.com) + ScrollTrigger, smooth scrolling with [Lenis](https://lenis.darkroom.engineering) (loaded from a CDN).
- Fonts: General Sans (Fontshare), Instrument Serif and Inter (Google Fonts).
- Respects `prefers-reduced-motion`; the page stays fully readable if scripts fail to load.

## Project structure

```
index.html              Landing page
contact.html            Contact page (opens in a new tab)
css/styles.css          All styles
js/main.js              Motion, interactions, company detail view
js/companies.js         Portfolio company content (edit this to update copy, CEOs, team sizes, links)
js/contact.js           Contact form → pre-filled email
assets/img/             Photography, portraits, logos
```

## Run locally

Any static file server works, for example:

```bash
python3 -m http.server 5173
# then open http://127.0.0.1:5173/
```

## Updating company details

All portfolio company content lives in `js/companies.js` — category, headline, description, capabilities, CEO name/title/LinkedIn/photo, team size, website and accent colour.

## Deploy

Deployed as a static site on Vercel (`.vercelignore` excludes raw source photos):

```bash
npx vercel deploy --prod
```

## Credits

Company logos belong to their respective companies.
