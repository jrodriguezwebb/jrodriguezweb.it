# Framework and rendering guidelines

Verified 2026-12-17. Detect the framework from manifests and configuration, then verify the built and deployed output. Framework choice alone does not establish SEO readiness.

## Detection and inspection

- Check dependency manifests, lockfiles, route files and build configuration. Report the evidence used to identify a framework and note ambiguity in monorepos or hybrid projects.
- Inspect representative route templates in raw HTTP HTML and a browser-rendered DOM. Check titles, descriptions, canonical, robots directives, headings, links, structured data, locale and primary text.
- Test production-like output, including trailing slashes, dynamic routes, error states, query parameters, redirects and environment-specific robots settings. Review view-source and crawler-rendering behavior where available.
- Confirm key content and navigation do not depend solely on post-interaction JavaScript. If the framework uses client rendering, validate how search crawlers can render and access the content.

## Framework cues

- **Next.js:** Use route metadata APIs appropriate to the app/router and verify generated HTML for each route. Check static/dynamic rendering, `robots`, canonical, alternates and sitemap output.
- **Angular:** Consider its SSR/prerendering options for public routes; test hydrated and non-hydrated HTML and route metadata.
- **React:** React is a library, not a rendering mode. Identify the router/build host and verify server-rendered, generated or client-rendered responses.
- **Vue/Nuxt:** Verify SSR/SSG output and route metadata; inspect hydration and client navigation behavior.
- **SvelteKit:** Verify route load/render configuration, prerendering rules, response headers and page metadata in generated/deployed HTML.
- **Astro/static HTML:** Check generated files, build-time data freshness, canonical URLs, redirects and deployment headers.
- **WordPress:** Inspect the active SEO/plugin output, canonical and robots behavior, XML sitemap sources, template title/description uniqueness and cache/CDN HTML.
- **SPAs:** Keep URL state crawlable, update title/canonical consistently, avoid empty shell pages for important content, and provide robust server fallback/HTTP status behavior.

These are inspection prompts, not prescriptions to migrate frameworks. Compare rendering strategies against constraints and test the actual deployment.

## Official references

- [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Angular prerendering](https://angular.dev/guide/prerendering)
- [Vue server-side rendering](https://vuejs.org/guide/scaling-up/ssr.html)
- [Nuxt SEO and meta](https://nuxt.com/docs/getting-started/seo-meta)
- [SvelteKit page options](https://svelte.dev/docs/kit/page-options)
- [Astro SEO guide](https://docs.astro.build/en/guides/seo/)
- [WordPress search visibility](https://wordpress.org/documentation/article/settings-reading-screen/)
