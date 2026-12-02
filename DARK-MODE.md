# Dark appearance study

This implementation was developed and reviewed in the separate `codex/dark-mode` worktree. The approved release is integrated into the main website through the existing Sites source and publishing workflow.

Run `npm run dev` from **this worktree** with `PORT=4322` to preview it independently. The current review URL is `http://127.0.0.1:4322`.

## Appearance

The header's 44px sun/moon button switches between light and dark. It uses the [Magic UI animated theme toggler's diamond reveal](https://magicui.design/docs/components/animated-theme-toggler), adapted to native JavaScript: a 400ms diamond expands from the button and reveals the next theme across the viewport. Reduced-motion settings and browsers without View Transitions switch immediately. First visits always start in light mode, regardless of the operating system setting. An explicit selection is saved locally and restored across pages, reloads, and other tabs. Without storage access the button still works for the current page. Without JavaScript the existing light appearance and content remain available, and the inactive toggle stays hidden.

`public/theme-init.js` runs in the document head before stylesheets to avoid a light flash when a dark preference was saved. `public/theme.js` manages the button, cross-tab storage events, and back/forward restoration. The native color scheme, browser theme color, and scrollbar appearance follow the selected theme.

Each accepted toggle activation plays a quiet 75ms padded click, including keyboard activation. The original 3.6KB WAV is self-hosted and silently preloaded for immediate feedback. Playback failures leave theme switching available. Generate the committed sound again with `python scripts/toggle-sound.py`; validate playback with `npm run check:sound`.

`public/theme.css` holds the dark palette and component treatments. The reading ground is midnight charcoal with silver text and a lighter interpretation of the site's ultramarine. Existing typography, content, and layouts are shared between appearances.

## Section and asset review

| Area | Dark treatment |
| --- | --- |
| Header and navigation | Light signature ink, current-page accents, outlined contact action, focus rings, mobile menu, and darker scrim. Toggle stays available inside the open menu's keyboard focus boundary. |
| Engraved hero | Original engraving blended into a midnight ground; directional overlay preserves reading contrast and image detail. An inset ring preserves the exact light-mode geometry. Paper-colored action stays distinct. |
| Selected projects | Separate card, chrome, nested interface, annotation, and artwork surfaces; adjusted evidence states, tags, routing fields, arrows, and hover elevation. |
| Work index and library | Selected and unselected filter states, clear link accents, restrained separators, and readable project notes. |
| Services | Six homepage services, all six detail sections, jump links, problem statements, delivery notes, and the three-step process. |
| Tools | Original brand colors sit on small neutral tiles, including marks that need a light backing. |
| About | Silver typography, ultramarine monogram, reduced grain, disclosure, and principles panel. |
| Contact | Readable email, copy button, status message, guidance, and external link. |
| Case-study demos | All nine pass, hold, and stop scenarios; selected radio indicator, check values, status icon, live announcement, and focus states. |
| Case-study body | Contents navigation, metrics, workflow steps, approach list, decisions, boundaries, and next-project links. |
| Walkthroughs | Three new dark SVG covers generated from the same documented project facts. Light covers and video behavior are retained. |
| Actual evidence | Original n8n and Slack screenshots remain accurate, framed in dark surfaces without inversion or altered colors. |
| Footer | Recolored original vector engraving, softer signature, reading overlay, separators, and contact links. |
| Other views | 404 and both archived homepage demos, including their select menus and error/hold states. Historical standalone color-study swatches retain their own intentional palettes. |
| Accessibility | Keyboard toggle, pressed state, visible focus, reduced motion, forced-color selection outline, and a light paper treatment for printing. |

Dark SVGs and poster covers are committed. Regenerate them with `npm run assets:dark`; normal builds need no image tooling or extra dependencies. The favicon remains dark ink on a light tile, which stays legible in either browser appearance. Social sharing images remain the existing public brand assets.

## Verification

`npm run check` builds every document and checks static links and metadata. The client JavaScript budget includes both theme scripts.

`npm run check:theme` uses a locally installed Playwright package and an already running preview. If Playwright is supplied outside this project, set `PLAYWRIGHT_MODULE` to its absolute package directory. Set `PREVIEW_URL` to test a different local port. Browser tooling is only used during development and is not shipped with the website.

`npm run check:toggle` tests the diamond animation itself in both directions at mobile and desktop sizes, using 150% device scaling. It captures the midpoint of the actual view transition, verifies its origin at the button, checks isolation from page-navigation animations and cleanup, and exercises rapid input, keyboard activation, persistence, the open mobile menu, reduced motion, and the unsupported-browser fallback.

`npm run check:theme-default` verifies the first painted frame is light on every public page with both light and dark system settings. It also checks saved dark preferences, navigation, cleared or invalid preferences, and storage denial.

`npm run check:hero` compares the hero, engraving, text, and controls before and after both theme switches at six viewport widths, with normal and reduced motion at 150% device scaling. Their positions and dimensions must remain identical. It also verifies the toggle is circular.

The browser suite checks 10 routes in both appearances at 320, 390, 768, 1024, and 1440px, saves desktop/mobile screenshots to `output/theme-review/`, and exercises the light default regardless of system appearance, theme persistence, tab synchronization, the mobile menu, keyboard activation, all interactive samples, filters, video controls, copy feedback, storage denial, print styles, reduced motion, and JavaScript-disabled content. Video embedding is intercepted during tests so the test does not contact Loom.
