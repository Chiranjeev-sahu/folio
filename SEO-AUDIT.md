# Portfolio SEO execution audit

Checked 3 December 2026. Site: https://chiranjeev.me. Eight intended public URLs were fetched fresh with full head markup, content and links. The source remains Next.js/React/TypeScript. See `SEO-RESEARCH.md` for the cited primary-source research and longer-term plan.

## Baseline observations

- All eight public pages returned HTTP 200, declared self-referencing HTTPS canonicals, and allowed indexing. The sitemap and robots.txt were accessible; robots.txt permits the public site and excludes the historical design archives.
- Search Console showed the homepage indexed and seven pages crawled but not indexed. Google had successfully read the eight-URL sitemap on 3 December. A fresh homepage live inspection allowed crawling and indexing and fetched successfully. No manual-action or security issues were reported.
- The seven-day performance report showed one homepage impression and zero clicks. This sample cannot establish a stable rank or keyword demand.
- Metadata existed, but titles such as “How I can help” and “Let’s talk” did little to identify the actual services. Case studies linked to other projects but lacked contextual links to related service sections.
- No reliable search-volume, keyword-difficulty, backlink-total or competitor-traffic measurement was obtained. A third-party provider catalogue was inspected; catalogue entries were not reported as measurements. The existing LinkedIn identity is retained, without associating unrelated namesakes with this portfolio.

## Implemented

| Page | Search intent / title emphasis | Other changes |
|---|---|---|
| Home | Full name + freelance GTM engineer | Clear role and offering in the existing about paragraph; approved hero unchanged. |
| Work | GTM engineering projects and case studies | Intro describes actual research, outbound and inbound builds; ItemList reflects the three visible projects. |
| Services | GTM engineering and automation services | Clear service heading/intro; six accurate Service entities linked to the existing provider identity. |
| About | Full name + freelance GTM engineer | Visible introduction explicitly identifies the person and actual work; ProfilePage retained. |
| Contact | Contact the named engineer about GTM projects | More specific briefing copy and ContactPage type; existing email/LinkedIn preserved. |
| AI GTM Engine | AI lead research and qualification | Assessment scope remains explicit; related services and a project-contact action added. |
| Outbound | Apollo, Clay and HubSpot outbound automation | Draft/sandbox limits remain explicit; related services and contact links added. |
| Speed-to-Lead | n8n lead routing and CRM automation | Sandbox scope remains explicit; related service and contact links added. |

All eight pages have distinct titles/descriptions consistent with their content. Sitemap `lastmod` and page `dateModified` use a stable source-controlled date for this substantive update; rebuilding alone does not change it. Social metadata uses matching search titles and an absolute video URL. Canonical and index/follow rules are preserved. One SVG card's accessible name was simplified to its own visible content after a lab warning.

No thin keyword/location landing pages, fake reviews, fabricated client results, invented business address, or unverified video publication dates were added. Service schema is semantic description, not a promise of a Google rich result. No unrelated external profile was edited, and no link-building messages were sent.

## Validation and performance limits

- Production build, TypeScript, eight-page export checks, and `scripts/check-seo.mjs` validate page metadata, canonical URLs, sitemap dates, parseable structured data and project-to-service connections.
- Accessibility checks cover all eight public pages at 390px and 1440px in both themes. The initial pass reported zero automated WCAG violations across those 32 combinations; Lighthouse separately identified the SVG accessible-name issue corrected in this update.
- Mobile Lighthouse diagnostics are retained under ignored `output/seo-review/`. Local SEO/accessibility/best-practice scores were 100, but simulated performance was 52–54 with significant main-thread work. These are lab observations, not field Core Web Vitals or ranking predictions. The first run overlapped accessibility tests; a subsequent isolated run still flagged performance.
- Actual 4× CPU-throttled long-task experiments with grain, viewport blur, and SVG shadows disabled one at a time did not establish an improvement beyond run variation. No approved visual was removed based on those experiments. Lighthouse's exact 10,000ms “Other” task is a simulation cap, not proof of a literal ten-second application function. Further work needs a repeatable trace and real-user field evidence. [Lighthouse throttling](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md)

## Indexing and next steps

After publication, request indexing once for each of the eight intended public URLs through Search Console and record the actual accepted/failed/quota-limited outcome separately. A request enters Google's processing queue; it does not establish that a URL is indexed. Do not submit robots.txt, sitemap.xml, redirects, 404s, assets, or historical design archives as search landing pages.

The highest remaining growth work is useful first-hand proof and genuine references: publish real implementation notes when there is new evidence worth sharing, link the portfolio from profiles/repositories the owner controls, and earn relevant references from actual work. No ranking deadline or top-position promise is justified. Evaluate branded and non-branded landing-page impressions over comparable periods once data exists. Do not buy links or generate filler articles to increase page count.

Sources: [Google title guidance](https://developers.google.com/search/docs/appearance/title-link), [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), [sitemap dates](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

## Update, 30 December 2026

- Search Console: 140 impressions and no clicks since 30 November. Fifteen URLs are indexed. None of the six queries it lists is about hiring a GTM engineer.
- The profile page warning was `Invalid datetime value for dateModified`. The date had no time or offset. `src/data/search.ts` now stores both, and `check-seo.mjs` rejects a date without them.
- Added `/hire-gtm-engineer/` for people deciding whether to hire one. Its copy is in `src/data/hiring.ts`, and every figure in it comes from the linked case study. It is linked from the home page, About and every footer.
- FAQ markup was left out. The page answers questions in visible text, and the markup would add nothing for a visitor.
