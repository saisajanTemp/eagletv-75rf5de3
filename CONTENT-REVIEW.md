# Content and Compliance Review – Eagle TV Australia

Reviewed: existing site https://eagletvaustralia.com/ (29 Nov 2026) against the new build.
This is a working document for the business owner. It is not legal advice.

## 1. Launch blockers

1. **Content licensing / authorisation (unresolved).** The old site advertises 16,000+ channels, 50,000 movies/TV, PPV, "all top sports" and an "adult" category, with no business identity, licence or rights information. The owner has said authorisation is **not yet verified**. Until Eagle TV Australia can show it is licensed or contracted to distribute the content it sells in Australia, do **not** launch or run Google Ads. Unlicensed retransmission of copyrighted channels is a copyright issue and will be rejected by Google Ads (counterfeit / unauthorised content policies).
2. **Missing business identity.** Registered name, ABN, phone, WhatsApp number, email, support hours (all empty in `src/config/site.ts`). The site hides empty values and `npm run build` warns, but a site that takes payment by bank transfer/PayID without identifying the seller is not launchable.
3. **Refund/cancellation conditions** are drafted generically; owner must confirm real terms, including free-trial conditions.
4. **GST statement** (`pricing.gstIncluded` is unset, so the site tells visitors to ask). Confirm and set.
5. **Legal review** of the three policy drafts (placeholders marked `[Business owner: …]`).
6. **Netlify form test** on a deploy preview (forms cannot be tested locally).

## 2. Existing claims that require verification (kept in softened form)
| Old claim | New site treatment |
|---|---|
| "Android devices only" (old site) | Replaced on 1 Dec 2026 at the owner's instruction with "Works on all devices" (cards, pricing note, FAQ, Terms). **Owner-asserted, not yet substantiated:** test and confirm support on every device type you claim (iOS, Apple TV, Roku, Fire TV, smart TVs). A false "all devices" claim is a misleading-conduct (ACL) and Google Ads unreliable-claims risk. Device cards still show only the Android-based examples. |
| Prices A$17 / A$90 (+1 mo) / A$180 (+2 mo) | Kept exactly, driven from `src/data/plans.ts`. Confirm still current. |
| Inclusions: live channels, movies/TV on demand, 7-day catch-up, Full HD, sports, 24/7 support | Shown as generic bullets **without counts**: live TV channels, movies/series on demand, catch-up on supported programmes, HD where available, customer support. "Sports" card enabled by the owner on 1 Dec 2026 (`features.sports=true`); sports distribution rights must be confirmed in writing before launch or ads. "7 days" and "24/7" dropped. Confirm each. |
| Bank transfer and PayID only | Kept (`pricing.paymentMethods`). Confirm. |
| Free trial available | Kept generically; duration/conditions not invented (`trial.terms` empty). |
| Language list | Reduced to the brief's set. Old list had many more (Nepali, Arabic, etc.) and "Other international languages" is a generic chip. Confirm each language is actually offered. |
| "Free installation" | Removed; replaced with "setup guidance". Confirm what is offered. |

## 3. Claims removed (unsupported or risky)
- "Best Indian IPTV in Australia" / "best IPTV service" (superlative, unsubstantiated)
- "4K and 8K quality", "Full HD", "Indian 4K" (quality guarantees)
- "16000+ / 15000+ channels" (also contradictory), "50000 movies and TV shows", "one of the largest movie libraries"
- "All Live TV, VOD, PPV, all sports and so much more" (unlimited-access claim)
- "24/7 live chat / 24/7 customer service" (no channel or hours shown)
- "For adults", "PPV" categories, "ENGLISH MOVES", "GR-PREMIUM" etc.
- "Any device, anytime, anywhere"
- The word "IPTV" throughout (including the page title and FAQ)
- Two testimonials (Satheesh Sharma, Ram Narayan): unverified, undated, conflicting tenure (2 years vs 6 months), inconsistent brand name. Testimonials section is **hidden** (`features.testimonials=false`).
- Third-party checkout/trial links (app.popt.in): replaced with on-site enquiry forms and WhatsApp.

## 4. Assets requiring permission / provenance
- **Logo:** the old `eagle_TV_logo.png` was not available. The site uses an **original placeholder** mark and wordmark (`public/logo.svg`, `favicon.svg`, `Logo.astro`). Supply the real logo (with rights confirmation).
- All imagery is original generated SVG (hero, category cards, why-us panel, OG image). No posters, channel/league logos, celebrities or third-party brand marks are used.
- Font: Inter (SIL OFL), self-hosted via `@fontsource-variable/inter`. Native-script text uses system fonts (Nirmala UI / Noto) as real text.

## 5. Missing business information
Registered business name, ABN, phone, WhatsApp, email, support hours, address (optional), service coverage, social accounts, GA4 / Google Ads IDs, Search Console token, free-trial terms, refund conditions, connection/device limits, minimum internet speed (not stated, FAQ is non-committal), confirmed language and category lists.

## 6. Missing subscription conditions to disclose
Trial duration/conditions; number of simultaneous connections; GST; refund timeframe; activation turnaround; what happens at end of period (currently stated as no auto-renewal: confirm); support hours.

## 7. Advertising compliance notes (Google Ads / Search spam policies)
- Same content is served to all visitors; no cloaking, geo/UA-conditional content, hidden text or keyword stuffing.
- Prices and durations are shown in full with total payable; effective monthly cost shown for both multi-month plans and neither is claimed cheaper.
- No fake urgency, countdowns, fake discounts, or popups (modals open only on user click).
- Business identity, contact details and policies are required by Google's *Misrepresentation* and *Unreliable claims* policies: they are **currently blank** (blocker 2).
- Google Ads' *Enabling dishonest behaviour / Counterfeit goods* and copyright policies apply to services that retransmit protected content. Resolve blocker 1 first.
- No claim of Google approval or guaranteed ad approval is made.
- Analytics is off by default; no PII is ever sent in events (names, emails, phones, messages excluded).

## 8. Other notes
- The site never describes an enquiry as a purchase or activation.
- Netlify Forms free tier limits (100 submissions/month at time of writing) and spam filtering costs: check current Netlify pricing.
- `X-Frame-Options`, CSP, HSTS and nosniff are set in `netlify.toml`. If GA is enabled, extend the CSP as noted there.
