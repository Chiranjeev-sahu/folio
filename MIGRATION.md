# Next.js migration review

The production website and original checkouts remain unchanged. This branch is a review candidate. Merge and publication require the user's explicit instruction.

## Recovery and isolation

- Migration: `codex/nextjs-port`, separate `nextjs-port/GTM portfolio website` worktree.
- Preserved production source: `ec4d94c91f8fba208c0ca1816b5412452068ddeb`.
- GitHub rollback tag: [pre-nextjs-v22](https://github.com/Chiranjeev-sahu/folio/tree/pre-nextjs-v22).
- GitHub rollback branch: [backup/pre-nextjs-v22](https://github.com/Chiranjeev-sahu/folio/tree/backup/pre-nextjs-v22).
- GitHub `main` remains at `bbb8de304be3da0faf5552bbaa2fe628311408c5` as verified during migration. The preservation tag separately records deployed version 22 source.

## Implementation

Next.js 16.4.6, React 19.3.1, TypeScript 7.0.2, Tailwind CSS 4.3.5 and Motion 14.14.0 are pinned. Public pages use Server Components and build-time rendering. Only the case-study sample selector is a custom React client component; Motion's small native-animation entry follows the original 300ms cubic-bezier curve. Native enhancements retain the approved theme animation, menu, signature, reveals, hover previews, parallax, filters, clipboard and video behavior.

No layout wrappers were added. Original styles and fonts remain authoritative; Tailwind's reset is omitted. Native links preserve document transitions and signature replay. The old template generator and duplicate content files were removed. Archived design studies remain static at their original URLs.

Indexable pages contain full HTML, canonical URLs, descriptions, social metadata and structured data. Next.js generates the sitemap and robots. Images retain explicit sizes, responsive hero artwork, fetch priority and lazy loading. Fonts are local with swap and the original preload. Framework assets receive immutable cache declarations; unhashed public assets use shorter lifetimes. `_headers` requires host support.

Two migration-specific issues were fixed: CSS compilation initially dropped the standard blur alias, and React metadata reconciliation could duplicate the theme-color tag after a saved dark preference. Declaration ordering preserves blur values; the early theme initializer owns the color tag independently of React.

## Validation

Checks use Chromium against the production export. A frozen original is served separately from `.migration-baseline/dist`.

| Check | Result |
| --- | --- |
| Production build and strict TypeScript | Pass |
| Export, indexing, sitemap, robots and 404 | Eight public pages; 239 local references resolve |
| Main pages and 404 screenshot comparison | 108 combinations at 320, 390, 768, 1024, 1440 and 1920px in both themes; zero differing pixels at the comparison threshold and zero geometry differences |
| Animation rules and indicator trajectories | Matching mobile/desktop timing; indicator sampled at 0, 75, 150, 225 and 299ms |
| Interaction suite | 100 layouts; menus, filters, samples, walkthroughs, copy, print, storage and no-JavaScript behavior |
| Theme regression checks | Light first paint, saved dark, diamond reveal, circle, hero dimensions, keyboard, touch, rapid input, sound and unsupported APIs |
| Automated accessibility | Zero axe WCAG A/AA violations in 32 public-page/theme/width combinations |
| Browser errors | No uncaught errors, missing local assets or hydration errors in the main suites |

Extra archive screenshots showed occasional differences in the floating picker's antialiasing and transient color rendering. Its HTML matches the frozen original after asset-URL and newline normalization; prototype JavaScript and CSS are unchanged. The optional strict archive comparison reports differences instead of masking them. The normal visual gate covers the migrated pages and 404. This does not guarantee identical rasterization in every browser or GPU.

Full screenshots and JSON reports are in ignored `output/visual-comparison`, `theme-review`, `theme-toggle`, `motion-review`, `accessibility-review` and `performance-review`. Commands are documented in the README.

## Measured performance tradeoff

Three alternating cold mobile Lighthouse runs on the same machine produced these medians:

| Metric | Original | Next.js |
| --- | ---: | ---: |
| Performance score | 71 | 61 |
| LCP | 2.565s | 3.708s |
| Total blocking time | 1,573ms | 2,337ms |
| Layout shift | 0 | 0 |
| Accessibility / best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| Transferred page resources | 247,923 bytes | 402,296 bytes |

Next.js adds its React and routing runtime even though the content is static. The original was already a small native implementation, so this port is not a measured speed improvement. Retained blur, SVGs and animations consume rendering time in both versions; changing their appearance or timing was outside the migration's visual constraints. These local lab results vary and are not production Core Web Vitals. The structure improves maintainability and future development, but performance alone does not justify replacing the current site. Review that tradeoff before merging.
