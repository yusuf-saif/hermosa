export type AcquisitionPath = 'virtual_app' | 'physical_copy';

export interface VirtualPlan {
  id: 'lite_monthly' | 'pro_monthly';
  name: string;
  price: string;
  period: string;
  tagline: string;
  badge?: string;
  highlights: string[];
}

export interface PhysicalCopyDetails {
  title: string;
  priceLabel: string;
  subtitle: string;
  specs: string[];
  fulfillmentNote: string;
}

export const VIRTUAL_PLANS: VirtualPlan[] = [
  {
    id: 'lite_monthly',
    name: 'Virtual Copy Lite',
    price: '₦500',
    period: '/ month',
    tagline: 'Ward clerking, mnemonics, study, and resources on your phone or web browser.',
    highlights: [
      'Sign in once, download to phone or use on web',
      'Biodata, presenting complain, history, notes & summary',
      'Mnemonics, Study & Resources tabs included',
    ],
  },
  {
    id: 'pro_monthly',
    name: 'Virtual Copy Pro',
    price: '₦1,000',
    period: '/ month',
    tagline: 'Full virtual companion with supervisor sign-off and clean PDF clerking sheets.',
    badge: 'Most Popular',
    highlights: [
      'Everything in Virtual Copy Lite',
      'Supervisor sign-off + verification check',
      'One-tap A4 PDF clerking sheet export',
    ],
  },
];

export const PHYSICAL_COPY: PhysicalCopyDetails = {
  title: 'Hermosa Physical Copy',
  priceLabel: 'Order Print Copy',
  subtitle: 'Printed bedside clerking copy built for fast, structured rotation work.',
  specs: [
    'Clear ward clerking layout for bedside and clinic use',
    'Built-in structure for history, examination & summaries',
    'Works alongside your Hermosa Virtual Copy account',
  ],
  fulfillmentNote: 'Submit your physical copy order details directly—no payment gateway lock-in yet.',
};
