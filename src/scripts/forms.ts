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
  const fields = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    'input:not([type=hidden]):not([name=bot-field]), select, textarea',
  );

  fields.forEach((el) => {
    const value = el.value.trim();
    let message = '';
    if (el.type === 'checkbox') {
      if (el.required && !(el as HTMLInputElement).checked)
        message = 'Please confirm that you agree to continue.';
    } else if (el.required && !value) {
      message = el.name === 'name' ? 'Please enter your full name.' : 'This field is required.';
    } else if (el.name === 'name' && value.length < 2) {
      message = 'Please enter your full name.';
    } else if (el.name === 'email' && value && !EMAIL_RE.test(value)) {
      message = 'Please enter a valid email address.';
    } else if (el.name === 'phone' && value && !PHONE_RE.test(value)) {
      message = 'Please enter a valid phone number, e.g. +61 400 000 000.';
    }
    setError(el, message);
    if (message) invalid.push(el);
  });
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
