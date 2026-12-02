import { test, expect } from '@playwright/test';

test.describe('subscription enquiry flow', () => {
  test('plan button opens modal with plan prefilled and validates', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-plan="yearly"][data-open-modal]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const dialog = page.locator('dialog [data-modal-panel]:not([hidden])');
    await expect(dialog.getByLabel(/Selected plan/)).toHaveValue('Yearly plan');
    await expect(dialog.getByLabel(/Subscription price/)).toHaveValue('A$180');
    await expect(dialog.getByLabel(/Subscription duration/)).toHaveValue(/14 months/);

    await dialog.getByRole('button', { name: 'Send Enquiry' }).click();
    await expect(dialog.getByText('Please enter your full name.')).toBeVisible();
    await expect(dialog.getByText('This field is required.').first()).toBeVisible();
    await expect(dialog.getByText('Please confirm that you agree to continue.')).toBeVisible();
  });

  test('successful submission shows enquiry-only message; Escape closes', async ({ page }) => {
    let posted = '';
    await page.route('**/', async (route) => {
      if (route.request().method() === 'POST') {
        posted = route.request().postData() ?? '';
        return route.fulfill({ status: 200, body: 'ok' });
      }
      return route.continue();
    });
    await page.goto('/');
    await page.locator('[data-plan="monthly"][data-open-modal]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const dialog = page.locator('dialog [data-modal-panel]:not([hidden])');
    await dialog.getByLabel('Full name').fill('Test Person');
    await dialog.getByLabel('Phone or WhatsApp number').fill('+61 400 000 000');
    await dialog.getByLabel('Device type').selectOption({ index: 1 });
    await dialog.getByLabel(/I agree/).check();
    await dialog.getByRole('button', { name: 'Send Enquiry' }).click();
    await expect(dialog.getByRole('status')).toContainText('enquiry only');
    expect(posted).toContain('form-name=subscription-enquiry');
    expect(posted).toContain('plan-price=A%2417');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('server error shows error state', async ({ page }) => {
    await page.route('**/', (route) =>
      route.request().method() === 'POST' ? route.fulfill({ status: 500 }) : route.continue(),
    );
    await page.goto('/');
    await page.locator('#site-header [data-open-modal="trial"]').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const dialog = page.locator('dialog [data-modal-panel]:not([hidden])');
    await dialog.getByLabel('Full name').fill('Test Person');
    await dialog.getByLabel('Phone or WhatsApp number').fill('+61 400 000 000');
    await dialog.getByLabel('Device type').selectOption({ index: 1 });
    await dialog.getByLabel('Message').fill('Hello');
    await dialog.getByLabel(/I agree/).check();
    await dialog.getByRole('button', { name: 'Request Free Trial' }).click();
    await expect(dialog.getByRole('status')).toContainText('could not send');
  });

  test('contact form blocks invalid phone number', async ({ page }) => {
    await page.goto('/#contact');
    const form = page.locator('#contact-form');
    await form.getByLabel('Full name').fill('Test Person');
    await form.getByLabel('Phone or WhatsApp number').fill('abc');
    await form.getByLabel(/I agree/).check();
    await form.getByRole('button', { name: 'Send Enquiry' }).click();
    await expect(form.getByText('Please enter a valid phone number')).toBeVisible();
  });
});
