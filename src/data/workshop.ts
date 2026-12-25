export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  purpose: string;
  image?: string;
  status: 'Operational' | 'Active Workshop Asset';
}

export const workshopEquipment: EquipmentItem[] = [
  {
    id: 'two-post-lift',
    name: 'Two-Post Vehicle Lift',
    category: 'Inspection & Underbody Maintenance',
    description: 'Heavy-duty hydraulic lifting mechanism facilitating safe, ergonomic vehicle elevation for undercarriage inspection, suspension checks, and chassis servicing.',
    purpose: 'Complete underbody access and mechanical inspection',
    status: 'Operational',
  },
  {
    id: 'wheel-alignment-machine',
    name: 'Computerized Wheel Alignment System',
    category: 'Chassis & Geometry Calibration',
    description: 'Precision diagnostic alignment station utilizing optical sensing and angular measurement targets to verify camber, caster, and toe settings against manufacturer geometry.',
    purpose: 'Accurate 4-wheel alignment and steering geometry adjustment',
    status: 'Operational',
  },
  {
    id: 'wheel-balancing-machine',
    name: 'Dynamic Wheel Balancer',
    category: 'Wheel & Tyre Servicing',
    description: 'High-precision motorized balancing unit measuring rotational mass imbalance to determine the precise counterweight placement required for vibration-free travel.',
    purpose: 'High-speed vibration reduction and wheel balance correction',
    status: 'Operational',
  },
  {
    id: 'nitrogen-inflator',
    name: 'Automotive Nitrogen Generator & Inflator',
    category: 'Tyre Care & Inflation',
    description: 'Dedicated nitrogen generation system providing dry, inert nitrogen gas for vehicle tyres, aiding in stable tyre pressure retention and reduced oxidation.',
    purpose: 'Consistent tyre pressure maintenance and thermal stability',
    status: 'Operational',
  },
  {
    id: 'high-pressure-car-washer',
    name: 'High-Pressure Car Washing Unit',
    category: 'Cleaning & Detailing',
    description: 'Industrial-grade water jet system designed to dislodge road grime, mud deposits, and brake dust from wheel arches, underbody areas, and exterior panels.',
    purpose: 'Deep exterior decontamination and washing preparation',
    status: 'Operational',
  },
  {
    id: 'portable-steam-washer',
    name: 'Portable Steam Cleaning Machine',
    category: 'Sanitization & Deep Cleaning',
    description: 'High-temperature thermal steam generator enabling deep cleaning and sanitization of engine bays, intricate crevices, and vehicle interior surfaces without excessive moisture.',
    purpose: 'Thermal sanitization and delicate engine compartment cleaning',
    status: 'Operational',
  },
  {
    id: 'industrial-vacuum-cleaner',
    name: 'Industrial Heavy-Duty Vacuum Cleaner',
    category: 'Cabin Hygiene Care',
    description: 'High-suction wet and dry automotive vacuum cleaner specialized for thorough extraction of dust, sand, and fine debris from upholstery, floor carpeting, and boot spaces.',
    purpose: 'Deep cabin dust extraction and interior floor hygiene',
    status: 'Operational',
  },
  {
    id: 'air-compressor',
    name: 'Industrial Heavy-Duty Air Compressor',
    category: 'Pneumatic Power Supply',
    description: 'Centralized high-capacity pneumatic compressor powering workshop tools, tyre bead seating, pneumatic lifts, and pressurized dry air cleaning lines.',
    purpose: 'Continuous workshop pneumatic air supply for operational equipment',
    status: 'Operational',
  },
  {
    id: 'water-pump-motor',
    name: 'Heavy-Duty Water Pump Motor Station',
    category: 'Water Supply Management',
    description: 'Dedicated pressurized water pumping system ensuring consistent flow and pressure for the workshop cleaning and washing bays.',
    purpose: 'Reliable water pressure for washing and maintenance operations',
    status: 'Operational',
  },
];

