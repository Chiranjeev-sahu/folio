# Launch: chiranjeev.me

The static build is configured for **https://chiranjeev.me**. `SITE_URL` overrides that origin when building for another canonical domain. `GOOGLE_SITE_VERIFICATION` optionally adds the Search Console verification meta tag; never use a Google password or API credential as that value.

Run `npm ci`, `npm run build`, then `npm run check`. The checks validate local assets, document language, page headings, structured-data syntax, canonical URLs and sitemap membership. Next.js produces the static site in `out/`. The site has no database or email-sending backend. Production pages use Google Analytics 4 stream `G-E2ZQYPBKNE`.

## Domain connection

The registered Sites project is recorded in `.openai/hosting.json`. Hosting and custom-domain verification are separate. After successful publication, attach `chiranjeev.me` using Sites and use only the DNS values returned by that operation. The apex hostname needs the returned A records and any verification records. Do not invent an IP address or delete unrelated email/MX/TXT records. Custom-domain HTTPS is active only after the host verifies the records and issues its certificate.

## Search setup after the domain is live

1. Verify `https://chiranjeev.me/` loads without an authentication gate and the canonical URLs match it.
2. In Google Search Console, add the domain property and verify it using Google's exact DNS TXT value. Alternatively use the URL-prefix property and the optional verification meta tag.
3. Submit `https://chiranjeev.me/sitemap.xml` and inspect the homepage, About page and project URLs.
4. Link the portfolio from the user's LinkedIn profile and other profiles they control, consistently using **Chiranjeev Kumar Sahu**. Such profile edits require the user's instruction; none have been made automatically.
5. Monitor indexing and search performance after Google processes the site. Indexing and first-place rankings are not guaranteed.

Prototype pages under `/explore/` and `/colours/` are excluded from the sitemap, use noindex, and are disallowed in robots.txt. Public pages are static HTML with unique descriptions, canonical links, Person/WebSite/WebPage data and project breadcrumbs. The hero can use the first name while metadata and profile text retain the full identity.

Sources: [Google SEO guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Search Console verification](https://support.google.com/webmasters/answer/9008080).

## Publishing future changes

The Next.js migration is isolated on `codex/nextjs-port`. Do not merge or publish it until the user explicitly approves the migration. GitHub tag `pre-nextjs-v22` and branch `backup/pre-nextjs-v22` preserve the production source before migration.

Retain the existing project ID. Follow the Sites source helper workflow to push a source commit, package the matching build and deploy that saved version. Use the current audience from Sites. Never put temporary source credentials in the repository, a shell command or a file.
