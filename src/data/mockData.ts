import { Vehicle, LifestyleBenefit, HowItWorksStep, Testimonial, FAQItem, MembershipTier } from '../types';

export const VEHICLES_DATA: Vehicle[] = [
  {
    id: 'mercedes-s-class',
    name: 'Mercedes-Benz S-Class',
    subtitle: 'The Pinnacle of Executive Luxury',
    category: 'Ultra Luxury',
    value: 10000000, // ₹1,00,00,000 (Approx On-Road Bengaluru)
    fractionalSharePercent: 9.33,
    fractionalCost: 933000, // ₹9.33 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.4s 0-100 km/h',
    horsepower: 429,
    engine: '3.0L Inline-6 Turbo with EQ Boost',
    topSpeed: '250 km/h',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'First-Class Rear Executive Suite with Calf Massage',
      'Burmester 4D High-End Surround Sound System',
      'Active Ambient Lighting with 64 Colors',
      'Dedicated Uniformed Chauffeur Included'
    ],
    chauffeurAvailable: true,
    tag: 'Flagship Sedan',
    engineAudioFreq: 110
  },
  {
    id: 'bmw-7-series',
    name: 'BMW 7 Series',
    subtitle: 'Forwardism Meets Supreme Comfort',
    category: 'Ultra Luxury',
    value: 9500000, // ₹95,00,000
    fractionalSharePercent: 9.33,
    fractionalCost: 884000, // ₹8.84 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.7s 0-100 km/h',
    horsepower: 375,
    engine: '3.0L BMW TwinPower Turbo Inline 6',
    topSpeed: '250 km/h',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1541348263662-e082662d82da?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      '31.3-inch 8K Theatre Screen in Rear Cabin',
      'Bowers & Wilkins Diamond Surround Sound',
      'Sky Lounge Panoramic Glass Sunroof',
      'Automatic Executive Soft-Close Doors'
    ],
    chauffeurAvailable: true,
    tag: 'Executive Lounge',
    engineAudioFreq: 120
  },
  {
    id: 'audi-a8l',
    name: 'Audi A8 L',
    subtitle: 'High-Tech Serenity & Prestige',
    category: 'Ultra Luxury',
    value: 8800000, // ₹88,00,000
    fractionalSharePercent: 9.33,
    fractionalCost: 819000, // ₹8.19 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '5.7s 0-100 km/h',
    horsepower: 335,
    engine: '3.0L TFSI V6 Mild-Hybrid',
    topSpeed: '250 km/h',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Relaxation Seat with Foot Massage Function',
      'Predictive Active Suspension Technology',
      'Matrix LED Headlights & OLED Rear Lights',
      'Bang & Olufsen 3D Advanced Sound System'
    ],
    chauffeurAvailable: true,
    tag: 'Tech Flagship',
    engineAudioFreq: 115
  },
  {
    id: 'range-rover-vogue',
    name: 'Range Rover Vogue / SV',
    subtitle: 'Peerless Command & Unrivaled Estate SUV',
    category: 'Executive SUVs',
    value: 23000000, // ₹2,30,00,000 (₹2.3 Crore)
    fractionalSharePercent: 9.33,
    fractionalCost: 2145000, // ₹21.45 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.6s 0-100 km/h',
    horsepower: 523,
    engine: '4.4L Twin-Turbo V8',
    topSpeed: '261 km/h',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Executive Class Comfort Rear Seating',
      'Meridian 3D Surround Sound with Headrest Speakers',
      'Electronic Air Suspension with Dynamic Response',
      'All-Wheel Steering & Terrain Response 2'
    ],
    chauffeurAvailable: true,
    tag: 'King of SUVs',
    engineAudioFreq: 140
  },
  {
    id: 'porsche-cayenne',
    name: 'Porsche Cayenne Coupe',
    subtitle: 'Sports Car Soul in an Executive SUV Body',
    category: 'Supercars',
    value: 14000000, // ₹1,40,00,000 (₹1.4 Crore)
    fractionalSharePercent: 9.33,
    fractionalCost: 1306000, // ₹13.06 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.8s 0-100 km/h',
    horsepower: 348,
    engine: '3.0L Turbocharged V6',
    topSpeed: '248 km/h',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Adaptive Air Suspension with PASM',
      'Porsche Driver Experience Digital Cockpit',
      'Sport Chrono Package with Mode Switch',
      'Bose Surround Sound System'
    ],
    chauffeurAvailable: true,
    tag: 'Pure Dynamic',
    engineAudioFreq: 180
  },
  {
    id: 'mercedes-e-class',
    name: 'Mercedes-Benz E-Class LWB',
    subtitle: 'Business Class Standard for Everyday Distinction',
    category: 'Ultra Luxury',
    value: 9500000, // ₹95,00,000
    fractionalSharePercent: 9.33,
    fractionalCost: 886000, // ₹8.86 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '6.2s 0-100 km/h',
    horsepower: 282,
    engine: '2.0L Turbo Inline-4 Diesel / Petrol',
    topSpeed: '240 km/h',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Long Wheelbase Extended Legroom Suite',
      'Reclining Rear Seats with Memory Function',
      'MBUX Superscreen with Passenger Display',
      'Agility Control Suspension with Selective Damping'
    ],
    chauffeurAvailable: true,
    tag: 'Business Luxury',
    engineAudioFreq: 105
  },
  {
    id: 'bmw-5-series',
    name: 'BMW 5 Series LWB',
    subtitle: 'Dynamic Business Prestige & Comfort',
    category: 'Ultra Luxury',
    value: 8500000, // ₹85,00,000
    fractionalSharePercent: 9.33,
    fractionalCost: 793000, // ₹7.93 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '6.5s 0-100 km/h',
    horsepower: 258,
    engine: '2.0L TwinPower Turbo 4-Cylinder',
    topSpeed: '235 km/h',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'BMW Interaction Bar with Ambient Lighting',
      'Bowers & Wilkins Surround Sound System',
      'Executive Rear Seats with Extended Legrest',
      'Panoramic Fixed Glass Roof'
    ],
    chauffeurAvailable: true,
    tag: 'Executive Sedan',
    engineAudioFreq: 110
  },
  {
    id: 'audi-q7',
    name: 'Audi Q7',
    subtitle: 'Commanding 7-Seater Luxury SUV',
    category: 'Executive SUVs',
    value: 9500000, // ₹95,00,000
    fractionalSharePercent: 9.33,
    fractionalCost: 886000, // ₹8.86 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '5.9s 0-100 km/h',
    horsepower: 340,
    engine: '3.0L TFSI V6 with quattro AWD',
    topSpeed: '250 km/h',
    image: 'https://images.unsplash.com/photo-1541348263662-e082662d82da?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1541348263662-e082662d82da?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Adaptive Air Suspension with 7 Drive Modes',
      'Quattro Permanent All-Wheel Drive',
      'Bang & Olufsen Premium Sound System',
      'Matrix LED Headlights & HD Rear Animation'
    ],
    chauffeurAvailable: true,
    tag: 'Luxury Family SUV',
    engineAudioFreq: 135
  },
  {
    id: 'volvo-xc90',
    name: 'Volvo XC90 Excellence',
    subtitle: 'Scandinavian Sanctuary & Supreme Safety',
    category: 'Executive SUVs',
    value: 10500000, // ₹1,05,00,000 (₹1.05 Crore)
    fractionalSharePercent: 9.33,
    fractionalCost: 979000, // ₹9.79 Lakh
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '5.6s 0-100 km/h',
    horsepower: 455,
    engine: '2.0L Turbocharged Plug-in Hybrid (T8)',
    topSpeed: '180 km/h',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Bowers & Wilkins High Fidelity Audio System',
      'Swedish Orrefors Crystal Gear Shifter',
      'Nappa Leather Massage Seats with Ventilation',
      'Advanced Air Cleaner PM2.5 Filtration'
    ],
    chauffeurAvailable: true,
    tag: 'Scandinavian Luxury',
    engineAudioFreq: 115
  }
];

