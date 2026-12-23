export interface ShowcaseChapter {
  id: 'mobiles' | 'watches' | 'perfumes' | 'accessories' | 'about' | 'contact';
  index: string;
  label: string;
  theme: 'dark' | 'light';
  bgHex: string;
  eyebrow: string;
  title: string;
  accentWord: string;
  summary: string;
  details: { label: string; value: string }[];
  fallbackImage: string;
  /** Scroll range midpoint inside the continuous 4-product 3D journey */
  stageProgress: number;
}

export const showcaseNavItems: {
  id: ShowcaseChapter['id'];
  label: string;
  theme: 'dark' | 'light';
}[] = [
  { id: 'mobiles', label: 'Mobiles', theme: 'dark' },
  { id: 'watches', label: 'Watches', theme: 'light' },
  { id: 'perfumes', label: 'Perfumes', theme: 'dark' },
  { id: 'accessories', label: 'Accessories', theme: 'light' },
  { id: 'about', label: 'About', theme: 'light' },
  { id: 'contact', label: 'Contact', theme: 'dark' },
];

export const productShowcaseChapters: ShowcaseChapter[] = [
  {
    id: 'mobiles',
    index: '01',
    label: 'Mobiles',
    theme: 'dark',
    bgHex: '#121110',
    eyebrow: 'Flagship Devices & Certified Icons',
    title: 'Precision in',
    accentWord: 'Your Hand.',
    summary:
      'Brushed titanium architecture, adaptive high-frequency displays, and curated flagship smartphones chosen for lasting clarity and effortless daily performance.',
    details: [
      { label: 'Frame', value: 'Grade 5 Titanium' },
      { label: 'Optics', value: 'Triple Sapphire Array' },
      { label: 'Standard', value: 'Sealed & 62-Point Certified' },
    ],
    fallbackImage: '/images/showcase-new-phone-dark.jpg',
    stageProgress: 0.06,
  },
  {
    id: 'watches',
    index: '02',
    label: 'Watches',
    theme: 'light',
    bgHex: '#F6F1E7',
    eyebrow: 'Modern Horology',
    title: 'Time, Sculpted',
    accentWord: 'in Steel.',
    summary:
      'Minimalist chronographs and precision automatic movements framed in brushed 316L steel, sapphire crystal, and understated champagne detail.',
    details: [
      { label: 'Case', value: '40 mm 316L Steel' },
      { label: 'Crystal', value: 'Anti-Reflective Sapphire' },
      { label: 'Water Rating', value: '10 ATM / 100 m' },
    ],
    fallbackImage: '/images/cat-watches.jpg',
    stageProgress: 0.34,
  },
  {
    id: 'perfumes',
    index: '03',
    label: 'Perfumes',
    theme: 'dark',
    bgHex: '#11100E',
    eyebrow: 'Signature Fragrances',
    title: 'The Art of',
    accentWord: 'Presence.',
    summary:
      'Architectural glass flacons filled with amber warmth — balancing crisp bergamot top notes, warm spiced florals, and enduring woody depth.',
    details: [
      { label: 'Top Notes', value: 'Bergamot · Citrus' },
      { label: 'Heart Notes', value: 'Orris · Warm Spice' },
      { label: 'Base Notes', value: 'Amber · Musk · Cedar' },
    ],
    fallbackImage: '/images/showcase-perfume-dark.jpg',
    stageProgress: 0.63,
  },
  {
    id: 'accessories',
    index: '04',
    label: 'Accessories',
    theme: 'light',
    bgHex: '#EAE9E4',
    eyebrow: 'Everyday Carry',
    title: 'Essentials,',
    accentWord: 'Elevated.',
    summary:
      'Tactile magnetic power, studio-tuned wireless audio, and braided rapid leads designed to complement your mobile world with quiet precision.',
    details: [
      { label: 'Power', value: 'Qi2 Magnetic & GaN' },
      { label: 'Audio', value: 'Adaptive ANC' },
      { label: 'Finish', value: 'Charcoal & Soft Silver' },
    ],
    fallbackImage: '/images/cat-accessories.jpg',
    stageProgress: 0.92,
  },
];

