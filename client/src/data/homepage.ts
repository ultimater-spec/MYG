export interface ExclusiveDeal {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  productSlug: string;
  imageUrl: string;
  price: number;
  originalPrice: number;
  savingsLabel: string;
  stockLeft: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  category: string;
  rating: number;
  quote: string;
  purchase: string;
  verifiedDate: string;
}

export const exclusiveDealsData: ExclusiveDeal[] = [
  {
    id: 'deal-01',
    tag: 'Drop 01 · Flagship',
    title: 'Vertex S25 Ultra Launch Bundle',
    subtitle: 'Includes 45W GaN adapter and armored matte case at launch pricing.',
    productSlug: 'vertex-s25-ultra',
    imageUrl: '/images/showcase-new-phone-dark.jpg',
    price: 1299,
    originalPrice: 1399,
    savingsLabel: 'SAVE $100',
    stockLeft: 7,
  },
  {
    id: 'deal-02',
    tag: 'Drop 02 · Certified A+',
    title: 'Phone 15 Pro — Natural Titanium',
    subtitle: '62-point verified, 94% battery health, 12-month MYG warranty included.',
    productSlug: 'iphone-15-pro-certified-a-plus',
    imageUrl: '/images/cat-refurbished-smartphones.jpg',
    price: 789,
    originalPrice: 1099,
    savingsLabel: 'SAVE 28%',
    stockLeft: 4,
  },
  {
    id: 'deal-03',
    tag: 'Drop 03 · Essentials',
    title: 'MagCore Power & Audio Kit',
    subtitle: '10,000mAh Qi2 pack, 100W braided cable, and adaptive ANC earbuds.',
    productSlug: 'mag-core-gan-bundle',
    imageUrl: '/images/showcase-accessories-dark.jpg',
    price: 129,
    originalPrice: 159,
    savingsLabel: 'SAVE 19%',
    stockLeft: 12,
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'rev-01',
    name: 'Arjun Nair',
    role: 'Product Designer',
    category: 'Refurbished Smartphones',
    rating: 5,
    quote:
      'Ordered a Grade A+ Phone 15 Pro and honestly could not tell it from factory sealed. Battery arrived at 95% with a printed diagnostic sheet.',
    purchase: 'Phone 15 Pro — 256 GB',
    verifiedDate: 'Verified Buyer · Nov 2026',
  },
  {
    id: 'rev-02',
    name: 'Nadia Al-Mansoor',
    role: 'Architect',
    category: 'Perfumes & Watches',
    rating: 5,
    quote:
      'Refreshing to find one store that treats horology and niche fragrance with the same precision as flagship phones. Packaging was impeccable.',
    purchase: 'Ambre Noir EDP & Chrono 01',
    verifiedDate: 'Verified Buyer · Nov 2026',
  },
  {
    id: 'rev-03',
    name: 'Daniel Brooks',
    role: 'Cinematographer',
    category: 'Repair Lab',
    rating: 5,
    quote:
      'Cracked my OLED screen mid-shoot. MYG Repair Lab replaced it with proper seal calibration in 55 minutes flat — zero hassle, transparent quote.',
    purchase: 'Express Display Restoration',
    verifiedDate: 'Verified Client · Oct 2026',
  },
  {
    id: 'rev-04',
    name: 'Sana Kapoor',
    role: 'Software Engineer',
    category: 'New Smartphones',
    rating: 5,
    quote:
      'Pre-ordered the Apex 16 Pro with accessories bundled. Fast insured delivery, sealed global unit, and genuinely helpful support staff.',
    purchase: 'Apex 16 Pro Titanium',
    verifiedDate: 'Verified Buyer · Dec 2026',
  },
];

