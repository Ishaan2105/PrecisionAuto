export interface NavItem {
  title: string;
  href: string;
  description?: string;
}

export const navItems: NavItem[] = [
  { title: 'HOME', href: '/' },
  { title: 'ABOUT US', href: '/about-us' },
  { title: 'SERVICES', href: '/services' },
  { title: 'TYRES & BRANDS', href: '/tyres-and-brands' },
  { title: 'PRODUCTS', href: '/products' },
  { title: 'WORKSHOP', href: '/workshop' },
  { title: 'GALLERY', href: '/gallery' },
  { title: 'CONTACT', href: '/contact' },
];

export const siteConfig = {
  name: 'PRECISION AUTO SERVICE',
  legalName: 'Precision Auto Service',
  tagline: 'Trusted Automotive Care Since 1969',
  sinceYear: 1969,
  siteUrl: 'https://precisionautoservice.in',
  description: 'Precision Auto Service in Kolhapur, Maharashtra. Established in 1969, providing automobile servicing, wheel alignment, wheel balancing, tyre sales (Goodyear & Continental), and automotive product distribution (IFTEX & ROGERAB).',
  location: {
    city: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
  },
  phone: '0231-2520818',
  phoneRaw: '+912312520818',
  email: 'precisionauto1969@gmail.com',
  instagram: 'https://instagram.com/precisionautokop',
  instagramHandle: '@precisionautokop',
};

