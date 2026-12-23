import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { Category, Coupon, Product, Review } from '../models/index.js';

const seedCategories = [
  {
    slug: 'new-smartphones',
    index: '01',
    name: 'Brand-New Smartphones',
    shortName: 'New Phones',
    eyebrow: 'Factory Sealed',
    description: 'Latest flagship launches with official manufacturer warranty, unlocked for global networks.',
    imageUrl: '/images/cat-new-smartphones.jpg',
    itemCountLabel: '42 Models',
    href: '/category/new-smartphones',
    featured: true,
    highlights: ['Factory sealed stock', 'Official OEM warranty', 'Global unlocked'],
  },
  {
    slug: 'refurbished-smartphones',
    index: '02',
    name: 'Used & Refurbished Smartphones',
    shortName: 'Refurbished',
    eyebrow: '62-Point Certified',
    description: 'Professionally inspected pre-owned devices graded transparently with a 12-month MYG warranty.',
    imageUrl: '/images/cat-refurbished-smartphones.jpg',
    itemCountLabel: '58 Devices',
    href: '/category/refurbished-smartphones',
    featured: true,
    highlights: ['85%+ battery health', 'A+ / A / B grading', '12-month warranty'],
  },
  {
    slug: 'perfumes',
    index: '03',
    name: 'Perfumes',
    shortName: 'Perfumes',
    eyebrow: 'Signature Scents',
    description: 'Authenticated designer and niche eaux de parfum curated for lasting presence and everyday character.',
    imageUrl: '/images/cat-perfumes.jpg',
    itemCountLabel: '34 Fragrances',
    href: '/category/perfumes',
    featured: true,
    highlights: ['100% authentic', 'Niche & designer houses', 'Travel atomizers'],
  },
  {
    slug: 'watches',
    index: '04',
    name: 'Watches',
    shortName: 'Watches',
    eyebrow: 'Everyday Precision',
    description: 'Minimalist chronographs, automatic timepieces, and smart wearables built for daily permanence.',
    imageUrl: '/images/cat-watches.jpg',
    itemCountLabel: '29 Timepieces',
    href: '/category/watches',
    featured: true,
    highlights: ['Chronograph & smart', 'Sapphire glass picks', '2-year movement care'],
  },
  {
    slug: 'accessories',
    index: '05',
    name: 'Mobile Accessories',
    shortName: 'Accessories',
    eyebrow: 'Daily Essentials',
    description: 'Fast GaN chargers, magnetic power banks, precision audio, and protective cases engineered to last.',
    imageUrl: '/images/cat-accessories.jpg',
    itemCountLabel: '96 Essentials',
    href: '/category/accessories',
    featured: true,
    highlights: ['MagSafe compatible', 'GaN fast charging', 'Armored protection'],
  },
  {
    slug: 'repair-services',
    index: '06',
    name: 'Mobile Repair & Servicing',
    shortName: 'Repair Lab',
    eyebrow: 'Express Lab',
    description: 'In-house technicians specializing in display restoration, battery swaps, and board-level diagnostics.',
    imageUrl: '/images/cat-repair-services.jpg',
    itemCountLabel: 'Same-Day Service',
    href: '/services/repair',
    featured: true,
    highlights: ['60-min express swaps', 'OEM-grade parts', '90-day repair warranty'],
  },
];

