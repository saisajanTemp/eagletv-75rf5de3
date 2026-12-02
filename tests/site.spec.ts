import { test, expect } from '@playwright/test';
import { siteConfig } from '../src/config/site';
import { plans } from '../src/data/plans';
import { whatsappLink, whatsappMessage } from '../src/utils/whatsapp';

test('SEO metadata, single H1, structured data', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(
    'Eagle TV Australia | Multilingual Entertainment & Flexible TV Plans',
  );
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
    'href',
    'https://eagletvaustralia.com/',
  );
  await expect(page.locator('h1')).toHaveCount(1);
  const ld = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}',
  );
  const types = ld['@graph'].map((n: { '@type': string }) => n['@type']);
  expect(types).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'Service']));
  expect(JSON.stringify(ld)).not.toMatch(/aggregateRating|review/i);
});

test('pricing matches config and avoids false claims', async ({ page }) => {
  await page.goto('/#plans');
  for (const p of plans) {
    await expect(page.locator(`article[aria-labelledby="plan-${p.id}"]`)).toContainText(
      `A$${p.price}`,
    );
  }
  await expect(page.locator('article[aria-labelledby="plan-yearly"]')).toContainText(
    'Extended Access',
  );
  await expect(page.getByText('Works on all devices')).toHaveCount(3);
  await expect(page.locator('article[aria-labelledby="plan-half-yearly"]')).toContainText(
    '≈ A$12.86',
  );
  await expect(page.locator('article[aria-labelledby="plan-yearly"]')).toContainText('≈ A$12.86');
  const body = (await page.locator('body').innerText()).toLowerCase();
  for (const banned of ['iptv', '4k', '8k', '16000', '50000', 'ppv']) {
    expect(body).not.toContain(banned);
  }
});

test('nav anchors resolve, mobile menu closes after selection', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.locator('#mobile-menu').getByRole('link', { name: 'FAQ' }).click();
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page.locator('#faq-title')).toBeInViewport();
  await page.waitForTimeout(800);
  const top = await page.locator('#faq-title').evaluate((e) => e.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(70);
});

test('FAQ accordion toggles', async ({ page }) => {
  await page.goto('/#faq');
  const first = page.locator('#faq details').first();
  await first.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  expect(await page.locator('#faq details').count()).toBe(14);
});

for (const width of [320, 375, 430, 768, 1024, 1440]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const over = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(over).toBeLessThanOrEqual(0);
  });
}

test('no empty or placeholder contact links are rendered', async ({ page }) => {
  await page.goto('/');
  const bad = page.locator(
    'a[href="tel:"], a[href="mailto:"], a[href^="https://wa.me/?"], a[href^="https://wa.me//"]',
  );
  expect(await bad.count()).toBe(0);
});

test('WhatsApp URLs are encoded and use central pricing', () => {
  const original = siteConfig.contact.whatsapp;
  siteConfig.contact.whatsapp = '61400000000';
  try {
    expect(whatsappLink('general')).toBe(
      'https://wa.me/61400000000?text=' +
        encodeURIComponent(
          'Hello Eagle TV Australia, I would like to know more about your entertainment subscriptions.',
        ),
    );
    expect(whatsappMessage(plans[0])).toContain('monthly subscription advertised at A$17');
    expect(whatsappLink(plans[2])).toContain('A%24180');
  } finally {
    siteConfig.contact.whatsapp = original;
  }
});

test('legal pages, robots and sitemap', async ({ page, request }) => {
  for (const p of ['/privacy-policy/', '/terms-and-conditions/', '/refund-policy/']) {
    const r = await page.goto(p);
    expect(r?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  }
  expect((await request.get('/robots.txt')).ok()).toBeTruthy();
  expect((await request.get('/sitemap-index.xml')).ok()).toBeTruthy();
});
