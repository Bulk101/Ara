export interface LocalizedText {
  en: string;
  fr: string;
}

export type ApplianceType =
  | 'fridge-freezer'
  | 'climate'
  | 'cooking'
  | 'tv-audio'
  | 'laundry-iron'
  | 'water-dispenser';

export type CategoryId =
  | 'cooling'
  | 'cooking'
  | 'climate'
  | 'television'
  | 'laundry'
  | 'office';

export type MaterialType =
  | 'stainless'
  | 'glass'
  | 'aluminum'
  | 'polymer'
  | 'ceramic';

export interface ProductMedia {
  kind: 'photo' | 'artwork';
  src?: string;
  /** Blends crisp white studio backgrounds seamlessly onto #F5F5F5 tiles */
  blendMultiply?: boolean;
  shape?:
    | 'chest-freezer'
    | 'upright-freezer'
    | 'water-dispenser'
    | 'split-ac'
    | 'builtin-oven'
    | 'mini-fridge'
    | 'soundbar'
    | 'fridge'
    | 'cooker'
    | 'tv'
    | 'washer'
    | 'fan'
    | 'iron'
    | 'speaker'
    | 'microwave';
  accentHex?: string;
  secondaryHex?: string;
}

export interface ProductVariant {
  id: string;
  colorName: LocalizedText;
  hex: string;
  secondaryHex?: string;
  price?: number;
  stock: number;
  media: ProductMedia[];
}

export interface ProductOptionGroup {
  key: string;
  label: LocalizedText;
  values: Array<{
    id: string;
    label: LocalizedText;
    priceDelta?: number;
  }>;
}

export interface ProductSpecification {
  label: LocalizedText;
  value: LocalizedText;
}

export interface Product {
  id: string;
  slug: string;
  name: LocalizedText;
  category: CategoryId;
  subcategory: LocalizedText;
  applianceType: ApplianceType;
  material: MaterialType;
  price: number;
  compareAtPrice?: number;
  shortDescription: LocalizedText;
  description: LocalizedText;
  specifications: ProductSpecification[];
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  badges: ('discount' | 'freeShipping' | 'newArrival')[];
  isFeatured?: boolean;
  createdAt: string;
  variants: ProductVariant[];
  optionGroups?: ProductOptionGroup[];
}

export interface CategoryItem {
  id: CategoryId;
  name: LocalizedText;
  itemCount: number;
  imageSrc?: string;
  blendMultiply?: boolean;
  artworkShape?: ProductMedia['shape'];
  accentHex: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}
