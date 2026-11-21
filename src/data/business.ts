export interface BusinessConfig {
  name: string;
  tagline: string;
  since: number;
  yearsOfExperience: number;
  contact: {
    phone: string;
    phoneDisplay: string;
    email: string;
    instagram: string;
    instagramHandle: string;
  };
  location: {
    city: string;
    state: string;
    country: string;
    postalArea: string;
    // Current workshop relocation notice & editable configuration
    isRelocationPending: boolean;
    currentDisplayAddress: string;
    historicalAddress: string;
    addressNote: string;
    // Google Maps link will be activated once new premises coordinates are verified
    googleMapsEmbedUrl?: string;
  };
  branding: {
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    heritageTitle: string;
    heritageText: string;
  };
}

export const businessData: BusinessConfig = {
  name: 'PRECISION AUTO SERVICE',
  tagline: 'Trusted Automotive Care Since 1969',
  since: 1969,
  yearsOfExperience: 57, // As of 2026
  contact: {
    phone: '02312520818',
    phoneDisplay: '0231-2520818',
    email: 'precisionauto1969@gmail.com',
    instagram: 'https://instagram.com/precisionautokop',
    instagramHandle: '@precisionautokop',
  },
  location: {
    city: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
    postalArea: 'Kolhapur, Maharashtra, India',
    isRelocationPending: true,
    currentDisplayAddress: 'Kolhapur, Maharashtra, India',
    historicalAddress: "1220, 'E' Rajaram Road, Kolhapur",
    addressNote: 'Workshop relocation in progress. Kindly contact us via telephone or email for the exact updated workshop premises location and directions.',
    googleMapsEmbedUrl: undefined, // Pending confirmation of relocated workshop premises
  },
  branding: {
    heroTitle: 'PRECISION AUTO SERVICE',
    heroSubtitle: 'TRUSTED AUTOMOTIVE CARE SINCE 1969',
    heroDescription: 'Professional automobile servicing, tyre solutions, wheel alignment, wheel balancing, and automotive care in Kolhapur.',
    heritageTitle: 'A LEGACY THAT BEGAN IN 1969',
    heritageText: 'Precision Auto Service has been part of the automotive service industry since 1969. Built on a long-standing commitment to automotive care, the business continues to provide vehicle servicing, tyre-related services, and automotive product solutions in Kolhapur.',
  },
};

