# Technical SEO

Verified 2026-12-17. Treat crawlability, indexability, ranking and presentation as separate stages. A successful fetch or sitemap submission is not proof of indexing or ranking.

## HTTP response audit

- Require an explicit public HTTP(S) URL before any network request. Use GET, not HEAD alone, and record the request URL, UTC timestamp, exact status, response content type and final URL.
- Build the page inventory from the supplied URL and, for site-wide scope, every same-site loc in the XML sitemap. Check each in-scope URL. If limits prevent a complete check, list the untested URLs and mark them NOT_TESTED.
- Request each hop separately. Capture the full response headers and Location; follow same-site redirects manually, record every status and destination, detect loops/chains, and stop before following an off-site redirect without authorization.
- Preserve repeated header values and case-insensitive names. Redact cookies, authorization and secrets from reports. Review X-Robots-Tag, Link, Content-Type, caching, and relevant transport/security headers alongside status.
- Judge the status against the intended resource state. Check 200 bodies for soft 404s; distinguish permanent from temporary moves; do not flag an expected 404/410 for removed content. A missing optional header or unavailable tool output is not a confirmed SEO failure.
- Preserve access blocks, bot challenges, 429 and transient 5xx as observed states; do not infer their cause or retry in a way that increases load. Mark content inaccessible for review when intent or access policy is unclear.


## Crawl and index controls

- Confirm the preferred host and HTTPS URL return the expected response; consolidate alternate host/protocol variants with permanent redirects when the move is permanent. Keep internal links, canonical hints and sitemaps aligned.
- `robots.txt` controls crawler access. It does not remove a URL from an index. A crawler must be able to fetch a page to see its `noindex` directive; do not disallow URLs whose noindex status needs to be read.
- Use `meta robots` for HTML and `X-Robots-Tag` for non-HTML resources. Check production headers and rendered HTML, including staging flags that might have leaked.
- Canonical annotations are hints. Prefer one consistent canonical URL, a self-referencing canonical on indexable pages, and direct internal links to that URL. Do not use canonical as a substitute for a redirect or as a way to deindex a page.
- XML sitemaps should contain absolute, canonical, indexable URLs that return successful responses. Keep `lastmod` accurate; a sitemap aids discovery but does not guarantee crawl or inclusion.
- Use crawlable `<a href>` links to expose important pages. Identify orphan pages, excessive click depth, broken links, redirect chains, loops, soft 404s and unintended duplicate URL variants.
- Use parameter/facet controls only after checking whether parameter URLs have distinct search value. Avoid creating unbounded crawl spaces. Google recommends focusing crawl-budget work on very large or rapidly changing sites.

## Rendering and application behavior

- Compare the HTTP response source with the browser-rendered DOM. Confirm the title, main text, canonical, robots directives, links, structured data and locale content are present to users and crawlers.
- Server rendering, static generation and prerendering can improve the initial HTML, but no framework or rendering mode guarantees indexing. Make critical content and links available without requiring an interaction, and test rendered output for the actual crawler and route.
- Ensure CSS and JavaScript required to render the page are accessible. Validate client-side navigation, canonical changes, hydration, error states and pagination on representative routes.
- For pagination, expose crawlable links between sequential pages where users need them; do not assume a `rel=next/prev` annotation is an indexing signal.

## Monitoring and change signals

- Use Google Search Console URL Inspection, Page Indexing and sitemap reports, and Bing Webmaster Tools URL Inspection/site reports to distinguish fetched, indexed, excluded and canonical-selected states.
- IndexNow can notify Bing and participating engines about added, changed or deleted URLs. It is a notification protocol, not an indexing guarantee and not a replacement for a sitemap or correct response.
- For a large site, use server logs to compare verified crawler requests with intended URL inventory. Do not infer crawl-budget problems from a small site without evidence.

## Official references

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)
- [Robots meta and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Sitemaps overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization)
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- [IndexNow](https://www.bing.com/webmasters/help/indexnow-0z209wby)
