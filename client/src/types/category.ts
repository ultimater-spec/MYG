export type CategorySlug =
  | 'new-smartphones'
  | 'refurbished-smartphones'
  | 'perfumes'
  | 'watches'
  | 'accessories'
  | 'repair-services';

export interface Category {
  id: string;
  slug: CategorySlug;
  index: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  imageUrl: string;
  itemCountLabel: string;
  href: string;
  featured: boolean;
  highlights: string[];
}

