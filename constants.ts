import { SponsorTier, SponsorPackage, FaqItem } from './types';
import { Award, Camera, Mic, Radio, Users } from 'lucide-react';

export const COLORS = {
  royalBlue: '#0D47A1',
  white: '#FFFFFF',
  orangeAccent: '#FF6F00',
};

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    tier: SponsorTier.TITLE,
    price: '₹40,000',
    color: 'bg-yellow-500',
    benefits: [
      'Prime Logo on T-Shirt Front',
      'Mention in all Press Releases',
      'Exclusive Stage Recognition',
      '10 Free Marathon Entries',
      'VIP Mention by MLA & MP',
      'Social Media Takeover'
    ]
  },
  {
    tier: SponsorTier.POWERED_BY,
    price: '₹30,000',
    color: 'bg-orange-500',
    benefits: [
      'Logo on T-Shirt Sleeve',
      'Social Media Reels Feature',
      '5 Free Marathon Entries',
      'Stage Recognition',
      'Banner at Start/Finish Line'
    ]
  },
  {
    tier: SponsorTier.ASSOCIATE,
    price: '₹20,000',
    color: 'bg-blue-500',
    benefits: [
      'Logo on T-Shirt Back',
      'Social Media Mention',
      '3 Free Marathon Entries',
      'Logo on Certificate',
      'Route Branding'
    ]
  },
  {
    tier: SponsorTier.COMMUNITY,
    price: '₹10,000',
    color: 'bg-green-500',
    benefits: [
      'Small Logo on Banner',
      'Social Media Story',
      '2 Free Marathon Entries',
      'Community Shoutout'
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Who can participate?",
    answer: "The event welcomes all — families, students, working professionals, and fitness groups. No age limits apply, but participants must be medically fit"
  },
  {
    question: "Is it beginner-friendly?",
    answer: "Absolutely. The 3KM category is designed specifically for beginners and families to walk or jog at their own pace."
  },
  {
    question: "What is the refund policy?",
    answer: "Registrations are non-refundable but can be transferred to another person up to 7 days before the event."
  },
  {
    question: "Is there medical assistance?",
    answer: "Yes, ambulance service will be available throughout the event"
  }
];

export const KIT_ITEMS = [
  { name: "T-Shirt", icon: "Shirt" },
  { name: "Finisher Medal", icon: "Medal" },
  { name: "Refreshment", icon: "Coffee" },
  { name: "Hydration", icon: "Droplets" },
];