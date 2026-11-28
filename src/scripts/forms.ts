import { track } from './analytics';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s().-]{8,20}$/;

function setError(input: HTMLElement, message: string): void {
  const err = document.getElementById(`${input.id}-error`);
  if (!err) return;
  err.textContent = message;
  err.hidden = !message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function validate(form: HTMLFormElement): HTMLElement[] {
  const invalid: HTMLElement[] = [];
  const name = form.querySelector<HTMLInputElement>('[name="name"]');
  const email = form.querySelector<HTMLInputElement>('[name="email"]');
  const phone = form.querySelector<HTMLInputElement>('[name="phone"]');
  const consent = form.querySelector<HTMLInputElement>('[name="consent"]');

  if (name) {
    const ok = name.value.trim().length >= 2;
    setError(name, ok ? '' : 'Please enter your full name.');
    if (!ok) invalid.push(name);
  }

  const emailVal = email?.value.trim() ?? '';
  const phoneVal = phone?.value.trim() ?? '';
  if (email) setError(email, '');
  if (phone) setError(phone, '');
  if (email && phone) {
    if (!emailVal && !phoneVal) {
      setError(email, 'Please provide an email address or a phone number.');
      invalid.push(email);
    } else {
      if (emailVal && !EMAIL_RE.test(emailVal)) {
        setError(email, 'Please enter a valid email address.');
        invalid.push(email);
      }
      if (phoneVal && !PHONE_RE.test(phoneVal)) {
        setError(phone, 'Please enter a valid phone number, e.g. +61 400 000 000.');
        invalid.push(phone);
      }
    }
  }

  if (consent) {
    setError(consent, consent.checked ? '' : 'Please confirm that you agree to continue.');
    if (!consent.checked) invalid.push(consent);
  }
  return invalid;
}

function encode(form: HTMLFormElement): string {
  const data = new FormData(form);
  const params = new URLSearchParams();
  data.forEach((v, k) => params.append(k, String(v)));
  return params.toString();
}

export function initForms(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-form-status]')!;
    const summary = form.querySelector<HTMLElement>('[data-form-error-summary]')!;
    const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
    const label = form.querySelector<HTMLElement>('[data-submit-label]')!;
    const original = label.textContent ?? 'Send';
    let busy = false;

    const clear = () => {
      status.textContent = '';
      status.className = 'text-sm';
      summary.hidden = true;
      summary.textContent = '';
    };
    form.addEventListener('form:reset', clear);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return; // prevent duplicate submissions
      clear();

      const invalid = validate(form);
      if (invalid.length) {
        summary.textContent = `Please fix ${invalid.length === 1 ? 'the highlighted field' : 'the highlighted fields'} and try again.`;
        summary.hidden = false;
        invalid[0].focus();
        return;
      }

      busy = true;
      submit.disabled = true;
      label.textContent = 'Sending…';
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encode(form),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        form.reset();
        status.className = 'rounded-xl border border-success/50 bg-success/10 p-3 text-sm';
        status.textContent =
          'Thank you. Your enquiry has been sent. Our team will contact you soon. This is an enquiry only and does not confirm a purchase or activate a service.';
        track(form.dataset.successEvent ?? 'form_success');
      } catch {
        status.className = 'rounded-xl border border-danger/60 bg-danger/10 p-3 text-sm';
        status.textContent =
          'Sorry, we could not send your enquiry. Please try again, or contact us on WhatsApp.';
      } finally {
        busy = false;
        submit.disabled = false;
        label.textContent = original;
      }
    });

    // Clear a field's error as the user corrects it.
    form.addEventListener('input', (e) => {
      const t = e.target as HTMLElement;
      if (t.getAttribute('aria-invalid')) setError(t, '');
    });
  });
}
