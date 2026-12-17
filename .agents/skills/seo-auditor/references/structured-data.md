# Structured data

Verified 2026-12-17. Schema.org defines a shared vocabulary. Search engines decide which vocabulary terms and properties they use for particular search features. Semantic validity, feature eligibility and ranking are separate questions.

## Implementation rules

- Prefer JSON-LD for Google Search features where it fits the page. Validate JSON syntax, vocabulary types/properties, required fields for the specific feature, crawl access, policy compliance and consistency with visible content.
- Mark up the page users can see. Do not use hidden, misleading, stale or fabricated values. Model one real entity consistently, with stable identifiers where useful.
- `Organization`, `Person`, `WebSite`, `Service`, `Offer`, `Article` and other Schema.org types can describe entities. Their existence in Schema.org does not make them Google rich-result types.
- Check the current Google Search Gallery before assigning rich-result eligibility. Valid markup can enable eligibility but does not guarantee display; eligibility does not establish a ranking boost.
- Keep `sameAs` links accurate and controlled by the entity. Use `BreadcrumbList` only when the represented hierarchy reflects the actual page path.
- Product, LocalBusiness, VideoObject, Article/BlogPosting and other feature types have feature-specific required properties, policies and page-context rules. Review those rules at audit time.
- Google limits FAQ rich results to well-known authoritative government and health sites; do not recommend FAQPage markup as a general rich-result strategy. Google removed HowTo rich results from Search.

## Verification tools

Use the [Rich Results Test](https://search.google.com/test/rich-results) for supported Google feature eligibility checks and [Schema Markup Validator](https://validator.schema.org/) for broader Schema.org syntax/vocabulary validation. Neither proves display, ranking or factual accuracy. Inspect the indexed URL in Search Console when access is available.

## Official references

- [Schema.org developers](https://schema.org/docs/developers.html)
- [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google supported structured data gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google FAQ rich result changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes)
- [Google Organization data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google Article data](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Google Product data](https://developers.google.com/search/docs/appearance/structured-data/product)
- [Google Video data](https://developers.google.com/search/docs/appearance/structured-data/video)
- [Google LocalBusiness data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
