/**
 * Central business configuration.
 * Empty strings are allowed during development ONLY: anything empty is hidden from the
 * rendered site, and `npm run build` prints a warning listing launch-critical gaps.
 * Do not invent values. Fill each one from verified business records.
 */
export const siteConfig = {
  name: 'Eagle TV Australia',
  url: 'https://eagletvaustralia.com',
  locale: 'en-AU',
  currency: 'AUD',
  country: 'Australia',

  contact: {
    // Set via PUBLIC_CONTACT_PHONE, e.g. '+61 4XX XXX XXX'
    phone: (import.meta.env?.PUBLIC_CONTACT_PHONE ?? '').trim(),
    // Set via PUBLIC_WHATSAPP_NUMBER: digits only with country code, e.g. '614XXXXXXXX'
    whatsapp: (import.meta.env?.PUBLIC_WHATSAPP_NUMBER ?? '').trim(),
    email: '',
    supportHours: '', // e.g. 'Mon–Sun, 9am–9pm AEST'
    serviceLocation: 'Australia',
  },

  business: {
    registeredName: '',
    abn: '',
    address: '',
    serviceCoverage: '', // confirm before stating "Australia-wide"
  },

  social: {
    facebook: '',
    instagram: '',
    youtube: '',
  },

  analytics: {
    enabled: false,
    measurementId: import.meta.env?.PUBLIC_GA_MEASUREMENT_ID ?? '',
  },

  seo: {
    searchConsoleVerification: import.meta.env?.PUBLIC_SEARCH_CONSOLE_VERIFICATION ?? '',
  },

  features: {
    freeTrial: true,
    testimonials: false, // keep false until genuine, permitted reviews are supplied
    whatsapp: true,
    sports: true, // owner-enabled 1 Dec 2026; sports distribution rights still need written confirmation
  },

  trial: {
    // Confirmed free-trial terms (duration, conditions). Empty => generic wording is shown.
    terms: '',
  },

  pricing: {
    // true = prices include GST, false = GST added, null = not yet confirmed
    gstIncluded: null as boolean | null,
    // Confirmed payment methods (existing site: bank transfer and PayID only).
    paymentMethods: ['Bank transfer', 'PayID'],
  },
};

/** Launch-critical values that must be filled before production. */
export function missingLaunchItems(): string[] {
  const c = siteConfig;
  const missing: string[] = [];
  if (!c.contact.whatsapp) missing.push('contact.whatsapp');
  if (!c.contact.phone) missing.push('contact.phone');
  if (!c.contact.email) missing.push('contact.email');
  if (!c.contact.supportHours) missing.push('contact.supportHours');
  if (!c.business.registeredName) missing.push('business.registeredName');
  if (!c.business.abn) missing.push('business.abn');
  if (c.pricing.gstIncluded === null) missing.push('pricing.gstIncluded');
  if (!c.trial.terms) missing.push('trial.terms');
  return missing;
}
