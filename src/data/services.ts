import { MEDIA, type MediaAsset } from './media';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName: 'home' | 'building' | 'briefcase' | 'sofa' | 'package' | 'warehouse';
  image: MediaAsset;
}

export const SERVICES_META = {
  eyebrow: 'Our Moving Services',
  headingPrefix: 'Move it with ',
  headingHighlight: 'House Movers',
  subtitle:
    'Our local teams handle every home relocation with precision, offering affordable house removals tailored to your schedule and budget.',
};

// Exact service names and descriptions preserved from https://housemoversmelbourne.com.au/
export const SERVICES: ServiceItem[] = [
  {
    id: 'house-removals',
    title: 'House Removals',
    description:
      'Complete house shifting services tailored to your timeline. From suburban family homes to inner-city townhouses, our team ensures your transition is smooth, safe, and stress-free.',
    href: '/services/house-movers',
    iconName: 'home',
    image: MEDIA.serviceHouse,
  },
  {
    id: 'apartment-removals',
    title: 'Apartment Removals',
    description:
      'Specialist crews equipped to handle tight stairwells, narrow elevators, corridors, and strict building move-in rules across Melbourne.',
    href: '/services/apartment-movers',
    iconName: 'building',
    image: MEDIA.serviceApartment,
  },
  {
    id: 'office-removals',
    title: 'Office Removals',
    description:
      'Efficient office and business relocations in Melbourne. We minimize downtime, handle office furniture, and safely move your electronic gear.',
    href: '/services/office-movers',
    iconName: 'briefcase',
    image: MEDIA.serviceOffice,
  },
  {
    id: 'house-furniture-removals',
    title: 'House Furniture Removals',
    description:
      'Dedicated protection for heavy, bulky, or delicate furnishings. We use thick moving blankets, protective wrap, and heavy-duty straps for safe transport.',
    href: '/services/furniture-removalists',
    iconName: 'sofa',
    image: MEDIA.serviceFurniture,
  },
  {
    id: 'house-packing-services',
    title: 'House Packing Services',
    description:
      'Complete packing and unpacking options. We provide quality boxes and wrapping materials so every room arrives organized and undamaged.',
    href: '/services/movers-and-packers',
    iconName: 'package',
    image: MEDIA.servicePackers,
  },
  {
    id: 'moving-and-storage',
    title: 'Moving & Storage',
    description:
      'Secure, climate-controlled storage solutions combined with seamless pickup and delivery across Melbourne.',
    href: '/services/moving-and-storage',
    iconName: 'warehouse',
    image: MEDIA.serviceStorage,
  },
];
