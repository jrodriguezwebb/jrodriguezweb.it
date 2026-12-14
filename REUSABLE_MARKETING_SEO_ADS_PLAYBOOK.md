# Reusable Marketing, SEO, Analytics & Ads Playbook

Vendor-neutral playbook for building and auditing conversion-focused web pages
and their ad campaigns. Sector-agnostic: about method, structure, policy and
measurement — not about any specific business.

---

## 1. Landing page architecture

Use this section order for any conversion-focused service/product page:

```
Hero → Trust/proof → Core offering → Supported variants/options →
Why us → Process → Real work (gallery) → Reviews →
Warranty/conditions → FAQ → Location → Quote/contact CTA
```

Rules:

- A landing page answers, in order: what is offered, where, what problems are
  handled, why trust you, what happens next, how to contact.
- A landing page is **not** a long brand brochure. Keep it conversion-focused.
- **One unique page per offering.** Do not clone by find-replacing the
  product/service name. Shared brand language stays short; specific sections are
  written around the actual customer problem.
- **Keep language versions separate** (e.g. EN vs ES) for clean advertising, SEO
  and conversion tracking. Never mix two languages on one page.
- One primary H1 per page, logical H2/H3 hierarchy, one canonical URL per language.

## 2. Above-the-fold pattern

- Eyebrow: `CITY + CATEGORY`.
- H1 = offering + location.
- Sub-headline = one clear benefit/next step (no hype).
- Body = one short paragraph: what you do, what the customer gets.
- One **primary CTA** + 1–2 secondary max. Never 5 competing buttons.
- Trust line: 3–4 short proof points, all verifiable.

## 3. Copy rules (every page)

- Natural, correct language: spelling, grammar, capitalization, punctuation.
- Consistent terminology site-wide (define once, reuse exactly).
- **Do not repeat** "best / affordable / fastest / expert / trusted" without
  concrete proof attached.
- **No promises you can't keep operationally** — same-day service, guaranteed
  outcomes, lifetime warranty for everything, unauthorized accreditation claims.
- Warranty wording must match the **actual** policy and exclusions.
- Paragraphs: 2–4 sentences. Strong headings, scannable cards.
- Use the city naturally in title/H1/body/location — do not stuff it everywhere.
- **Real facts only** for years in business, counts, ratings, turnaround,
  warranties. Wire dynamic numbers to a reliable source.
- Avoid: cheap badges, crowded sections, excessive accent color, generic stock
  imagery, flashing animation, walls of text, "cheapest/lowest price", keyword
  stuffing.

## 4. CTA system

| Role | Label |
|------|-------|
| Primary | Get a Free Consultation / Request an Evaluation |
| Secondary | Request a Quote |
| Utility | Call Now \| Text Us \| Get Directions |
| Navigation | Explore X \| View All Services |

- Phone = click-to-call (`tel:`) on mobile; SMS uses the real number (`sms:`).
- Directions link opens the **exact verified address**, not an approximation.
- Sticky mobile Call/Text/Quote controls are fine — keep them restrained.

## 5. Ad platform policy compliance (high-value, generic)

### 5.1 The golden rule

Publish a claim because it describes a **real, approved offering** — never
because "it helps the platform approve". Rewording a service category does not
change eligibility; certain categories (e.g. regulated services, third-party
support) are governed by platform policy regardless of phrasing.

### 5.2 Two problems reviewed separately

1. **Destination not working** — functional/access problem. A page opening in
   your browser does NOT prove the platform's crawler can reach it. Check URL,
   server response, redirects, crawler access (robots.txt, firewall, CDN, auth
   screens), HTTP 200, 403/404/5xx, timeouts, redirect loops.
2. **Ad eligibility** — verified for the **specific offering and ad**. Good copy
   and a working site do not substitute for that evaluation.

### 5.3 Common policy areas to check

| Area | What it covers |
|------|----------------|
| Third-party/regulated services | Support, repairs, recovery, licensed categories |
| Destination not working | Unreachable/error destinations |
| Destination not crawlable | Crawler blocked by robots/firewall/auth |
| Misrepresentation | Fake claims, false identity, hidden offer |
| Destination requirements | Mismatch between ad and landing content |
| Appeal process | Fixing a disapproval, disputing a decision |
| Circumventing systems | Trying to dodge review |

### 5.4 Practical review procedure

1. **Log the exact reason** for each disapproval: campaign, offering, final URL,
   exact reason, date of last change, review-in-progress status. Don't assume all
   rejections share one cause.
