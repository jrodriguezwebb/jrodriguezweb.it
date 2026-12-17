# On-page SEO

Verified 2026-12-17. These checks improve clarity and result presentation; they do not prescribe a keyword density, ideal title length or guaranteed snippet.

## Page identity and content

- Give each important page a specific, readable `<title>` that describes its content and distinguishes it from neighboring pages. Search engines may form title links from other page signals, so the HTML title is not a guaranteed display string.
- Write a concise, accurate meta description when it helps summarize the page. Search engines can instead generate snippets from visible page text; length is constrained by display context, not a universal character limit.
- Use a descriptive main heading and a logical heading structure that helps readers navigate. Do not add headings solely to hit a numerical hierarchy rule or use a required number of H1 elements as an assumed ranking factor.
- Match the page's actual purpose and likely user need. Use relevant terms naturally in prominent text, headings, link labels and image alternatives where they accurately describe the content. Do not keyword-stuff.
- Make the primary content accessible in meaningful HTML. Use semantic elements and document language metadata; valid HTML is useful for interoperable rendering but is not a direct ranking guarantee.

## Images, links and navigation

- Use contextual, descriptive `alt` text for informative images. Use empty `alt` for decorative images, and avoid repeating surrounding text or stuffing keywords.
- Link to useful internal destinations with descriptive anchor text and ordinary crawlable links. Avoid generic anchors when a clear label is possible, and check that important destinations are not orphaned.
- Add breadcrumbs when they help users understand hierarchy. Structured breadcrumbs may make a supported search feature eligible; they are not required on every site.
- Use Open Graph and X/Twitter Card metadata to control social sharing previews. They are separate from Google title/snippet generation and should point to relevant, accessible media.

## Verification

Inspect server HTML and rendered output for titles, descriptions, language, headings, image alternatives and link destinations. Compare social metadata using each platform's current preview/debug tools when available. Evaluate text for usefulness and accuracy manually; automated length checks cannot establish quality or search intent fit.

## Official references

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Control snippets in Google Search](https://developers.google.com/search/docs/appearance/snippet)
- [Title links in Google Search](https://developers.google.com/search/docs/appearance/title-link)
- [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images)
- [Google HTML link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Google Search result appearance](https://developers.google.com/search/docs/appearance/)
- [Open Graph protocol](https://ogp.me/)

X/Twitter preview conventions are platform-specific and can change. If an audit depends on a particular card type, verify it in the current X developer documentation rather than relying on a legacy URL.
