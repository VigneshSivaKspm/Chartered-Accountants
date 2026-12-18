import localLogo from '../assets/brand/logo.png';

export const BRAND_CONFIG = {
  name: 'LEO Advisory',
  shortName: 'LEO',
  descriptor: 'Chartered Accountancy & Business Advisory',
  headerDescriptor: 'Accounting • Taxation • Advisory',
  tagline: 'Clarity in Numbers. Confidence in Decisions.',
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoSrc: localLogo,
  faviconSrc: '/favicon.png',
  isDemonstration: true,
  demonstrationNotice:
    'Illustrative professional services demonstration website. LEO Advisory is not an actual registered chartered accountancy firm.',
  footerDisclaimer:
    'LEO Advisory is a fictional professional services demonstration website. Financial statements, service scenarios, statistics, team profiles and testimonials are illustrative. No accounting, taxation, audit, investment or other professional advice is provided through this website.',
  contact: {
    address: 'Business Centre, Your City, Tamil Nadu, India',
    phone: '+91 XXXXX XXXXX',
    email: 'advisory@example.com',
    hours: 'Monday–Saturday, 9 AM–6 PM',
    closedNote: 'Sunday: Closed — demonstration only',
  },
  navigation: [
    { id: 'hero', label: 'Home', href: '#hero' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'businesses', label: 'For Businesses', href: '#businesses' },
    { id: 'individuals', label: 'For Individuals', href: '#individuals' },
    { id: 'insights', label: 'Insights', href: '#insights' },
    { id: 'about', label: 'About', href: '#about' },
  ],
  themeColors: {
    midnightLedger: '#142638',
    deepNavy: '#0D1B29',
    executiveBlue: '#28445A',
    antiqueBrass: '#B49A61',
    accessibleBronze: '#806536',
    warmIvory: '#F8F6F0',
    pureWhite: '#FFFFFF',
    parchment: '#EBE7DD',
    graphite: '#242B30',
    mutedSlate: '#5B6670',
    ledgerBorder: '#DADFD9',
    softFinancialGreen: '#E5EFE9',
    deepFinancialGreen: '#315F4D',
    mistBlue: '#E9EFF4',
    silverSlate: '#B9C5CF',
  },
  developerAttribution: {
    prefix: 'Crafted By',
    brand: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
};
