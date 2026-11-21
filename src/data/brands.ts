export interface BrandItem {
  id: string;
  name: string;
  category: string;
  relationship: string;
  relationshipBadge: string;
  logo: string;
  heroImage: string;
  summary: string;
  description: string[];
  features: string[];
  disclaimer?: string;
}

export const brandsData: BrandItem[] = [
  {
    id: 'goodyear',
    name: 'GOODYEAR',
    category: 'Automotive Tyres',
    relationship: 'Authorised Goodyear Tyre Dealer',
    relationshipBadge: 'AUTHORISED DEALER',
    logo: '/images/brands/goodyear-logo.png',
    heroImage: '/images/tyres/goodyear-tyres.png',
    summary: 'Global pioneer in tyre engineering, offering proven safety, wet traction, and durability across automotive segments.',
    description: [
      'Precision Auto Service is an Authorised Goodyear Tyre Dealer in Kolhapur, presenting vehicle owners with trusted tyre engineering developed over a century of global innovation.',
      'From passenger hatchback and sedan tyres engineered for fuel economy and smooth rolling resistance to durable SUV tyre compounds designed for longevity, Goodyear tyres represent world-class quality and road confidence.',
      'Our workshop team helps customers understand tread designs, load indexes, and speed ratings to ensure optimal tyre selection for their specific vehicles.'
    ],
    features: [
      'Genuine manufacturer-sourced inventory',
      'Advanced tread compound technology',
      'Engineered wet grip and braking stability',
      'Authorised dealer association in Kolhapur'
    ],
    disclaimer: 'Goodyear trademark and logo are the intellectual property of The Goodyear Tire & Rubber Company.'
  },
  {
    id: 'continental',
    name: 'CONTINENTAL',
    category: 'Automotive Tyres',
    relationship: 'Continental Tyres Dealership',
    relationshipBadge: 'DEALERSHIP PARTNER',
    logo: '/images/brands/continental-logo.png',
    heroImage: '/images/tyres/continental-tyres.png',
    summary: 'German engineering excellence delivering precision handling, short braking distances, and premium driving comfort.',
    description: [
      'Precision Auto Service has expanded its tyre portfolio by partnering with Continental Tyres, bringing world-renowned German automotive tyre technology to Kolhapur.',
      'Continental is acclaimed globally for original equipment (OE) partnerships with leading automobile manufacturers, renowned for exceptional braking performance in both dry and wet conditions.',
      'Whether driving in urban traffic or highway corridors, Continental tyres provide quiet cabin performance, responsive handling feedback, and high safety standards.'
    ],
    features: [
      'German automotive tyre engineering',
      'Exceptional dry and wet braking safety',
      'Low rolling resistance for efficiency',
      'Premium ride comfort and low road noise'
    ],
    disclaimer: 'Continental trademark and logo are the intellectual property of Continental AG.'
  },
  {
    id: 'iftex',
    name: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Automotive Fuel Additives',
    relationship: 'Authorised Distributor for IFTEX Products',
    relationshipBadge: 'AUTHORISED DISTRIBUTOR',
    logo: '/images/brands/iftex-logo.png',
    heroImage: '/images/iftex/iftex-range2.jpeg',
    summary: 'Specialised automotive fuel-system treatments formulated for petrol and diesel engines to maintain combustion health.',
    description: [
      'Precision Auto Service is a distributor for IFTEX Oil & Chemicals Limited, offering dedicated fuel-system additives including IFTEX Clean System G (for petrol engines), IFTEX Clean System D (for diesel engines), and IFTEX Clean System 2/3 (for 2-wheelers and 3-wheelers).',
      'Over time, carbon residues and impurities accumulate in automotive fuel injectors, intake valves, and combustion chambers. IFTEX fuel-system additives are engineered to keep fuel delivery systems clean and free of deposits.',
      'Represented through Precision Auto Service in Kolhapur, these verified formulations support consistent engine response, smooth idling, and clean combustion.'
    ],
    features: [
      'Genuine IFTEX System G, System D & System 2/3 availability',
      'Formulations designed for Indian fuel conditions',
      'Injector and valve deposit prevention',
      'Distributor association through Precision Auto Service'
    ],
    disclaimer: 'IFTEX trademark and product marks are the intellectual property of IFTEX Oil & Chemicals Limited.'
  },
  {
    id: 'rogerab',
    name: 'ROGER MOTORS / ROGERAB',
    category: 'Suspension Enhancement Systems',
    relationship: 'Distributor of ROGERAB Suspension-Height Modulators',
    relationshipBadge: 'AUTHORISED DISTRIBUTOR',
    logo: '/images/brands/rogerab-logo.png',
    heroImage: '/images/rogerab/rogerab-modulator.jpg',
    summary: 'Engineered coil spring buffer systems designed to enhance suspension stability, cushion road shocks, and prevent vehicle bottoming.',
    description: [
      'Precision Auto Service represents ROGER MOTORS as a distributor for ROGERAB Suspension-Height Modulators.',
      'The ROGERAB modulator is a specially engineered urethane buffer installed within the vehicle\'s suspension coil spring. It assists in maintaining vehicle ground clearance when loaded, dampens harsh road shocks, and improves cornering stability.',
      'Ideal for addressing speed breakers and uneven road surfaces, the ROGERAB suspension cushion provides vehicle owners with enhanced chassis stability.'
    ],
    features: [
      'Authentic ROGERAB suspension buffer units',
      'Helps maintain ride height under load',
      'Absorbs sudden pothole and bump impacts',
      'Distributor representation by Precision Auto Service'
    ],
    disclaimer: 'ROGER and ROGERAB trademarks are the intellectual property of Roger Motors.'
  }
];
