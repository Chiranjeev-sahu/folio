# Search indexing and ranking research

Checked 3 December 2026. Scope: the eight public portfolio routes, the current Next.js production source, and primary Google Search Central / Next.js documentation. This is a research and prioritisation memo; the execution log should separately record changes deployed and indexing requests accepted.

## What the evidence currently establishes

Search Console checks supplied by the site owner’s agent show the homepage indexed, seven other pages “Crawled – currently not indexed,” a successful eight-URL sitemap read on 3 December, one search impression and zero clicks, and no manual-action or security warnings. These are account observations, not independent search-volume or ranking measurements. The indexed homepage proves discovery is functioning; it does not prove every page is eligible, competitive, or likely to rank for commercial queries.

The reviewed source already has static/SSR page content, individual page metadata, self-referencing HTTPS canonicals, robots directives, a sitemap, crawlable navigation, Person/WebSite/ProfilePage markup and project breadcrumbs. The case studies contain specific implementation choices, sample results, and explicit sandbox/assessment limitations. Those are strengths to preserve. Google's guidance prioritises original value, first-hand knowledge, and satisfying the intended visitor; it does not prescribe adding words or a particular framework merely to satisfy an SEO score. [People-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## Priorities

| Priority | Finding / opportunity | Action | Verification |
|---|---|---|---|
| P0 | Seven URLs are known and crawled but not selected for the index | Inspect each intended public URL; resolve actual fetch/noindex/canonical problems if found, then request indexing once where eligible. Record Google's result and any quota limit. | URL Inspection verdict, live fetch, indexability, canonical selection; check again after Google processes requests. |
| P1 | Several titles/introductions favour editorial names over the actual service intent | Keep the approved hero, but make titles and supporting copy directly identify the person, GTM engineering services, and what each project demonstrates. | Distinct rendered titles/descriptions; visible copy consistent with those titles; GSC query/page impressions over time. |
| P1 | Project pages demonstrate capability but their next action mainly links to another project | Add relevant contextual links from project outcomes to the corresponding service section and contact page. Keep service-to-project proof links. | Every public page reachable through ordinary anchors; descriptive, natural link text; no orphaned new pages. |
| P1 | Off-site reputation and references are not measured | Make useful proof easy to cite. Where the user controls existing profiles/repositories, plan relevant links back to the portfolio; pursue genuine references from actual work, not manufactured endorsements. | Confirm each public link actually exists; monitor GSC referring links and branded impressions. No backlink count is established here. |
| P2 | Sitemap has locations but no modification dates | Add truthful, stable per-route dates only when significant content, links, or structured data changed. Never use every build's current time as a pretend content update. | Generated `<lastmod>` values match source/change history; sitemap remains successful in Search Console. |
| P2 | Videos are click-created embeds rather than discoverable initial-page video players | Treat this as a future video-search opportunity, separate from ordinary text indexing. Add a real watch experience and verified metadata before pursuing video rich results. | Google can discover the embed without clicking; legitimate publication data; validated video structured data; indexed watch page. |
| P2 | Search Console has no Core Web Vitals field data yet | Preserve the approved animation and measure the production page on mobile. Fix observed render delays/layout shifts, not hypothetical score deductions. | Record LCP/INP/CLS field data when available; use lab runs as diagnostic evidence only. |

Google says requesting a crawl can take days to weeks and does not guarantee indexing. Repeatedly submitting the same URL does not accelerate crawling; sitemap discovery is also not a promise of inclusion. Google's Indexing API is specifically for supported job-posting or livestream-event pages, so it is not a bulk indexing shortcut for this portfolio. [Recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [Indexing API scope](https://developers.google.com/search/apis/indexing-api/v3/using-api)

## Search-intent map

These are proposed audience/query groups inferred from the actual offering, not measured keyword-volume forecasts. Do not add every phrase to every page.

| Route | Primary intent | Useful emphasis |
|---|---|---|
| `/` | Person name + GTM engineer; independent GTM builder for founders | Full identity, concrete services, proof links, direct contact. Keep the approved visual headline. |
| `/about/` | Who is Chiranjeev Kumar Sahu / Chiranjeev Sahu? | Clear identity, current work, first-hand approach, scope, and the real LinkedIn profile. |
| `/services/` | Hire a freelance GTM engineer; custom GTM applications; outbound automation; AI research tools | When each service is useful, inputs, deliverable, what is excluded, and a related build. |
| `/work/` | GTM engineering portfolio / automation projects | Group projects by problem, retain specifics, and explain that they demonstrate capability rather than production campaign returns. |
| `/work/ai-gtm-engine/` | AI lead research and qualification workflow | Evidence capture, current-contact checks, independent email verification, gating before scoring, and actual sample scope. |
| `/work/ai-powered-outbound/` | Apollo / Clay / HubSpot outbound workflow | ICP audit, factual personalisation, verified contacts, withheld records, draft-only limitations. |
| `/work/speed-to-lead/` | n8n inbound lead routing / CRM handoff | Tally intake, Apollo enrichment, deterministic scoring, associated HubSpot records and signed Slack decisions. |
| `/contact/` | Contact the named engineer / discuss a GTM workflow | Explicit contact title, existing real email, and practical briefing prompts. |

