# Chiranjeev Kumar Sahu · GTM portfolio

A static portfolio with an engraved ultramarine hero and footer, light and dark appearances, three detailed case studies, supporting project notes, services, about, and email-first contact. The header's sun/moon control switches themes with a diamond reveal and remembers the visitor's choice. See `DARK-MODE.md` for the appearance system and its checks.

## Run

Node.js 20 or newer. There are no npm dependencies to install.

```sh
npm run dev
```

Open http://127.0.0.1:4321. Historical design comparisons remain at `/explore/` and `/colours/`; they are excluded from indexing. The main homepage uses the approved textured ultramarine direction.

```sh
npm run build
npm run check
```

Deploy the contents of `dist/` to any static host. No backend, analytics, cookies, or external data requests are used. Contact links open the visitor's email application; the interactive qualification example works entirely in the browser.

## Editing

- `src/content.mjs`: project facts, case studies, supporting library, and contact destinations.
- `scripts/build.mjs`: page templates and static generation.
- `public/styles.css`: tokens, typography, responsive layouts, and motion.
- `public/print.css`: textured hero, original artwork, footer, and responsive name typography.
- `public/polish.css`: rounded project cards, illustrative interface previews, tools, mobile menu and page transitions.
- `src/visuals.mjs`: project-specific card illustrations and the minimal tools section.
- `src/services.mjs`: shared service offerings for the homepage and Services page.
- `scripts/artwork.mjs`: regenerates the correspondence, routing-map and grain SVGs.
- `src/seo.mjs`: canonical origin, search metadata, structured data, sitemap and indexing rules.
- `public/app.js`: menu, qualification example, project filters, copy-email, and section entrances.
- `public/prototype.*`: isolated homepage-opening picker.

The fonts are self-hosted Libre Caslon Text and Plus Jakarta Sans. Font sources: Google Fonts (SIL Open Font License). The n8n and Slack images come from the user's own Notion portfolio. The armillary-sphere artwork is an original generated illustration; the Hermes reference's image assets and branding are not included. The data visualisation uses documented project sample counts. No client relationships, campaign performance, or revenue are implied.

The canonical origin defaults to `https://chiranjeev.me`; override it with `SITE_URL`. See `LAUNCH.md` for domain connection and Search Console setup. The source identity for Sites is persisted in `.openai/hosting.json`. Build output is static; native browser view transitions are progressive enhancement, and reduced-motion preferences disable movement. The mobile menu supports Escape, focus wrapping, outside dismissal and resize cleanup.

Regenerate the original vector identity, Apple icon and social sharing PNG with `python scripts/brand-assets.py` when Pillow and the referenced Windows fonts are installed; generated assets are committed, so normal builds need only Node.js. Card illustrations depict project capabilities and documented samples; actual project screenshots remain in the case studies.

Local Lighthouse measurements are diagnostics, not production Core Web Vitals or a guarantee of search rankings.

The outbound correspondence and inbound routing backgrounds are original local vector artwork. Hover previews use CSS transforms and respect reduced motion; touch layouts do not need a hover to open a case study. The progressive blur follows the bottom viewport edge, sits below navigation, and does not intercept links. Project annotations occupy their own normal-flow row above the previews. The hero uses a regular 5px dot pattern matching the AI GTM Engine treatment; the finer print texture remains on other surfaces. Marketing entrances use slower staggered transitions, with reduced-motion alternatives.

Tool logos are self-hosted under `public/assets/tools/`: [Claude Code](https://svgl.app/library/claude-code.svg), [Apollo.io](https://svgl.app/library/apollo-io.svg), [n8n](https://svgl.app/library/n8n.svg), and [Python](https://svgl.app/library/python.svg) from SVGL; [HubSpot](https://cdn.simpleicons.org/hubspot/FF7A59) from Simple Icons; Clay's favicon from the official [Clay website](https://www.clay.com/). Brand marks belong to their respective owners and identify tools used, without implying endorsement.

Content-list entrances are viewport-triggered on desktop, tablet and mobile: 48px travel, 900ms fade, 1200ms movement, and a 160ms queue between newly visible siblings. Off-screen entries wait for their own intersection. Keyboard focus reveals a focused item immediately. The two secondary project previews receive small random resting angles per page load. A clipped preview frame lets them rise 52px and become fully straight on hover or keyboard focus, then lower and return to the same angle on pointer exit. Only the wrapper transforms; the visible inner window stays untransformed. Touch layouts expose the complete preview, and reduced-motion preferences keep it still. The AI GTM Engine preview is unchanged.

The blue navigation wordmark uses connected Allura lettering from Google Fonts, licensed under SIL OFL (`public/fonts/Allura-OFL.txt`). `src/signature.mjs` embeds the vector outlines and a centerline SVG stroke mask, drawing the name once on arrival and replaying on refresh; internal navigation, reduced-motion, and no-JavaScript views are static. The signature is 112.5px wide on desktop and 105px on mobile; the connected lettering finishes in about 1.1 seconds, followed by slower i/j dots (340ms and 440ms), then a final period in the same Allura lettering. No signature font download is needed. Hero artwork has bounded parallax only while visible; text is stationary. The secondary project backgrounds use coordinated deep ultramarine shades, and the favicon and Apple icon use dark ink on light paper.
