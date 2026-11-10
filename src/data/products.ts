export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  suitableFor: string;
  image: string;
  badge: string;
  shortDescription: string;
  overview: string[];
  features: string[];
  manufacturerStatement: string;
}

export const productsData: ProductItem[] = [
  {
    id: 'iftex-system-g-plus',
    name: 'IFTEX System G+',
    brand: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Petrol Fuel-System Treatment',
    suitableFor: 'Petrol-Powered Passenger Vehicles',
    image: '/images/iftex/iftex-system-g-plus.svg',
    badge: 'PETROL ENGINES',
    shortDescription: 'Advanced multifunctional fuel additive formulated to clean and protect petrol engine injectors and intake valves.',
    overview: [
      'IFTEX System G+ is a specialised petrol fuel treatment developed by IFTEX Oil & Chemicals Limited. Regular automotive driving conditions often lead to carbon deposits accumulating on fuel injectors, intake valves, and combustion chambers.',
      'System G+ works to keep the entire fuel induction system clean, preventing harmful deposit formation, promoting uniform spray patterns, and assisting in maintaining factory engine responsiveness.',
      'Represented and distributed through Precision Auto Service in Kolhapur as genuine manufacturer-packaged supply.'
    ],
    features: [
      'Specially formulated for petrol fuel delivery systems',
      'Helps prevent and remove carbon deposits on fuel injectors',
      'Assists in maintaining smooth engine idling and acceleration',
      'Supports fuel atomization and clean combustion',
      'Genuine manufacturer-packaged product'
    ],
    manufacturerStatement: 'Manufactured by IFTEX Oil & Chemicals Limited. Formulated for automotive petrol engines.',
  },
  {
    id: 'iftex-system-d-plus',
    name: 'IFTEX System D+',
    brand: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Diesel Fuel-System Treatment',
    suitableFor: 'Diesel-Powered Passenger & Commercial Vehicles',
    image: '/images/iftex/iftex-system-d-plus.svg',
    badge: 'DIESEL ENGINES',
    shortDescription: 'Heavy-duty diesel fuel conditioner engineered to clean common-rail injectors and safeguard diesel fuel systems.',
    overview: [
      'IFTEX System D+ is an engineered diesel fuel conditioner from IFTEX Oil & Chemicals Limited, designed to address the specific demands of modern high-pressure common-rail and conventional diesel injection systems.',
      'Diesel fuels are susceptible to waxing, moisture intrusion, and injector fouling. System D+ helps maintain injector nozzle cleanliness, protects against corrosion, and promotes consistent fuel atomisation.',
      'Available through Precision Auto Service in Kolhapur for private and fleet diesel automobile maintenance.'
    ],
    features: [
      'Formulated specifically for high-pressure diesel injection systems',
      'Aids in keeping diesel injector nozzles clean of carbon residues',
      'Provides lubricity support to high-precision fuel pump components',
      'Supports efficient fuel delivery and combustion stability',
      'Genuine sealed manufacturer containers'
    ],
    manufacturerStatement: 'Manufactured by IFTEX Oil & Chemicals Limited. Formulated for automotive diesel engines.',
  },
  {
    id: 'rogerab-suspension-modulator',
    name: 'ROGERAB Suspension-Height Modulator',
    brand: 'ROGER MOTORS',
    category: 'Suspension Buffer & Spring Damper',
    suitableFor: 'Coil Spring Suspension Systems',
    image: '/images/rogerab/rogerab-modulator.svg',
    badge: 'SUSPENSION ENHANCEMENT',
    shortDescription: 'Engineered urethane coil spring cushion designed to stabilize ride height and reduce suspension bottoming.',
    overview: [
      'ROGERAB is an engineered suspension-height modulator produced by Roger Motors. Installed between the active coils of a car\'s coil-spring suspension, it acts as a progressive damper and cushion.',
      'When vehicles navigate speed bumps, uneven surfaces, or carry full passenger and luggage loads, standard springs can compress heavily. The ROGERAB buffer absorbs harsh impacts, helps retain ground clearance, and enhances chassis stability.',
      'Distributed through Precision Auto Service in Kolhapur with professional consultation regarding suspension fitment.'
    ],
    features: [
      'High-grade urethane elastomer construction',
      'Assists in maintaining vehicle ground clearance under full passenger load',
      'Dampens severe shock impacts from potholes and speed breakers',
      'Reduces body roll during directional cornering maneuvers',
      'Long-lasting durability engineered for Indian road environments'
    ],
    manufacturerStatement: 'Engineered and manufactured by Roger Motors. Distributed through Precision Auto Service.',
  }
];
