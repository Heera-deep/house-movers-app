export interface SuburbHighlight {
  id: string;
  name: string;
  slug: string;
  region: string;
  blurb: string;
}

export const AREAS_META = {
  eyebrow: 'Coverage Area',
  headingPrefix: 'Suburbs We ',
  headingHighlight: 'Serve',
  subtitle:
    'Professional house movers serving key locations across Melbourne. Select your suburb for local moving services.',
  ctaHeading: "Don't See Your Suburb Listed?",
  ctaText:
    'We move homes, apartments, and offices to and from any suburb in Victoria with fixed, guaranteed quotes and no surprise travel fees.',
  ctaBadge: 'Full Victoria Coverage',
};

export const FEATURED_SUBURBS: SuburbHighlight[] = [
  {
    id: 'richmond',
    name: 'Richmond',
    slug: 'richmond',
    region: 'Inner East',
    blurb: 'Terrace homes, tight laneways & Swan Street apartment relocations.',
  },
  {
    id: 'south-yarra',
    name: 'South Yarra',
    slug: 'south-yarra',
    region: 'Inner South',
    blurb: 'High-rise lifts, heritage homes & careful furniture protection.',
  },
  {
    id: 'st-kilda',
    name: 'St Kilda',
    slug: 'st-kilda',
    region: 'Bayside',
    blurb: 'Walk-up apartments, narrow stairwells & bayside residential moves.',
  },
  {
    id: 'brunswick',
    name: 'Brunswick',
    slug: 'brunswick',
    region: 'Inner North',
    blurb: 'Workers cottages, townhouses & local inner-north family moves.',
  },
  {
    id: 'kew',
    name: 'Kew',
    slug: 'kew',
    region: 'Eastern Suburbs',
    blurb: 'Multi-bedroom family homes & delicate antique handling.',
  },
  {
    id: 'toorak',
    name: 'Toorak',
    slug: 'toorak',
    region: 'Inner East',
    blurb: 'Premium white-glove packing, wrapping & full-home relocations.',
  },
];

export const ALL_VICTORIA_SUBURBS: { region: string; suburbs: string[] }[] = [
  {
    region: 'Inner Melbourne & Bayside',
    suburbs: [
      'Melbourne CBD',
      'Fitzroy',
      'Carlton',
      'Docklands',
      'Albert Park',
      'Collingwood',
      'East Melbourne',
      'West Melbourne',
      'North Melbourne',
      'Port Melbourne',
      'South Melbourne',
      'Brighton',
      'Sandringham',
      'Hampton',
    ],
  },
  {
    region: 'Eastern & South-Eastern',
    suburbs: [
      'Hawthorn',
      'Camberwell',
      'Box Hill',
      'Glen Waverley',
      'Doncaster',
      'Ringwood',
      'Balwyn',
      'Blackburn',
      'Mitcham',
      'Surrey Hills',
      'Burwood',
      'Malvern',
      'Caulfield',
      'Bentleigh',
      'Chadstone',
      'Oakleigh',
      'Dandenong',
      'Moorabbin',
      'Cheltenham',
    ],
  },
  {
    region: 'Northern & Western',
    suburbs: [
      'Northcote',
      'Preston',
      'Coburg',
      'Essendon',
      'Epping',
      'Bundoora',
      'Thornbury',
      'Reservoir',
      'Heidelberg',
      'Pascoe Vale',
      'Fawkner',
      'Footscray',
      'Yarraville',
      'Williamstown',
      'Point Cook',
      'Werribee',
      'Sunshine',
      'Altona',
      'Tarneit',
      'Truganina',
      'Williams Landing',
      'Maribyrnong',
      'Seddon',
    ],
  },
  {
    region: 'Regional Victoria',
    suburbs: [
      'Geelong',
      'Ballarat',
      'Bendigo',
      'Mornington Peninsula',
      'Torquay',
      'Warrnambool',
      'Shepparton',
      'Traralgon',
    ],
  },
];
