export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  iconKey: 'request' | 'confirm' | 'crew';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'care'
    | 'truck'
    | 'clock'
    | 'custom'
    | 'pricing'
    | 'satisfaction'
    | 'booking'
    | 'melbourne'
    | 'rates';
}

export interface PricingTier {
  id: string;
  homeSize: string;
  priceRange: string;
  fromNote: string;
  summary: string;
  recommendedCrew: string;
  features: string[];
  popular?: boolean;
}

export const BUSINESS = {
  name: 'House Movers Melbourne',
  tagline: 'All Covered. No Hassle.',
  subTagline: 'Moving and transport services across Melbourne.',
  establishedYear: 2016,
  siteUrl: 'https://housemoversmelbourne.com.au',
  phoneDisplay: '0452 111 011',
  phoneHref: 'tel:0452111011',
  phoneE164: '+61452111011',
  email: 'info@housemoversmelbourne.com.au',
  emailHref: 'mailto:info@housemoversmelbourne.com.au',
  address: {
    street: 'Healesville Rd',
    suburb: 'Truganina',
    state: 'VIC',
    postcode: '3029',
    country: 'AU',
    display: 'Healesville Rd, Truganina VIC 3029',
    shortDisplay: 'Melbourne, VIC',
  },
  hours: {
    weekdays: 'Mon – Fri: 7:00 AM – 7:00 PM',
    weekends: 'Sat – Sun: 8:00 AM – 5:00 PM',
    sevenDays: '7 Days a Week',
  },
  social: {
    facebook: 'https://www.facebook.com/housemoversmelbourne/',
    x: 'https://x.com/housemoversmel',
    instagram: 'https://www.instagram.com/housemoversmelbourne/',
  },
  // Placeholder endpoint for future backend/form service integration (e.g. Formspree or API route)
  formActionEndpoint: '',
  announcement: {
    badge: 'Christmas & New Year Special: 10% OFF',
    message: 'Christmas & New Year Special: Enjoy 10% OFF your move! Book now and save this festive season.',
    ctaLabel: 'Get a Quote',
  },
  navLinks: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Service Areas', href: '#areas' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    promoPill: 'CHRISTMAS & NEW YEAR SPECIAL: 10% OFF YOUR MOVE',
    // Exact live site H1 words with highlight split
    h1Prefix: 'House Movers Melbourne - ',
    h1Highlight: 'Fixed-Price, Fully Insured',
    h1Suffix: ' Moving Services',
    subtitle:
      "We move households across every corner of Melbourne, with fixed pricing and full insurance so there are no surprises on moving day. As house movers in Melbourne who do this every day, our local team handles the job door to door — so you're not the one lifting a wardrobe down three flights of stairs.",
    primaryCta: 'Get a Quote',
    secondaryCta: '0452 111 011',
    trustLabel: 'Trusted Local Crews Across Greater Melbourne',
    trustBadges: [
      {
        id: 'google-rating',
        brand: 'Google',
        rating: '4.8',
        subtext: '220+ Verified Reviews',
        type: 'rating' as const,
      },
      {
        id: 'insured',
        title: 'Fully Insured',
        subtext: 'Transit & Public Liability',
        type: 'shield' as const,
      },
      {
        id: 'licensed',
        title: 'Licensed & Verified',
        subtext: 'Background-Checked Crew',
        type: 'badge' as const,
      },
      {
        id: 'free-quotes',
        title: 'Free Quotes',
        subtext: 'Fixed-Rate, No Hidden Fees',
        type: 'quote' as const,
      },
    ],
  },
  about: {
    eyebrow: 'About Us',
    headingPrefix: 'About ',
    headingHighlight: 'House Movers',
    headingSuffix: ' Melbourne',
    paragraphs: [
      'House Movers Melbourne is built on transparency, safety, and efficiency. We connect Victorian households with verified, professional teams who make house shifting easy and stress-free.',
      'Whether you need a house relocation service down the street or comprehensive removals home solutions across the city, we supply the trucks, equipment, and expertise needed for a seamless transition. As one of the top home moving companies near me, we keep pricing transparent and service exceptional.',
    ],
    highlights: [
      'Background-Checked Crews',
      'Flexible 7-Day Availability',
      'No Hidden Fees or Surcharges',
      'Greater Melbourne Coverage',
    ],
    rotatingBadgeText: '7 DAYS • FIXED QUOTES • INSURED • ',
    ctaLabel: 'Get A Quote',
  },
  whyChoose: {
    eyebrow: 'Why Choose Us',
    headingPrefix: 'Why ',
    headingHighlight: 'Choose Us',
    subtitle:
      'Discover why locals choose us when searching for trusted house movers near me and affordable home movers.',
    items: [
      {
        id: 'handled-with-care',
        title: 'Handled with care',
        description:
          'Skilled crews delivering top-tier home moving services to ensure a smooth transition to your new residence.',
        iconKey: 'care',
      },
      {
        id: 'fully-equipped',
        title: 'Fully equipped',
        description:
          'Modern moving trucks operated by expert house movers Melbourne residents rely on daily.',
        iconKey: 'truck',
      },
      {
        id: 'seven-days',
        title: '7 days/week',
        description:
          'Flexible scheduling to accommodate weekend dates, settlement delays, and tight moving deadlines.',
        iconKey: 'clock',
      },
      {
        id: 'customisable-services',
        title: 'Customisable services',
        description:
          'Tailored solutions ranging from full packing to direct transport, matching your exact budget and timeframe.',
        iconKey: 'custom',
      },
      {
        id: 'transparent-pricing',
        title: 'Transparent Pricing',
        description:
          'Clear house moving rates with upfront quotes and no hidden booking surprises.',
        iconKey: 'pricing',
      },
      {
        id: 'satisfaction',
        title: '100% satisfaction',
        description:
          'Reliable house removalists Melbourne residents recommend, backed by hundreds of verified 5-star reviews.',
        iconKey: 'satisfaction',
      },
      {
        id: 'easy-booking',
        title: 'Easy online booking',
        description:
          'Dependable house removalists Melbourne locals trust, backed by verified 5-star customer feedback.',
        iconKey: 'booking',
      },
      {
        id: 'across-melbourne',
        title: 'Across Melbourne',
        description:
          'Active house movers in my area providing complete suburb-to-suburb coverage across Greater Victoria.',
        iconKey: 'melbourne',
      },
      {
        id: 'affordable-rates',
        title: 'Affordable Rates',
        description:
          'Transparent house removal costs and house removal prices designed to make professional moves budget-friendly.',
        iconKey: 'rates',
      },
    ] as WhyChooseItem[],
    differentiatorsTitle: 'What makes us different',
    differentiatorsSubtitle:
      'At House Movers Melbourne, we deliver every home relocation with exceptional care, honesty, and attention to detail.',
    differentiators: [
      {
        badge: 'Fixed prices',
        title: 'Clear rates, no surprises.',
        description:
          'Know exactly what you pay upfront. Our competitive pricing model guarantees total transparency, so you can manage your house removal costs with absolute confidence.',
      },
      {
        badge: 'Relocation Experts',
        title: 'Relocation experts across Victoria.',
        description:
          'From inner-city terrace homes to sprawling suburban properties, our experienced crews make relocating homes fast and hassle-free.',
      },
      {
        badge: 'Verified Ratings',
        title: 'Backed by verified client ratings.',
        description:
          'We are committed to high service standards. Our team takes pride in earning repeat business and positive recommendations across Greater Melbourne.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Transparent Pricing',
    headingPrefix: 'Clear, Upfront ',
    headingHighlight: 'Moving Rates',
    subtitle:
      'Every move includes a free, no-obligation quote before you book. Use our typical Melbourne move estimates below as a realistic guide — then lock in your fixed-rate quote with zero hidden fees.',
    startingFrom: 'Starting from $120',
    tiers: [
      {
        id: '1-bed',
        homeSize: '1-Bedroom Apartment',
        priceRange: '$300 – $700',
        fromNote: 'Typical Melbourne estimate',
        summary: 'Ideal for studios, inner-city units, and single-load apartment moves.',
        recommendedCrew: '2 Movers + Equipped Truck',
        features: [
          'Protective blankets & heavy-duty straps',
          'Elevator & narrow stairwell coordination',
          'Full transit & public liability cover',
        ],
      },
      {
        id: '2-bed',
        homeSize: '2-Bedroom Home',
        priceRange: '$600 – $1,250',
        fromNote: 'Most popular for couples & units',
        summary: 'Designed for townhouses, villas, and two-bedroom suburban homes.',
        recommendedCrew: '2 Movers + Medium Truck',
        popular: true,
        features: [
          'Fixed upfront quote before booking',
          'Furniture disassembly & reassembly option',
          'Zero hidden stair or weekend surprises',
        ],
      },
      {
        id: '3-bed',
        homeSize: '3-Bedroom Home',
        priceRange: '$1,000 – $2,100',
        fromNote: 'Full family home relocation',
        summary: 'Complete door-to-door loading, transport, and room-by-room placement.',
        recommendedCrew: '2–3 Movers + Large Truck',
        features: [
          'Floor, doorframe & furniture protection',
          'Optional pre-move packing crew',
          'Flexible 7-day & holiday availability',
        ],
      },
      {
        id: '4-bed',
        homeSize: '4-Bedroom Home',
        priceRange: '$1,500 – $3,000+',
        fromNote: 'Large homes & multi-load moves',
        summary: 'Tailored logistics for larger residences, garages, and full household relocations.',
        recommendedCrew: '3+ Movers + Large Truck Fleet',
        features: [
          'Dedicated move coordinator & schedule',
          'Custom packing boxes & fragile wrapping',
          'Climate-controlled storage options',
        ],
      },
    ] as PricingTier[],
    howPricingWorksTitle: 'How Your Quote Works',
    howPricingWorks: [
      {
        step: '01',
        title: 'Share Move Details',
        detail: 'Tell us your pickup & drop-off suburbs, home size, access notes, and preferred date.',
      },
      {
        step: '02',
        title: 'Receive a Free Fixed Quote',
        detail: 'We scope your exact requirements upfront — no vague estimates or depot-fee shocks.',
      },
      {
        step: '03',
        title: 'Apply Your 10% Festive Offer',
        detail: 'Book during our Christmas & New Year Special to enjoy 10% OFF your confirmed move.',
      },
    ],
  },
  process: {
    eyebrow: 'The 3-Step Stress-Free Move',
    headingPrefix: 'Our Proven ',
    headingHighlight: 'Process',
    headingSuffix: ' for Stress-Free Moving',
    subtitle: 'Booking reliable house moving services near me takes just three simple steps.',
    steps: [
      {
        stepNumber: '1',
        title: 'Create your request',
        description:
          'Fill out our easy online form with your details, moving dates, and locations. We’ll tailor an accurate house moving service price quote for your exact requirements.',
        iconKey: 'request',
      },
      {
        stepNumber: '2',
        title: 'Confirm your booking',
        description:
          'Review your fixed-rate quote with total transparency. Confirm your date and lock in your schedule with total peace of mind.',
        iconKey: 'confirm',
      },
      {
        stepNumber: '3',
        title: 'Meet your crew',
        description:
          'Sit back and relax on moving day. Our polite, background-checked team handles loading, secure transit, and careful setup in your new home.',
        iconKey: 'crew',
      },
    ] as ProcessStep[],
  },
  finalCta: {
    eyebrow: 'All Covered. No Hassle.',
    headingPrefix: 'Ready to move? ',
    headingHighlight: 'Get your free quote',
    headingSuffix: ' today',
    description:
      'Speak directly with our Melbourne dispatch coordinators or request your fixed-rate moving quote in minutes. Flexible 7-day availability across Greater Melbourne and Victoria.',
  },
  seo: {
    title: 'House Movers Melbourne | Fully Insured, Local Crews',
    description:
      'Professional house movers in Melbourne with full insurance & experienced local crews. Flexible weekend & holiday bookings. Get a free quote today.',
    keywords:
      'Removalists Melbourne, House Movers Melbourne, Furniture Removals Melbourne, Apartment Removals Melbourne, Office Removals Melbourne, House Packing Services Melbourne',
    canonicalUrl: 'https://housemoversmelbourne.com.au/',
  },
} as const;
