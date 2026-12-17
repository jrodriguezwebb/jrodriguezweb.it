# Core Web Vitals and performance

Verified 2026-12-17. Good thresholds are assessed at the 75th percentile of page loads, segmented by mobile and desktop. Thresholds describe user experience, not a promise of ranking gains.

| Metric | Good | What it measures |
| --- | --- | --- |
| LCP | ≤ 2.5 seconds | Loading performance |
| INP | ≤ 200 milliseconds | Responsiveness across qualifying interactions |
| CLS | ≤ 0.1 | Visual stability |

## Field and lab evidence

- Field data comes from real visits, typically the Chrome UX Report (CrUX) when available. Search Console groups URLs using field data. It may be unavailable for low-traffic routes and is not a per-user diagnostic.
- Lab runs such as Lighthouse/PageSpeed Insights diagnostics use a controlled device/network profile. They help reproduce and diagnose problems but are not the same as field Core Web Vitals.
- Record device class, URL or template, data source, date range, run conditions and percentile. Do not call a lab score “real-user CWV.”
- Use TTFB and resource waterfalls as diagnostic signals. TTFB is not a Core Web Vital.

## Investigation sequence

1. Establish whether the issue appears in field data, lab data or both.
2. Identify the affected page templates and user segments.
3. Inspect the LCP element and its discovery/priority, main-thread work and long tasks affecting INP, and layout-shift sources affecting CLS.
4. Evaluate image sizing/format, font loading, caching, compression, render-blocking CSS/JS, code splitting, third-party scripts and lazy loading against the specific bottleneck.
5. Re-run the same lab scenario after a fix and wait for an adequate field sample before claiming a real-user improvement.

Do not optimize solely for a perfect Lighthouse number. Document trade-offs and compare a representative set of routes.

## Official references

- [Google: Core Web Vitals and Search](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Google: page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [web.dev: LCP](https://web.dev/articles/lcp)
- [web.dev: INP](https://web.dev/articles/inp)
- [web.dev: CLS](https://web.dev/articles/cls)
- [Chrome UX Report](https://developer.chrome.com/docs/crux)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
