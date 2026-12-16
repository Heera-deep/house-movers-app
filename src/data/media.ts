import crewSofa from '../assets/images/crew-sofa.webp';
import familyBoxes from '../assets/images/family-boxes.webp';
import galleryChecklist from '../assets/images/gallery-checklist.webp';
import galleryPacking from '../assets/images/gallery-packing.webp';
import heroCrew from '../assets/images/hero-crew.webp';
import livingRoomBoxes from '../assets/images/living-room-boxes.webp';
import logoLight from '../assets/images/logo-light.webp';
import logoDark from '../assets/images/logo.webp';
import processMover from '../assets/images/process-mover.webp';
import serviceApartment from '../assets/images/service-apartment.webp';
import serviceFurniture from '../assets/images/service-furniture.webp';
import serviceHouse from '../assets/images/service-house.webp';
import serviceOffice from '../assets/images/service-office.webp';
import servicePackers from '../assets/images/service-packers.webp';
import serviceStorage from '../assets/images/service-storage.webp';
import truckMelbourne from '../assets/images/truck-melbourne.webp';

export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const MEDIA = {
  logoDark: {
    src: logoDark,
    width: 520,
    height: 176,
    alt: 'House Movers Melbourne Logo',
  },
  logoLight: {
    src: logoLight,
    width: 520,
    height: 176,
    alt: 'House Movers Melbourne Logo',
  },
  heroCrew: {
    src: heroCrew,
    width: 1024,
    height: 1024,
    alt: 'Uniformed House Movers Melbourne crew carrying moving boxes inside a bright Melbourne home',
  },
  truckMelbourne: {
    src: truckMelbourne,
    width: 1024,
    height: 1024,
    alt: 'House Movers Melbourne removalist loading a moving truck on a leafy Melbourne street',
  },
  familyBoxes: {
    src: familyBoxes,
    width: 1200,
    height: 800,
    alt: 'Happy Melbourne family sitting beside packed moving boxes in their new home',
  },
  livingRoomBoxes: {
    src: livingRoomBoxes,
    width: 1000,
    height: 1000,
    alt: 'Labeled moving boxes stacked in a Melbourne apartment overlooking the city skyline',
  },
  processMover: {
    src: processMover,
    width: 900,
    height: 900,
    alt: 'Friendly Melbourne removalist holding a packed box ready for moving day',
  },
  serviceHouse: {
    src: serviceHouse,
    width: 900,
    height: 900,
    alt: 'Two House Movers Melbourne team members carefully carrying a sofa out of a suburban house',
  },
  serviceApartment: {
    src: serviceApartment,
    width: 900,
    height: 900,
    alt: 'Packed boxes neatly stacked inside a high-rise Melbourne apartment prior to relocation',
  },
  serviceOffice: {
    src: serviceOffice,
    width: 900,
    height: 900,
    alt: 'Commercial office relocation crew wrapping chairs and moving labeled IT boxes',
  },
  serviceFurniture: {
    src: serviceFurniture,
    width: 900,
    height: 900,
    alt: 'Armchair wrapped in thick moving blankets and secured for damage-free furniture transport',
  },
  servicePackers: {
    src: servicePackers,
    width: 900,
    height: 900,
    alt: 'Professional packer wrapping fragile glassware carefully into cushioned moving boxes',
  },
  serviceStorage: {
    src: serviceStorage,
    width: 900,
    height: 900,
    alt: 'Clean, secure, climate-controlled indoor storage units for Melbourne moving and storage',
  },
  crewSofa: {
    src: crewSofa,
    width: 1000,
    height: 1000,
    alt: 'Trained removalists carrying a three-seater couch safely across hardwood floors',
  },
  galleryChecklist: {
    src: galleryChecklist,
    width: 900,
    height: 506,
    alt: 'Melbourne apartment living room neatly packed with labeled moving boxes',
  },
  galleryPacking: {
    src: galleryPacking,
    width: 900,
    height: 505,
    alt: 'Heritage Melbourne terrace home prepared with packed boxes, wrapping paper, and bubble wrap',
  },
} as const satisfies Record<string, MediaAsset>;
