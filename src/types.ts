export interface Vehicle {
  id: string;
  name: string;
  subtitle: string;
  category: 'Ultra Luxury' | 'Supercars' | 'Executive SUVs' | 'Grand Tourers';
  value: number; // e.g. 350000
  fractionalSharePercent: number; // 9.33
  fractionalCost: number; // e.g. 32655
  annualDays: number; // 45
  fiveYearDays: number; // 225
  acceleration: string; // e.g. "3.8s 0-100km/h"
  horsepower: number; // e.g. 621
  engine: string; // e.g. "6.75L Twin-Turbo V12" / "Dual Electric Motors"
  topSpeed: string; // e.g. "250 km/h"
  image: string;
  gallery: string[];
  features: string[];
  chauffeurAvailable: boolean;
  tag?: string;
  engineAudioFreq?: number; // frequency for audio engine simulator
}

export interface LifestyleBenefit {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  privilegeDetails: string[];
  image: string;
}

export interface HowItWorksStep {
  stepNumber: number;
  title: string;
  shortDesc: string;
  detail: string;
  iconName: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  avatar: string;
  quote: string;
  rating: number;
  vehicleChosen: string;
  memberSince: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Ownership' | 'Membership' | 'Financials' | 'Service';
}

export interface ApplicationFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  occupation: string;
  annualIncome: string;
  preferredCar: string;
  membershipTier: 'Apex' | 'Reserve' | 'Sovereign';
  reasonForJoining: string;
}

export interface ApplicationSubmission extends ApplicationFormData {
  id: string;
  submittedAt: string;
  status: 'Under Vetting' | 'Approved' | 'Reviewing';
  referenceCode: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  fractionalShare: string;
  daysPerYear: number;
  fleetAccess: string;
  pricingNote: string;
  features: string[];
  popular?: boolean;
}
