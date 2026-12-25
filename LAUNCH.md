# Launch: chiranjeev.me

The static build is configured for **https://chiranjeev.me**. `SITE_URL` overrides that origin when building for another canonical domain. `GOOGLE_SITE_VERIFICATION` optionally adds the Search Console verification meta tag; never use a Google password or API credential as that value.

Run `npm ci`, `npm run build`, then `npm run check`. The checks validate local assets, document language, page headings, structured-data syntax, canonical URLs and sitemap membership. Next.js produces the static site in `out/`. The site has no database or email-sending backend. Production pages use Google Analytics 4 stream `G-E2ZQYPBKNE`.

## Search setup after the domain is live

1. Verify `https://chiranjeev.me/` loads without an authentication gate and the canonical URLs match it.
2. In Google Search Console, add the domain property and verify it using Google's exact DNS TXT value. Alternatively use the URL-prefix property and the optional verification meta tag.
3. Submit `https://chiranjeev.me/sitemap.xml` and inspect the homepage, About page and project URLs.
4. Link the portfolio from the user's LinkedIn profile and other profiles they control, consistently using **Chiranjeev Kumar Sahu**. Such profile edits require the user's instruction; none have been made automatically.
5. Monitor indexing and search performance after Google processes the site. Indexing and first-place rankings are not guaranteed.

Prototype pages under `/explore/` and `/colours/` are excluded from the sitemap, use noindex, and are disallowed in robots.txt. Public pages are static HTML with unique descriptions, canonical links, Person/WebSite/WebPage data and project breadcrumbs. The hero can use the first name while metadata and profile text retain the full identity.

Sources: [Google SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Search Console verification](https://support.google.com/webmasters/answer/9008080).

## Publishing future changes

Since 25 December 2026, `chiranjeev.me` is served by the Vercel project `folio`. Every push to `main` on GitHub builds and publishes the site. `vercel.json` serves the static export exactly as built, so `.html` demo addresses keep working; without it Vercel drops the extension and those links return 404.

DNS is managed at Namecheap: one A record for `@` points to `216.198.79.1` (Vercel). Leave the Zoho MX, SPF, DKIM and DMARC records and the Google verification record in place. The previous OpenAI Sites addresses were `162.159.143.30` and `172.66.3.26`.
