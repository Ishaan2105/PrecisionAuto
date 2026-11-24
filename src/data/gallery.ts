export interface GalleryItem {
  id: string;
  title: string;
  category: 'workshop' | 'tyres' | 'alignment' | 'servicing' | 'detailing' | 'products';
  categoryLabel: string;
  image: string;
  alt: string;
  caption: string;
}

export const galleryCategories = [
  { id: 'all', label: 'All Photographs' },
  { id: 'workshop', label: 'Workshop & Facilities' },
  { id: 'tyres', label: 'Tyres & Brands' },
  { id: 'alignment', label: 'Alignment & Balancing' },
  { id: 'servicing', label: 'Car Servicing' },
  { id: 'detailing', label: 'Cleaning & Detailing' },
  { id: 'products', label: 'Automotive Products' },
] as const;

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Two-Post Lift Station',
    category: 'workshop',
    categoryLabel: 'Workshop & Facilities',
    image: '/images/workshop/two-post-lift.svg',
    alt: 'Hydraulic two-post lift station at Precision Auto Service workshop',
    caption: 'Hydraulic vehicle lift enabling detailed underbody inspection and mechanical servicing.',
  },
  {
    id: 'gal-2',
    title: 'Computerized Wheel Alignment Bay',
    category: 'alignment',
    categoryLabel: 'Alignment & Balancing',
    image: '/images/workshop/wheel-alignment-machine.svg',
    alt: 'Wheel alignment diagnostic system at Precision Auto Service',
    caption: 'Optical wheel alignment setup for accurate camber, caster, and toe angle calibration.',
  },
  {
    id: 'gal-3',
    title: 'Goodyear Authorised Dealership',
    category: 'tyres',
    categoryLabel: 'Tyres & Brands',
    image: '/images/tyres/goodyear-tyres.png',
    alt: 'Official Goodyear tyre range at Precision Auto Service',
    caption: 'Authorised Goodyear tyre inventory offering passenger car safety, grip, and durability.',
  },
  {
    id: 'gal-4',
    title: 'Continental Tyres Partnership',
    category: 'tyres',
    categoryLabel: 'Tyres & Brands',
    image: '/images/tyres/continental-tyres.png',
    alt: 'Continental premium tyres at Precision Auto Service',
    caption: 'Continental tyre range engineered for German precision handling, wet grip, and braking.',
  },
  {
    id: 'gal-5',
    title: 'Dynamic Wheel Balancer',
    category: 'alignment',
    categoryLabel: 'Alignment & Balancing',
    image: '/images/workshop/wheel-balancing-machine.svg',
    alt: 'High-speed wheel balancing machine in operation',
    caption: 'Rotational balancing system for vibration-free highway performance.',
  },
  {
    id: 'gal-6',
    title: 'IFTEX Clean System G, System D & System 2/3',
    category: 'products',
    categoryLabel: 'Automotive Products',
    image: '/images/iftex/iftex-range2.jpeg',
    alt: 'IFTEX Clean System G, System D, System G+, and System D+ fuel-system additives bottles lineup',
    caption: 'IFTEX fuel treatment products distributed through Precision Auto Service.',
  },
  {
    id: 'gal-7',
    title: 'ROGERAB Suspension Modulator',
    category: 'products',
    categoryLabel: 'Automotive Products',
    image: '/images/rogerab/rogerab-modulator.jpg',
    alt: 'ROGERAB suspension-height modulators, coil spring, and Roger Motors packaging box',
    caption: 'Authentic ROGERAB urethane suspension buffers for ground clearance stability.',
  },
  {
    id: 'gal-7b',
    title: 'ROGER Aerodynamic Banana Wiper Blade',
    category: 'products',
    categoryLabel: 'Automotive Products',
    image: '/images/rogerab/rogerab-wiper.png',
    alt: 'ROGER Aerodynamic Banana Wiper Blade packaging and curved frameless beam wiper blade',
    caption: 'All-weather curved banana beam wiper blades for streak-free windshield visibility.',
  },
  {
    id: 'gal-8',
    title: 'Automobile Routine Servicing Bay',
    category: 'servicing',
    categoryLabel: 'Car Servicing',
    image: '/images/services/car-servicing.svg',
    alt: 'Vehicle in service bay for routine maintenance checks',
    caption: 'Comprehensive maintenance checks and preventive servicing.',
  },
  {
    id: 'gal-9',
    title: 'Precision Car Detailing',
    category: 'detailing',
    categoryLabel: 'Cleaning & Detailing',
    image: '/images/services/car-detailing.svg',
    alt: 'Vehicle undergoing exterior paint refinement and detailing',
    caption: 'Meticulous vehicle detailing preserving aesthetic appeal.',
  },
  {
    id: 'gal-10',
    title: 'Interior Cabin Deep Cleaning',
    category: 'detailing',
    categoryLabel: 'Cleaning & Detailing',
    image: '/images/services/interior-cleaning.svg',
    alt: 'Interior cabin vacuuming and upholstery cleaning',
    caption: 'Thorough interior cleaning creating a hygienic cabin atmosphere.',
  },
  {
    id: 'gal-11',
    title: 'Automotive Nitrogen Station',
    category: 'workshop',
    categoryLabel: 'Workshop & Facilities',
    image: '/images/workshop/nitrogen-machine.svg',
    alt: 'Nitrogen generation station for passenger car tyres',
    caption: 'Dedicated dry nitrogen inflation for optimal tyre pressure retention.',
  },
  {
    id: 'gal-12',
    title: 'Systematic Vehicle Inspection',
    category: 'servicing',
    categoryLabel: 'Car Servicing',
    image: '/images/services/car-inspection.svg',
    alt: 'Technician carrying out vehicle inspection and condition assessment',
    caption: 'Diagnostic inspection pinpointing preventive maintenance needs.',
  },
];
