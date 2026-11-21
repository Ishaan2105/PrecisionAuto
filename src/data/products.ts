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
    id: 'iftex-system-g',
    name: 'IFTEX Clean System G',
    brand: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Petrol Fuel-System Treatment',
    suitableFor: 'Petrol Engines (Carburettor, MPFi & E10 / E20 Petrol Blends)',
    image: '/images/iftex/iftex-system-g.jpeg',
    badge: 'GENERATION 5 PETROL ADDITIVE',
    shortDescription: 'Advanced multifunctional petrol additive formulated to clean fuel injectors, carburettors, and intake valves.',
    overview: [
      'IFTEX Clean System G is a specialised Generation 5 petrol additive developed by IFTEX Oil & Chemicals Limited to keep fuel induction systems clean and free of deposits.',
      'Regular driving causes carbon residues to accumulate on fuel injectors and intake valves. System G works actively to clean fuel injectors and carburettors, enhance engine performance, clean deposits on intake valves and combustion chambers, keep inlet manifolds clean, reduce internal friction, and protect the fuel system against corrosion. It is fully compatible with modern E10 and E20 petrol blends.',
      'Distributed through Precision Auto Service in Kolhapur in genuine manufacturer-sealed bottles. Noticeable performance difference in two tank fills.'
    ],
    features: [
      'Cleans fuel injectors & carburettor',
      'Enhances fuel engine performance',
      'Cleans deposits on intake valves & combustion chamber',
      'Keeps inlet & manifold clean',
      'Reduces friction & prevents fuel system corrosion',
      'Suitable for modern E10 / E20 petrol',
      'Feel the difference in 2 tank fills'
    ],
    manufacturerStatement: 'Manufactured by IFTEX Oil & Chemicals Limited. Clean System G Generation 5 Petrol Additive.',
  },
  {
    id: 'iftex-system-d',
    name: 'IFTEX Clean System D',
    brand: 'IFTEX OIL & CHEMICALS LIMITED',
    category: 'Diesel Fuel-System Treatment',
    suitableFor: 'Diesel-Powered Passenger Cars, SUVs & Commercial Vehicles',
    image: '/images/iftex/iftex-system-d.png',
    badge: 'DIESEL SYSTEM CLEANER & ADDITIVE',
    shortDescription: 'Engineered diesel fuel conditioner and system cleaner designed to clean injectors, protect common rail systems, and ensure smooth running.',
    overview: [
      'IFTEX Clean System D is an engineered diesel fuel conditioner and system cleaner from IFTEX Oil & Chemicals Limited, designed to address the specific demands of modern high-pressure common-rail and conventional diesel injection systems.',
      'System D cleans, protects, and improves diesel engine performance. It prevents injector fouling, removes carbon deposits, promotes smoother running, protects high-precision fuel pump components, and supports better fuel atomisation and cleaner combustion.',
      'Distributed through Precision Auto Service in Kolhapur as genuine manufacturer-sealed supply. For the difference in two tank fulls.'
    ],
    features: [
      'Cleans, protects & improves performance',
      'Cleans complete fuel system & injector nozzles',
      'Supports better combustion & fuel atomisation',
      'Delivers smoother engine ride & idling stability',
      'Safeguards high-pressure common rail fuel components',
      'For the difference in 2 tank fulls'
    ],
    manufacturerStatement: 'Manufactured by IFTEX Oil & Chemicals Limited. Diesel System Cleaner & Additive.',
  },
  {
    id: 'rogerab-suspension-modulator',
    name: 'ROGERAB Suspension-Height Modulator',
    brand: 'ROGER MOTORS',
    category: 'Suspension Buffer & Spring Damper',
    suitableFor: 'Coil Spring Suspension Systems',
    image: '/images/rogerab/rogerab-modulator.jpg',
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
