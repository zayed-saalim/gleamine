import {
  Category,
  Coupon,
  Order,
  Product,
  Review,
  SiteContent,
} from '../types';
import { ASSETS } from './assets';

export const BANGLADESH_DISTRICTS = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Cumilla',
  'Gazipur',
  'Narayanganj',
  "Cox's Bazar",
  'Bogura',
  'Jashore',
];

export const INITIAL_SITE_CONTENT: SiteContent = {
  announcementMessages: [
    'Complimentary Delivery on Orders Over ৳2,500',
    'New Arrival: Discover the Gleamine Radiance Collection',
    'Cash on Delivery Available Across Bangladesh',
  ],
  freeDeliveryThreshold: 2500,
  standardDeliveryFee: 120,
  heroEyebrow: 'THE GLEAMINE EXPERIENCE',
  heroHeadlineLine1: 'Beauty, Backed by',
  heroHeadlineItalic: 'Intelligence.',
  heroSubtitle:
    'Discover a new generation of skincare and cosmetics, thoughtfully formulated for radiant, healthy-looking skin.',
  brandStatement:
    'Every Gleamine formula balances considered cosmetic science with weightless, tactile comfort—created to complement your natural skin rather than mask it.',
  scienceHeadline: 'Where Science Meets Luxury.',
  scienceSubtitle:
    'Thoughtful formulations. Beautiful textures. Skincare designed around your daily ritual.',
  founderName: 'Saalim Zayed',
  founderRole: 'Founder of Gleamine',
  founderHeadline: 'The Vision Behind Gleamine.',
  founderVision:
    'To create an international beauty house rooted in clarity, restraint, and thoughtful formulation—making luxury skincare and modern cosmetics feel effortless and honest.',
  founderBio: [
    'Gleamine began with a quiet conviction: daily beauty rituals should feel calm, intentional, and grounded in ingredients chosen for a clear purpose.',
    'Rather than chasing fleeting trends or crowded routines, Saalim Zayed envisioned a cohesive edit of skincare and color essentials—each housed in minimalist packaging and designed to layer seamlessly together.',
    'From luminous serums to breathable velvet lip tints, Gleamine brings together understated editorial beauty and contemporary cosmetic craft for a discerning modern audience.',
  ],
  founderQuote:
    'True luxury is never loud. It lives in texture, honesty, and how calm you feel in your own skin.',
  seoTitle: 'Gleamine — Beauty, Backed by Science',
  seoDescription:
    'Discover Gleamine: modern luxury skincare and cosmetics thoughtfully formulated for radiant, healthy-looking skin.',
  contactEmail: 'care@gleamine.com',
  contactPhone: '+880 1700-000000',
  contactAddress: 'House 18, Road 11, Banani, Dhaka 1213, Bangladesh',
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-skincare',
    slug: 'skincare',
    name: 'Skincare',
    description: 'Essential daily rituals for calm, balanced skin.',
    image: ASSETS.editorialPortrait,
    imagePosition: '50% 18%',
    department: 'Skincare',
    filterKey: 'Skincare',
  },
  {
    id: 'cat-serums',
    slug: 'serums',
    name: 'Serums',
    description: 'Concentrated lightweight drops and essences.',
    image: ASSETS.serumProduct,
    imagePosition: '50% 50%',
    department: 'Skincare',
    filterKey: 'Serums',
  },
  {
    id: 'cat-moisturizers',
    slug: 'moisturizers',
    name: 'Moisturizers',
    description: 'Barrier-supporting creams and cooling gels.',
    image: ASSETS.creamProduct,
    imagePosition: '32% 55%',
    department: 'Skincare',
    filterKey: 'Moisturizers',
  },
  {
    id: 'cat-sunscreen',
    slug: 'sunscreen',
    name: 'Sunscreen',
    description: 'Weightless everyday finishes with a soft glow.',
    image: ASSETS.heroCampaign,
    imagePosition: '62% 22%',
    department: 'Skincare',
    filterKey: 'Sunscreen',
  },
  {
    id: 'cat-lip-care',
    slug: 'lip-care',
    name: 'Lip Care',
    description: 'Velvet tints and mirror-sheen nourishing oils.',
    image: ASSETS.cosmeticsProduct,
    imagePosition: '28% 55%',
    department: 'Cosmetics',
    filterKey: 'Lip Care',
  },
  {
    id: 'cat-makeup',
    slug: 'makeup',
    name: 'Makeup',
    description: 'Skin-first complexion and soft-focus color.',
    image: ASSETS.cosmeticsProduct,
    imagePosition: '70% 50%',
    department: 'Cosmetics',
    filterKey: 'Makeup',
  },
  {
    id: 'cat-cleansers',
    slug: 'cleansers',
    name: 'Face Cleansers',
    description: 'Gentle purifying gels and softening toners.',
    image: ASSETS.scienceTextures,
    imagePosition: '68% 65%',
    department: 'Skincare',
    filterKey: 'Face Cleansers',
  },
  {
    id: 'cat-collections',
    slug: 'collections',
    name: 'Beauty Collections',
    description: 'Curated morning and evening Gleamine edits.',
    image: ASSETS.scienceTextures,
    imagePosition: '45% 55%',
    department: 'All',
    filterKey: 'All',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-radiance-serum',
    slug: 'gleamine-radiance-serum',
    name: 'Gleamine Radiance Serum',
    department: 'Skincare',
    category: 'Serums',
    price: 1850,
    originalPrice: 2200,
    badge: 'Bestseller',
    size: '30 ml',
    stock: 42,
    shortDescription: 'Silky luminous serum formulated for hydrated, glassy radiance.',
    description:
      'A featherlight daily serum suspended in frosted violet-tinted glass. Designed to layer effortlessly beneath moisturizer or makeup, leaving skin feeling deeply hydrated, supple, and softly luminous without stickiness.',
    image: ASSETS.serumProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'photo-serum',
    accentHex: '#8064F5',
    skinTypes: ['Normal', 'Dry', 'Combination', 'Sensitive'],
    goals: ['Hydration', 'Radiance', 'Uneven Skin Tone'],
    benefits: [
      'Delivers lasting multi-layer hydration with a silky finish',
      'Helps support a brighter, more even-looking complexion',
      'Absorbs smoothly without pilling under sunscreen or foundation',
      'Fragrance-free and crafted for gentle everyday layering',
    ],
    keyIngredients: [
      { name: 'Niacinamide (5%)', role: 'Supports smoother tone and balanced skin clarity' },
      { name: 'Hyaluronic Acid', role: 'Draws moisture to help skin feel plump and supple' },
      { name: 'Panthenol (Vitamin B5)', role: 'Soothes and softens skin comfort throughout the day' },
    ],
    howToUse:
      'Apply 2–3 drops onto clean, slightly damp skin morning and evening. Press gently into face and neck before moisturizer.',
    faqs: [
      {
        q: 'Can I wear it under makeup?',
        a: 'Yes, its breathable aqueous finish dries down cleanly and acts as a hydrating canvas beneath primer or foundation.',
      },
      {
        q: 'Is it suitable for humid weather?',
        a: 'Yes. The non-greasy texture is specifically balanced for lightweight comfort in warm, humid climates.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-barrier-cream',
    slug: 'gleamine-barrier-cream',
    name: 'Gleamine Barrier Cream',
    department: 'Skincare',
    category: 'Moisturizers',
    price: 1650,
    badge: 'Bestseller',
    size: '50 ml',
    stock: 36,
    shortDescription: 'Cloud-soft comforting moisturizer for daily skin barrier support.',
    description:
      'A whipped yet deeply comforting cream formulated to cushion dry or sensitized skin. Leaves a calm satin veil that locks in moisture from morning through night.',
    image: ASSETS.creamProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'photo-cream',
    accentHex: '#EAE5FF',
    skinTypes: ['Normal', 'Dry', 'Sensitive', 'Combination'],
    goals: ['Hydration', 'Skin Barrier Support'],
    benefits: [
      'Cushions skin with breathable, non-heavy moisture',
      'Helps comfort feelings of dryness and tightness',
      'Creates a supple satin finish ideal under SPF',
      'Minimalist fragrance-free composition',
    ],
    keyIngredients: [
      { name: 'Ceramide Complex', role: 'Helps maintain the look and feel of a resilient moisture barrier' },
      { name: 'Squalane', role: 'Leaves skin feeling velvety and conditioned' },
      { name: 'Oat Extract', role: 'Gently calms skin comfort' },
    ],
    howToUse:
      'Smooth a pearl-sized amount evenly over face and neck as the final step of your evening ritual, or prior to sunscreen in the morning.',
    faqs: [
      {
        q: 'Will it feel heavy on combination skin?',
        a: 'Start with a thin layer across cheeks and dry areas; the whipped emulsion melts seamlessly without leaving a waxy residue.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-hydrating-cleanser',
    slug: 'gleamine-hydrating-cleanser',
    name: 'Gleamine Hydrating Cleanser',
    department: 'Skincare',
    category: 'Face Cleansers',
    price: 980,
    badge: null,
    size: '120 ml',
    stock: 54,
    shortDescription: 'pH-balanced silky gel cleanser that lifts impurities gently.',
    description:
      'A clear, low-foaming gel wash engineered to cleanse daily sunscreen and excess oil while respecting skin’s natural moisture balance—never tight, never stripped.',
    image: ASSETS.creamProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'studio-pump',
    accentHex: '#DCD6F7',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Hydration', 'Skin Barrier Support', 'Oil Control'],
    benefits: [
      'Gently removes daily buildup without stripping moisture',
      'Leaves skin soft, calm, and refreshed after rinsing',
      'Balanced everyday formula for morning and night use',
    ],
    keyIngredients: [
      { name: 'Glycerin', role: 'Maintains softness during cleansing' },
      { name: 'Green Tea Hydrosol', role: 'Refreshes and comforts skin' },
      { name: 'Mild Amino Surfactants', role: 'Cleanses effectively with a delicate cushion' },
    ],
    howToUse:
      'Massage 1–2 pumps onto damp skin in slow circular motions for 40 seconds, then rinse thoroughly with lukewarm water.',
    faqs: [
      {
        q: 'Does it remove light everyday makeup?',
        a: 'Yes, it lifts daily sunscreen and light base makeup cleanly. For waterproof lip tints, follow with a second gentle wash.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-vitamin-c-essence',
    slug: 'gleamine-vitamin-c-essence',
    name: 'Gleamine Vitamin C Essence',
    department: 'Skincare',
    category: 'Serums',
    price: 1950,
    originalPrice: 2350,
    badge: 'New',
    size: '30 ml',
    stock: 28,
    shortDescription: 'Lightweight brightening essence for fresh morning luminosity.',
    description:
      'A translucent silky essence crafted with a gentle, stabilized vitamin C derivative to refresh dull-looking skin and promote a vibrant, even appearance.',
    image: ASSETS.serumProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'studio-essence',
    accentHex: '#E9DFC9',
    skinTypes: ['Normal', 'Combination', 'Oily', 'Dry'],
    goals: ['Radiance', 'Uneven Skin Tone'],
    benefits: [
      'Refreshes the look of tired or dull skin',
      'Lightweight water-essence feel designed for morning rituals',
      'Layers smoothly beneath moisturizer and daily sunscreen',
    ],
    keyIngredients: [
      { name: 'Sodium Ascorbyl Phosphate', role: 'Gentle stabilized vitamin C derivative for radiance' },
      { name: 'Licorice Root Extract', role: 'Supports a more uniform, luminous skin appearance' },
      { name: 'Ferulic Blend', role: 'Helps keep the formula balanced and radiant' },
    ],
    howToUse:
      'Press 3–4 drops onto clean skin each morning before your moisturizer and broad-spectrum sunscreen.',
    faqs: [
      {
        q: 'Should I pair this with sunscreen?',
        a: 'Yes. We always recommend applying sunscreen as the final step of your morning skincare routine.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-dewy-sunscreen',
    slug: 'gleamine-dewy-sunscreen',
    name: 'Gleamine Dewy Sunscreen',
    department: 'Skincare',
    category: 'Sunscreen',
    price: 1350,
    badge: 'Bestseller',
    size: '50 ml',
    stock: 60,
    shortDescription: 'Invisible-finish fluid sunscreen with a soft satin glow.',
    description:
      'A silky everyday fluid formulated to melt cleanly across every skin tone with zero chalky cast. Leaves a fresh, softly dewy finish that sits gracefully beneath makeup.',
    image: ASSETS.creamProduct,
    secondaryImage: ASSETS.heroCampaign,
    artworkVariant: 'studio-tube',
    accentHex: '#E5ECF5',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Hydration', 'Radiance', 'Skin Barrier Support'],
    benefits: [
      'Blends seamlessly with no visible white cast',
      'Weightless fluid texture comfortable for warm climates',
      'Doubles gracefully as a smoothing morning base',
    ],
    keyIngredients: [
      { name: 'Centella Asiatica', role: 'Keeps skin feeling calm in sunlight' },
      { name: 'Rice Bran Water', role: 'Contributes to a soft, luminous finish' },
      { name: 'Hyaluronic Complex', role: 'Adds airy hydration throughout wear' },
    ],
    howToUse:
      'Apply generously across face, neck, and ears 15 minutes before sun exposure as the final step of your morning skincare routine.',
    faqs: [
      {
        q: 'Will it leave a white cast?',
        a: 'No. Its sheer translucent emulsion is designed to blend invisibly across diverse skin tones.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-overnight-mask',
    slug: 'gleamine-overnight-renewal-mask',
    name: 'Gleamine Overnight Renewal Mask',
    department: 'Skincare',
    category: 'Moisturizers',
    price: 1750,
    badge: 'New',
    size: '50 ml',
    stock: 24,
    shortDescription: 'Cocooning sleeping cream mask for rested morning radiance.',
    description:
      'A cooling, pillow-friendly overnight veil that envelopes skin in comforting moisture while you rest, so skin wakes feeling soft, smooth, and luminous.',
    image: ASSETS.creamProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'studio-jar',
    accentHex: '#C7B8FF',
    skinTypes: ['Normal', 'Dry', 'Sensitive'],
    goals: ['Hydration', 'Radiance', 'Skin Barrier Support'],
    benefits: [
      'Locks in evening serums with a breathable satin veil',
      'Pillow-friendly finish that settles cleanly within minutes',
      'Use nightly or 2–3 times weekly as a replenishing ritual',
    ],
    keyIngredients: [
      { name: 'Peptide Blend', role: 'Supports smoother, bouncier-feeling skin by morning' },
      { name: 'Shea Butter Esters', role: 'Softens dry patches with lightweight richness' },
      { name: 'Blue Agave Extract', role: 'Leaves skin feeling fresh and hydrated' },
    ],
    howToUse:
      'Apply an even layer as the last step of your evening routine, allowing five minutes to settle before sleep.',
    faqs: [
      {
        q: 'Do I rinse this off in the morning?',
        a: 'Simply cleanse gently as part of your regular morning routine to reveal soft, rested skin.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-velvet-lip-tint',
    slug: 'gleamine-velvet-lip-tint',
    name: 'Gleamine Velvet Lip Tint',
    department: 'Cosmetics',
    category: 'Lip Care',
    price: 890,
    badge: 'Bestseller',
    size: '5.5 ml',
    stock: 70,
    shortDescription: 'Soft-focus blurred matte pigment with cushiony comfort.',
    description:
      'An airy whipped lip stain inspired by silk ribbons. Delivers buildable blurred color that hugs lips comfortably with a soft velvet finish and effortless fade.',
    image: ASSETS.cosmeticsProduct,
    secondaryImage: ASSETS.editorialPortrait,
    artworkVariant: 'photo-cosmetics',
    accentHex: '#B66B7A',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Hydration'],
    shades: [
      { id: 'mauve-silk', name: 'Mauve Silk', hex: '#A56C7A', inStock: true, tintOverlay: 'rgba(165,108,122,0.14)' },
      { id: 'iris-petal', name: 'Iris Petal', hex: '#9A78B8', inStock: true, tintOverlay: 'rgba(154,120,184,0.16)' },
      { id: 'warm-chai', name: 'Warm Chai', hex: '#9B6558', inStock: true, tintOverlay: 'rgba(155,101,88,0.14)' },
      { id: 'velvet-fig', name: 'Velvet Fig', hex: '#7A3E52', inStock: true, tintOverlay: 'rgba(122,62,82,0.16)' },
      { id: 'rose-quartz', name: 'Rose Quartz', hex: '#C68C95', inStock: false, tintOverlay: 'rgba(198,140,149,0.14)' },
    ],
    benefits: [
      'Cushiony whipped texture blurs fine lip lines softly',
      'Buildable sheer-to-editorial pigment payoff',
      'Infused with conditioning jojoba esters for comfortable wear',
    ],
    keyIngredients: [
      { name: 'Jojoba Esters', role: 'Keeps matte color feeling supple and smooth' },
      { name: 'Rosehip Seed Oil', role: 'Adds lightweight conditioning comfort' },
    ],
    howToUse:
      'Tap a small dot onto the center of lips and blend outward with a fingertip for a diffused stain, or sweep directly with the applicator for fuller coverage.',
    faqs: [
      {
        q: 'Does it dry down tightly?',
        a: 'No. Its velvet-cream matrix maintains a softly flexible feel throughout wear.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-radiance-blush',
    slug: 'gleamine-radiance-blush',
    name: 'Gleamine Radiance Blush',
    department: 'Cosmetics',
    category: 'Makeup',
    price: 1150,
    badge: 'New',
    size: '4.5 g',
    stock: 44,
    shortDescription: 'Finely milled satin blush compact in editorial rose-iris hues.',
    description:
      'Pressed inside a minimalist ivory mirror compact, this silk-milled blush blends seamlessly into bare skin or foundation for a lit-from-within natural flush.',
    image: ASSETS.cosmeticsProduct,
    secondaryImage: ASSETS.editorialPortrait,
    artworkVariant: 'studio-blush',
    accentHex: '#C59AB8',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Radiance'],
    shades: [
      { id: 'lilac-mist', name: 'Lilac Mist', hex: '#C79EC4', inStock: true },
      { id: 'petal-flush', name: 'Petal Flush', hex: '#D89BA0', inStock: true },
      { id: 'terracotta-veil', name: 'Cashmere Peach', hex: '#D49A84', inStock: true },
      { id: 'plum-haze', name: 'Plum Haze', hex: '#9D6580', inStock: true },
    ],
    benefits: [
      'Seamless soft-satin pigment builds smoothly without patchiness',
      'Micro-milled powder settles lightly with zero heaviness',
      'Refillable-inspired compact with clean interior mirror',
    ],
    keyIngredients: [
      { name: 'Squalane-Coated Pigments', role: 'Helps color melt effortlessly onto skin' },
      { name: 'Silk Mica', role: 'Creates a soft natural dimension without glitter' },
    ],
    howToUse:
      'Sweep across the high points of cheeks using a fluffy brush and diffuse upward toward temples.',
    faqs: [
      {
        q: 'Can it be applied over bare moisturized skin?',
        a: 'Yes, the smooth formula adheres cleanly over bare skin, sunscreen, or liquid foundation.',
      },
    ],
    featured: true,
  },
  {
    id: 'prod-glow-foundation',
    slug: 'gleamine-glow-foundation',
    name: 'Gleamine Glow Foundation',
    department: 'Cosmetics',
    category: 'Makeup',
    price: 2250,
    badge: null,
    size: '30 ml',
    stock: 32,
    shortDescription: 'Breathable serum-infused complexion tint with natural satin sheen.',
    description:
      'A skin-like liquid foundation crafted for effortless second-skin coverage. Balances uneven tone softly while allowing real skin texture and luminosity to shine through.',
    image: ASSETS.serumProduct,
    secondaryImage: ASSETS.heroCampaign,
    artworkVariant: 'studio-foundation',
    accentHex: '#DCC0A8',
    skinTypes: ['Normal', 'Dry', 'Combination', 'Sensitive'],
    goals: ['Radiance', 'Uneven Skin Tone', 'Hydration'],
    shades: [
      { id: 'porcelain-01', name: '01 Porcelain Ivory', hex: '#EFE0D1', inStock: true },
      { id: 'sand-02', name: '02 Soft Sand', hex: '#DFC3A8', inStock: true },
      { id: 'honey-03', name: '03 Warm Honey', hex: '#CCA684', inStock: true },
      { id: 'amber-04', name: '04 Golden Amber', hex: '#B48863', inStock: true },
      { id: 'espresso-05', name: '05 Rich Chestnut', hex: '#865B3F', inStock: true },
    ],
    benefits: [
      'Light-to-medium buildable coverage with breathable wear',
      'Natural luminous finish that photographs effortlessly',
      'Enriched with hydrating humectants to resist settling',
    ],
    keyIngredients: [
      { name: 'Hyaluronic Micro-Spheres', role: 'Keeps skin looking fresh through extended wear' },
      { name: 'Chamomile Water', role: 'Enhances gentle application comfort' },
    ],
    howToUse:
      'Shake gently before use. Blend 1–2 pumps from the center of the face outward using fingers, sponge, or brush.',
    faqs: [
      {
        q: 'What kind of finish does it give?',
        a: 'A refined natural satin glow—never flat matte, never oily.',
      },
    ],
  },
  {
    id: 'prod-lip-oil',
    slug: 'gleamine-lip-oil',
    name: 'Gleamine Lip Oil',
    department: 'Cosmetics',
    category: 'Lip Care',
    price: 920,
    badge: 'New',
    size: '6 ml',
    stock: 64,
    shortDescription: 'Cushiony glass-shine lip oil with a hint of sheer lavender-rose.',
    description:
      'A non-sticky botanical lip oil wrapped in crystal-clear architectural glass. Delivers plush comfort and a refined translucent tint for everyday ease.',
    image: ASSETS.cosmeticsProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'studio-oil',
    accentHex: '#B68FA1',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Hydration', 'Radiance'],
    shades: [
      { id: 'sheer-iris', name: 'Sheer Iris', hex: '#C2A8D8', inStock: true },
      { id: 'rose-dew', name: 'Rose Dew', hex: '#C78A95', inStock: true },
      { id: 'clear-glass', name: 'Crystal Clear', hex: '#EAE5E8', inStock: true },
      { id: 'fig-gloss', name: 'Sheer Fig', hex: '#8F5B69', inStock: true },
    ],
    benefits: [
      'Mirror-like glossy sheen without heaviness or tack',
      'Softens and conditions dry lips effortlessly',
      'Beautiful worn solo or layered over Velvet Lip Tint',
    ],
    keyIngredients: [
      { name: 'Sweet Almond Oil', role: 'Adds lightweight cushion and silky shine' },
      { name: 'Vitamin E', role: 'Helps keep lips feeling soft and conditioned' },
    ],
    howToUse:
      'Glide across bare lips whenever softness and luminous shine are desired.',
    faqs: [
      {
        q: 'Is it sticky in windy weather?',
        a: 'No. Its balanced botanical oil matrix glides cleanly without heavy resin tack.',
      },
    ],
  },
  {
    id: 'prod-gentle-toner',
    slug: 'gleamine-gentle-toner',
    name: 'Gleamine Gentle Toner',
    department: 'Skincare',
    category: 'Face Cleansers',
    price: 1120,
    badge: null,
    size: '150 ml',
    stock: 38,
    shortDescription: 'Alcohol-free softening essence toner that preps skin calmly.',
    description:
      'A weightless translucent toner that sweeps away lingering traces after cleansing while drenching skin in balanced, refreshing hydration.',
    image: ASSETS.scienceTextures,
    secondaryImage: ASSETS.serumProduct,
    artworkVariant: 'studio-toner',
    accentHex: '#E0DBF5',
    skinTypes: ['Normal', 'Dry', 'Oily', 'Combination', 'Sensitive'],
    goals: ['Hydration', 'Oil Control', 'Skin Barrier Support'],
    benefits: [
      'Refreshes and preps skin immediately after cleansing',
      'Alcohol-free and balanced for gentle twice-daily use',
      'Helps following serums glide on more smoothly',
    ],
    keyIngredients: [
      { name: 'Chamomile Hydrosol', role: 'Soothes skin comfort upon contact' },
      { name: 'Betaine', role: 'Balances airy hydration across skin' },
    ],
    howToUse:
      'Pour a few drops into palms and press gently into clean skin, or sweep with a soft cotton pad.',
    faqs: [
      {
        q: 'Can sensitive skin use it daily?',
        a: 'Yes, it is formulated without drying alcohols or added fragrance.',
      },
    ],
  },
  {
    id: 'prod-moisture-gel',
    slug: 'gleamine-moisture-gel',
    name: 'Gleamine Moisture Gel',
    department: 'Skincare',
    category: 'Moisturizers',
    price: 1420,
    badge: null,
    size: '50 ml',
    stock: 46,
    shortDescription: 'Cooling oil-free water gel for fresh balanced hydration.',
    description:
      'An ultra-translucent water-gel moisturizer designed especially for oily and combination skin seeking crisp hydration without shine or weight.',
    image: ASSETS.creamProduct,
    secondaryImage: ASSETS.scienceTextures,
    artworkVariant: 'studio-gel',
    accentHex: '#D8E3F2',
    skinTypes: ['Oily', 'Combination', 'Normal', 'Sensitive'],
    goals: ['Hydration', 'Oil Control', 'Skin Barrier Support'],
    benefits: [
      'Breaks into cooling micro-droplets on contact',
      'Balances hydration with a clean, shine-controlled finish',
      'Pairs effortlessly with active serums and daily SPF',
    ],
    keyIngredients: [
      { name: 'Aloe Leaf Juice', role: 'Provides immediate cooling comfort' },
      { name: 'Niacinamide (2%)', role: 'Helps maintain balanced skin clarity' },
    ],
    howToUse:
      'Smooth over clean skin morning and evening after serums. Ideal on warm days when creams feel too rich.',
    faqs: [
      {
        q: 'Is it oil-free?',
        a: 'Yes, it is crafted as a lightweight water-gel moisturizer for fresh, balanced comfort.',
      },
    ],
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cpn-1',
    code: 'GLEAMINE10',
    type: 'percent',
    value: 10,
    minOrder: 1500,
    active: true,
    label: '10% off orders over ৳1,500',
  },
  {
    id: 'cpn-2',
    code: 'WELCOME250',
    type: 'fixed',
    value: 250,
    minOrder: 2000,
    active: true,
    label: '৳250 off orders over ৳2,000',
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Nadia Rahman',
    location: 'Dhaka',
    productName: 'Gleamine Radiance Serum',
    rating: 5,
    text: 'The texture feels completely weightless in humid weather and leaves my skin with the calmest morning glow beneath sunscreen.',
    sampleLabel: 'Sample Prototype Review',
  },
  {
    id: 'rev-2',
    customerName: 'Farhana Karim',
    location: 'Chattogram',
    productName: 'Gleamine Velvet Lip Tint',
    rating: 5,
    text: 'Iris Petal and Mauve Silk are unlike anything else in my bag—softly blurred, genuinely comfortable, and beautifully packaged.',
    sampleLabel: 'Sample Prototype Review',
  },
  {
    id: 'rev-3',
    customerName: 'Tania Chowdhury',
    location: 'Sylhet',
    productName: 'Gleamine Barrier Cream',
    rating: 5,
    text: 'Finally a minimalist cream that comforts dry cheeks without feeling heavy or overly fragrant. It sits seamlessly at night.',
    sampleLabel: 'Sample Prototype Review',
  },
  {
    id: 'rev-4',
    customerName: 'Maliha Hasan',
    location: 'Dhaka',
    productName: 'Gleamine Dewy Sunscreen',
    rating: 5,
    text: 'Blends invisibly within seconds with zero cast and gives just the right soft satin finish under light foundation.',
    sampleLabel: 'Sample Prototype Review',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-seed-101',
    reference: 'GLM-2026-1042',
    createdAt: '2026-12-25T10:20:00.000Z',
    customer: {
      fullName: 'Anika Hossain',
      phone: '01711-234567',
      email: 'anika.example@gleamine.com',
      address: 'Road 27, Dhanmondi, House 41, Flat 4B',
      district: 'Dhaka',
      notes: 'Call before delivery please.',
    },
    items: [
      {
        key: 'prod-radiance-serum::default',
        productId: 'prod-radiance-serum',
        name: 'Gleamine Radiance Serum',
        slug: 'gleamine-radiance-serum',
        image: ASSETS.serumProduct,
        artworkVariant: 'photo-serum',
        price: 1850,
        size: '30 ml',
        quantity: 1,
      },
      {
        key: 'prod-velvet-lip-tint::mauve-silk',
        productId: 'prod-velvet-lip-tint',
        name: 'Gleamine Velvet Lip Tint',
        slug: 'gleamine-velvet-lip-tint',
        image: ASSETS.cosmeticsProduct,
        artworkVariant: 'photo-cosmetics',
        price: 890,
        size: '5.5 ml',
        shadeId: 'mauve-silk',
        shadeName: 'Mauve Silk',
        shadeHex: '#A56C7A',
        quantity: 1,
      },
    ],
    subtotal: 2740,
    discount: 0,
    deliveryCharge: 0,
    total: 2740,
    paymentMethod: 'Cash on Delivery',
    status: 'Processing',
  },
  {
    id: 'ord-seed-102',
    reference: 'GLM-2026-1039',
    createdAt: '2026-12-23T14:45:00.000Z',
    customer: {
      fullName: 'Sadia Islam',
      phone: '01819-876543',
      address: 'Nasirabad Housing Society, Block B',
      district: 'Chattogram',
    },
    items: [
      {
        key: 'prod-barrier-cream::default',
        productId: 'prod-barrier-cream',
        name: 'Gleamine Barrier Cream',
        slug: 'gleamine-barrier-cream',
        image: ASSETS.creamProduct,
        artworkVariant: 'photo-cream',
        price: 1650,
        size: '50 ml',
        quantity: 1,
      },
    ],
    subtotal: 1650,
    discount: 0,
    deliveryCharge: 120,
    total: 1770,
    paymentMethod: 'Cash on Delivery',
    status: 'Delivered',
  },
];

export const POLICY_PAGES = {
  delivery: {
    title: 'Delivery Policy',
    subtitle: 'Carefully packed and delivered across Bangladesh.',
    sections: [
      {
        heading: 'Complimentary Delivery Threshold',
        body: 'Orders totaling ৳2,500 or above qualify automatically for complimentary delivery across Bangladesh. Standard delivery for orders below ৳2,500 is ৳120.',
      },
      {
        heading: 'Estimated Timeframes',
        body: 'Inside Dhaka metropolitan areas, demo orders are dispatched within 1–2 business days. Nationwide district deliveries typically arrive within 3–5 business days.',
      },
      {
        heading: 'Cash on Delivery',
        body: 'At launch in this prototype storefront, Cash on Delivery (COD) is available nationwide so you can inspect your parcel securely upon arrival.',
      },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    subtitle: 'Straightforward care for unopened and damaged orders.',
    sections: [
      {
        heading: 'Eligibility',
        body: 'For hygiene and product integrity, unopened and sealed items in original packaging may be requested for return within 7 days of delivery.',
      },
      {
        heading: 'Damaged Arrivals',
        body: 'If your order arrives damaged or incorrect, please reach out to care@gleamine.com with your order reference within 48 hours and we will arrange a prompt replacement.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Respecting your personal details with transparency.',
    sections: [
      {
        heading: 'Prototype Notice',
        body: 'This interactive Gleamine storefront operates purely in your browser using local storage. No payment card numbers or personal data are transmitted to an external production server.',
      },
      {
        heading: 'Information Use',
        body: 'Details submitted during demo checkout (name, phone number, district, and address) are stored solely within your local browser session to power order confirmation and the admin prototype.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Guidelines for using the Gleamine online storefront.',
    sections: [
      {
        heading: 'Cosmetic Product Guidance',
        body: 'Product descriptions and the Beauty Ritual Finder offer cosmetic pairing suggestions only and do not constitute medical or dermatological advice.',
      },
      {
        heading: 'Prototype Pricing & Availability',
        body: 'All product prices (shown in Bangladeshi Taka), sample reviews, and inventory quantities are demonstration records managed locally in this prototype.',
      },
    ],
  },
  journal: {
    title: 'The Brand Journal',
    subtitle: 'Quiet notes on formulation, ritual, and visual calm.',
    sections: [
      {
        heading: '01. The Art of Fewer, Better Layers',
        body: 'Rather than overwhelming skin with ten competing actives, our editorial philosophy centers on three consistent gestures: gentle cleansing, targeted hydration, and thoughtful daily protection.',
      },
      {
        heading: '02. Texture as Emotional Design',
        body: 'A serum should vanish smoothly before morning light. A lip tint should blur softly without rigidity. At Gleamine, how a formula feels on the fingertips matters as much as its minimalist glass silhouette.',
      },
      {
        heading: '03. Designing for Warm, Humid Climates',
        body: 'Every texture in the debut Gleamine collection prioritizes breathable hydration—water-gels, silky aqueous serums, and non-chalky fluids that layer comfortably through every season.',
      },
    ],
  },
};

export const formatBDT = (amount: number): string => {
  return `৳${Math.round(amount).toLocaleString('en-US')}`;
};
