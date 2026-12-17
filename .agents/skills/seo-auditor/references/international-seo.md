# International and multilingual SEO

Verified 2026-12-17. A locale is a language/region audience, not merely a translated URL prefix.

## Localized versions

- Serve genuinely localized page content and stable URLs. Set the document `lang` attribute correctly for accessibility and language tooling; Google says it determines page language algorithmically rather than from `lang` or `hreflang` alone.
- Use one `hreflang` method (HTML, HTTP headers or sitemap) consistently. Each version should list itself and the other alternates with reciprocal return links. Use valid language and optional region codes; `x-default` can identify a fallback page.
- Each translated version should normally have its own canonical in the same language. Do not canonicalize all locales to one language page; check localized URL maps for redirect, noindex and 404 mismatches.
- Ensure alternate links are absolute and refer to indexable pages. For country-specific currency, contact, legal and shipping information, make the content and targeting explicit.
- Avoid relying only on IP or browser-language redirects that prevent users and crawlers from reaching alternatives. Provide visible language/region navigation.
- For query analysis and editorial review, compare equivalent page pairs rather than mechanically duplicating terms across languages.

## Official references

- [Google localized versions and hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google international site overview](https://developers.google.com/search/docs/specialty/international/)
- [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization)
- [W3C language declarations](https://www.w3.org/International/questions/qa-html-language-declarations)
- [BCP 47 language tags](https://www.rfc-editor.org/rfc/bcp/bcp47.txt)
