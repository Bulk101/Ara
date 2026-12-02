import { CategoryItem } from '../types/product';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cooling',
    name: { en: 'Fridges & Freezers', fr: 'Réfrigérateurs & Congélateurs' },
    itemCount: 240,
    imageSrc: '/assets/aistudio/fridge_97a8550f.jpg',
    blendMultiply: true,
    accentHex: '#64748B',
  },
  {
    id: 'cooking',
    name: { en: 'Cookers & Microwaves', fr: 'Cuisinières & Micro-ondes' },
    itemCount: 240,
    imageSrc: '/assets/aistudio/microwave_62788f4f.jpg',
    blendMultiply: true,
    accentHex: '#1F2937',
  },
  {
    id: 'climate',
    name: { en: 'AC & Standing Fans', fr: 'Climatisation & Ventilateurs' },
    itemCount: 240,
    imageSrc: '/assets/aistudio/air-condition_4c0c601a.jpg',
    blendMultiply: true,
    accentHex: '#0284C7',
  },
  {
    id: 'television',
    name: { en: 'Smart TVs & Speakers', fr: 'Smart TV & Home Cinéma' },
    itemCount: 240,
    imageSrc: '/assets/aistudio/tv_607e597c.jpg',
    blendMultiply: true,
    accentHex: '#18181B',
  },
  {
    id: 'laundry',
    name: { en: 'Washers & Irons', fr: 'Lave-linge & Fers à repasser' },
    itemCount: 240,
    imageSrc: '/assets/aistudio/washing-machine_f1ff1c97.jpg',
    blendMultiply: true,
    accentHex: '#27272A',
  },
  {
    id: 'office',
    name: { en: 'Office Appliances', fr: 'Électroménager Bureau' },
    itemCount: 240,
    artworkShape: 'water-dispenser',
    accentHex: '#04382A',
  },
];
