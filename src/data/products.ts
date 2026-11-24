export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  suitableFor: string;
  image: string;
  badge?: string;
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
    id: 'iftex-system-23',
    name: 'IFTEX Clean System 2/3',
    brand: 'IFTEX OIL & CHEMICALS LIMITED',
    category: '2-Wheeler & 3-Wheeler Petrol Treatment',
    suitableFor: '2-Stroke & 4-Stroke Petrol Engines (Motorcycles, Scooters & Auto-Rickshaws)',
    image: '/images/iftex/iftex-system-23.jpeg',
    shortDescription: 'Dedicated petrol fuel additive specifically formulated for 2-wheeler and 3-wheeler engines to clean fuel lines, carburettors, and intake valves.',
    overview: [
      'IFTEX Clean System 2/3 is a specialised fuel treatment developed by IFTEX Oil & Chemicals Limited to meet the operating requirements of modern two-wheelers and three-wheelers.',
      'Formulated for both 2-stroke and 4-stroke petrol engines, System 2/3 clears carbon deposits and gum from carburettor jets, fuel injectors, and intake valves. It optimizes fuel atomisation, ensures smoother idling, aids rapid throttle response, and counters the effects of modern ethanol-blended petrol.',
      'Distributed through Precision Auto Service in Kolhapur in genuine manufacturer-sealed bottles.'
    ],
    features: [
      'Engineered specifically for 2-wheelers & 3-wheelers',
      'Cleans carburettor jets, injectors & intake valves',
      'Removes gum, varnish & harmful carbon buildup',
      'Promotes smoother engine idling & throttle response',
      'Suitable for 2-stroke & 4-stroke petrol engines',
      'Compatible with modern E10 & E20 ethanol petrol blends'
    ],
    manufacturerStatement: 'Manufactured by IFTEX Oil & Chemicals Limited. Clean System 2/3 Fuel Treatment for 2 & 3-Wheelers.',
  },
  {
    id: 'rogerab-suspension-modulator',
    name: 'ROGERAB Suspension-Height Modulator',
    brand: 'ROGER MOTORS',
    category: 'Suspension Buffer & Spring Damper',
    suitableFor: 'Coil Spring Suspension Systems',
    image: '/images/rogerab/rogerab-product.jpg',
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
  },
  {
    id: 'roger-banana-wiper-blade',
    name: 'ROGER Aerodynamic Banana Wiper Blade',
    brand: 'ROGER MOTORS',
    category: 'All-Weather Windshield Wiper Blade',
    suitableFor: 'Universal U/J-Hook Fitment for Cars, Sedans & SUVs',
    image: '/images/rogerab/rogerab-wiper.png',
    shortDescription: 'Frameless curved banana beam wiper blade engineered for streak-free all-weather visibility and whisper-quiet operation.',
    overview: [
      'The ROGER Aerodynamic Banana Wiper Blade by Roger Motors represents the next generation in automotive windshield wiping technology. Designed with a curved frameless "banana" beam profile, it eliminates traditional metal hinges and joints.',
      'The curved spring-steel spine applies uniform downward pressure across the entire curvature of the glass, delivering crystal-clear, streak-free visibility even during heavy downpours. The integrated aerodynamic wind deflector prevents blade lift at high speeds, while the graphite-coated super-synthetic rubber ensures smooth, judder-free, quiet sweeps.',
      'Available through Precision Auto Service in Kolhapur with professional sizing and complimentary installation for all major passenger car and SUV models.'
    ],
    features: [
      'Aerodynamic curved "banana" beam profile for uniform pressure',
      'Frameless design eliminates clogged hinges, snow & grime buildup',
      'Graphite-coated super synthetic rubber for noiseless, streak-free sweeps',
      'All-weather performance engineered for monsoon rain & harsh UV heat',
      'High-speed anti-wind-lift integrated spoiler design',
      'Universal quick-clip connector compatible with standard U/J-hook wiper arms'
    ],
    manufacturerStatement: 'Manufactured by Roger Motors. Distributed through Precision Auto Service.',
  }
];
