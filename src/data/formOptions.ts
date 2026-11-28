import { languages } from './languages';
import { devices } from './devices';

export const languageOptions = [...languages.map((l) => l.name), 'Other'];
export const deviceOptions = [...devices.map((d) => d.name), 'Other / not sure'];
export const enquiryTypes = [
  'Free trial',
  'New subscription',
  'Subscription renewal',
  'Device compatibility',
  'Technical assistance',
  'General enquiry',
];
