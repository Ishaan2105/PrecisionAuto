export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'inauguration'
    | 'anniversary'
    | 'dealerships'
    | 'heritage-infrastructure'
    | 'workshop'
    | 'tyres'
    | 'products'
    | 'servicing';
  categoryLabel: string;
  image?: string;
  alt: string;
  caption: string;
}

export const galleryCategories = [
  { id: 'all', label: 'All Photographs' },
  { id: 'inauguration', label: 'Inauguration Ceremony' },
  { id: 'anniversary', label: '40th Anniversary' },
  { id: 'dealerships', label: 'Brand Dealerships' },
  { id: 'heritage-infrastructure', label: 'Heritage Infrastructure' },
  { id: 'workshop', label: 'Workshop & Facilities' },
  { id: 'tyres', label: 'Tyres & Wheel Care' },
  { id: 'products', label: 'Automotive Products' },
  { id: 'servicing', label: 'Servicing & Detailing' },
] as const;

export const galleryData: GalleryItem[] = [
  // --- INAUGURATION CEREMONY ---
  {
    id: 'inaug-1',
    title: 'Inaugural Ribbon Cutting Ceremony',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-1.png',
    alt: 'Inaugural ribbon cutting ceremony marking the formal opening of Precision Auto Service',
    caption: 'Ceremonial ribbon cutting with esteemed guests and founders at the workshop entry.',
  },
  {
    id: 'inaug-2',
    title: "Founder's Inaugural Address",
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-2.png',
    alt: 'Founder and owner addressing assembled guests, dignitaries, and patrons during the inaugural ceremony',
    caption: 'Inaugural address by the owner outlining the founding philosophy of vehicle care and customer trust in Kolhapur.',
  },
  {
    id: 'inaug-3',
    title: 'Dignitary & Founder Welcome',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-3.png',
    alt: 'Founder Mr. Arun Hingway and Abhijeet Hingway welcoming automotive dignitaries and family well-wishers',
    caption: 'Mr. Arun Hingway and Abhijeet Hingway welcoming automotive dignitaries and well-wishers.',
  },
  {
    id: 'inaug-4',
    title: 'Inauguration Assembly & Felicitations',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-4.png',
    alt: 'Dignitaries, associates, and automotive pioneers assembled for the inauguration ceremony',
    caption: 'Dignitaries, associates, and automotive pioneers assembled for the inauguration ceremony.',
  },
  {
    id: 'inaug-5',
    title: 'Inspection of New Service Bays',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-5.png',
    alt: 'Guests touring the newly commissioned service bays and specialized automotive tooling',
    caption: 'Guests touring the newly commissioned service bays and specialized automotive tooling.',
  },
  {
    id: 'inaug-6',
    title: 'Automotive Associates Gathering',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-6.png',
    alt: 'Automotive industry associates gathered to celebrate the workshop opening in Kolhapur',
    caption: 'Automotive industry associates gathered to celebrate the workshop opening in Kolhapur.',
  },
  {
    id: 'inaug-7',
    title: 'Puja & Blessing Ceremony',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-7.png',
    alt: 'Traditional prayer ceremony invoking auspicious beginnings for workshop operations',
    caption: 'Traditional prayer ceremony invoking auspicious beginnings for workshop operations.',
  },
  {
    id: 'inaug-8',
    title: 'First Vehicle Bay Entry',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-opening-1.png',
    alt: 'The inaugural vehicle entering the newly commissioned service bay on opening day',
    caption: 'The inaugural vehicle entering the newly commissioned service bay on opening day.',
  },
  {
    id: 'inaug-9',
    title: 'Commencement of Service Operations',
    category: 'inauguration',
    categoryLabel: 'Inauguration Ceremony',
    image: '/images/gallery/inauguration/inauguration-opening-2.png',
    alt: 'Performing inaugural vehicle mechanical inspection and baseline service care',
    caption: 'Performing inaugural vehicle mechanical inspection and baseline service care.',
  },

  // --- 40TH ANNIVERSARY CELEBRATION ---
  {
    id: 'ann-1',
    title: '40th Anniversary Commemorative Stage',
    category: 'anniversary',
    categoryLabel: '40th Anniversary',
    image: '/images/gallery/anniversary/anniversary-40th-1.jpeg',
    alt: '40th Anniversary celebration banner and stage felicitation honoring 4 decades of automotive trust',
    caption: 'Formal event stage celebrating four continuous decades of automotive service in Kolhapur.',
  },
  {
    id: 'ann-2',
    title: 'Anniversary Patron & Customer Assembly',
    category: 'anniversary',
    categoryLabel: '40th Anniversary',
    image: '/images/gallery/anniversary/anniversary-40th-2.jpeg',
    alt: 'Grand commemorative gathering of loyal customers, automotive associates, and well-wishers',
    caption: 'Long-standing customers, patrons, and automotive partners gathered to celebrate 40 years.',
  },
  {
    id: 'ann-3',
    title: 'Keynote Address & Founder Honor',
    category: 'anniversary',
    categoryLabel: '40th Anniversary',
    image: '/images/gallery/anniversary/anniversary-40th-3.jpeg',
    alt: 'Founder felicitation and keynote speech commemorating 40 years of service excellence',
    caption: 'Keynote address honoring founder Mr. Arun Hingway’s lifelong dedication to vehicle care.',
  },
  {
    id: 'ann-4',
    title: 'Milestone Memento Presentations',
    category: 'anniversary',
    categoryLabel: '40th Anniversary',
    image: '/images/gallery/anniversary/anniversary-40th-4.jpeg',
    alt: 'Presentation of commemorative milestone mementos to senior staff and partners',
    caption: 'Presentation of commemorative milestone mementos to senior staff and dealership partners.',
  },
  {
    id: 'ann-5',
    title: '40 Glorious Years Celebration',
    category: 'anniversary',
    categoryLabel: '40th Anniversary',
    image: '/images/gallery/anniversary/anniversary-40th-5.jpeg',
    alt: 'Celebration cake cutting and milestone ceremony marking 40 golden years in Kolhapur',
    caption: 'Celebration ceremony marking four golden decades of trusted automobile care.',
  },

  // --- BRAND DEALERSHIPS & HERITAGE (Falken, Goodyear, Nulon) ---
  {
    id: 'deal-1',
    title: 'Falken Tyres Appreciation Plaque',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/falken-appreciation-plaque.png',
    alt: 'Official appreciation plaque from Falken Tyres Ziex ZE914 recognizing dealership partnership',
    caption: 'Official appreciation plaque from Falken Tyres recognizing enduring dealership partnership with Precision Services.',
  },
  {
    id: 'deal-2',
    title: 'Goodyear Dealership Certificate',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/goodyear-dealership-certificate.png',
    alt: 'Framed official Goodyear Authorised Dealership Certificate recognizing Precision Auto Service',
    caption: 'Framed Goodyear Authorised Dealership Certificate appointing Precision as an official dealer partner.',
  },
  {
    id: 'deal-3',
    title: 'Nulon Corporate Dealership Partner Event',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/nulon-corporate-panel-event.png',
    alt: 'Nulon Corporate Dealership Partner Event showcasing automotive coolants, treatments, and lubricants',
    caption: 'Corporate dealership partnership conference highlighting Nulon coolants, engine treatments, and lubricants.',
  },
  {
    id: 'deal-4',
    title: 'Nulon Engine Treatment Display',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/nulon-engine-treatment-display.png',
    alt: 'Display of specialized Nulon engine treatments and performance chemicals at Precision Services',
    caption: 'Counter showcase of specialized Nulon engine treatments and performance chemical solutions.',
  },
  {
    id: 'deal-5',
    title: 'Nulon Automotive Coolants & Additives',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/nulon-automotive-products-display.png',
    alt: 'Comprehensive dealership shelf display of Nulon automotive coolants, flushing agents, and additives',
    caption: 'Comprehensive dealership shelf display of Nulon engine coolants, flushing agents, and additives.',
  },
  {
    id: 'deal-6',
    title: 'Nulon Lubricant & Coolant Demonstration',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/nulon-lubricant-demonstration.png',
    alt: 'Hands-on technical product demonstration of Nulon automotive cooling and lubricant solutions',
    caption: 'Hands-on technical product demonstration of Nulon automotive cooling and lubricant formulations.',
  },
  {
    id: 'deal-7',
    title: 'Nulon Corporate Panel Presentation',
    category: 'dealerships',
    categoryLabel: 'Brand Dealerships',
    image: '/images/gallery/dealerships/nulon-corporate-panel-presentation.png',
    alt: 'Corporate panel presentation with Nulon leadership detailing advanced engine protection technology',
    caption: 'Corporate panel presentation with Nulon leadership detailing advanced engine protection technology.',
  },

  // --- HERITAGE INFRASTRUCTURE ---
  {
    id: 'inf-1',
    title: 'Early Hydraulic Lift Station',
    category: 'heritage-infrastructure',
    categoryLabel: 'Heritage Infrastructure',
    image: '/images/gallery/infrastructure/heritage-infrastructure-1.png',
    alt: 'Historical mechanical service bay with early hydraulic lift and vintage workshop tools',
    caption: 'Early hydraulic lifting machinery and mechanical tools from foundational operational decades.',
  },
  {
    id: 'inf-2',
    title: 'Historic Tyre Servicing Equipment',
    category: 'heritage-infrastructure',
    categoryLabel: 'Heritage Infrastructure',
    image: '/images/gallery/infrastructure/heritage-infrastructure-2.png',
    alt: 'Early tyre mounting and manual wheel equipment from foundational decades',
    caption: 'Early tyre servicing and manual wheel balance machinery reflecting vintage workshop craft.',
  },
  {
    id: 'inf-3',
    title: 'Vintage Workshop Floor Layout',
    category: 'heritage-infrastructure',
    categoryLabel: 'Heritage Infrastructure',
    image: '/images/gallery/infrastructure/heritage-infrastructure-3.png',
    alt: 'Vintage workshop floor layout demonstrating early organized automobile care in Kolhapur',
    caption: 'Historic workshop floor layout that pioneered organized automotive servicing in Kolhapur.',
  },
  {
    id: 'inf-4',
    title: 'Classic Underchassis & Mechanical Bay',
    category: 'heritage-infrastructure',
    categoryLabel: 'Heritage Infrastructure',
    image: '/images/gallery/infrastructure/heritage-infrastructure-4.png',
    alt: 'Historic vehicle maintenance bay and specialized mechanical inspection station',
    caption: 'Classic underbody inspection pit and mechanical repair bay from our early operational era.',
  },

  // --- AUTOMOTIVE PRODUCTS ---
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

  // --- WORKSHOP & FACILITIES ---
  {
    id: 'gal-1',
    title: 'Two-Post Lift Station',
    category: 'workshop',
    categoryLabel: 'Workshop & Facilities',
    alt: 'Hydraulic two-post lift station at Precision Auto Service workshop',
    caption: 'Hydraulic vehicle lift enabling detailed underbody inspection and mechanical servicing.',
  },
  {
    id: 'gal-11',
    title: 'Automotive Nitrogen Station',
    category: 'workshop',
    categoryLabel: 'Workshop & Facilities',
    alt: 'Nitrogen generation station for passenger car tyres',
    caption: 'Dedicated dry nitrogen inflation for optimal tyre pressure retention.',
  },

  // --- TYRES & WHEEL CARE ---
  {
    id: 'gal-3',
    title: 'Goodyear Authorised Dealership',
    category: 'tyres',
    categoryLabel: 'Tyres & Wheel Care',
    image: '/images/tyres/goodyear-tyres.png',
    alt: 'Official Goodyear tyre range at Precision Auto Service',
    caption: 'Authorised Goodyear tyre inventory offering passenger car safety, grip, and durability.',
  },
  {
    id: 'gal-4',
    title: 'Continental Tyres Partnership',
    category: 'tyres',
    categoryLabel: 'Tyres & Wheel Care',
    image: '/images/tyres/continental-tyres.png',
    alt: 'Continental premium tyres at Precision Auto Service',
    caption: 'Continental tyre range engineered for German precision handling, wet grip, and braking.',
  },
  {
    id: 'gal-2',
    title: 'Computerized Wheel Alignment Bay',
    category: 'tyres',
    categoryLabel: 'Tyres & Wheel Care',
    alt: 'Wheel alignment diagnostic system at Precision Auto Service',
    caption: 'Optical wheel alignment setup for accurate camber, caster, and toe angle calibration.',
  },
  {
    id: 'gal-5',
    title: 'Dynamic Wheel Balancer',
    category: 'tyres',
    categoryLabel: 'Tyres & Wheel Care',
    alt: 'High-speed wheel balancing machine in operation',
    caption: 'Rotational balancing system for vibration-free highway performance.',
  },

  // --- SERVICING & DETAILING ---
  {
    id: 'gal-8',
    title: 'Automobile Routine Servicing Bay',
    category: 'servicing',
    categoryLabel: 'Servicing & Detailing',
    alt: 'Vehicle in service bay for routine maintenance checks',
    caption: 'Comprehensive maintenance checks and preventive servicing.',
  },
  {
    id: 'gal-9',
    title: 'Precision Car Detailing',
    category: 'servicing',
    categoryLabel: 'Servicing & Detailing',
    alt: 'Vehicle undergoing exterior paint refinement and detailing',
    caption: 'Meticulous vehicle detailing preserving aesthetic appeal.',
  },
  {
    id: 'gal-10',
    title: 'Interior Cabin Deep Cleaning',
    category: 'servicing',
    categoryLabel: 'Servicing & Detailing',
    alt: 'Interior cabin vacuuming and upholstery cleaning',
    caption: 'Thorough interior cleaning creating a hygienic cabin atmosphere.',
  },
  {
    id: 'gal-12',
    title: 'Systematic Vehicle Inspection',
    category: 'servicing',
    categoryLabel: 'Servicing & Detailing',
    alt: 'Technician carrying out vehicle inspection and condition assessment',
    caption: 'Diagnostic inspection pinpointing preventive maintenance needs.',
  },
];
