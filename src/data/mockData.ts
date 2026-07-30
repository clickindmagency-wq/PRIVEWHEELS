import { Vehicle, LifestyleBenefit, HowItWorksStep, Testimonial, FAQItem, MembershipTier } from '../types';

export const VEHICLES_DATA: Vehicle[] = [
  {
    id: 'rolls-spectre',
    name: 'Rolls-Royce Spectre',
    subtitle: 'Ultra-Luxury Electric Super Coupé',
    category: 'Ultra Luxury',
    value: 450000,
    fractionalSharePercent: 9.33,
    fractionalCost: 41985,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.4s 0-100 km/h',
    horsepower: 584,
    engine: 'Dual-Motor All-Electric (900 Nm)',
    topSpeed: '250 km/h',
    image: '/src/assets/images/prive_fleet_rolls_1785447735775.jpg',
    gallery: [
      '/src/assets/images/prive_fleet_rolls_1785447735775.jpg',
      'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Starlight Headliner with 4,796 Illuminated Stars',
      'Planar Suspension System for Magic Carpet Ride',
      'Whisper-Quiet Acoustic Sanctuary Interior',
      'Dedicated White-Glove Chauffeur Service On Demand'
    ],
    chauffeurAvailable: true,
    tag: 'Flagship Sanctuary',
    engineAudioFreq: 110
  },
  {
    id: 'maybach-s680',
    name: 'Mercedes-Maybach S 680 V12',
    subtitle: 'The Pinnacle of Executive Grandeur',
    category: 'Ultra Luxury',
    value: 320000,
    fractionalSharePercent: 9.33,
    fractionalCost: 29856,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.5s 0-100 km/h',
    horsepower: 621,
    engine: '6.0L Biturbo V12 Engine',
    topSpeed: '250 km/h',
    image: '/src/assets/images/prive_hero_villa_1785447721324.jpg',
    gallery: [
      '/src/assets/images/prive_hero_villa_1785447721324.jpg',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'First-Class Executive Rear Suites with Calf Rest Massage',
      'Silver-Plated Champagne Flutes & Refrigerated Suite',
      'Burmester High-End 4D Surround Sound System',
      'Active Road Noise Compensation & Soft-Close Doors'
    ],
    chauffeurAvailable: true,
    tag: 'Executive Suite',
    engineAudioFreq: 130
  },
  {
    id: 'bentley-gt',
    name: 'Bentley Continental GT Speed Convertible',
    subtitle: 'Grand Touring In Unrivaled Elegance',
    category: 'Grand Tourers',
    value: 340000,
    fractionalSharePercent: 9.33,
    fractionalCost: 31722,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '3.6s 0-100 km/h',
    horsepower: 650,
    engine: '6.0L Twin-Turbocharge W12',
    topSpeed: '335 km/h',
    image: '/src/assets/images/prive_fleet_bentley_1785447747407.jpg',
    gallery: [
      '/src/assets/images/prive_fleet_bentley_1785447747407.jpg',
      'https://images.unsplash.com/photo-1541348263662-e082662d82da?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Bentley Rotating Display with Diamond Knurling',
      'Precision All-Wheel Steering & Active Air Suspension',
      'Handcrafted Diamond-in-Diamond Hide Quilting',
      'Z-Fold Convertible Top Operable at up to 50 km/h'
    ],
    chauffeurAvailable: true,
    tag: 'Coastline Convertible',
    engineAudioFreq: 160
  },
  {
    id: 'range-rover-sv',
    name: 'Range Rover SV Autobiography LWB',
    subtitle: 'Peerless Command & Luxurious Sanctuary',
    category: 'Executive SUVs',
    value: 280000,
    fractionalSharePercent: 9.33,
    fractionalCost: 26124,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '4.6s 0-100 km/h',
    horsepower: 606,
    engine: '4.4L Twin-Turbocharged V8 MHEV',
    topSpeed: '261 km/h',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'SV Signature Suite with Electrically Deployable Club Table',
      'White Ceramic Controls & Gloss Finished Veneers',
      'Dynamic Air Suspension with Integrated Chassis Control',
      'Meridian Signature Sound System with Headrest Speakers'
    ],
    chauffeurAvailable: true,
    tag: 'Mountain & Estate',
    engineAudioFreq: 140
  },
  {
    id: 'porsche-gt3rs',
    name: 'Porsche 911 GT3 RS',
    subtitle: 'Track-Bred Aerodynamic Perfection',
    category: 'Supercars',
    value: 290000,
    fractionalSharePercent: 9.33,
    fractionalCost: 27057,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '3.2s 0-100 km/h',
    horsepower: 518,
    engine: '4.0L High-Revving Naturally Aspirated Flat-6',
    topSpeed: '296 km/h',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Drag Reduction System (DRS) Active Aerodynamics',
      'Weissach Package Ultra-Light Carbon Fiber Weave',
      '9,000 RPM Symphony Naturally Aspirated Engine',
      'Track Precision App with Telemetry & Lap Recording'
    ],
    chauffeurAvailable: false,
    tag: 'Pure Thrill',
    engineAudioFreq: 220
  },
  {
    id: 'ferrari-296gts',
    name: 'Ferrari 296 GTS Spider',
    subtitle: 'The Hybrid V6 Open-Top Symphony',
    category: 'Supercars',
    value: 380000,
    fractionalSharePercent: 9.33,
    fractionalCost: 35454,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '2.9s 0-100 km/h',
    horsepower: 819,
    engine: '3.0L Turbo Hybrid V6 (Piccolo V12)',
    topSpeed: '330 km/h',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Retractable Hard Top opening in 14 seconds',
      'eManettino Hybrid Performance Control Drive Modes',
      'High-Voltage Battery with 25km All-Electric Stealth Drive',
      'Assetto Fiorano Aerodynamic Dynamics Package'
    ],
    chauffeurAvailable: false,
    tag: 'Hyper Performance',
    engineAudioFreq: 240
  },
  {
    id: 'bmw-m8',
    name: 'BMW M8 Competition Gran Coupé',
    subtitle: 'V8 Twin-Turbo Executive Precision',
    category: 'Grand Tourers',
    value: 160000,
    fractionalSharePercent: 9.33,
    fractionalCost: 14928,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '3.2s 0-100 km/h',
    horsepower: 617,
    engine: '4.4L M TwinPower Turbo V8',
    topSpeed: '305 km/h',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'M xDrive Intelligent All-Wheel-Drive System with RWD Mode',
      'Carbon Fiber Reinforced Plastic (CFRP) Roof Structure',
      'Bowers & Wilkins Diamond Surround Sound System',
      'Full Merino Leather Interior with M Sport Bucket Seating'
    ],
    chauffeurAvailable: true,
    tag: 'Daily Dominance',
    engineAudioFreq: 180
  },
  {
    id: 'audi-rsq8',
    name: 'Audi RS Q8 Performance',
    subtitle: 'V8 Twin-Turbo Super SUV',
    category: 'Executive SUVs',
    value: 145000,
    fractionalSharePercent: 9.33,
    fractionalCost: 13528,
    annualDays: 45,
    fiveYearDays: 225,
    acceleration: '3.8s 0-100 km/h',
    horsepower: 591,
    engine: '4.0L Twin-Turbocharged TFSI V8',
    topSpeed: '305 km/h',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1600'
    ],
    features: [
      'Quattro Permanent All-Wheel Drive with Sport Differential',
      'Electromechanical Active Roll Stabilization System',
      'RS Ceramic Brake System with Gold Calipers',
      'Valcona Leather Super Sport Seats with Honeycomb Stitching'
    ],
    chauffeurAvailable: true,
    tag: 'All-Terrain Power',
    engineAudioFreq: 170
  }
];

