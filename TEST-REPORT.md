# Test Report (local, 29 Nov 2026)

| Check | Result |
|---|---|
| `npm run lint` (ESLint + Prettier) | Pass |
| `npm run check` (astro check) | 0 errors, 0 warnings |
| `npm run build` | Pass, 5 pages + sitemap |
| `npm audit` | 0 vulnerabilities |
| Playwright (Chromium), 17 tests | 17 pass |

Playwright covers: plan modal prefill (name/price/duration), validation errors, mocked success and 500 error states, Escape closes modal, invalid email, mobile menu closes and heading not hidden under header, FAQ (14 items), no horizontal overflow at 320/375/430/768/1024/1440, pricing from central config incl. no banned terms (iptv/4k/8k/counts/ppv), SEO title/canonical/single H1/JSON-LD (no ratings), WhatsApp URL encoding, legal pages, robots and sitemap.

Build output checks: no inline scripts besides JSON-LD, 4 statically detectable Netlify forms, no empty `tel:`/`mailto:`/`wa.me` links, no "IPTV".

## Lighthouse (mobile, simulated throttling, local `astro preview` on a slow Windows laptop)
| Category | Score |
|---|---|
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |
| **Performance** | **69–71 (target 95: NOT met locally)** |

LCP 1.9–2.1 s and CLS 0 meet targets. Total Blocking Time (2.1–2.8 s) is dominated by style/layout work, not scripting (JS is 5.7 KB). The simple privacy-policy page scores only 74 on the same machine (benchmark index ~700), so the environment is a large factor. **Not confirmed**: re-measure on a Netlify deploy preview (and via PageSpeed Insights). If it stays low, next candidates: remove `backdrop-filter` on header, reduce full-width radial gradients, simplify `text-wrap: balance`.

## Not yet tested
- Real Netlify Forms submissions (needs deploy preview)
- Cross-browser (Firefox/Safari), screen reader pass, real device test
- WhatsApp links with a real number (unit-tested with a dummy number only)
