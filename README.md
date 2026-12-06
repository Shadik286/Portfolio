# Shadik Rahman — portfolio

Personal site built with React, TypeScript and Vite. Light and dark themes, with kinetic type and scroll motion.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve dist/ locally
npm run lint
```

## Edit the content

Everything the site shows lives in `src/data/content.json`: all text, links, projects, stats, contest results, the page title and share tags, and the paths of the images and the résumé. The components read it through `src/data/content.ts`, which also holds its TypeScript type.

The usual way to edit it is the admin panel, [portfolio-admin](https://github.com/Shadik286/portfolio-admin). Publishing there commits `content.json` and any new files here, and Vercel deploys that commit. Pull before you change files locally. You can also edit the JSON by hand; afterwards, use **Load from GitHub** in the admin panel so its drafts pick up your edits.

- **Images and files** live in `public/media/<hash>/<name>`, where `<hash>` is the first 12 hex digits of the file's SHA-256. Paths never change, so they are cached for a year (`vercel.json`).
- **Résumé:** `links.resume`. The build also copies it to `/resume.pdf`, a link that stays the same when the CV changes; the old `/Shadikur-Rahman-Shadik-Resume.pdf` redirects there.
- **Markup:** in section titles, `*word*` is drawn in the accent colour; in the hero intro, `**word**` is bold.
- **Page title and share tags** in `index.html` are filled in from `site` at build time (`vite.config.ts`).

## Visits

`src/lib/visits.ts` counts visits for the admin panel's dashboard (only the owner sees the numbers; the site shows none). It sends small `sendBeacon` messages to the admin's `/api/v` once the page is idle: the visit, which sections were read, outbound clicks and time on page. No cookies; the id lasts as long as the tab. It does nothing in local builds unless `VITE_STATS_URL` points at a test endpoint. Open the site with `?notrack=1` to stop counting your own visits in that browser.

## How it is put together

| Path | What it holds |
| --- | --- |
| `src/App.tsx` | Page order; starts the motion engine once |
| `src/components/` | Header (with the current-section highlight and the phone menu), Hero and Stats, Work, the other sections, small shared UI pieces |
| `src/motion/startMotion.ts` | Scroll reveals, typed headline, smooth scrolling, cursor depth, magnetic buttons |
| `src/styles/site.css` | Design styles and motion (reveal states, keyframes, scroll-driven effects) |
| `src/styles/components.css` | Layout of each section |
| `src/index.css` | Theme colours for light and dark |

The motion engine works directly on the DOM (classes and a few CSS variables) instead of through React state, so scrolling never re-renders the page. Animations use transform, opacity and colour only, and everything stops for visitors who set reduced motion.

The theme is chosen before the first paint by a small script in `index.html`: the saved choice, otherwise the system setting.

## Deploy

It is a static site: deploy `dist/` to Vercel, Netlify, Cloudflare Pages or any static host. On Vercel, `vercel.json` sets the build (`npm run build`) and output (`dist`); every push to `main` deploys.
