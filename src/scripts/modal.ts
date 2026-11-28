import { track } from './analytics';

type Mode = 'trial' | 'subscription' | 'device';

export function initModal(): void {
  const dialog = document.getElementById('enquiry-modal') as HTMLDialogElement | null;
  if (!dialog) return;

  let opener: HTMLElement | null = null;
  const panels = Array.from(dialog.querySelectorAll<HTMLElement>('[data-modal-panel]'));

  const show = (mode: Mode) => {
    panels.forEach((p) => (p.hidden = p.dataset.modalPanel !== mode));
    dialog.setAttribute('aria-labelledby', `modal-title-${mode}`);
    // Reset any previous submission state when reopening.
    dialog.querySelectorAll<HTMLFormElement>('form').forEach((f) => {
      f.dispatchEvent(new CustomEvent('form:reset'));
    });
  };

  const fillPlan = (btn: HTMLElement) => {
    const set = (id: string, v: string) => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      if (el) el.value = v;
    };
    set('subscription-form-plan', btn.dataset.planName ?? '');
    set('subscription-form-price', btn.dataset.planPrice ?? '');
    set('subscription-form-duration', btn.dataset.planDuration ?? '');
    set('subscription-form-plan-id', btn.dataset.plan ?? '');
    const wa = dialog.querySelector<HTMLAnchorElement>('[data-modal-wa]');
    if (wa) {
      const href = btn.dataset.waHref;
      wa.hidden = !href;
      if (href) wa.href = href;
    }
  };

  document.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('[data-open-modal]');
    if (!btn) return;
    e.preventDefault();
    const mode = btn.dataset.openModal as Mode;
    opener = btn;
    show(mode);
    if (mode === 'subscription') {
      fillPlan(btn);
      track('plan_select', { plan: btn.dataset.plan ?? '' });
    } else if (mode === 'trial') {
      track('free_trial_click');
    } else {
      track('device_compatibility_click');
    }
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    const first = dialog.querySelector<HTMLElement>(
      `[data-modal-panel="${mode}"] input:not([type=hidden]):not([readonly]):not([tabindex="-1"])`,
    );
    first?.focus();
  });

  dialog.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('[data-modal-close]')) dialog.close();
    // Click on the backdrop (the dialog element itself) closes it.
    if (t === dialog) dialog.close();
  });

  // Escape is handled natively by <dialog>; restore state on every close path.
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    opener?.focus();
  });
}
