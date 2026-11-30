# Growstack AI — Landing Page

The marketing site for **Growstack AI**, an investment and venture-building platform that builds and backs specialised AI businesses forming one connected go-to-market stack.

Live preview: https://growstack-gtm-stack.vercel.app

## What's on the page

A single, continuous page in five frames:

1. **Introduction** — headline, positioning, and the brick-built portrait of Prithvi (Founding Investor).
2. **Portfolio** — four screens, one per company, each paired with its CEO's brick-built portrait: Turgo.ai (Pallav Tamaskar), B2BData.tech (Srikanth Inuganti), VoiceCab (Neerja Bhatia) and Pipey (Nagaraj Manne). Company cards open a full-screen company view; CEO portraits link to their LinkedIn. Shareable links: `#turgo`, `#b2bdata`, `#voicecab`, `#pipey`.
3. **Ecosystem** — the four platforms on one shared Growstack infrastructure, integrations with ChatGPT and Claude, and upcoming products.
4. **Investment vision**
5. **Contact** — plus a separate contact page (`contact.html`).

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

Photography via Unsplash (credited in the site footer). Company logos belong to their respective companies.