export const LIFESTYLE_BENEFITS: LifestyleBenefit[] = [
  {
    id: 'chauffeur',
    title: 'Professional Chauffeur Service',
    tagline: 'White-Glove Uniformed Drivers',
    description: 'Every vehicle comes with access to background-verified, executive-trained chauffeurs dedicated to your schedule.',
    iconName: 'UserCheck',
    privilegeDetails: [
      '24/7 Standby Driver Availability',
      'Professional Executive Etiquette',
      'Real-Time Flight & Meeting Tracking',
      'Discreet & Confidential Service'
    ],
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'maintenance',
    title: 'Zero Maintenance & Servicing',
    tagline: '100% Managed Operational Care',
    description: 'We take complete responsibility for periodic servicing, OEM repairs, tire replacements, and ceramic coating.',
    iconName: 'Wrench',
    privilegeDetails: [
      'Authorized Brand Service Centers Only',
      'Preventative Multi-Point Diagnostics',
      'Complete Replacement Car Coverage',
      'Comprehensive Warranty Maintenance'
    ],
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'insurance',
    title: 'Comprehensive Zero-Dep Insurance',
    tagline: 'Zero Risk & Total Peace of Mind',
    description: 'Full zero-depreciation insurance policy, road tax, and legal paperwork managed seamlessly by PriveWheels.',
    iconName: 'ShieldCheck',
    privilegeDetails: [
      'Zero-Depreciation Claims Coverage',
      'Third-Party & Passenger Liability',
      'Instant Cashless Claims Processing',
      'Complete Road Tax & Legal Documentation'
    ],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'concierge',
    title: '24/7 VIP Relationship Manager',
    tagline: 'Personal Booking & Concierge',
    description: 'Dedicated Relationship Manager for instant WhatsApp booking, custom airport pickups, and special requests.',
    iconName: 'Headphones',
    privilegeDetails: [
      'Direct WhatsApp Booking & Dispatch',
      'Inter-City Doorstep Delivery & Pickup',
      'Sanitized & Detailed Before Every Drive',
      'Personalized Cabin Amenities (Water, Mints, Wi-Fi)'
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  }
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    title: 'Choose Your Car',
    shortDesc: 'Pick from our curated collection of luxury cars.',
    detail: 'Select from top-tier models like Mercedes S-Class, BMW 7 Series, Range Rover Vogue, or Audi A8 L tailored for your lifestyle.',
    iconName: 'Car',
    badge: 'Curated Fleet'
  },
  {
    stepNumber: 2,
    title: 'Join 12-Member Group',
    shortDesc: 'Co-own the car with 11 like-minded members.',
    detail: 'You hold legal fractional equity ownership. You pay only 9.33% of the vehicle value and enjoy 45 days of usage per year.',
    iconName: 'Users',
    badge: '12 Co-Owners'
  },
  {
    stepNumber: 3,
    title: 'Book Through App',
    shortDesc: 'Book up to 60 days in advance (Max 15 days at a stretch).',
    detail: 'Use our smooth mobile app or web portal to select your desired dates with guaranteed availability.',
    iconName: 'CalendarCheck',
    badge: 'Guaranteed 45 Days'
  },
  {
    stepNumber: 4,
    title: 'We Manage Everything',
    shortDesc: 'Chauffeur, insurance, maintenance, tax & detailing included.',
    detail: 'Enjoy a white-glove experience. Your car arrives sparkling clean with a professional chauffeur whenever requested.',
    iconName: 'ShieldCheck',
    badge: '100% Stress Free'
  },
  {
    stepNumber: 5,
    title: 'Resale After 5 Years',
    shortDesc: 'Car is sold and proceeds shared among 12 members.',
    detail: 'After 5 years, the car is liquidated at market price, and 50–55% estimated resale proceeds are distributed equally to co-owners.',
    iconName: 'Coins',
    badge: 'Capital Returns'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rajesh Mehta',
    role: 'Managing Director',
    company: 'Apex Real Estate Holdings',
    location: 'Bengaluru (Indiranagar)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    quote: 'Buying a ₹2 Crore Mercedes S-Class to drive 4,000 km a year made no sense. PriveWheels gave me 45 days with a uniformed chauffeur for just 9.33% contribution. The financial intelligence behind this is unmatched.',
    rating: 5,
    vehicleChosen: 'Mercedes-Benz S-Class',
    memberSince: 'Founding Member (2024)'
  },
  {
    id: 'test-2',
    name: 'Ananya Sharma',
    role: 'Tech Co-Founder & Angel Investor',
    company: 'Vanguard Software',
    location: 'Bengaluru (UB City / Koramangala)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    quote: 'The booking app is so seamless. Whenever I have client meetings at Leela Palace or airport runs, the Range Rover is at my gate ready with a professional driver. No servicing hassles ever.',
    rating: 5,
    vehicleChosen: 'Range Rover Vogue',
    memberSince: 'Member since 2024'
  },
  {
    id: 'test-3',
    name: 'Vikramaditya Rao',
    role: 'Senior Partner',
    company: 'Capital Wealth Advisory',
    location: 'Bengaluru (Sadashivanagar)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    quote: 'I co-own the BMW 7 Series. Paying only ₹8.84 Lakh upfront instead of ₹95 Lakh allowed me to keep capital invested in high-yielding funds while driving India’s finest luxury car.',
    rating: 5,
    vehicleChosen: 'BMW 7 Series',
    memberSince: 'Member since 2025'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'How does 12-member fractional ownership work?',
    answer: 'You co-own a luxury car alongside 11 vetted members. Every member pays an initial 9.33% contribution of the vehicle’s value for a 5-year membership, giving you 45 guaranteed days of usage per year (225 total days over 5 years).',
    category: 'Ownership'
  },
  {
    question: 'How are driving days allocated and booked?',
    answer: 'Members can reserve dates through our mobile app or concierge up to 60 days in advance. To ensure fairness across all 12 co-owners, max consecutive bookings are capped at 15 days at a stretch.',
    category: 'Membership'
  },
  {
    question: 'What happens to the car after 5 years?',
    answer: 'At the end of the 5-year tenure, PriveWheels sells the car through authorized pre-owned luxury networks. The resale proceeds (estimated at 50–55% of original value) are distributed back to all 12 members.',
    category: 'Financials'
  },
  {
    question: 'Is a professional chauffeur included with every vehicle?',
    answer: 'Yes! All PriveWheels vehicles come with complimentary access to background-checked, executive-trained uniformed chauffeurs. You can also self-drive if requested.',
    category: 'Service'
  },
  {
    question: 'Who pays for insurance, maintenance, and road tax?',
    answer: 'PriveWheels manages everything. Annual AMC (Approx 2% of vehicle value) covers comprehensive zero-dep insurance, routine servicing, detailing, roadside assistance, and driver management.',
    category: 'Service'
  },
  {
    question: 'Are prices fixed or indicative?',
    answer: 'All listed prices reflect approximate Bengaluru on-road prices. Final contribution and AMC amounts are clearly specified in your transparent Membership Agreement prior to joining.',
    category: 'Financials'
  },
  {
    question: 'Can I own multiple fractional memberships?',
    answer: 'Yes, members can acquire 2 or 3 memberships (e.g., 90 or 135 days per year) across different cars in our fleet like an S-Class and Range Rover.',
    category: 'Membership'
  },
  {
    question: 'Is PriveWheels a legally registered company in India?',
    answer: 'Yes, PriveWheels is a fully legally registered company operating under transparent co-ownership contracts, secure bank escrow accounts, and strict legal agreements.',
    category: 'Ownership'
  }
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'single-slot',
    name: '1 Membership Slot',
    tagline: 'Standard Luxury Access',
    fractionalShare: '9.33% Vehicle Value',
    daysPerYear: 45,
    fleetAccess: '1 Dedicated Luxury Car',
    pricingNote: 'From ₹7.93 L Initial Contribution',
    features: [
      '45 Guaranteed Usage Days / Year',
      '225 Days Total Usage over 5 Years',
      'Chauffeur Included with Every Booking',
      'Zero-Dep Insurance & Maintenance Covered',
      '1/12th Share of 5-Year Resale Proceeds'
    ]
  },
  {
    id: 'double-slot',
    name: '2 Membership Slots',
    tagline: 'Extended Executive Access',
    fractionalShare: '18.66% Vehicle Equity',
    daysPerYear: 90,
    fleetAccess: 'Dual Car Rotation Privilege',
    pricingNote: 'From ₹15.86 L Initial Contribution',
    popular: true,
    features: [
      '90 Guaranteed Usage Days / Year',
      '450 Days Total Usage over 5 Years',
      'Ability to Access Sedan & SUV Fleets',
      'Priority Booking Windows up to 90 Days',
      '2/12th Share of 5-Year Resale Proceeds'
    ]
  },
  {
    id: 'triple-slot',
    name: '3 Membership Slots',
    tagline: 'Ultimate Fleet Sovereign',
    fractionalShare: '28.00% Fractional Equity',
    daysPerYear: 135,
    fleetAccess: 'Unlimited Multi-Fleet Access',
    pricingNote: 'From ₹23.79 L Initial Contribution',
    features: [
      '135 Guaranteed Usage Days / Year',
      '675 Days Total Usage over 5 Years',
      'Full Multi-Fleet Swap Access',
      'Dedicated Executive Concierge Desk',
      '3/12th Share of 5-Year Resale Proceeds'
    ]
  }
];
