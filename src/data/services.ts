export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string[];
  keyHighlights: string[];
  icon: string;
  image: string;
  isUSP?: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'car-servicing',
    title: 'COMPREHENSIVE CAR SERVICING',
    shortDescription: 'Thorough vehicle maintenance, mechanical condition checks, and essential fluid reviews.',
    fullDescription: [
      'Our approach to car servicing goes far beyond routine cleaning. Founded on the principle that servicing means understanding the vehicle and inspecting its mechanical condition, we help customers detect potential concerns before they become major problems.',
      'Our comprehensive servicing protocol includes checking engine oil levels, inspecting accessible moving parts underneath the vehicle, examining mechanical components, and providing honest technical recommendations tailored to the car\'s operating requirements.'
    ],
    keyHighlights: [
      'Thorough vehicle mechanical condition inspection',
      'Engine oil levels and essential fluid checks',
      'Inspection of accessible moving parts underneath',
      'Catering to vintage cars, modern petrol/diesel, hybrids & EVs'
    ],
    icon: 'Wrench',
    image: '/images/services/car-servicing.svg',
  },
  {
    id: 'car-inspection',
    title: 'COMPLIMENTARY VEHICLE INSPECTION REPORT',
    shortDescription: 'Our signature USP introduced in 1969: a detailed complimentary condition report provided with every car wash.',
    fullDescription: [
      'Introduced in 1969 by our founder, Mr. Arun Hingway, providing a complimentary vehicle inspection report alongside a car wash is our most distinctive tradition. While others stopped at washing, we believed car owners deserved an understanding of their vehicle\'s mechanical health.',
      'During every service, our technicians review undercarriage parts, fluid levels, tyre condition, and accessible mechanical components. This complimentary report helps you drive away with complete confidence in your vehicle.'
    ],
    keyHighlights: [
      'Signature practice continuous since 1969',
      'Complimentary with every car wash',
      'Early detection of mechanical wear & tear',
      'Clear, transparent vehicle condition review'
    ],
    icon: 'ClipboardCheck',
    image: '/images/services/car-inspection.svg',
    isUSP: true,
  },
  {
    id: 'car-washing',
    title: 'CAR WASHING & UNDERCHASSIS CLEANING',
    shortDescription: 'Deep exterior washing and specialized underchassis cleaning to remove road mud, grime, and corrosive deposits.',
    fullDescription: [
      'We believe in thorough car washing rather than superficial exterior cleaning. A vehicle\'s underside is continually exposed to mud, road dust, salt, and corrosive grime that remains unseen.',
      'Our dedicated high-pressure underchassis washing dislodges caked mud and road debris from wheel wells, suspension mountings, and the chassis floor, helping prevent corrosion and preserving vehicle integrity.'
    ],
    keyHighlights: [
      'Thorough exterior body foam and pressure wash',
      'Specialised underchassis high-pressure cleaning',
      'Wheel arch and underbody debris extraction',
      'Critical corrosion prevention for long-term health'
    ],
    icon: 'Shield',
    image: '/images/services/car-detailing.svg',
  },
  {
    id: 'wheel-alignment',
    title: 'COMPUTERIZED WHEEL ALIGNMENT',
    shortDescription: 'Precision angle calibration to eliminate tyre drag, prevent uneven wear, and enhance directional stability.',
    fullDescription: [
      'Correct wheel alignment plays a vital role in vehicle handling, tyre longevity, and driving comfort. Using computerized alignment systems, we measure camber, caster, and toe angles against precise manufacturer specifications.',
      'Proper alignment reduces uneven tyre wear, improves high-speed straight-line stability, ensures responsive steering feedback, and eliminates unnecessary suspension strain.'
    ],
    keyHighlights: [
      'Computerized multi-angle optical calibration',
      'Reduces uneven tyre tread wear',
      'Improves directional stability and steering control',
      'Optimizes rolling resistance and fuel efficiency'
    ],
    icon: 'Compass',
    image: '/images/services/wheel-alignment.svg',
  },
  {
    id: 'wheel-balancing',
    title: 'COMPUTERIZED WHEEL BALANCING',
    shortDescription: 'High-speed dynamic balancing eliminating wheel vibrations for a smooth, stable, and comfortable drive.',
    fullDescription: [
      'Wheel balancing ensures that the rotational weight of the tyre and rim assembly is evenly distributed. Even minor mass discrepancies create noticeable steering wheel vibrations at highway speeds.',
      'Our computerized wheel balancing machine detects microscopic weight imbalances and applies precision balancing weights, protecting wheel bearings and delivering a smooth, vibration-free ride.'
    ],
    keyHighlights: [
      'Computerized dynamic spin balancing',
      'Eliminates steering wheel and cabin vibration',
      'Protects suspension arms and wheel bearings',
      'Promotes even tyre wear and highway smoothness'
    ],
    icon: 'Disc',
    image: '/images/services/wheel-balancing.svg',
  },
  {
    id: 'tyre-sales',
    title: 'TYRE SALES & EXPERT FITMENT',
    shortDescription: 'Authorised dealership for Goodyear and Continental Tyres with professional sizing and fitment guidance.',
    fullDescription: [
      'Precision Auto Service is an authorised dealer for Goodyear Tyres and Continental Tyres. Tyres are the only contact between your vehicle and the road, making correct compound and tread selection critical for braking safety.',
      'Backed by our decades of tyre experience dating back to our Apollo dealership in 1999 and subsequent associations with Michelin and Falken, we provide honest advice on tyre specifications tailored to your car and driving conditions.'
    ],
    keyHighlights: [
      'Authorised dealer for Goodyear & Continental Tyres',
      'Legacy in organised tyre sales since 1999',
      'Expert sizing, load index, and tread consultation',
      'Professional mounting, inflation, and balancing'
    ],
    icon: 'CircleDot',
    image: '/images/services/tyre-sales.svg',
  },
  {
    id: 'car-detailing',
    title: 'CAR DETAILING & INTERIOR CARE',
    shortDescription: 'Meticulous exterior paint refinement, cabin sanitization, and aesthetic preservation.',
    fullDescription: [
      'Car detailing complements our traditional servicing philosophy by giving vehicle owners the option to take care of both the appearance and physical condition of their cars.',
      'Through careful washing, paint decontamination, trim protection, and deep interior cabin hygiene, our detailing care preserves exterior lustre and maintains a pristine interior environment.'
    ],
    keyHighlights: [
      'Deep exterior paint cleaning and decontamination',
      'Interior upholstery vacuuming and cabin sanitization',
      'Dashboard, trim, and leather/fabric preservation',
      'Enhanced vehicle presentation and long-term value'
    ],
    icon: 'Sparkles',
    image: '/images/services/interior-cleaning.svg',
  },
];