Google recommends concise, descriptive, distinct titles and warns against stuffing terms or repeating boilerplate. Examples to evaluate against the final copy: “Chiranjeev Kumar Sahu | Freelance GTM Engineer”; “GTM Engineering Services | Chiranjeev Kumar Sahu”; “AI Lead Research & Qualification — AI GTM Engine.” These are writing proposals, not ranking promises. [Title-link guidance](https://developers.google.com/search/docs/appearance/title-link)

## Content improvements worth making

1. **Explain a founder’s decision.** Add concrete service context where missing: what problem this solves, what the founder provides, what the delivered tool/workflow includes, and a proof link. Distinguish custom application development from operating live outbound campaigns. Do not invent pricing, delivery schedules, customers, testimonials, conversion improvements, or availability.
2. **Connect the evidence.** A relevant project can link to “custom outbound workflow development” or “inbound lead-routing services” when that describes the destination. Use ordinary `<a href>` links and concise human-readable anchor text; additional repeated keyword links are not useful. [Crawlable link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
3. **Deepen only with original material.** A future technical write-up can show a real validation rule, redacted example, failure case, schema, or walkthrough from these builds. Create a separate indexable page only when it answers a distinct useful question. Do not generate thin city/service permutations, generic AI blog posts, or external case-study copies just to increase page count.
4. **Keep identity consistent.** The current full name, alternate name, LinkedIn link, and WebSite entity already give Google coherent identity signals. Add only real, verified profiles or identifiers. A generic keyword site name should not replace the person's actual name; Google chooses site names algorithmically. [Site-name guidance](https://developers.google.com/search/docs/appearance/site-names)

## Technical changes and non-changes

- Preserve self-canonicals, index/follow on the intended public routes, HTTPS access, sitemap membership, and server-rendered text. Use Next.js's existing Metadata API rather than client-injecting page titles after load. [Next.js Metadata API](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- An accurate sitemap modification date is useful; `<priority>` and `<changefreq>` are ignored by Google. There is no need to fabricate those fields or change dates on every deployment. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Validate schema against visible facts. The existing Person/ProfilePage/Breadcrumb structures are more credible than fake ratings, a fictional LocalBusiness address, unsupported credentials, or unverified statistics. Adding schema does not guarantee a rich result. [Structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- Existing case-study Loom players are created after a click. For video discovery, Google must be able to find the video without depending on user interaction. A proper indexed watch page, discoverable player, stable thumbnail, and genuine upload metadata are prerequisites to investigate; these case studies can remain useful text results without them. Do not invent `uploadDate` for `VideoObject`. [Video SEO](https://developers.google.com/search/docs/appearance/video), [VideoObject requirements](https://developers.google.com/search/docs/appearance/structured-data/video)
- A good Lighthouse score is not a ranking guarantee. Core Web Vitals use real-user experience signals; local tests are diagnostics, and “no data” does not mean a passing or failing field result. [Google page-experience guidance](https://developers.google.com/search/docs/appearance/page-experience)

## What cannot be established from this research

There is no defensible target-query search volume, keyword difficulty score, backlink total, competitor traffic estimate, or stable position claim in the evidence reviewed. One impression and a reported average position from that tiny sample do not establish a repeatable rank. Do not forecast “top three,” “first page,” or a time-to-rank from this data.

The new site's age and its connections from other websites may matter, but that is a hypothesis rather than a diagnosed cause of the seven excluded pages. Google lists newness and limited links among common reasons for delayed indexing. [Indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)

## Measurement after publication

- Maintain a dated list of the eight intended URLs and their inspected/indexing-request outcomes.
- Recheck indexed count, excluded reasons, and Google-selected canonicals after Google has processed the changes; do not reset validation or resubmit unchanged pages daily.
- Track branded versus relevant non-branded impressions/clicks in GSC by landing page, country, and device. Compare comparable periods once enough data exists.
- Track actual contact actions separately from ranking; do not treat bot visits, developer visits, or a sitemap fetch as prospective-customer traffic.
- Document observed crawl failures, duplicate canonicals, resource failures, or field-performance problems if they emerge. Fix evidence-backed defects before adding more SEO features.
