export interface RegistrationData {
  id: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  category: '3KM' | '5KM';
  tShirtSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  emergencyContact: string;
  registrationDate: string;
}

export enum SponsorTier {
  TITLE = 'Title Sponsor',
  POWERED_BY = 'Powered By',
  ASSOCIATE = 'Associate Sponsor',
  COMMUNITY = 'Community Sponsor'
}

export interface SponsorPackage {
  tier: SponsorTier;
  price: string;
  benefits: string[];
  color: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}