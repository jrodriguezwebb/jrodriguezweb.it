# Official sources and verification notes

Sources checked 2026-12-17. Re-open current documentation during audits involving changed products, policy, metrics or feature eligibility. Prefer first-party sources and attach the source URL to each finding.

## Agent Skills format and discovery

- [Agent Skills specification](https://agentskills.io/specification)
- [Codex skills](https://developers.openai.com/codex/skills/)
- [Claude Code skills](https://code.claude.com/docs/en/skills)
- [OpenCode skills](https://opencode.ai/docs/skills)

The project keeps one canonical skill directory and exposes it through each agent's supported project discovery path. Re-check the vendor documentation before changing those paths.

## Search crawling, ranking and policies

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google crawling and indexing](https://developers.google.com/search/docs/crawling-indexing)
- [Google robots meta and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization)
- [Google Search ranking systems](https://developers.google.com/search/docs/ranking/ranking-systems-guide)
- [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search Console](https://search.google.com/search-console/about)

## Performance, structured data and media

- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [web.dev Web Vitals](https://web.dev/articles/vitals)
- [Chrome UX Report](https://developer.chrome.com/docs/crux)
- [Google supported structured data](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Schema.org](https://schema.org/)
- [Google image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [Google video SEO](https://developers.google.com/search/docs/appearance/video)

## Bing and AI crawlers

- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- [Bing IndexNow](https://www.bing.com/webmasters/help/indexnow-0z209wby)
- [OpenAI crawler documentation (search and training controls)](https://developers.openai.com/api/docs/bots)
- [llms.txt community proposal](https://llmstxt.org/) — non-official and experimental; not a search engine requirement.

## Accessibility, security and analytics

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
- [Google Analytics events](https://developers.google.com/analytics/devguides/collection/ga4/events)
- [Search Console and Analytics linking](https://support.google.com/analytics/answer/10737381)

## Framework documentation

- [Next.js metadata](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Angular prerendering](https://angular.dev/guide/prerendering)
- [Vue SSR](https://vuejs.org/guide/scaling-up/ssr.html)
- [Nuxt SEO and metadata](https://nuxt.com/docs/getting-started/seo-meta)
- [SvelteKit page options](https://svelte.dev/docs/kit/page-options)
- [Astro SEO](https://docs.astro.build/en/guides/seo/)
- [WordPress reading settings](https://wordpress.org/documentation/article/settings-reading-screen/)

## Limits

- Official guidance describes eligibility, policies, recommended metrics and tools; it does not expose the complete search ranking algorithm.
- A public documentation page can change. Re-check technical thresholds and supported search features before reports that depend on them.
- Platform analytics are not a complete cross-platform view. Label the source, timeframe, sample and access limitation.
