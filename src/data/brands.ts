export interface BrandItem {
  id: string;
  name: string;
  category: string;
  relationship: string;
  relationshipBadge: string;
  sinceYear?: string;
  website: string;
  logo: string;
  heroImage: string;
  summary: string;
  description: string[];
  features: string[];
  disclaimer?: string;
  status: 'current' | 'historical';
}

export const brandsData: BrandItem[] = [
  {
    id: 'goodyear',
    name: 'GOODYEAR',
    category: 'Automotive Tyres',
    relationship: 'Authorised Goodyear Tyre Dealer',
    relationshipBadge: 'CURRENT DEALERSHIP (2026)',
    sinceYear: '2026',
    website: 'https://www.goodyear.co.in',
    logo: '/images/brands/goodyear-logo.png',
    heroImage: '/images/tyres/goodyear-tyres.png',
    summary: 'Global pioneer in tyre engineering, offering proven safety, wet traction, and durability across automotive segments.',
    description: [
      'In 2026, Precision Auto Service commenced its authorised dealership for Goodyear Tyres, offering vehicle owners in Kolhapur access to products from one of the world\'s most renowned tyre manufacturers.',
      'From passenger hatchback and sedan tyres engineered for fuel economy and smooth rolling resistance to durable SUV tyre compounds designed for longevity, Goodyear tyres represent world-class quality and road confidence.',
      'Our workshop team assists customers with tread pattern selection, load indexes, speed ratings, and computerized wheel balancing to ensure optimal vehicle safety.'
    ],
    features: [
      'Authorised Goodyear dealership commenced in 2026',
      'Genuine manufacturer-sourced inventory in Kolhapur',
      'Advanced tread compound technology for wet grip and braking',
      'Computerized wheel balancing and fitment support'
    ],
    disclaimer: 'Goodyear trademark and logo are the intellectual property of The Goodyear Tire & Rubber Company.',
    status: 'current',
  },
  {
    id: 'continental',
    name: 'CONTINENTAL',
    category: 'Automotive Tyres',
    relationship: 'Continental Tyres Dealership',
    relationshipBadge: 'CURRENT DEALERSHIP (2026)',
    sinceYear: '2026',
    website: 'https://www.continental-tires.com/in/en/',
    logo: '/images/brands/continental-logo.png',
    heroImage: '/images/tyres/continental-tyres.png',
    summary: 'German engineering excellence delivering precision handling, short braking distances, and premium driving comfort.',
    description: [
      'Precision Auto Service expanded its tyre portfolio in 2026 by partnering with Continental Tyres, bringing world-renowned German automotive tyre technology to Kolhapur.',
      'Continental is acclaimed globally for original equipment (OE) partnerships with premium automobile manufacturers, renowned for exceptional braking performance in both dry and wet conditions.',
      'Whether driving in urban traffic or on long highway corridors, Continental tyres provide quiet cabin performance, responsive handling feedback, and high safety standards.'
    ],
    features: [
      'Continental Tyres dealership commenced in 2026',
      'German automotive tyre engineering and safety',
      'Exceptional dry and wet braking performance',
      'Low rolling resistance for enhanced fuel efficiency'
    ],
    disclaimer: 'Continental trademark and logo are the intellectual property of Continental AG.',
    status: 'current',
  },
  {
    id: 'iftex',
    name: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Automotive Fuel Additives',
    relationship: 'Authorised Distributor for IFTEX Products (Since 2002)',
    relationshipBadge: 'DISTRIBUTOR SINCE 2002',
    sinceYear: '2002',
    website: 'https://www.iftex.com',
    logo: '/images/brands/iftex-logo.png',
    heroImage: '/images/iftex/iftex-range2.jpeg',
    summary: 'Specialised automotive fuel-system treatments formulated for petrol, diesel, and 2/3-wheeler engines to maintain combustion health.',
    description: [
      'Our association with IFTEX Oil & Chemicals Limited began in 2002. Undertaken through sister concern Precision Services, we distribute high-performance fuel and oil additives across Kolhapur.',
      'The portfolio includes IFTEX Clean System G (Generation 5 for petrol engines), IFTEX Clean System D (for diesel engines), and IFTEX Clean System 2/3 (for motorcycles, scooters, and 3-wheelers).',
      'These specialised formulations clean fuel injectors, prevent intake valve deposits, reduce internal engine friction, and support smooth, dependable engine performance in Indian driving conditions.'
    ],
    features: [
      'Continuous distributor association since 2002',
      'Distributed through sister concern Precision Services',
      'Genuine IFTEX System G, System D & System 2/3 availability',
      'Formulations designed for Indian fuel conditions'
    ],
    disclaimer: 'IFTEX trademark and product marks are the intellectual property of IFTEX Oil & Chemicals Limited.',
    status: 'current',
  },
  {
    id: 'rogerab',
    name: 'ROGER MOTORS / ROGERAB',
    category: 'Suspension Enhancement Systems',
    relationship: 'Distributor & Fitment Partner (Since 2016)',
    relationshipBadge: 'PARTNER SINCE 2016',
    sinceYear: '2016',
    website: 'https://www.rogermotors.com',
    logo: '/images/brands/rogerab-logo.png',
    heroImage: '/images/rogerab/rogerab-modulator.jpg',
    summary: 'Specialised automotive solutions from Roger Motors, including ROGERAB suspension modulators and aerodynamic banana-shaped all-weather wiper blades.',
    description: [
      'In 2016, Precision Auto Service commenced its business association with Roger Motors as a distributor and installation partner for ROGERAB Suspension-Height Modulators.',
      'The ROGERAB modulator is a specially engineered urethane buffer installed within the vehicle\'s suspension coil springs. It dampens harsh road shocks, improves cornering stability, and helps maintain vehicle ground clearance even under full passenger load.',
      'Our distribution also includes ROGER aerodynamic banana-shaped all-weather wiper blades, engineered with curved frameless beam profiles for quiet, streak-free visibility and high-speed stability across Indian motoring conditions.'
    ],
    features: [
      'Business relationship with Roger Motors since 2016',
      'Authentic ROGERAB urethane suspension buffer installation',
      'ROGER aerodynamic curved banana wiper blade distribution',
      'Helps maintain ride height and prevent chassis bottoming',
      'Streak-free all-weather visibility solutions for passenger cars'
    ],
    disclaimer: 'ROGERAB and Roger Motors trademarks are the property of Roger Motors.',
    status: 'current',
  },
];

export interface HistoricalTyreBrand {
  name: string;
  dealershipYear: string;
  role: string;
  summary: string;
}

export const historicalTyreBrands: HistoricalTyreBrand[] = [
  {
    name: 'Apollo Tyres',
    dealershipYear: '1999',
    role: 'First Organised Tyre Dealership',
    summary: 'During 1999, sister concern Precision Services introduced an authorised dealership of Apollo Tyres, marking the business\'s official entry into the organised tyre sales sector.'
  },
  {
    name: 'Michelin Tyres',
    dealershipYear: 'Subsequent Years',
    role: 'Authorised Dealership Association',
    summary: 'Authorised dealership association with Michelin, introducing world-renowned French tyre engineering, premium radial technology, and high-performance passenger car tyres.'
  },
  {
    name: 'Falken Tyres',
    dealershipYear: 'Subsequent Years',
    role: 'Authorised Dealership Association',
    summary: 'Authorised dealership association with Falken Tyres, providing Japanese precision engineering, sport-tuned grip, and durable radial construction.'
  }
];
