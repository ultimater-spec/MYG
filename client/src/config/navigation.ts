import type { CategorySlug } from '@/types/category';

export interface NavLinkItem {
  label: string;
  href: string;
  categorySlug?: CategorySlug;
  hasMegaMenu?: boolean;
}

export const announcementItems = [
  'Authorized retail & certified refurbished smartphones',
  '12-month MYG warranty on every pre-owned device',
  'Same-day precision screen & battery servicing',
  'Complimentary insured delivery on orders over $150',
];

export const primaryNavLinks: NavLinkItem[] = [
  { label: 'Shop', href: '/shop', hasMegaMenu: true },
  { label: 'New Phones', href: '/category/new-smartphones', categorySlug: 'new-smartphones' },
  { label: 'Refurbished', href: '/category/refurbished-smartphones', categorySlug: 'refurbished-smartphones' },
  { label: 'Perfumes', href: '/category/perfumes', categorySlug: 'perfumes' },
  { label: 'Watches', href: '/category/watches', categorySlug: 'watches' },
  { label: 'Accessories', href: '/category/accessories', categorySlug: 'accessories' },
  { label: 'Repair Lab', href: '/services/repair', categorySlug: 'repair-services' },
];

export const footerColumns = [
  {
    title: 'Categories',
    links: [
      { label: 'Brand-New Smartphones', href: '/category/new-smartphones' },
      { label: 'Refurbished Smartphones', href: '/category/refurbished-smartphones' },
      { label: 'Fine Perfumes', href: '/category/perfumes' },
      { label: 'Precision Watches', href: '/category/watches' },
      { label: 'Mobile Accessories', href: '/category/accessories' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Book a Repair', href: '/services/repair' },
      { label: 'Diagnostic Check', href: '/services/repair#services' },
      { label: 'Battery Replacement', href: '/services/repair#services' },
      { label: 'Screen Restoration', href: '/services/repair#services' },
      { label: 'Trade-In Readiness', href: '/about' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About MYG', href: '/about' },
      { label: 'Refurbishment Standard', href: '/about#standards' },
      { label: 'Flagship Showroom', href: '/about#showroom' },
      { label: 'All Products', href: '/shop' },
    ],
  },
] as const;

