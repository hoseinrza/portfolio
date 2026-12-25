# Portfolio — Amirhossein Rezazadeh

Personal portfolio for [Amirhossein Rezazadeh](https://github.com/hoseinrza) — Backend Engineer & Computational Chemistry. Built with React, TypeScript, Vite and Tailwind CSS, and statically prerendered at build time.

## Sections

- **Selected work** — public backend and scientific-computing projects, each with a detail page (overview, problem, architecture, hard parts, results, measured chart and pipeline)
- **Stack** — backend, data, scientific computing, verification and platforms
- **Experience** — work and research path
- **About** — chemistry background, research interests
- **Contact** — mailto form, copy-email button and direct links
- **CV** — printable résumé page built from the same data (`/portfolio/cv`)

## Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for dev/build tooling, including the SSR build for prerendering
- [Tailwind CSS](https://tailwindcss.com/) for styling, with CSS variables for light/dark theming
- [React Router](https://reactrouter.com/) for routing
- Self-hosted WOFF2 fonts (Inter, Space Grotesk, JetBrains Mono) — no Google Fonts request
- No animation library: reveals use CSS scroll-driven animations that never hide content
- No chart library: project charts are inline SVG from the project data

## Getting Started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5181/portfolio/)
npm run build     # type-check, build client + SSR, prerender routes
npm run preview   # preview the production build
npm run lint      # ESLint (TypeScript, react-hooks, jsx-a11y)
npm run typecheck # type-check only
```

The site is deployed to GitHub Pages under `/portfolio/`, so `base` in `vite.config.ts`, `basename` in `src/main.tsx` / `src/entry-server.tsx` and `SITE_URL` in `src/lib/seo.ts` must stay in sync.

## Prerendering

`npm run build` runs three steps:

1. `tsc -b && vite build` — client bundle in `dist/`
2. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` — server renderer
3. `node scripts/prerender.mjs` — writes `dist/<route>/index.html` for `/`, `/cv` and every project with route-specific title, description, canonical and Open Graph tags, then writes a `noindex` `404.html` and `dist/sitemap.xml`

`src/main.tsx` hydrates prerendered pages and falls back to client rendering when `#root` is empty (dev server).

## Project Structure

```text
src/
  assets/fonts/  Self-hosted WOFF2 files
  components/    Shared UI (Nav, Footer, Button, Reveal, ProjectCard, SectionHeading, MetricChart, ProcessFlow, Seo)
  data/          Static content (site info, projects, skills, experience)
  lib/           Theme hook and route metadata (seo.ts)
  pages/         Route-level pages (Home, ProjectDetail, Cv, NotFound)
  entry-server.tsx  SSR entry used by the prerender script
scripts/         prerender.mjs
```

## Theming

Light/dark mode is controlled by a `dark` class on `<html>`. The saved choice is applied by an inline script in `index.html` before first paint, then toggled by [`useTheme`](src/lib/useTheme.ts). Colors are CSS variables in [`src/index.css`](src/index.css).

## License

Personal project — all rights reserved.
