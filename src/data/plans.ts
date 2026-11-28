import { siteConfig } from '../config/site';

export interface Plan {
  id: 'monthly' | 'half-yearly' | 'yearly';
  name: string;
  /** Amount payable in AUD. Single source of truth for all pricing displays. */
  price: number;
  paidMonths: number;
  bonusMonths: number;
  badge?: string;
  featured?: boolean;
  suitability: string;
  cta: string;
}

export const plans: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 17,
    paidMonths: 1,
    bonusMonths: 0,
    suitability: 'Suited to customers who prefer short-term flexibility.',
    cta: 'Choose Monthly Plan',
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    price: 90,
    paidMonths: 6,
    bonusMonths: 1,
    suitability: 'Six months of access, plus one additional month.',
    cta: 'Choose Half-Yearly Plan',
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 180,
    paidMonths: 12,
    bonusMonths: 2,
    badge: 'Extended Access',
    featured: true,
    suitability: 'Twelve months of access, plus two additional months.',
    cta: 'Choose Yearly Plan',
  },
];

/**
 * Inclusions carried over from the existing site WITHOUT numeric counts.
 * UNVERIFIED: confirm each line with the owner before launch (see CONTENT-REVIEW.md).
 */
export const planInclusions: string[] = [
  'Live TV channels',
  'Movies and TV series on demand',
  'Catch-up viewing on supported programmes',
  'HD channels, where available',
  'Customer support',
];

export const planRestriction = 'Android devices only';

export const planTerms: string[] = [
  'Prices are in Australian dollars (AUD) and are the full amount payable.',
  'Each plan is a one-off payment for a fixed period. It does not renew automatically.',
  'No hidden fees are added by Eagle TV Australia.',
];

export function gstNote(): string {
  const g = siteConfig.pricing.gstIncluded;
  if (g === true) return 'Price includes GST.';
  if (g === false) return 'GST is not included in the price.';
  return 'Contact us to confirm GST treatment before you subscribe.';
}
