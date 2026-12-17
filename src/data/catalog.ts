export type CheckoutMode = 'virtual' | 'physical' | 'signin';

export interface VirtualTier {
  id: 'lite_500' | 'pro_1000';
  name: string;
  price: string;
  cadence: string;
  summary: string;
  badge?: string;
  features: string[];
}

export interface PhysicalProductSpec {
  name: string;
  subtitle: string;
  priceLabel: string;
  highlights: string[];
  details: { label: string; value: string }[];
}

export const VIRTUAL_TIERS: VirtualTier[] = [
  {
    id: 'lite_500',
    name: 'Virtual Copy Lite',
    price: '₦500',
    cadence: '/ month',
    summary: 'Structured clerking on your phone or browser plus core clinical mnemonics and study tools.',
    features: [
      'Sign in once — download to phone or use on web',
      'Biodata, Presenting Complain, History, Notes & Summary',
      'Mnemonics, Study & Resources tabs included',
    ],
  },
  {
    id: 'pro_1000',
    name: 'Virtual Copy Pro',
    price: '₦1,000',
    cadence: '/ month',
    badge: 'Most Popular',
    summary: 'Built for heavy ward rotations with supervisor sign-off and ready-to-share clerking sheets.',
    features: [
      'Everything in Virtual Copy Lite',
      'Supervisor sign-off & verification stamp',
      'Clean PDF clerking sheet export',
    ],
  },
];

export const PHYSICAL_EDITION: PhysicalProductSpec = {
  name: 'Hermosa Physical Copy',
  subtitle: 'Pocket-ready bedside clerking book crafted for real ward rounds and call duty.',
  priceLabel: 'Order Print Edition',
  highlights: [
    'Structured ward templates so you never miss history or exam prompts',
    'Fits comfortably in a lab coat or ward bag for quick bedside notes',
    'Pairs effortlessly with your Hermosa Virtual Copy account',
  ],
  details: [
    { label: 'Format', value: 'Bedside Print Edition' },
    { label: 'Built For', value: 'Medical Students & Clinicians' },
    { label: 'Dispatch', value: 'Campus & City Delivery' },
  ],
};

export const WORKSPACE_PILLARS = [
  {
    id: 'clerking',
    tabName: 'Clerking',
    headline: 'Every patient case, cleanly structured.',
    description:
      'Move effortlessly from biodata and presenting complain to history of present complain, clerking notes, and a tight ward-round summary.',
    previewTitle: 'Ward Case — Internal Medicine',
    previewBody:
      'Biodata • Presenting Complain (3/7) • History of Present Complain • Clerking Notes & Differentials • Ward Summary',
  },
  {
    id: 'mnemonics',
    tabName: 'Mnemonics',
    headline: 'Bedside memory hooks right when rounds move fast.',
    description:
      'Stop flipping through scattered screenshots on call. Pull up high-yield clinical frameworks and scoring guides in one tap.',
    previewTitle: 'Clinical Mnemonics & Bedside Checks',
    previewBody:
      'SOCRATES • AMPLE • ABCDE • Glasgow Coma Scale • Cranial Nerve & Systemic Prompts',
  },
  {
    id: 'study',
    tabName: 'Study',
    headline: 'Turn real ward exposure into sharper clinical recall.',
    description:
      'Keep rotation revision and clinical learning close to the cases you see on the wards so studying feels connected, not fragmented.',
    previewTitle: 'Rotation Revision & Case Recall',
    previewBody:
      'Core differential patterns, high-yield rotation topics, and quick bedside self-checks.',
  },
  {
    id: 'resources',
    tabName: 'Resources',
    headline: 'Ward checklists and reference sheets in one place.',
    description:
      'Keep practical guides, rotation checklists, and clinical references organized without digging through chats or bookmarks.',
    previewTitle: 'Clinical Guides & Ward Checklists',
    previewBody:
      'Admission & clerking checklists, rotation prep sheets, and quick clinical reference guides.',
  },
];

export const FAQS = [
  {
    q: 'What is the difference between the Physical Copy and the Virtual Copy?',
    a: 'The Physical Copy is a printed clinical clerking book for bedside and call-room use. The Virtual Copy gives you digital access on your phone or web browser—sign up free to explore your dashboard, then activate a plan to download it to your phone or open the web version with Clerking, Mnemonics, Study, and Resources tabs.',
  },
  {
    q: 'How does the Virtual Copy flow work?',
    a: 'Sign up free and you go straight to your Hermosa dashboard to look around every tab. When you’re ready, choose Lite or Pro and pay to activate. Then you can click Download to Phone or use the Web Version right on your device and switch across Clerking, Mnemonics, Study, and Resources.',
  },
  {
    q: 'Can I order the Physical Copy for a class or clinical group?',
    a: 'Yes. Select Order Physical Copy, enter your quantity, campus or city, and any delivery notes—we also support group and class-rep requests.',
  },
];
