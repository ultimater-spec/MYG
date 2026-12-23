export interface FragranceNoteGroup {
  tier: 'TOP NOTES' | 'HEART NOTES' | 'BASE NOTES';
  index: string;
  headline: string;
  description: string;
  accords: string[];
}

export interface PerfumeVisualConfig {
  liquidColor: string;
  liquidAttenuation: string;
  capStyle: 'obsidian' | 'champagne';
  concentrationLabel: string;
  tagline: string;
  notes: [FragranceNoteGroup, FragranceNoteGroup, FragranceNoteGroup];
}

export const defaultPerfumeVisual: PerfumeVisualConfig = {
  liquidColor: '#CF8A2A',
  liquidAttenuation: '#8C4E0E',
  capStyle: 'obsidian',
  concentrationLabel: 'Eau de Parfum',
  tagline: 'Smoked citrus softened by dry cedar and glowing resinous amber.',
  notes: [
    {
      tier: 'TOP NOTES',
      index: '01',
      headline: 'Bergamot & Crisp Citrus',
      description: 'Fresh citrus, bergamot and aromatic freshness opening bright and unmistakable.',
      accords: ['Calabrian Bergamot', 'Smoked Citrus', 'Crushed Cardamom'],
    },
    {
      tier: 'HEART NOTES',
      index: '02',
      headline: 'Floral Spice & Woods',
      description: 'Floral elegance and warm spices balanced with architectural poise.',
      accords: ['Orris Root', 'Warm Clove', 'Atlas Cedarwood'],
    },
    {
      tier: 'BASE NOTES',
      index: '03',
      headline: 'Amber & Deep Musk',
      description: 'Amber, musk and woody depth leaving a composed, lasting trail.',
      accords: ['Dry Golden Amber', 'White Musk', 'Sandalwood Resin'],
    },
  ],
};

/**
 * Product-slug keyed olfactory profiles paired dynamically with real MYG productsData.
 * Prices and availability are ALWAYS read from existing productsData — never hardcoded here.
 */
export const perfumeVisualBySlug: Record<string, PerfumeVisualConfig> = {
  'ambre-noir-edp-100ml': defaultPerfumeVisual,
  'atelier-vetiver-reserve': {
    liquidColor: '#D6B15C',
    liquidAttenuation: '#9A7426',
    capStyle: 'champagne',
    concentrationLabel: 'Eau de Parfum',
    tagline: 'Bright grapefruit rind sharpened by Haitian vetiver and clean white musk.',
    notes: [
      {
        tier: 'TOP NOTES',
        index: '01',
        headline: 'Bitter Grapefruit & Zest',
        description: 'Sparkling citrus peel paired with cool green aromatic herbs.',
        accords: ['Pink Grapefruit', 'Petitgrain', 'Lemon Verbena'],
      },
      {
        tier: 'HEART NOTES',
        index: '02',
        headline: 'Haitian Vetiver & Iris',
        description: 'Dry earthy vetiver smoothed with translucent floral elegance.',
        accords: ['Haitian Vetiver', 'Florentine Iris', 'Clary Sage'],
      },
      {
        tier: 'BASE NOTES',
        index: '03',
        headline: 'White Musk & Cashmere',
        description: 'Effortless skin-close warmth with quiet woody depth.',
        accords: ['White Musk', 'Cashmere Wood', 'Dry Moss'],
      },
    ],
  },
  'oud-obsidian-extrait': {
    liquidColor: '#A85514',
    liquidAttenuation: '#5E2706',
    capStyle: 'obsidian',
    concentrationLabel: 'Extrait de Parfum',
    tagline: 'High-concentration saffron, brushed leather, and resinous aged oud.',
    notes: [
      {
        tier: 'TOP NOTES',
        index: '01',
        headline: 'Saffron & Black Pepper',
        description: 'Radiant spice opening with nocturnal warmth and crisp aromatics.',
        accords: ['Red Saffron', 'Black Pepper', 'Elemi Resin'],
      },
      {
        tier: 'HEART NOTES',
        index: '02',
        headline: 'Dark Leather & Rose',
        description: 'Velvet floral heart grounded by supple dark suede textures.',
        accords: ['Dark Leather', 'Damask Rose', 'Incense Smoke'],
      },
      {
        tier: 'BASE NOTES',
        index: '03',
        headline: 'Resinous Oud & Amber',
        description: 'Deep sculptural wood base built for 12+ hour longevity.',
        accords: ['Aged Oud', 'Labdanum Amber', 'Guaiac Wood'],
      },
    ],
  },
  'nordic-cedar-mist': {
    liquidColor: '#DCC488',
    liquidAttenuation: '#A58644',
    capStyle: 'champagne',
    concentrationLabel: 'Eau de Toilette',
    tagline: 'Cold juniper berry, mountain pine, and crisp pale cedarwood.',
    notes: [
      {
        tier: 'TOP NOTES',
        index: '01',
        headline: 'Juniper & Cold Bergamot',
        description: 'Fresh alpine citrus and crushed aromatic needles.',
        accords: ['Juniper Berry', 'Green Bergamot', 'Silver Mint'],
      },
      {
        tier: 'HEART NOTES',
        index: '02',
        headline: 'Pine & Soft Spice',
        description: 'Airy evergreen heart tempered with subtle nutmeg warmth.',
        accords: ['Nordic Pine', 'Cypress', 'White Nutmeg'],
      },
      {
        tier: 'BASE NOTES',
        index: '03',
        headline: 'White Cedar & Musk',
        description: 'Minimalist dry woody trail tailored for everyday wear.',
        accords: ['White Cedar', 'Mineral Musk', 'Ambergris'],
      },
    ],
  },
};

export function getPerfumeVisual(slug: string): PerfumeVisualConfig {
  return perfumeVisualBySlug[slug] ?? defaultPerfumeVisual;
}