2. **Separate technical fixes from policy review.** After changing a destination,
   check the resulting status/review. Appeal only when the issue is fixed or you
   have a real basis to dispute. Don't stack appeals while one is processing.
3. **Never hide the offer**: don't present a consumer service as business-only if
   it isn't; don't show the platform a different page than the user gets; don't
   hide content in images; don't swap domains just to dodge review.
4. **Keep a decision log**: support replies, case ID, destination proof, reviewed
   ad version. Publication and ad activation are **separate decisions**.
5. **Never call a page "platform-approved"** based on your own tests.

### 5.5 Support message template

> We operate **[business]**, an **[category]** business in **[city]**. Our ads have
> been disapproved, and we need clarification on the policy reasons for each
> affected ad. Please review the actual offerings, ads and destinations and
> identify the applicable requirements. We are not claiming authorization we do
> not hold or requesting an exception based solely on having a physical location.
> We can provide the affected ad details and corrected destination URLs. Please
> advise whether the specific offer is eligible and what substantiated changes,
> if any, are required.

### 5.6 Identity rules (Misrepresentation)

- Identify the business honestly; state independence where relevant.
- Do not add logos, certifications, partner status or "official" language you
  aren't accredited for.
- Disclaimer pattern: *"[Brand] is an independent business. Third-party names
  identify compatible products/services and do not imply affiliation or
  endorsement."*

## 6. Technical SEO checklist

| Item | Work |
|------|------|
| Canonical hostname | Pick www or non-www; 301 every alternate HTTP/HTTPS/host variant to it |
| Canonical tags | Self-referencing `rel="canonical"` on every indexable page, matching preferred HTTPS URL + trailing-slash convention |
| Sitemap | Only canonical, indexable URLs; no redirects/errors; submit in Search Console |
| Robots/indexing | No accidental `noindex`, blocked CSS/JS, staging domains, or duplicate indexable versions |
| Titles/meta | Unique title + meta description per important page; match actual offering + location |
| Headings | One clear H1 per page, logical H2/H3 |
| Image ALT | Descriptive ALT on every image (not keyword stuffing) |
| Internal linking | Descriptive links among related pages; no orphan pages |
| URL consistency | Clean URLs; one format across links, sitemap, canonicals, redirects |
| Schema | Validate structured data — facts must match visible business info |
| Open Graph | `og:title`, `og:description`, `og:image`, `og:url`, correct share image |
| Twitter/X card | `twitter:image`, `twitter:site`, `summary_large_image` |
| Mobile | Fix small tap targets, horizontal overflow, responsive layout |
| Images | Compress, size to display, explicit width/height, WebP/AVIF, lazy-load below fold |
| Performance | Minify CSS/JS, keep caching/compression, optimize hero/LCP media |
| Security/email | HTTPS + auto-renew, HSTS suitability, SPF/DKIM/DMARC, review exposed emails |

### Core Web Vitals

- **LCP**: optimize the hero media; reduce payload; preload only critical assets;
  avoid unnecessary autoplay/network cost.
- **CLS**: explicit dimensions on every image/media so content doesn't jump.
- Preserve passing behaviours after deploy: **asset compression + cacheability**.

### Security / email authentication

- **DMARC**: verify SPF + DKIM first, then publish an appropriate DMARC record and
  monitor reports before stricter enforcement.
- **HSTS**: verify HTTPS redirects, then configure `Strict-Transport-Security`
  safely if compatible with hosting/CDN.
- **SSL**: confirm certificate auto-renewal.
- **Public email exposure**: keep contactability, consider form/anti-scraping.

## 7. Local SEO & trust

- Use the **exact same** business name, address, phone, hours (NAP) everywhere.
- Keep the business profile aligned with the site; earn legitimate reviews.
- Show **real** reviews and link to the source. Never invent or rewrite
  testimonials in a way that changes meaning.
- Add a clear location section + directions on high-intent pages.
- Keep structured data factual and consistent with the visible site.
- Verify listing sites before creating duplicates.
- **Do not buy bulk backlinks.** Prefer legitimate local, supplier, community and
  industry mentions (quality over quantity).

## 8. Analytics & conversion tracking

- Preserve **GA4 / Google Tag Manager** through any redesign; verify tags fire
  **once** (no duplicates).
- Track **meaningful leads only**: calls, form submissions, directions, quote
  requests. Test each conversion after launch.
- **A failed submission must not count as a sent submission.** Fire the conversion
  only on confirmed delivery. Register call clicks, text clicks and real form
  submits **separately**.
- Enhanced conversions: implement per current platform requirements if enabled;
  verify diagnostics after deploy.
- Search Console: verify ownership, canonical behaviour, sitemap submission,
  indexing, Core Web Vitals after launch.
