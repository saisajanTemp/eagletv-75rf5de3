export interface Language {
  name: string;
  native: string;
  lang: string; // BCP 47
}

/** UNVERIFIED: publish only languages confirmed to be available (see CONTENT-REVIEW.md). */
export const languages: Language[] = [
  { name: 'Tamil', native: 'தமிழ்', lang: 'ta' },
  { name: 'Hindi', native: 'हिन्दी', lang: 'hi' },
  { name: 'Telugu', native: 'తెలుగు', lang: 'te' },
  { name: 'Malayalam', native: 'മലയാളം', lang: 'ml' },
  { name: 'Kannada', native: 'ಕನ್ನಡ', lang: 'kn' },
  { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', lang: 'pa' },
  { name: 'Bengali', native: 'বাংলা', lang: 'bn' },
  { name: 'Marathi', native: 'मराठी', lang: 'mr' },
  { name: 'Gujarati', native: 'ગુજરાતી', lang: 'gu' },
  { name: 'Urdu', native: 'اردو', lang: 'ur' },
  { name: 'English', native: 'English', lang: 'en' },
];
