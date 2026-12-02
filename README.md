# Eagle TV Australia website

Static single-page marketing site: Astro 7, TypeScript, Tailwind CSS 4, Lucide icons, Netlify Forms. No backend, database or client framework.

> **Status:** built and tested locally, **not deployed**. See [CONTENT-REVIEW.md](CONTENT-REVIEW.md) and [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md) before launch.

## Commands
```bash
npm install
npm run dev        # http://localhost:4321
npm run lint       # ESLint + Prettier check
npm run check      # astro check (types)
npm run build      # static output in dist/
npm run preview    # serve dist/
npm test           # Playwright (builds + previews automatically; run `npx playwright install chromium` once)
```
Node 22.23.4+ (Astro 7). Netlify uses Node 24 (`netlify.toml`, `.nvmrc`).

## Where to edit
| What | File |
|---|---|
| Contact, ABN, hours, social, feature flags, trial terms, GST, payment methods | `src/config/site.ts` |
| Prices and plan durations (single source) | `src/data/plans.ts` |
| Languages, devices, categories, FAQs, testimonials | `src/data/*.ts` |
| Colours / typography tokens | `src/styles/global.css` (`@theme`) |
| WhatsApp message templates | `src/utils/whatsapp.ts` |

Empty config values are hidden on the site and `npm run build` prints which launch-critical fields are still empty. Changing a price updates cards, modals, WhatsApp text, forms, terms page and JSON-LD.

## Deploy (Netlify) – do after approval
1. Create a GitHub repo and push: `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <url> && git push -u origin main`.
2. Netlify > Add new site > Import from Git > select repo, branch `main`. Build `npm run build`, publish `dist` (read from `netlify.toml`).
3. Environment variables: `PUBLIC_CONTACT_PHONE`, `PUBLIC_WHATSAPP_NUMBER`, optional `PUBLIC_GA_MEASUREMENT_ID`, `PUBLIC_SEARCH_CONSOLE_VERIFICATION`. Never add secrets (all `PUBLIC_` values ship to browsers).
4. Deploy previews are automatic for pull requests. Use one to test all four forms.
5. Forms: Site configuration > Forms: confirm `customer-enquiry`, `free-trial`, `subscription-enquiry`, `device-compatibility` appear; add email notifications; review spam filtering and plan limits.
6. Domain: Domain management > add `eagletvaustralia.com`, set it as primary, add `www` as an alias (Netlify redirects to the primary). Before changing nameservers copy all existing MX/SPF/DKIM/DMARC records so business email keeps working. Netlify provisions HTTPS automatically; enable "Force HTTPS".
7. Rollback: Deploys > pick an earlier successful deploy > Publish deploy.
8. Search Console: add property, set the verification env var, submit `https://eagletvaustralia.com/sitemap-index.xml`.

## Analytics
Off by default. To enable: set `analytics.enabled = true`, supply the GA4 ID, update the privacy policy and add Google domains to the CSP in `netlify.toml`. Only event names are sent (`free_trial_click`, `plan_select`, `whatsapp_click`, `*_success` after a real successful submission); never names, emails, phones or messages.

## Structure
`src/components/{layout,sections,forms,ui}`, `src/scripts` (header, modal on native `<dialog>`, form submit to Netlify), `src/pages` (home, 3 legal pages, 404), `tests`, `scripts/generate-assets.mjs` (icons/OG image; needs `npm i -D sharp`).