- Keep analytics properties separate per brand/site unless deliberately merged.

## 9. UX / conversion details

- Show confirmation **after** submission and track it as a conversion.
- Forms ask only what's needed: name, contact method, subject, issue, optional
  message/photo.
- Keep address/directions visible without hunting through the footer.
- One consistent button style, one accent colour.
- Use FAQ accordions for secondary detail instead of long copy blocks.
- **No autoplay audio.** Animations subtle, non-blocking, performance-friendly.
- Accessibility: keyboard nav, visible focus states, contrast, form labels,
  descriptive links.

## 10. Forms & data handling (privacy-by-default)

- **Minimum fields**: name, contact, subject/model, description. Email + photo
  optional. Add specific fields only where useful.
- **Never collect** passwords, codes, ID documents, or personal files.
- On-site notice pattern: *"Do not submit passwords, codes, or personal files.
  Review our Privacy Policy before submitting."*
- Authorization pattern (if applicable): *"I confirm that I own this item or am
  authorized to submit it."*
- Confirmation pattern: *"Thank you. Your request has been submitted to
  [Business]. We will review the information and contact you about the next step.
  Submission does not confirm a price or appointment."*
- Error pattern: *"Your request could not be sent. Please try again or call
  [phone]."*
- The privacy policy must describe the **real** process: who receives requests,
  how they're protected, third parties involved, retention. A short on-form notice
  does **not** replace a full policy or legal review.

## 11. Trust & claims vocabulary

**Avoid** (unless operationally verified per case):

- blanket "same-day" / instant turnaround
- "guaranteed result"
- "lifetime warranty" for everything
- "authorized / certified / partner / official" without accreditation
- fabricated counts, ratings, or turnaround times

**Safe patterns**:

- "An evaluation may be needed for an accurate quote."
- "Turnaround depends on scope, availability, and workload."
- "Outcomes depend on condition and cannot be guaranteed."
- "Qualifying work may include warranty coverage on the completed service. We
  explain term and exclusions before you authorize work."
- Standard exclusions to state explicitly: misuse, impact, liquid/water damage,
  tampering, unrelated faults.

**Process block** (reusable shape): Tell us what you need → Get an evaluation →
Review your options → Authorize the work.

## 12. Brand / visual direction

- Positioning: premium local specialist — precise, capable, trustworthy,
  established.
- Visual: minimal aesthetic. Strong neutral foundation, generous whitespace, **one
  restrained accent colour**, large typography, subtle motion, real photography.
- Signature moves: full-width feature section, offering cards with real images.
- Imagery priority: real work, real people, real premises. Never present generated
  images as proof of real work, staff, or facilities.

## 13. Pre-launch / handoff checklist

- Proofread every visible page in the target language.
- Confirm all URLs work or have correct 301 redirects; no staging URLs in nav,
  canonicals or sitemap.
- Test every menu item, CTA, Call, Text, Directions and form.
- Test desktop, tablet, multiple mobile widths.
- Check titles, meta descriptions, H1s, canonicals.
- Check new images: compression, dimensions, ALT.
- Validate structured data. Test social share previews.
- Test GA4/GTM and **all** conversion events (call/text/form).
- Post-launch: Search Console indexing/sitemap, PageSpeed/Lighthouse.
- Verify DNS/email changes didn't break mail delivery.
- Re-verify hours, address, contact and service claims one final time.
- Provide the owner a backup/export + short list of all major changes.
- Return the checklist marked `Completed / Not Applicable / Needs Follow-up` with
  evidence (screenshots, test results, DNS changes, redirect rules, analytics
  notes).

## 14. Meta-rules (audits, client work)

- Third-party audit findings can be outdated or false-positive — **re-verify
  against the live production site** before changing config.
- Domain registration, cert expiry, listing presence, backlink counts and traffic
  estimates must be rechecked, not accepted as current facts.
- Never claim ad eligibility, ranking, technical functioning, legal compliance, or
  availability the owner hasn't confirmed.
- Separate concerns: **content publication, technical fixes, and ad activation are
  three separate decisions.**

## 15. Quick templates

- **SEO title:** `[Offering] in [City], [State] | [Brand]`
- **Meta description:** `[Offering] in [City] for [problem 1], [problem 2] and
  [problem 3]. Contact [Brand] for an evaluation and estimate.`
- **H1:** `[Offering] in [City], [State]`
- **Sub-headline:** one benefit, no hype.
- **FAQ shape:** cost? · how long? · is it safe/guaranteed? · can you handle X? ·
  do I need an appointment?
