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

All text, links, projects, stats and contest results live in `src/data/content.ts`. Change them there; the components read from it.

- **Résumé:** the CV lives at `public/Shadikur-Rahman-Shadik-Resume.pdf` (path in `LINKS.resume`). The Résumé buttons download it.
- **Typed words in the hero:** `WORDS`. Keep each word short enough to fit on the line after "I build".
- **Images:** `src/assets/` (photo and project screenshots).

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
