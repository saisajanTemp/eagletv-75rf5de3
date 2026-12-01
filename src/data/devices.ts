/** Device examples shown on the site. Add more only once the owner supplies them. */
export interface Device {
  name: string;
  description: string;
  icon: string; // lucide icon name
}

export const devices: Device[] = [
  { name: 'TV', description: 'Watch on the big screen at home.', icon: 'tv' },
  { name: 'Smartphones', description: 'Watch on the go on your phone.', icon: 'smartphone' },
  { name: 'Tablets', description: 'A larger screen for relaxed viewing.', icon: 'tablet' },
  { name: 'Computer', description: 'Watch on your laptop or desktop.', icon: 'laptop' },
];
