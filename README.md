# Chiranjeev Kumar Sahu · GTM portfolio

Next.js App Router, React, strict TypeScript, Tailwind CSS and Motion. The eleven public pages are generated as complete static HTML, preserving the approved artwork, typography, layouts, themes and animations. This migration is isolated on `codex/nextjs-port`; it has not been merged or deployed. See [MIGRATION.md](MIGRATION.md) for evidence, rollback details and performance tradeoffs.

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

The static site is in `out/`. No application server, database or remote font service is required. Google Analytics 4 uses stream `G-E2ZQYPBKNE` on production pages, loads after browser idle, disables advertising signals, and honors Do Not Track. It counts opens of the contact page, email clicks, email copies and LinkedIn clicks, and keeps only the `utm_` labels from a shared link. Local previews and archived studies do not send analytics. Loom loads only when a walkthrough is opened. Historical studies remain at `/explore/` and `/colours/`, excluded from indexing.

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
npm run check:sound
npm run check:fonts
npm run check:a11y
```

`PREVIEW_URL` defaults to port 4323. Reports and screenshots go into ignored `output/`. `PLAYWRIGHT_MODULE` selects an existing Playwright runtime. `check:performance` runs five alternating cold mobile Lighthouse measurements per build and rejects failed page or resource loads; run it while other browser checks are idle. `PERFORMANCE_RUNS` and `PERFORMANCE_OUTPUT` customize the measurement count and report directory.

## Assets and credits

Libre Caslon Text and Plus Jakarta Sans (used by the archived design studies) and vectorized Allura lettering are licensed under SIL OFL; licenses are in `public/fonts/`. The signature requires no font request. Artwork, routing maps, correspondence illustrations and grain are local. Screenshots document the user's own work; illustrated samples imply no client relationships or revenue.

Tool logos identify tools used without implying endorsement: Claude Code, Apollo, n8n and Python from [SVGL](https://svgl.app/); HubSpot from [Simple Icons](https://simpleicons.org/); Clay's favicon from [Clay](https://www.clay.com/). Python asset tools are optional; committed assets suffice for builds.

`node scripts/brand-images.mjs` draws the tab icon, `avatar.png`, every page's link preview and `linkedin-banner.png` from the signature, the type and the homepage's folders. All of them land in `public/assets/`. After redrawing previews, raise the number in `src/lib/seo.tsx` and in the demo pages so apps fetch the new ones. `brand-assets.py`, `project-cards.py` and `render-social-video.py` draw the previous look and are kept for reference. The demos share `public/demos/portfolio-theme.css`.

The look lives in eight files, in this order: `src/app/site.css` (base layout and type), `finish.css` (surfaces, buttons, menu, heading motion and the home page), `pages.css` (every other page), `tabs.css` (the tabs opening), `flows.css` (the working pictures beside each service), `details.css` (selection, focus, scrollbars, high contrast and print) `green.css` (the site's colour) and `touch.css` (how phones and tablets answer a finger; `public/touch.js` does the swiping and is only loaded there). Black on white, one deep green (`#0d4a35`) for the large fields with yellow as a small accent, about 12px corners on controls and 20px on panels. Colours are flat and depth comes from light: raised surfaces have a bright top edge and a soft shadow (`--tile`, `--sheet`, `--slab`), and anything pressed is glossy with its own colour glowing under it (`--gloss`, set with `--c`). Type is Mona Sans for text and Departure Mono for project figures (both SIL OFL, licences in `public/fonts/`). The homepage opens on a flood of browser tabs that close into five project folders (`src/components/hero-tabs.tsx`, `src/app/tabs.css`). The other opening, which `home-sections.tsx` can switch to (`./hero`), is seven blocks that rebuild themselves for each project: `src/components/live/blocks.tsx` plays rendered frames from `public/assets/blocks/`, and `src/data/figures.ts` lists the shapes (`scripts/blocks/` draws them). Green fields belong to the home page, the Work panels and the footer; every other page is ink on paper (`.board`). The earlier files still describe the first, yellow version; `green.css` recolours it, and the end of `public/demos/portfolio-theme.css` does the same for the demos. The name in the footer is a drawing, `public/assets/footer-name.svg`. The hover sweep on service rows and buttons is a CSS mask from `public/assets/dither-edge.png`.

The moving pieces are in `src/components/live/`. `src/components/project-panels.tsx` holds the five project panels that the home page and Work share. `circuit.tsx` draws a project's system from `src/data/circuits.ts`: parts, wires and the packets that run through them. `untangle.tsx` (About), `flow-figure.tsx` and `process-line.tsx` (Services) follow the same idea. Each waits until it is on screen, and reduced motion shows only the finished picture.
