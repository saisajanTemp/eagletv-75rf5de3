import { siteConfig } from '../config/site';

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** CSS hue (0-360) used to tint the original generated card artwork. */
  hue: number;
  gated?: 'sports';
}

const all: Category[] = [
  {
    id: 'live',
    title: 'Live TV',
    description: 'Live channels for news, entertainment and everyday viewing.',
    icon: 'radio',
    hue: 40,
  },
  {
    id: 'movies',
    title: 'Movies',
    description: 'Feature films to enjoy on demand with the family.',
    icon: 'clapperboard',
    hue: 18,
  },
  {
    id: 'series',
    title: 'TV Shows and Series',
    description: 'Dramas, serials and series across many languages.',
    icon: 'film',
    hue: 265,
  },
  {
    id: 'regional',
    title: 'Regional Entertainment',
    description: 'Programmes in the regional languages you grew up with.',
    icon: 'globe',
    hue: 160,
  },
  {
    id: 'news',
    title: 'News and Lifestyle',
    description: 'Stay informed and inspired with news and lifestyle programming.',
    icon: 'newspaper',
    hue: 205,
  },
  {
    id: 'kids',
    title: 'Family and Kids',
    description: 'Programmes the younger members of the household can enjoy.',
    icon: 'baby',
    hue: 330,
  },
  {
    id: 'music',
    title: 'Music and Culture',
    description: 'Music, devotional and cultural programming.',
    icon: 'music',
    hue: 290,
  },
  {
    id: 'sports',
    title: 'Sports',
    description:
      'Sports programming for fans in the family. Contact us to confirm what is available.',
    icon: 'trophy',
    hue: 120,
    gated: 'sports',
  },
];

export const categories: Category[] = all.filter((c) => !c.gated || siteConfig.features[c.gated]);
