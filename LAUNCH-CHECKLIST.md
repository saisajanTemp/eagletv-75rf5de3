# Production Launch Checklist

Nothing has been deployed. Do not point DNS or deploy to production until every blocker is ticked.

## Blockers
- [ ] Written proof Eagle TV Australia is authorised to distribute all content it sells (see CONTENT-REVIEW.md §1)
- [ ] `src/config/site.ts` filled: whatsapp, phone, email, supportHours, registeredName, abn (build warning list is empty)
- [ ] `pricing.gstIncluded` set; prices and promo periods re-confirmed in `src/data/plans.ts`
- [ ] Sports card: written proof of sports distribution rights (or set `features.sports=false`)
- [ ] "Works on all devices" claim verified on every device type (or narrow the wording)
- [ ] Plan inclusions, languages, categories, devices, payment methods confirmed
- [ ] `trial.terms` filled with real trial terms
- [ ] Real logo supplied (replace `Logo.astro`, `public/logo.svg`, `favicon.svg`, then `node scripts/generate-assets.mjs` needs `sharp`: `npm i -D sharp`)
- [ ] Privacy, Terms and Refund pages reviewed by a lawyer; `[Business owner: …]` markers removed
- [ ] Testimonials: add genuine permitted reviews and set `features.testimonials = true`, or leave hidden

## Netlify
- [ ] Repo pushed to GitHub, site linked, branch `main`, build `npm run build`, publish `dist`
- [ ] Deploy preview: submit all four forms (contact, trial, subscription, device) and see them in Netlify > Forms
- [ ] Notification email configured (Site configuration > Forms > Form notifications)
- [ ] Spam filtering and form limits reviewed
- [ ] Re-run Lighthouse (mobile) on the preview: target 95/95/95/100 (see TEST-REPORT.md)

## Domain
- [ ] Choose primary domain (`eagletvaustralia.com`, per canonical) and redirect `www` to it
- [ ] Export and keep existing email DNS records (MX, SPF, DKIM, DMARC) before changing nameservers
- [ ] Enable HTTPS (Let's Encrypt) and force HTTPS
- [ ] Add Search Console property; set `PUBLIC_SEARCH_CONSOLE_VERIFICATION`; submit `/sitemap-index.xml`

## Analytics / Ads (optional)
- [ ] Privacy policy updated, `analytics.enabled = true`, `PUBLIC_GA_MEASUREMENT_ID` set, CSP extended
- [ ] Google Ads only after blocker 1 resolved