const seedProducts = [
  {
    slug: 'apex-16-pro-titanium',
    sku: 'MYG-NP-1601',
    name: 'Apex 16 Pro Titanium',
    brand: 'Apex Mobile',
    category: 'new-smartphones',
    condition: 'new',
    price: 1199,
    compareAtPrice: 1299,
    shortDescription: '6.3" LTPO OLED, Grade 5 titanium frame, pro triple camera system.',
    description:
      'Factory-sealed flagship built around a brushed titanium chassis, 120Hz adaptive display, and all-day efficiency.',
    imageUrl: '/images/cat-new-smartphones.jpg',
    images: ['/images/cat-new-smartphones.jpg', '/images/showcase-new-phone-dark.jpg'],
    stock: 14,
    featured: true,
    badge: 'Flagship',
    warranty: '12-Month OEM Warranty',
    ratings: { average: 4.9, count: 148 },
    popularity: 99,
    specifications: [
      { label: 'Storage', value: '256 GB' },
      { label: 'Display', value: '6.3" OLED 120Hz' },
      { label: 'Chipset', value: 'A18 Pro Architecture' },
    ],
    options: [{ label: 'Storage', values: ['256 GB', '512 GB', '1 TB'] }],
  },
  {
    slug: 'iphone-15-pro-certified-a-plus',
    sku: 'MYG-RF-1508',
    name: 'Phone 15 Pro — Natural Titanium',
    brand: 'Certified Series',
    category: 'refurbished-smartphones',
    condition: 'used',
    refurbishedGrade: 'A+',
    batteryHealth: '94% Verified',
    price: 789,
    compareAtPrice: 1099,
    shortDescription: 'Pristine 62-point certified body, 94% battery health, unlocked.',
    description:
      'Professionally restored and ultrasonic cleaned. Backed by a 12-month MYG warranty.',
    imageUrl: '/images/cat-refurbished-smartphones.jpg',
    images: ['/images/cat-refurbished-smartphones.jpg', '/images/showcase-new-phone-dark.jpg'],
    stock: 4,
    featured: true,
    badge: 'Top Value',
    warranty: '12-Month MYG Warranty',
    ratings: { average: 4.9, count: 112 },
    popularity: 98,
    usedDetails: {
      condition: 'Grade A+ Pristine — No visible scratches on glass or titanium frame.',
      batteryHealth: '94% Verified',
      storage: '256 GB',
      ram: '8 GB',
      color: 'Natural Titanium',
      warranty: '12-Month MYG Hardware Warranty',
      accessoriesIncluded: ['Braided USB-C Cable', 'SIM Ejector Tool', 'MYG 62-Point Audit Sheet'],
    },
    specifications: [
      { label: 'Grade', value: 'A+ Pristine' },
      { label: 'Battery Health', value: '94% Verified' },
      { label: 'Storage', value: '256 GB' },
    ],
    options: [{ label: 'Storage', values: ['128 GB', '256 GB'] }],
  },
  {
    slug: 'ambre-noir-edp-100ml',
    sku: 'MYG-PF-0412',
    name: 'Ambre Noir Eau de Parfum',
    brand: 'Maison Solis',
    category: 'perfumes',
    condition: 'new',
    price: 165,
    compareAtPrice: 195,
    shortDescription: 'Smoked bergamot, cedarwood, dry amber — 100 ml flacon.',
    description:
      'Architectural warmth built on crisp citrus top notes, spiced cardamom, and a long-wearing cedar-amber base.',
    imageUrl: '/images/cat-perfumes.jpg',
    images: ['/images/cat-perfumes.jpg', '/images/showcase-perfume-dark.jpg'],
    stock: 22,
    featured: true,
    badge: 'Bestseller',
    warranty: 'Batch-Verified Authentic',
    ratings: { average: 4.9, count: 86 },
    popularity: 95,
    specifications: [
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Volume', value: '100 ml' },
    ],
    options: [{ label: 'Size', values: ['50 ml', '100 ml'] }],
  },
  {
    slug: 'chrono-01-steel-orange',
    sku: 'MYG-WT-0101',
    name: 'Chrono 01 — Brushed Steel',
    brand: 'Nordic Horology',
    category: 'watches',
    condition: 'new',
    price: 385,
    compareAtPrice: 440,
    shortDescription: '40mm brushed 316L steel, sapphire crystal, signal-orange hand.',
    description:
      'Minimalist chronograph pairing a matte obsidian dial with precision Japanese quartz movement.',
    imageUrl: '/images/cat-watches.jpg',
    images: ['/images/cat-watches.jpg', '/images/showcase-watches-dark.jpg'],
    stock: 8,
    featured: true,
    badge: 'MYG Edit',
    warranty: '24-Month Movement Warranty',
    ratings: { average: 4.9, count: 71 },
    popularity: 94,
    specifications: [
      { label: 'Case Size', value: '40 mm' },
      { label: 'Crystal', value: 'Sapphire AR' },
    ],
    options: [{ label: 'Strap', values: ['Matte Black', 'Brushed Link'] }],
  },
];

const seedCoupons = [
  {
    code: 'MYG10',
    label: '10% Welcome Discount',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 0,
    isActive: true,
  },
  {
    code: 'UPGRADE5',
    label: '5% Member Bonus',
    discountType: 'percentage',
    discountValue: 5,
    minOrderAmount: 100,
    isActive: true,
  },
];

async function runSeed() {
  const connected = await connectDatabase();
  if (!connected) {
    console.error('[SEED] Cannot seed without an active MongoDB Atlas connection in server/.env.');
    process.exit(1);
  }

  for (const cat of seedCategories) {
    await Category.findOneAndUpdate({ slug: cat.slug }, cat, { upsert: true, new: true });
  }

  let firstProductId = null;
  for (const prod of seedProducts) {
    const saved = await Product.findOneAndUpdate({ slug: prod.slug }, prod, {
      upsert: true,
      new: true,
      runValidators: true,
    });
    if (!firstProductId) firstProductId = saved._id;
  }

  for (const coupon of seedCoupons) {
    await Coupon.findOneAndUpdate({ code: coupon.code }, coupon, {
      upsert: true,
      new: true,
    });
  }

  if (firstProductId) {
    await Review.findOneAndUpdate(
      { productId: firstProductId, authorName: 'Sana Kapoor' },
      {
        productId: firstProductId,
        authorName: 'Sana Kapoor',
        rating: 5,
        title: 'Crisp display and titanium finish',
        comment: 'Sealed global unit, arrived fast, camera dynamic range is excellent.',
        verifiedPurchase: true,
        isApproved: true,
      },
      { upsert: true, new: true },
    );
  }

  console.log(
    `[SEED] Upserted ${seedCategories.length} categories, ${seedProducts.length} products, ${seedCoupons.length} coupons, and sample review.`,
  );
  await disconnectDatabase();
}

void runSeed();