export const LIFESTYLE_BENEFITS: LifestyleBenefit[] = [
  {
    id: 'golf',
    title: 'World Top 100 Golf Clubs',
    tagline: 'VIP Fairway Access',
    description: 'Enjoy guaranteed tee times and complimentary green fees at exclusive private courses across Saint-Tropez, Pebble Beach, Wentworth, and Dubai Hills.',
    iconName: 'Flag',
    privilegeDetails: [
      'Guaranteed weekend tee times',
      'Complimentary bag drop and valet',
      'Exclusive club lounge privileges',
      'Annual Privé Member Golf Invitational'
    ],
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dining',
    title: 'Michelin Dining & Private Tables',
    tagline: 'Culinary Privilege',
    description: 'Instant priority reservations at 3-star Michelin sanctuaries, chef’s table access, and private wine cellar tastings worldwide.',
    iconName: 'Utensils',
    privilegeDetails: [
      'Priority table allocation within 2 hours',
      'Complimentary welcome champagne pairings',
      'Direct access to head sommelier curated reserves',
      'Private dining room buyouts with zero minimum spend'
    ],
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'wellness',
    title: 'Aman & Equinox Luxury Wellness',
    tagline: 'Elite Sanctuary Access',
    description: 'Privileged membership rates and VIP wellness suites at partner luxury spas, thermal resorts, and private fitness sanctuaries.',
    iconName: 'Sparkles',
    privilegeDetails: [
      'Dedicated personal trainer & wellness advisor',
      'Complimentary spa treatment upgrade per stay',
      'Access to non-member private health suites',
      'Customized bio-hacking and recovery protocols'
    ],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'aviation',
    title: 'Private Aviation & Yacht Charter',
    tagline: 'Global Boundaryless Mobility',
    description: 'Direct tarmac transfer in your Privé vehicle to private jet aprons, with preferred charter rates on VistaJet and NetJets.',
    iconName: 'Plane',
    privilegeDetails: [
      'Tarmac vehicle delivery straight to the jet stairs',
      'Preferential yacht charter pricing in Monaco & Miami',
      'Luggage forward service between chalet and yacht',
      'Helicopter airport transfer credits annually'
    ],
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'events',
    title: 'Exclusive VIP Cultural Access',
    tagline: 'Inside The Velvet Rope',
    description: 'Private invitations to Monaco Grand Prix paddock suites, Cannes Film Festival galas, Art Basel VIP previews, and fashion week front rows.',
    iconName: 'Ticket',
    privilegeDetails: [
      'Paddock Club VIP access at Formula 1 Grand Prix',
      'Private art collector previews & advisory',
      'Closed-door product debuts with luxury watchmakers',
      'Annual Privé Gala Night at Chateau de Versailles'
    ],
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'concierge',
    title: '24/7 White-Glove Concierge',
    tagline: 'Instant Dedicated Butlering',
    description: 'Your personal Privé Lifestyle Manager arranges vehicle swap logistics, luxury hotel upgrades, and customized travel itineraries.',
    iconName: 'Headphones',
    privilegeDetails: [
      'Dedicated WhatsApp micro-concierge team',
      'Vehicle transport across Europe, UK, UAE & US',
      'Custom vehicle detailing before every delivery',
      'Emergency roadside replacement within 45 minutes'
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  }
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    title: 'Submit Invitation Request',
    shortDesc: 'Complete the private 2-minute application.',
    detail: 'Share your lifestyle preferences, location, and vehicle requirements. Our application is strictly private and kept confidential under strict NDA protocols.',
    iconName: 'FileText',
    badge: 'Confidential Application'
  },
  {
    stepNumber: 2,
    title: 'Application Vetting',
    shortDesc: 'Privé Selection Committee Review within 48 Hours.',
    detail: 'Our committee evaluates candidate profiles to ensure alignment with our global member network, verifying reputation, identity, and prestige.',
    iconName: 'ShieldCheck',
    badge: '48-Hour Guarantee'
  },
  {
    stepNumber: 3,
    title: 'Receive Private Invitation',
    shortDesc: 'Receive your physical Titanium Access Key & Portal Credentials.',
    detail: 'Once approved, you receive a bespoke digital invitation package containing your membership tier options and private booking portal key.',
    iconName: 'KeyRound',
    badge: 'Titanium Pass'
  },
  {
    stepNumber: 4,
    title: 'Choose Membership Tier',
    shortDesc: 'Select your fractional share allocation & fleet preferences.',
    detail: 'Select your preferred vehicle asset or fleet rotation pass. Enjoy 9.33% fractional equity with full capital resale value guarantee.',
    iconName: 'Crown',
    badge: '9.33% Capital Equity'
  },
  {
    stepNumber: 5,
    title: 'Start Driving Luxury',
    shortDesc: 'Your chosen vehicle is delivered white-glove to your driveway.',
    detail: 'Enjoy 45 pristine driving days every year with zero maintenance worries, fully covered insurance, and 24/7 personal chauffeur on standby.',
    iconName: 'Car',
    badge: 'White-Glove Delivery'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alexander von Berg',
    role: 'Managing Partner',
    company: 'Aethelgard Capital & Family Office',
    location: 'Zurich & London',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    quote: 'Privé Wheels completely transformed how I think about automotive assets. Buying a $450,000 Rolls Royce that sits in a underground garage 300 days a year makes zero financial sense. With Privé, I pay 9.33%, enjoy 45 flawless days with chauffeur service, and swap into a Ferrari when visiting Monaco.',
    rating: 5,
    vehicleChosen: 'Rolls-Royce Spectre & Ferrari 296',
    memberSince: 'Founding Member (2024)'
  },
  {
    id: 'test-2',
    name: 'Dr. Evelyn Sterling',
    role: 'Chief Medical Officer & Founder',
    company: 'Sterling Aesthetic Institute',
    location: 'Geneva & Dubai',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    quote: 'The level of white-glove service is comparable to Aman Resorts. I request the Maybach at Geneva Airport, and it’s waiting on the tarmac with chilled champagne. No registration paperwork, no servicing headaches, pure luxury mobility.',
    rating: 5,
    vehicleChosen: 'Mercedes-Maybach S 680',
    memberSince: 'Sovereign Tier Member'
  },
  {
    id: 'test-3',
    name: 'Marcus Thorne',
    role: 'Co-Founder & CEO',
    company: 'Apex AI Systems',
    location: 'Miami & New York',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    quote: 'The Experiential Period feature is brilliant. In spring I drive the Bentley GT Convertible along the coastline, and in winter I swap into the Range Rover SV Autobiography for Aspen. It feels like owning an 8-car dream garage at less than the price of a single new sports car.',
    rating: 5,
    vehicleChosen: 'Bentley GT Speed & Range Rover SV',
    memberSince: 'Apex Member'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'What is Fractional Luxury Car Ownership?',
    answer: 'Fractional ownership allows members to acquire a 9.33% co-ownership equity share in a specific ultra-luxury vehicle or fleet pool. Instead of bearing 100% of the vehicle depreciation, insurance, and maintenance costs, you pay only for your exact 9.33% share while receiving 45 days of prime usage every year (225 total days over a 5-year tenure).',
    category: 'Ownership'
  },
  {
    question: 'Why is Privé Wheels strictly Invitation Only?',
    answer: 'To preserve asset condition, maintain flawless vehicle availability, and guarantee hyper-personalized concierge service, Privé Wheels strictly limits membership to 120 global members per regional hub. Each applicant is reviewed individually by our Selection Committee.',
    category: 'Membership'
  },
  {
    question: 'How does the resale value capital return work?',
    answer: 'At the end of the 5-year fractional tenure, the vehicle is auctioned or liquidated through our authorized luxury dealer network. Your exact 9.33% share of the realized resale capital is returned directly to you, minimizing net ownership cost.',
    category: 'Financials'
  },
  {
    question: 'Who handles insurance, maintenance, and storage?',
    answer: 'Privé Wheels handles 100% of the operational burden. Comprehensive luxury global insurance, routine manufacturer servicing, seasonal tire swaps, climate-controlled subterranean storage, and professional detailing before every delivery are fully included in your membership.',
    category: 'Service'
  },
  {
    question: 'Can I swap between different luxury cars during my membership?',
    answer: 'Yes. Through our signature "Experiential Period" program, members can allocate a portion of their annual days to swap into other fleet assets—such as trading your executive Maybach for a Ferrari Spider on a weekend escape to the coast.',
    category: 'Membership'
  },
  {
    question: 'Is a professional chauffeur included?',
    answer: 'Yes. All Ultra-Luxury and Executive SUV tier vehicles come with complimentary access to our Privé White-Glove Chauffeur service for airport transfers, gala events, and executive roadshows.',
    category: 'Service'
  },
  {
    question: 'How are driving days scheduled?',
    answer: 'Members use the private Privé Wheels iOS/Android app or micro-concierge WhatsApp line to reserve dates up to 12 months in advance or request instant 4-hour express home delivery.',
    category: 'Service'
  }
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'apex',
    name: 'Apex Allocation',
    tagline: 'Single Asset Fractional Equity',
    fractionalShare: '9.33% Vehicle Share',
    daysPerYear: 45,
    fleetAccess: '1 Dedicated Luxury Vehicle Asset',
    pricingNote: 'Starting from $13,500 One-Time Entry',
    features: [
      '45 Guaranteed Driving Days / Year (225 Days / 5 Yrs)',
      '1 Dedicated Vehicle Allocation (e.g. Audi RS Q8 or BMW M8)',
      '100% Maintenance & Full Risk Insurance Covered',
      'White-Glove Doorstep Delivery within 100km',
      '5 Days Fleet Swap Privilege during Experiential Period',
      'Resale Value Returned at End of Term'
    ]
  },
  {
    id: 'reserve',
    name: 'Reserve Circle',
    tagline: 'Multi-Asset Luxury Rotation',
    fractionalShare: '9.33% Supercar & Maybach Fleet Equity',
    daysPerYear: 60,
    fleetAccess: 'Full Category Fleet Access (Maybach, Range Rover, Porsche)',
    pricingNote: 'Starting from $29,800 One-Time Entry',
    popular: true,
    features: [
      '60 Guaranteed Driving Days / Year',
      'Multi-Fleet Swap Privileges (Maybach + Porsche + Bentley)',
      'Unlimited Chauffeur Service on Executive Vehicles',
      'World Top 100 Golf Club & Michelin Dining Concierge Access',
      '15 Days International Tarmac Delivery (London, Dubai, Monaco, Miami)',
      'Priority VIP Event Invites & Private Track Days',
      '100% Resale Capital Guarantee Share'
    ]
  },
  {
    id: 'sovereign',
    name: 'Sovereign Syndicate',
    tagline: 'Global Unlimited Flagship Access',
    fractionalShare: 'Multi-Flagship Global Fractional Portfolio',
    daysPerYear: 90,
    fleetAccess: 'Global Fleet Unrestricted Access (Rolls-Royce Spectre, Ferrari 296)',
    pricingNote: 'Bespoke Application / By Inquiry Only',
    features: [
      '90 Guaranteed Driving Days Across Global Hubs',
      'Unrestricted Access to Rolls-Royce Spectre & Ferrari 296 GTS',
      'Global Tarmac Aircraft Delivery Direct to Private Apron',
      'Dedicated 24/7 Private Butler & Lifestyle Manager',
      'Private Jet Charter Upgrade Credits with VistaJet Partnership',
      'Privé Titanium NFC Member Key & Annual Versailles Gala Invite'
    ]
  }
];
