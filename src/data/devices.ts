/** Only Android-based devices are listed, matching the existing "Android devices only" restriction. */
export interface Device {
  name: string;
  description: string;
  icon: string; // lucide icon name
}

export const devices: Device[] = [
  { name: 'Android TV', description: 'Televisions running Android TV.', icon: 'tv' },
  { name: 'Android TV boxes', description: 'Set-top boxes running Android.', icon: 'box' },
  {
    name: 'Android smartphones',
    description: 'Watch on the go on your phone.',
    icon: 'smartphone',
  },
  { name: 'Android tablets', description: 'A larger screen for relaxed viewing.', icon: 'tablet' },
  {
    name: 'Compatible smart TVs',
    description: 'Android-based smart TVs. Ask us to confirm yours.',
    icon: 'monitor-play',
  },
];
