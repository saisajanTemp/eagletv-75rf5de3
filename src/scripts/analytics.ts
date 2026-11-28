// Privacy-safe event helper. Only event NAMES and non-personal params are ever sent.
// Does nothing unless analytics is enabled and gtag has been loaded by BaseLayout.
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Called only when BaseLayout rendered the gtag.js <script> (analytics enabled + ID set). */
export function initGa(measurementId: string): void {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true });
}

export function track(event: string, params: Record<string, string | number> = {}): void {
  try {
    if (typeof window.gtag === 'function') window.gtag('event', event, params);
  } catch {
    /* analytics must never break the page */
  }
}

export function initClickTracking(): void {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!el) return;
    const params: Record<string, string> = {};
    if (el.dataset.plan) params.plan = el.dataset.plan;
    track(el.dataset.track!, params);
  });
}
