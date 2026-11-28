export interface Testimonial {
  name: string;
  location?: string;
  quote: string;
  /** Only set if supplied by the customer. */
  rating?: number;
  verified?: boolean;
}

/**
 * Intentionally empty. The two reviews on the old site are unverified and have conflicting
 * details, so they are NOT reused. Add genuine, permitted reviews here and set
 * siteConfig.features.testimonials = true.
 */
export const testimonials: Testimonial[] = [];
