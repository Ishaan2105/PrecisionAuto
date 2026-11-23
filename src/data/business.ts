export interface MilestoneItem {
  year: string;
  exactDate?: string;
  title: string;
  subtitle?: string;
  description: string;
  category: 'founding' | 'service' | 'expansion' | 'tyres' | 'products';
}

export interface CorePrinciple {
  number: number;
  title: string;
  summary: string;
  description: string;
  icon: string;
}

export interface BusinessConfig {
  name: string;
  legalName: string;
  tagline: string;
  mainBrandStatement: string;
  brandStatementSubtitle: string;
  brandPhilosophy: string;
  since: number;
  foundingDate: string;
  commencedDate: string;
  yearsOfExperience: number;
  motto: string;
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
    isRelocationPending: boolean;
    currentDisplayAddress: string;
    historicalAddress: string;
    addressNote: string;
    googleMapsEmbedUrl?: string;
  };
  founder: {
    name: string;
    title: string;
    origin: string;
    industryBackground: string;
    experience: string[];
    movedToKolhapur: number;
    philosophy: string;
    legacyQuote: string;
  };
  leadership: {
    name: string;
    title: string;
    joinedYear: number;
    role: string;
    sisterConcern: {
      name: string;
      foundedDate: string;
      entityType: string;
      role: string;
    };
    visionQuote: string;
  };
  signatureUSP: {
    title: string;
    introducedYear: number;
    introducedBy: string;
    description: string;
  };
  fourPrinciples: CorePrinciple[];
  milestones: MilestoneItem[];
  generationalReach: {
    headline: string;
    summary: string;
    vehicleCategories: string[];
    tagline: string;
  };
  vision: string;
  mission: string[];
  differentiators: string[];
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
  legalName: 'Precision Auto Service',
  tagline: 'A Tradition of Automotive Care Since 1969',
  mainBrandStatement: '57 Years of Trust. A Lifetime of Automotive Passion.',
  brandStatementSubtitle: "From our founder's vision in 1969 to today's modern automobiles, Precision Auto Service continues to redefine the way we care for cars.",
  brandPhilosophy: 'Cars may change. Technology may change. But our commitment to automobile care remains unchanged.',
  since: 1969,
  foundingDate: '31st August 1969',
  commencedDate: '1st September 1969',
  yearsOfExperience: 57, // As of 2026
  motto: "We don't just look at how your car looks. We care about how your car performs.",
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
    googleMapsEmbedUrl: undefined,
  },
  founder: {
    name: 'Mr. Arun Hingway',
    title: 'Founder & Automotive Visionary',
    origin: 'Nagpur, Maharashtra',
    industryBackground: 'Tata Motors & Premier Automobiles',
    experience: [
      'Began professional journey in the 1960s with Tata Motors, building technical discipline and automotive industry insight.',
      'Subsequently served as Service Manager at Premier Automobiles, gaining extensive exposure to automobile servicing, technical operations, and vehicle maintenance.',
      'Moved to Kolhapur in 1968 with deep professional experience and a pioneering vision of introducing organized automobile care to the city.',
      'Founded Precision Auto Service on 31st August 1969, commencing operations on 1st September 1969.'
    ],
    movedToKolhapur: 1968,
    philosophy: 'At a time when service centres concentrated solely on washing vehicles, Mr. Arun Hingway believed servicing meant understanding the vehicle, inspecting mechanical condition, checking moving parts, and helping customers identify potential problems before they became major concerns.',
    legacyQuote: 'His legacy is not merely a business established in 1969. It is a philosophy of automobile care that continues to be practised today.'
  },
  leadership: {
    name: 'Abhijeet Arun Hingway',
    title: 'Managing Proprietor & Second Generation Leadership',
    joinedYear: 1999,
    role: 'Joined the business in 1999, spearheading operations, management, customer relationships, and strategic expansion into tyres, automotive chemicals, and specialised solutions.',
    sisterConcern: {
      name: 'Precision Services',
      foundedDate: '31st August 1999',
      entityType: 'Proprietorship Trading Concern',
      role: 'Established on the 30th anniversary of Precision Auto Service, Precision Services serves as the trading entity enabling expansion into authorised tyre dealerships, automotive product distribution, and specialised suspension solutions.'
    },
    visionQuote: 'The objective has always been to combine decades of traditional automobile servicing experience with the products, equipment and technologies of the modern automotive world.'
  },
  signatureUSP: {
    title: 'A Complimentary Vehicle Inspection Report with Our Car Wash',
    introducedYear: 1969,
    introducedBy: 'Mr. Arun Hingway',
    description: 'One of our earliest and most distinctive initiatives. Introduced in 1969, every car wash is accompanied by a complimentary vehicle inspection report examining mechanical condition, oil levels, and accessible underbody components—a practice that remains an integral part of our identity today.'
  },
  fourPrinciples: [
    {
      number: 1,
      title: 'Inspect Before You Overlook',
      summary: 'Preventive checkups with every service',
      description: 'We believe in checking the vehicle rather than simply washing it. Our complimentary inspection report helps customers understand the condition of their cars and identify areas that may require preventive attention.',
      icon: 'ClipboardCheck'
    },
    {
      number: 2,
      title: 'Thorough Cleaning, Including Underchassis',
      summary: 'Comprehensive underside and exterior care',
      description: 'Our car washing process goes far beyond the visible exterior. We pay dedicated attention to underchassis cleaning, an area exposed to road grime, mud, and contaminants that is frequently overlooked during routine vehicle washing.',
      icon: 'Shield'
    },
    {
      number: 3,
      title: 'Technical Condition Over Cosmetic Appearance',
      summary: 'Mechanical health as the primary standard',
      description: 'While appearance and detailing are important, our primary focus is the mechanical condition of the vehicle. We pay attention to essential components and moving parts to help identify potential mechanical problems early.',
      icon: 'Wrench'
    },
    {
      number: 4,
      title: 'Reliability on Every Journey',
      summary: 'Greater driver confidence and road safety',
      description: 'Our objective is to help customers maintain their vehicles in dependable condition and reduce the possibility of unexpected breakdowns. We want our customers to drive away with greater confidence in their automobile.',
      icon: 'CheckCircle'
    }
  ],
  milestones: [
    {
      year: '1969',
      exactDate: '31st August / 1st September 1969',
      title: 'The Beginning of Precision Auto Service',
      subtitle: 'Founded by Mr. Arun Hingway',
      description: 'Operations commenced on 1st September 1969. Introduced a comprehensive concept of automobile servicing in Kolhapur, checking engine oil levels, inspecting underbody moving parts, and issuing a complimentary inspection report with every car wash.',
      category: 'founding'
    },
    {
      year: '1984',
      title: 'Kinetic Luna Service Point',
      subtitle: 'Specialised Moped Maintenance',
      description: 'Expanded workshop capabilities by establishing an authorized service point for the Kinetic Luna, one of India\'s most iconic mopeds of that era.',
      category: 'service'
    },
    {
      year: '1999',
      exactDate: '31st August 1999',
      title: 'Establishment of Precision Services',
      subtitle: 'Sister Concern Founded by Abhijeet Hingway',
      description: 'Formed on the 30th anniversary of Precision Auto Service as a proprietorship trading concern, opening a new phase of expansion into tyre sales, automotive products, and distribution.',
      category: 'expansion'
    },
    {
      year: '1999',
      title: 'Apollo Tyres Dealership',
      subtitle: 'Entry into Organised Tyre Business',
      description: 'Precision Services introduced an authorised dealership of Apollo Tyres, marking its entry into professional tyre sales and customer tyre-care solutions in Kolhapur.',
      category: 'tyres'
    },
    {
      year: '2002',
      title: 'Association with IFTEX Oil & Chemicals Limited',
      subtitle: 'Automotive Fuel & Oil Additives Distribution',
      description: 'Precision Services expanded into distribution of high-performance fuel and oil additives from IFTEX Oil & Chemicals Limited, supporting fuel injection and combustion efficiency.',
      category: 'products'
    },
    {
      year: 'Subsequent Years',
      title: 'Michelin & Falken Tyres Dealerships',
      subtitle: 'Expanding Global Tyre Representation',
      description: 'Added authorised dealerships for internationally recognised tyre brands Michelin and Falken, further strengthening the company\'s multi-brand tyre portfolio.',
      category: 'tyres'
    },
    {
      year: '2016',
      title: 'Partnership with Roger Motors',
      subtitle: 'Rogerab Suspension Modulator Installation',
      description: 'Began business association with Roger Motors to supply and install Rogerab Suspension-Height Modulators, introducing specialised suspension dampening and ground-clearance technology.',
      category: 'products'
    },
    {
      year: '2026',
      title: 'Goodyear & Continental Tyres Dealerships',
      subtitle: 'World-Leading Tyre Brands in Kolhapur',
      description: 'Commenced dealerships for two globally acclaimed tyre manufacturers—Goodyear and Continental—expanding customer access to premium passenger, sedan, and SUV tyre ranges.',
      category: 'tyres'
    }
  ],
  generationalReach: {
    headline: 'Vintage Cars to Modern Electric Vehicles',
    summary: 'Vehicles have evolved from mechanical carburetted engines to sophisticated electronic, hybrid, and electric powertrains. Precision Auto Service has continuously evolved alongside every automotive era.',
    vehicleCategories: [
      'Vintage & Classic Automobiles',
      'Traditional Petrol & Diesel Vehicles',
      'Latest Branded & Modern Cars',
      'Hybrid Powertrains',
      'Electric Vehicles (EVs)'
    ],
    tagline: 'Three generations of customers. Multiple generations of automobiles. One trusted name since 1969.'
  },
  vision: 'To continue being a trusted name in automobile servicing and automotive solutions by combining our decades of experience with modern technology, evolving customer requirements and changing vehicle engineering.',
  mission: [
    'Maintain high standards of vehicle inspection across every service.',
    'Help customers understand the mechanical condition of their vehicles.',
    'Provide thorough cleaning, underchassis washing, and maintenance services.',
    'Offer dependable tyre, computerized wheel alignment, and wheel balancing solutions.',
    'Expand knowledge and capabilities in modern automotive and electric vehicle technologies.',
    'Build lasting customer relationships through honest service and technical attention.'
  ],
  differentiators: [
    '57 Years of Experience: Established in 1969 with over five decades of continuous automotive servicing.',
    'Complimentary Inspection Report: Distinctive founder-introduced initiative continued for every car wash.',
    'Technical Approach: Deep emphasis on mechanical health and roadworthiness over cosmetic shortcuts.',
    'Thorough Washing: Dedicated underchassis cleaning dislodging grime, mud, and road contaminants.',
    'Modern Equipment: Computerized optical wheel alignment and dynamic wheel balancing facilities.',
    'Multi-Brand Tyre Business: Authorised dealerships for Goodyear and Continental Tyres.',
    'Specialised Automotive Solutions: Distribution of IFTEX fuel/oil additives and ROGERAB suspension modulators.',
    'Generational Customer Trust: Serving the third generation of Kolhapur families who trust our workshop.',
    'Vintage to Modern Vehicles: Broad technical versatility spanning classic cars to modern hybrids and EVs.'
  ],
  branding: {
    heroTitle: 'PRECISION AUTO SERVICE',
    heroSubtitle: '57 YEARS OF TRUST • A LIFETIME OF AUTOMOTIVE PASSION',
    heroDescription: 'Serving Kolhapur since 1969. Comprehensive car servicing, underchassis washing, complimentary inspection reports, computerized wheel alignment & balancing, Goodyear & Continental tyres, and IFTEX & ROGERAB distribution.',
    heritageTitle: 'A TRADITION OF AUTOMOTIVE CARE SINCE 1969',
    heritageText: 'Founded on 31st August 1969 by Mr. Arun Hingway, Precision Auto Service was established on the conviction that a vehicle deserves more than just a wash—it deserves mechanical understanding, meticulous inspection, and honest care.',
  },
};
