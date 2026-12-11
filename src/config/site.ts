// ============================================================================
//  Yaadgar website: every public value lives here. Edit this file, not the pages.
// ============================================================================

export const SITE = {
  name: 'Yaadgar',
  tagline: 'Remember what matters.',
  description:
    'Yaadgar is a free Android app for birthday, anniversary and festival reminders, alarms, a Hindu Panchang calendar and wishes in English, Gujarati and Hindi.',

  maker: 'Viberaksha',
  email: 'viberakshainfo@gmail.com',
  country: 'India',

  appVersion: '1.0.0',
  minAndroid: 'Android 7.0',
  packageName: 'com.viberaksha.yaadgar',
  languages: 'English, Gujarati, Hindi',

  /** Set to false when the app is live on Google Play, to remove the "Coming soon" badge. */
  playComingSoon: true,

  /** Date the Privacy Policy and Terms text last changed (shown on those pages). */
  legalUpdated: { iso: '2026-12-10', text: '10 December 2026' },

  /** Google Search Console HTML-tag code for THIS site (only the content="..." value). Empty = no tag. */
  googleSiteVerification: '7jsgAoZYRs41Lh0f6HDqln5uzmaziahe3cPg6EBGwZY',

  themeColor: '#5b3fe0',
  backgroundColor: '#faf9ff',
} as const;

export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${SITE.packageName}`;

/** Main menu. `path` is relative to the site root. */
export const NAV = [
  { path: '', label: 'Home' },
  { path: 'privacy-policy/', label: 'Privacy Policy' },
  { path: 'terms/', label: 'Terms of Use' },
  { path: 'support/', label: 'Support' },
] as const;

/** Pages listed in sitemap.xml, with the date each one last changed. */
export const SITEMAP_PAGES = [
  { path: '', lastmod: '2026-12-11' },
  { path: 'privacy-policy/', lastmod: SITE.legalUpdated.iso },
  { path: 'terms/', lastmod: SITE.legalUpdated.iso },
  { path: 'support/', lastmod: '2026-12-11' },
] as const;
