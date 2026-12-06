# Halden

Marketing site for **Halden**, a business account for UK freelancers and sole traders. It is built from the Figma design `halden` and covers the landing page plus every page it links to.

## Stack

- React 19 + TypeScript, built with Vite 6
- Tailwind CSS v4 (design tokens live in `src/styles.css` under `@theme`)
- React Router 7 (routes are code-split)
- Lenis for smooth scrolling, plus a small motion layer for parallax, scroll reveals, count-ups and split-text reveals (`src/lib/motion.tsx`)
- Nucleo icons (`src/components/icons`)
- Self-hosted fonts: Bricolage Grotesque, Geist and Instrument Serif

## Pages

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/business-account`, `/invoicing`, `/tax-pots`, `/tap-to-pay`, `/switch` | Product pages (one shared template, content in `src/data/site.ts`) |
| `/pricing` | Plans, billing toggle and comparison table |
| `/journal`, `/journal/:slug` | Journal index with topic filter, and articles |
| `/about`, `/careers`, `/press`, `/security`, `/contact` | Company pages |
| `/help` | Help centre with search and accordion |
| `/day-rate-calculator` | Interactive day-rate calculator |
| `/login`, `/signup` | Account forms |
| `/legal/privacy`, `/legal/terms`, `/legal/cookies` | Legal pages |

## Layout

- Content sits in a **1320px container** at every desktop width from 1366px up (1366, 1440, 1600, 1920 and 2560). Below that, it uses responsive gutters for tablet and mobile.
- Sections have 120px of vertical padding on desktop, 96px on tablet and 72px on mobile.

## Motion

- Parallax speeds follow the Figma layer annotations, for example `[parallax 0.1]` on photos and `[parallax 0.3]` on floating cards. Floating elements have a capped travel distance so they stay inside their tiles.
- All motion runs from one `requestAnimationFrame` loop that does nothing unless the page has scrolled or resized.
- `prefers-reduced-motion` turns off smooth scrolling, parallax and reveal animations.

## Security

- `vercel.json` sends a strict Content-Security-Policy with `script-src 'self'` and no inline scripts, as well as HSTS (with preload), `X-Frame-Options: DENY`, `nosniff`, a locked-down Permissions-Policy, COOP and CORP.
- Fonts, images and scripts are all served from the site itself. There are no third-party requests, trackers or cookies.
- The code never uses `dangerouslySetInnerHTML`. React escapes everything it renders.
- Every form field is length-limited, normalised and sanitised (`src/lib/security.ts`). Forms also have a honeypot field and a per-tab submit throttle.
- Signup checks password strength. Passwords are cleared from memory after you submit, and login messages are kept generic.
- There is **no backend yet**, so form data is validated in the browser and then discarded. Before connecting an API, add server-side validation, CSRF protection and rate limiting.
- Redirect targets must go through `safeInternalPath` so that `?next=` links can't redirect people off the site.

## Scripts

```bash
npm install
npm run dev              # http://localhost:5181
npm run build            # type-check and production build
npm run preview
npm run optimize:images  # convert new PNG exports in src/assets/img to WebP
npm run audit:prod
```

## License

MIT © 2026 Seeam Ahmod
