export interface ReviewItem {
  id: string;
  initials: string;
  author: string;
  location: string;
  dateLabel: string;
  rating: number;
  text: string;
  accentColor: string;
}

export const REVIEWS_META = {
  eyebrow: 'Reviews',
  headingPrefix: 'What Our ',
  headingHighlight: 'Customers',
  headingSuffix: ' Say',
  subtitle: 'Read verified feedback from residents who chose our house removal service.',
  ratingValue: 4.8,
  bestRating: 5,
  reviewCount: 220,
};

export const REVIEWS: ReviewItem[] = [
  {
    id: 'adrian-m',
    initials: 'AM',
    author: 'Adrian M.',
    location: 'Richmond',
    dateLabel: '2 days ago',
    rating: 5,
    accentColor: '#0B4B27',
    text: 'Finding affordable house movers who actually treat your furniture with respect is tough. These guys were incredible, punctual, polite, and handled our heavy dining tables and lounge suits without a single scratch. Highly recommended!',
  },
  {
    id: 'samantha-r',
    initials: 'SR',
    author: 'Samantha R.',
    location: 'St Kilda',
    dateLabel: '3 days ago',
    rating: 5,
    accentColor: '#146C38',
    text: 'Outstanding experience with these house removalists near me! They navigated our tricky apartment stairs quickly and efficiently. The pricing was completely upfront with no surprise fees on the day.',
  },
  {
    id: 'nelson-f',
    initials: 'NF',
    author: 'Nelson F.',
    location: 'Brunswick',
    dateLabel: '5 days ago',
    rating: 5,
    accentColor: '#0F5B2E',
    text: 'Hands down the best home moving companies near me. The crew worked endlessly, helped set up our main rooms, and made what could have been a stressful moving day feel completely easy.',
  },
  {
    id: 'sarah-jenkins',
    initials: 'SJ',
    author: 'Sarah Jenkins',
    location: 'Kew Family Relocation',
    dateLabel: '1 week ago',
    rating: 5,
    accentColor: '#083A1E',
    text: 'Amazing experience! They packed our entire 4-bedroom house in one day and moved us the next morning. Very friendly packers and super careful with glassware.',
  },
  {
    id: 'david-chen',
    initials: 'DC',
    author: 'David Chen',
    location: 'Toorak Apartment Move',
    dateLabel: '1 week ago',
    rating: 5,
    accentColor: '#0B4B27',
    text: 'Excellent service! Handled tight apartment corridors and elevators like pros. Quick, efficient, and transparent hourly rates. No hidden fees at all.',
  },
  {
    id: 'rebecca-l',
    initials: 'RL',
    author: 'Rebecca L.',
    location: 'South Yarra Resident',
    dateLabel: '2 weeks ago',
    rating: 5,
    accentColor: '#146C38',
    text: 'Top-notch movers in Melbourne! They arrived exactly on time, wrapped all furniture in protective blankets, and set up everything in my new place perfectly. A++.',
  },
];
