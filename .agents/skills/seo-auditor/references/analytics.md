# Search analytics and monitoring

Verified 2026-12-17. Query, click, landing-page and conversion data describe different parts of a journey and have different sampling, privacy, attribution and reporting limits.

## Data sources

- Google Search Console reports search impressions, clicks, CTR, average position, indexing and enhancements for Google. Bing Webmaster Tools provides analogous engine-specific reports. These are not interchangeable with third-party rank trackers.
- GA4 measures configured events and key events on the site. It does not expose every organic search query; link Search Console when useful and permitted.
- Use a clear event taxonomy for meaningful business actions, validate with Realtime/DebugView, deduplicate events and document consent mode and collection constraints.
- Report organic performance with date range, device, property, landing-page scope and comparison baseline. Average position is an aggregate metric, not a stable ranking for every user or query.
- Segment branded/non-branded, country and device where data volume supports reliable interpretation. Avoid attributing a change to an SEO edit without ruling out seasonality, algorithm changes, site releases and tracking changes.
- Record annotations for releases and migrations. Compare comparable periods and mention data latency, low sample size and privacy thresholds.
- Monitor conversions and lead quality with first-party measurement that respects applicable consent and privacy requirements; do not infer consent requirements from this skill.

## Official references

- [Search Console performance report](https://support.google.com/webmasters/answer/7576553)
- [Search Console indexing overview](https://support.google.com/webmasters/answer/7440203)
- [Bing Webmaster Tools help](https://www.bing.com/webmasters/help/)
- [Set up GA4 events](https://developers.google.com/analytics/devguides/collection/ga4/events)
- [GA4 key events](https://support.google.com/analytics/answer/13128484)
- [Link Search Console and Analytics](https://support.google.com/analytics/answer/10737381)
- [GA4 Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4)
