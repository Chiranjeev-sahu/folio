# Chiranjeev Kumar Sahu · GTM portfolio

Next.js App Router, React, strict TypeScript, Tailwind CSS and Motion. The eight public pages are generated as complete static HTML, preserving the approved artwork, typography, layouts, themes and animations. This migration is isolated on `codex/nextjs-port`; it has not been merged or deployed. See [MIGRATION.md](MIGRATION.md) for evidence, rollback details and performance tradeoffs.

## Run

Use Node.js 22.13 or newer:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4323. To validate the production export:

```sh
npm run build
npm run check
npm run typecheck
npm run preview
```

The static site is in `out/`. No application server, database or remote font service is required. Google Analytics 4 uses stream `G-E2ZQYPBKNE` on production pages, loads after browser idle, disables advertising signals, and honors Do Not Track. Local previews and archived studies do not send analytics. Loom loads only when a walkthrough is opened. Historical studies remain at `/explore/` and `/colours/`, excluded from indexing.

## Structure

- `src/app/`: routes, shared layout, metadata routes, 404 and stylesheet imports.
- `src/components/`: server-rendered sections, vector wordmark, illustrated previews, and the client-side case-study sample selector.
- `src/data/`: typed content, offerings, examples, canonical origin and public routes.
- `src/lib/seo.tsx`: page metadata, social cards, structured data and breadcrumbs.
- `public/styles.css`, `print.css`, `polish.css`, `theme.css`: original design and motion. Tailwind utilities are available without its reset to preserve the cascade.
- `public/app.js`: native menu, reveals, signature, parallax, filters, copy email, section navigation and video controls. React and Motion own case-study sample state and indicator animation.
- `public/theme-init.js`, `theme.js`: light first paint, saved preferences, diamond transition, storage sync and quiet sound. Initialization runs before styles; interactive scripts run after hydration.
- `scripts/`: asset tools, static preview, export checks, browser comparisons and performance checks.

Native anchors preserve document navigation and signature replay. Images retain approved responsive sources, dimensions, crops, hero priority and lazy loading. Fonts remain self-hosted with the original Unicode ranges and `font-display: swap`; their definitions are bundled into the main stylesheet, and the primary Caslon and Jakarta files are preloaded. Preoptimized image bytes are retained instead of requiring a runtime image service.

`SITE_URL` sets the canonical origin at build time, defaulting to `https://chiranjeev.me`. `GOOGLE_SITE_VERIFICATION` optionally supplies the Search Console token. See [LAUNCH.md](LAUNCH.md). The eventual host must support or translate the security and caching declarations in `_headers`.

## Browser checks

Install Chromium once with `npx playwright install chromium`, then run:

```sh
npm run check:theme
npm run check:theme-default
npm run check:toggle
npm run check:hero
npm run check:sound
npm run check:fonts
npm run check:a11y
```

`check:visual` and `check:motion` additionally require a frozen original at `BASELINE_URL` (default port 4324). `PREVIEW_URL` defaults to port 4323. Reports and screenshots go into ignored `output/`. `VISUAL_WIDTHS`, `VISUAL_ROUTES` and `VISUAL_OUTPUT` customize comparisons. `PLAYWRIGHT_MODULE` selects an existing Playwright runtime. `check:performance` runs five alternating cold mobile Lighthouse measurements per build and rejects failed page or resource loads; run it while other browser checks are idle. `PERFORMANCE_RUNS` and `PERFORMANCE_OUTPUT` customize the measurement count and report directory.

## Assets and credits

Libre Caslon Text, Plus Jakarta Sans and vectorized Allura lettering are licensed under SIL OFL; licenses are in `public/fonts/`. The signature requires no font request. Artwork, routing maps, correspondence illustrations and grain are local. Screenshots document the user's own work; illustrated samples imply no client relationships or revenue.

Tool logos identify tools used without implying endorsement: Claude Code, Apollo, n8n and Python from [SVGL](https://svgl.app/); HubSpot from [Simple Icons](https://simpleicons.org/); Clay's favicon from [Clay](https://www.clay.com/). Python asset tools are optional; committed assets suffice for builds.

The homepage uses the approved mirrored engraving and connection map. `src/components/connection-hero.tsx` preserves the reviewed SVG, copy, and subtle entity shadows; `public/hero.css` and the React client component `src/components/hero-motion.tsx` provide staggered text, hover states, and directional signals. The hero is native JSX with no HTML-string rendering. Preview controls are absent in production. `scripts/check-connection-hero.mjs` verifies motion and responsive behavior.
