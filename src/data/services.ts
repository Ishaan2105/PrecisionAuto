export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  keyHighlights: string[];
  icon: string;
  image: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'car-servicing',
    title: 'CAR SERVICING',
    shortDescription: 'Comprehensive automobile maintenance and routine servicing to keep vehicles operating dependably.',
    fullDescription: [
      'Precision Auto Service provides automobile servicing and maintenance facilities designed to help vehicle owners keep their cars in optimal mechanical health.',
      'Routine vehicle maintenance is vital for engine longevity, fuel efficiency, and road safety. Servicing focuses on preventive care, routine fluid checks, and general vehicle condition evaluations based on vehicle usage and manufacturer intervals.'
    ],
    keyHighlights: [
      'Routine periodic maintenance',
      'Preventive vehicle health care',
      'Engine fluid & operational checks',
      'General mechanical condition assessment'
    ],
    icon: 'Wrench',
    image: '/images/services/car-servicing.svg',
  },
  {
    id: 'car-inspection',
    title: 'CAR INSPECTION',
    shortDescription: 'Systematic vehicle evaluation to understand mechanical health and detect potential maintenance requirements.',
    fullDescription: [
      'Regular vehicle inspection helps identify the general condition of a car and highlights areas that may require attention before they develop into major mechanical problems.',
      'A structured visual and mechanical inspection provides vehicle owners with clarity regarding their automobile\'s condition, wear patterns, and upcoming service needs.'
    ],
    keyHighlights: [
      'Comprehensive vehicle walk-around',
      'Under-body and structural review',
      'Wear and tear observation',
      'Maintenance requirements assessment'
    ],
    icon: 'ClipboardCheck',
    image: '/images/services/car-inspection.svg',
  },
  {
    id: 'wheel-alignment',
    title: 'WHEEL ALIGNMENT',
    shortDescription: 'Precision angle calibration ensuring directional stability, responsive handling, and uniform tyre wear.',
    fullDescription: [
      'Professional wheel alignment is an indispensable aspect of vehicle maintenance. Proper alignment ensures that wheels are perpendicular to the road and parallel to each other.',
      'Correct alignment contributes significantly to vehicle handling, prevents steering pull, improves high-speed driving stability, and prevents premature or uneven tyre wear.'
    ],
    keyHighlights: [
      'Camber, caster, and toe angle calibration',
      'Straight-line driving stability',
      'Even tyre contact and wear management',
      'Enhanced steering responsiveness'
    ],
    icon: 'Compass',
    image: '/images/services/wheel-alignment.svg',
  },
  {
    id: 'wheel-balancing',
    title: 'WHEEL BALANCING',
    shortDescription: 'Computerized dynamic balancing to eliminate wheel vibrations and deliver smooth, comfortable rides.',
    fullDescription: [
      'Wheel balancing corrects weight discrepancies across the wheel-and-tyre assembly. Even a microscopic difference in weight distribution can generate noticeable vibrations at driving speeds.',
      'Properly balanced wheels eliminate steering vibration, minimize suspension stress, protect wheel bearings, and extend the overall lifespan of the tyres.'
    ],
    keyHighlights: [
      'Dynamic rotational balance correction',
      'Steering vibration reduction',
      'Smooth high-speed driving comfort',
      'Protection of suspension and wheel bearings'
    ],
    icon: 'Disc',
    image: '/images/services/wheel-balancing.svg',
  },
  {
    id: 'tyre-sales',
    title: 'TYRE SALES',
    shortDescription: 'Authorised dealership access to Goodyear and Continental tyre ranges tailored to passenger cars.',
    fullDescription: [
      'Precision Auto Service is proudly associated with world-leading tyre manufacturers Goodyear and Continental. Selecting the correct tyre pattern and construction is fundamental to braking efficiency, wet grip, and vehicle safety.',
      'Our team provides knowledgeable guidance to help vehicle owners select the right tyre configuration matching their driving conditions, vehicle specifications, and performance requirements.'
    ],
    keyHighlights: [
      'Authorised Goodyear tyre dealer',
      'Continental Tyres dealership partner',
      'Tyre selection guidance based on usage',
      'Genuine manufacturer-backed products'
    ],
    icon: 'CircleDot',
    image: '/images/services/tyre-sales.svg',
  },
  {
    id: 'interior-cleaning',
    title: 'CAR INTERIOR CLEANING',
    shortDescription: 'Detailed cabin cleaning and hygiene care for upholstery, dashboard, and vehicle carpets.',
    fullDescription: [
      'Vehicle interior cleaning helps maintain a fresh, clean, and comfortable cabin environment for drivers and passengers alike.',
      'Regular interior care removes dust, dirt accumulation, and debris from carpets, seats, door trims, and dashboard surfaces, preserving vehicle cabin aesthetics and hygiene.'
    ],
    keyHighlights: [
      'Deep interior cabin vacuuming',
      'Upholstery and seat hygiene maintenance',
      'Dashboard and trim surface care',
      'Odor and dust reduction'
    ],
    icon: 'Sparkles',
    image: '/images/services/interior-cleaning.svg',
  },
  {
    id: 'car-detailing',
    title: 'CAR DETAILING',
    shortDescription: 'Meticulous exterior and interior cosmetic care focused on preserving aesthetic presentation and finish.',
    fullDescription: [
      'Car detailing focuses on the deep aesthetic cleanliness, exterior paint preservation, and visual refinement of the vehicle.',
      'Through careful washing, surface decontamination, and high-quality protective techniques, car detailing helps preserve the vehicle\'s exterior lustre and showroom presentation.'
    ],
    keyHighlights: [
      'Thorough exterior wash and decontamination',
      'Paintwork finish refinement',
      'Glass and trim enhancement',
      'Long-lasting aesthetic protection'
    ],
    icon: 'ShieldCheck',
    image: '/images/services/car-detailing.svg',
  },
];

