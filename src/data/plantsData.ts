export interface PlantProduct {
  id: string;
  name: string;
  category: 'Fruits' | 'Vegetables' | 'Flowers' | 'Medicinal' | 'Seeds';
  price: number;
  originalPrice: number;
  unit: string;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  description: string;
  howToPlant: string;
  precautions: string;
  sunlight: string;
  water: string;
  season: string;
  tag?: string;
}

// Keyword → specific plant image mapping (PLANTS ONLY — no humans, no food shots)
const KEYWORD_IMAGE_MAP: [string, string][] = [
  // ── FRUIT PLANTS (showing the tree/sapling/plant, not the fruit) ──────────
  ['mango',        'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['banana',       'https://images.pexels.com/photos/5231137/pexels-photo-5231137.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['apple',        'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['orange',       'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['kinnow',       'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mosambi',      'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lemon',        'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['guava',        'https://images.pexels.com/photos/4505159/pexels-photo-4505159.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['papaya',       'https://images.pexels.com/photos/3952051/pexels-photo-3952051.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['strawberry',   'https://images.pexels.com/photos/4750258/pexels-photo-4750258.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pomegranate',  'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['watermelon',   'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['grape',        'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['jackfruit',    'https://images.pexels.com/photos/4505159/pexels-photo-4505159.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lychee',       'https://images.pexels.com/photos/3952051/pexels-photo-3952051.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['custard apple','https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sitaphal',     'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pineapple',    'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sapota',       'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['chiku',        'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['peach',        'https://images.pexels.com/photos/4505159/pexels-photo-4505159.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['plum',         'https://images.pexels.com/photos/4750258/pexels-photo-4750258.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['coconut',      'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['star fruit',   'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['dragon fruit', 'https://images.pexels.com/photos/3952051/pexels-photo-3952051.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pitahaya',     'https://images.pexels.com/photos/3952051/pexels-photo-3952051.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mulberry',     'https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['fig',          'https://images.pexels.com/photos/4505159/pexels-photo-4505159.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['date',         'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=500'],

  // ── VEGETABLE PLANTS ─────────────────────────────────────────────────────
  ['tomato',       'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['chili',        'https://images.pexels.com/photos/1460014/pexels-photo-1460014.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['chilli',       'https://images.pexels.com/photos/1460014/pexels-photo-1460014.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['capsicum',     'https://images.pexels.com/photos/4041380/pexels-photo-4041380.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['brinjal',      'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['okra',         'https://images.pexels.com/photos/5022873/pexels-photo-5022873.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cucumber',     'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bitter gourd', 'https://images.pexels.com/photos/3999946/pexels-photo-3999946.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bottle gourd', 'https://images.pexels.com/photos/3999946/pexels-photo-3999946.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pumpkin',      'https://images.pexels.com/photos/1090577/pexels-photo-1090577.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['spinach',      'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['palak',        'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cabbage',      'https://images.pexels.com/photos/1407305/pexels-photo-1407305.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cauliflower',  'https://images.pexels.com/photos/1460014/pexels-photo-1460014.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['carrot',       'https://images.pexels.com/photos/5022873/pexels-photo-5022873.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['radish',       'https://images.pexels.com/photos/4041380/pexels-photo-4041380.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['onion',        'https://images.pexels.com/photos/3999946/pexels-photo-3999946.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['garlic',       'https://images.pexels.com/photos/1090577/pexels-photo-1090577.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['potato',       'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['peas',         'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bean',         'https://images.pexels.com/photos/1460014/pexels-photo-1460014.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['methi',        'https://images.pexels.com/photos/5022873/pexels-photo-5022873.jpeg?auto=compress&cs=tinysrgb&w=500'],

  // ── FLOWER PLANTS ────────────────────────────────────────────────────────
  ['rose',         'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['marigold',     'https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['jasmine',      'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sunflower',    'https://images.pexels.com/photos/1037992/pexels-photo-1037992.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['chrysanthemum','https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['zinnia',       'https://images.pexels.com/photos/1021143/pexels-photo-1021143.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['dahlia',       'https://images.pexels.com/photos/67636/rose-blue-flower-rose-blooms-67636.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['hibiscus',     'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lotus',        'https://images.pexels.com/photos/1028930/pexels-photo-1028930.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['orchid',       'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['tulip',        'https://images.pexels.com/photos/1021143/pexels-photo-1021143.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lily',         'https://images.pexels.com/photos/1021143/pexels-photo-1021143.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lavender',     'https://images.pexels.com/photos/1028930/pexels-photo-1028930.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bougainvillea','https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['petunia',      'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pansy',        'https://images.pexels.com/photos/1021143/pexels-photo-1021143.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['crossandra',   'https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['anthurium',    'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bird of paradise','https://images.pexels.com/photos/1028930/pexels-photo-1028930.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['gerbera',      'https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],

  // ── MEDICINAL PLANTS ─────────────────────────────────────────────────────
  ['aloe',         'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['tulsi',        'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['basil',        'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['neem',         'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['curry leaf',   'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['amla',         'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['moringa',      'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['ashwagandha',  'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['shatavari',    'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['brahmi',       'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['giloy',        'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mint',         'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['spearmint',    'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['pudina',       'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['lemongrass',   'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['citronella',   'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['ginger',       'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['turmeric',     'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['galangal',     'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cardamom',     'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['rosemary',     'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['chamomile',    'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['stevia',       'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['kalanchoe',    'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['ashoka',       'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bael',         'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['peepal',       'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mulethi',      'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['yarrow',       'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['echinacea',    'https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['valerian',     'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['elderberry',   'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['gotu kola',    'https://images.pexels.com/photos/906150/pexels-photo-906150.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['milk thistle', 'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['passionflower','https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['fenugreek',    'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bhringraj',    'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['tejpata',      'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['bay leaf',     'https://images.pexels.com/photos/2087793/pexels-photo-2087793.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['triphala',     'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sarpagandha',  'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg?auto=compress&cs=tinysrgb&w=500'],

  // ── SEEDS ────────────────────────────────────────────────────────────────
  ['rice',         'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['wheat',        'https://images.pexels.com/photos/1382102/pexels-photo-1382102.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['corn',         'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['soybean',      'https://images.pexels.com/photos/3873188/pexels-photo-3873188.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mustard',      'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cotton',       'https://images.pexels.com/photos/1382102/pexels-photo-1382102.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['groundnut',    'https://images.pexels.com/photos/3873188/pexels-photo-3873188.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sesame',       'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['linseed',      'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['flaxseed',     'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['cumin',        'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['coriander',    'https://images.pexels.com/photos/3873188/pexels-photo-3873188.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['fennel',       'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['mushroom',     'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['microgreen',   'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['herb',         'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['wildflower',   'https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['garden kit',   'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['balcony',      'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['rooftop',      'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['sprouting',    'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['berry',        'https://images.pexels.com/photos/3873188/pexels-photo-3873188.jpeg?auto=compress&cs=tinysrgb&w=500'],
  ['climber',      'https://images.pexels.com/photos/1382102/pexels-photo-1382102.jpeg?auto=compress&cs=tinysrgb&w=500'],
];

// Category fallback images (plant-only, no humans)
const CATEGORY_FALLBACK: Record<string, string> = {
  Fruits:     'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=500',
  Vegetables: 'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=500',
  Flowers:    'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=500',
  Medicinal:  'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=500',
  Seeds:      'https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=500',
};

function getPlantImage(name: string, category: string): string {
  const lower = name.toLowerCase();
  for (const [keyword, url] of KEYWORD_IMAGE_MAP) {
    if (lower.includes(keyword)) return url;
  }
  return CATEGORY_FALLBACK[category] ?? CATEGORY_FALLBACK['Fruits'];
}

const TAGS = ['Best Seller', 'New Arrival', 'Sale', 'Organic', 'Premium', 'Limited', undefined, undefined, undefined, undefined];

let globalIdx = 1;

function makePlant(
  name: string,
  category: PlantProduct['category'],
  basePrice: number,
  unitLabel: string,
  plantingText: string,
  precautionText: string,
  sunlight: string,
  water: string,
  season: string,
): PlantProduct {
  const price = basePrice + Math.floor(Math.random() * basePrice * 1.5);
  const originalPrice = Math.floor(price * (1.1 + Math.random() * 0.4));
  return {
    id: `plant-${globalIdx++}-${name.toLowerCase().replace(/\s+/g, '-')}`,
    name,
    category,
    price,
    originalPrice,
    unit: unitLabel,
    rating: parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
    reviews: 10 + Math.floor(Math.random() * 990),
    stock: 10 + Math.floor(Math.random() * 500),
    image: getPlantImage(name, category),
    description: `Premium quality ${name} plant. Ideal for home gardens and commercial farming.`,
    howToPlant: plantingText,
    precautions: precautionText,
    sunlight,
    water,
    season,
    tag: TAGS[Math.floor(Math.random() * TAGS.length)],
  };
}

const FRUIT_PLANTING = '1. Select a sunny, well-drained spot.\n2. Dig a hole 2× the root ball size.\n3. Mix compost into soil.\n4. Plant at root collar level and water deeply.\n5. Mulch around the base to retain moisture.';
const FRUIT_PRECAUTIONS = '• Avoid waterlogging — ensure good drainage.\n• No chemical fertilizers for the first 3 months.\n• Protect young saplings from frost.\n• Use neem oil spray to prevent pests.';

const VEG_PLANTING = '1. Prepare raised beds with compost-rich soil.\n2. Sow seeds 1–2 cm deep with 15 cm spacing.\n3. Water gently after sowing.\n4. Thin seedlings once they reach 5 cm.\n5. Side-dress with vermicompost at 3 weeks.';
const VEG_PRECAUTIONS = '• Avoid overhead watering to prevent fungal disease.\n• Rotate crops each season.\n• Remove infected plants immediately.\n• Use row covers to protect from insects.';

const FLOWER_PLANTING = '1. Use well-drained potting mix with perlite.\n2. Plant in pots with drainage holes.\n3. Space 20 cm apart for airflow.\n4. Deadhead spent blooms to promote flowering.\n5. Feed balanced fertilizer monthly.';
const FLOWER_PRECAUTIONS = '• Avoid strong afternoon sun for delicate flowers.\n• Prune regularly to maintain shape.\n• Check for aphids and spider mites weekly.\n• Do not over-fertilize with nitrogen.';

const MED_PLANTING = '1. Prefer loamy, well-drained soil.\n2. Start with well-rooted cuttings or seedlings.\n3. Avoid deep planting — keep root collar at soil level.\n4. Transplant in the evening to reduce shock.\n5. Trim tips to encourage bushy growth.';
const MED_PRECAUTIONS = '• Do not consume without medical advice.\n• Avoid chemical pesticides — use organic alternatives.\n• Keep away from children in raw form.\n• Rotate harvesting points to allow recovery.';

const SEED_PLANTING = '1. Store seeds in a cool, dry place before sowing.\n2. Soak seeds in water 8–12 hours before planting.\n3. Sow in seed trays with compost-based mix.\n4. Maintain soil temperature 20–25°C for germination.\n5. Harden seedlings 1 week before transplanting.';
const SEED_PRECAUTIONS = '• Check germination rate before bulk sowing.\n• Do not eat treated/chemically coated seeds.\n• Protect from rodents during storage.\n• Label seed packets with the sowing date.';

// ── 80 FRUIT PLANTS ──────────────────────────────────────────────────────
const fruitPlants: PlantProduct[] = [
  'Alphonso Mango Sapling','Kesar Mango Sapling','Dasehri Mango Sapling','Banganapalli Mango Plant',
  'Ratna Mango Sapling','Langra Mango Tree','Neelam Mango Sapling','Mallika Mango Plant',
  'Cavendish Banana Plant','Red Banana Sapling','Poovan Banana Plant','Robusta Banana Sapling',
  'Grand Naine Banana','Dwarf Cavendish Banana','Nendran Banana Plant','Rasthali Banana Sapling',
  'Fuji Apple Tree Sapling','Gala Apple Sapling','Granny Smith Apple Plant','Red Delicious Apple Sapling',
  'Royal Gala Apple Tree','Anna Apple Plant','Kinnow Orange Sapling','Blood Orange Tree',
  'Mosambi Sweet Lime Sapling','Nagpur Orange Plant','Kinnow Mandarin Tree','Sathgudi Orange Sapling',
  'Allahabad Guava Sapling','Apple Guava Plant','Pink Guava Sapling','Lalit Guava Plant',
  'Seedless Guava Tree','Thai Guava Sapling','VNR Bihi Guava Plant','Lucknow-49 Guava',
  'Papaya Red Lady Sapling','Papaya Solo Plant','Kapoho Papaya Sapling','Tainung Papaya',
  'Strawberry Festival Plant','Chandler Strawberry','Seascape Strawberry Sapling','Winter Dawn Strawberry',
  'Bhagwa Pomegranate Sapling','Ruby Pomegranate Plant','Ganesh Pomegranate Sapling','Dholka Pomegranate',
  'Watermelon Kiran Sapling','Sugar Baby Watermelon Plant','Arka Manik Watermelon','Kiran Watermelon',
  'Thompson Seedless Grapes','Flame Seedless Grapes Plant','Black Grapes Sapling','Muscat Grapes Plant',
  'Jackfruit Thailand Sapling','Ceylon Jackfruit Plant','Singapore Jackfruit Sapling','Hazara Jackfruit',
  'Shahi Lychee Sapling','Bombai Lychee Plant','Purbi Lychee Sapling','China Lychee Plant',
  'Balanagar Custard Apple','Purandhar Sitaphal Sapling','Red Sitaphal Plant','Atemoya Custard Apple',
  'Queen Pineapple Sapling','MD-2 Gold Pineapple Plant','Kew Pineapple Sapling','Smooth Cayenne Pineapple',
  'Peach Sharbati Sapling','Flordasun Peach Plant','Early Grande Peach','Redhaven Peach Sapling',
  'Coconut West Coast Tall','East Coast Tall Coconut','Dwarf Orange Coconut','Chowghat Green Coconut',
  'Red Dragon Fruit Sapling','White Dragon Fruit Plant','Yellow Dragon Fruit','Pitahaya Dragon Plant',
  'Star Fruit Sweet Sapling','Averrhoa Carambola Plant','Star Fruit Green Tree','Large Star Fruit Plant',
  'Fig Brown Turkey Sapling','Black Mission Fig Plant','Kadota Fig Sapling','Desert King Fig',
  'Date Medjool Palm Sapling','Date Barhi Plant','Khadrawy Date Palm','Deglet Noor Date',
].map(name => makePlant(name, 'Fruits', 199, 'sapling', FRUIT_PLANTING, FRUIT_PRECAUTIONS, 'Full Sun (6–8 hrs)', 'Twice weekly deep watering', 'Year-round'));

// ── 80 VEGETABLE PLANTS ──────────────────────────────────────────────────
const vegPlants: PlantProduct[] = [
  'Tomato Hybrid F1 Plant','Cherry Tomato Sapling','Roma Tomato Plant','Beefsteak Tomato Sapling',
  'Pusa Ruby Tomato Plant','Arka Rakshak Tomato','Chili Jwala Plant','Cayenne Chili Sapling',
  'Bhut Jolokia Chili Plant','Byadgi Chili Sapling','Karimnagar Chili Plant','Guntur Chili Sapling',
  'Capsicum Red Plant','Capsicum Yellow Sapling','Capsicum Green Plant','Purple Capsicum Sapling',
  'Brinjal Pusa Purple Long','Round Brinjal Sapling','Green Brinjal Plant','White Brinjal Sapling',
  'Annamalai Brinjal Plant','Hybrid Brinjal Sapling','Okra Arka Anamika Plant','Hybrid Okra Sapling',
  'Long Green Okra Plant','Red Okra Sapling','Parbhani Kranti Okra','Arka Abhay Okra',
  'Cucumber Poinsett Plant','Long Cucumber Sapling','Japanese Cucumber Plant','Desi Cucumber Sapling',
  'Bitter Gourd Arka Plant','White Bitter Gourd Sapling','Long Bitter Gourd Plant','Mini Bitter Gourd',
  'Bottle Gourd Long Plant','Round Bottle Gourd Sapling','Pusa Naveen Bottle Gourd','Nazaria Gourd Plant',
  'Pumpkin Orange Plant','Green Pumpkin Sapling','Baby Pumpkin Plant','White Pumpkin Sapling',
  'Spinach Palak Plant','Bathua Palak Sapling','New Zealand Spinach Plant','Red Leaf Spinach',
  'Cabbage Golden Acres Plant','Drumhead Cabbage Sapling','Red Cabbage Plant','Green Cabbage Sapling',
  'Cauliflower Pusa Snowball','Hybrid Cauliflower Plant','Purple Cauliflower Sapling','Orange Cauliflower',
  'Carrot Pusa Kesar Plant','Nantes Carrot Sapling','Chantenay Carrot Plant','Imperator Carrot',
  'Radish Pusa Mridula Plant','White Radish Sapling','Red Radish Plant','Daikon Japanese Radish',
  'Onion Pusa Red Plant','White Onion Sapling','Bangalore Rose Onion','Bellary Red Onion Plant',
  'Garlic Yamuna Safed Plant','Deshi Garlic Sapling','Purple Stripe Garlic','Creole Garlic Plant',
  'Potato Kufri Jyoti Plant','Kufri Badshah Potato','Atlantic Potato Sapling','Lady Rosetta Potato',
  'Peas Arkel Plant','Bonneville Peas Sapling','Green Arrow Peas Plant','Snow Peas Sapling',
  'Beans Faseolus Plant','Dwarf Bean Sapling','Runner Bean Plant','Broad Bean Sapling',
  'Methi Kasuri Plant','Methi Local Sapling','Perennial Methi Plant','Methi Hybrid Sapling',
].map(name => makePlant(name, 'Vegetables', 49, 'pack', VEG_PLANTING, VEG_PRECAUTIONS, 'Partial to Full Sun', 'Daily light watering', 'Rabi / Kharif'));

// ── 80 FLOWER PLANTS ─────────────────────────────────────────────────────
const flowerPlants: PlantProduct[] = [
  'Rose Red Hybrid Tea Plant','Rose Pink Garden Plant','Rose Yellow Floribunda','Climbing Rose Plant',
  'Rose Mr. Lincoln Red','Queen Elizabeth Rose Plant','Double Delight Rose','Peace Rose Sapling',
  'Marigold African Plant','Marigold French Plant','Marigold Dwarf Yellow Plant','Marigold Crackerjack',
  'Jasmine Mogra Plant','Jasmine Sambac Plant','Jasmine Arabian Plant','Royal Jasmine Sapling',
  'Sunflower Mammoth Plant','Sunflower Dwarf Plant','Sunflower Lemon Queen','Sunflower Moulin Rouge',
  'Chrysanthemum Yellow Plant','Chrysanthemum White Plant','Chrysanthemum Ball','Korean Chrysanthemum',
  'Zinnia Giant Mix Plant','Zinnia Dahlia Flowered Plant','Zinnia Profusion Pink','Zinnia State Fair',
  'Dahlia Cactus Plant','Dahlia Pompon Plant','Dahlia Decorative Sapling','Dahlia Collarette',
  'Hibiscus Red Single Plant','Hibiscus Double Pink Plant','Hibiscus Yellow Plant','White Hibiscus Plant',
  'Lotus White Plant','Pink Lotus Plant','Sacred Lotus Pink Plant','Blue Lotus Sapling',
  'Orchid Dendrobium Plant','Orchid Phalaenopsis Plant','Orchid Cattleya Sapling','Lady Slipper Orchid',
  'Tulip Red Impression Plant','Tulip Pink Diamond Plant','Tulip Queen Night','Tulip White Triumphator',
  'Lily Asiatic Plant','Lily Oriental Plant','Lily Stargazer Sapling','Lily Casa Blanca Plant',
  'Lavender Hidcote Plant','Lavender Munstead Plant','Spanish Lavender Plant','French Lavender Sapling',
  'Bougainvillea Red Plant','Bougainvillea Pink Plant','Bougainvillea Orange Plant','Bougainvillea White',
  'Petunia Trailing Plant','Petunia Grandiflora Plant','Petunia Wave Purple','Petunia Double Mix',
  'Pansy Delta Mix Plant','Pansy Majestic Giant Plant','Pansy Cool Wave Blue','Pansy Swiss Giant',
  'Crossandra Firecracker Plant','Crossandra Orange Marmalade','Crossandra Yellow Plant','Crossandra Tropic',
  'Anthurium Red Plant','Anthurium Pink Plant','Anthurium White Plant','Anthurium Purple Sapling',
  'Bird of Paradise Orange Plant','Giant Bird of Paradise Plant','White Bird of Paradise','Dwarf Bird of Paradise',
  'Gerbera Red Plant','Gerbera Orange Plant','Gerbera Pink Plant','Gerbera Yellow Plant',
].map(name => makePlant(name, 'Flowers', 79, 'plant', FLOWER_PLANTING, FLOWER_PRECAUTIONS, 'Morning Sun (4–6 hrs)', 'Alternate day watering', 'Spring / Winter'));

// ── 80 MEDICINAL PLANTS ──────────────────────────────────────────────────
const medPlants: PlantProduct[] = [
  'Aloe Vera Barbadensis Plant','Aloe Ferox Plant','Aloe Vera Chinensis Plant','Tiger Aloe Plant',
  'Aloe Vera Gel Plant','Aloe Vera Large Plant','Aloe Vera Potted','Soap Aloe Plant',
  'Tulsi Rama Plant','Tulsi Krishna Plant','Tulsi Vana Plant','Thai Basil Plant',
  'Purple Basil Plant','Lemon Basil Plant','Kapoor Basil Plant','Dwarf Basil Plant',
  'Neem Azadirachta Plant','Curry Leaf Plant','Amla Indian Gooseberry Plant','Moringa Drumstick Plant',
  'Ashwagandha Withania Plant','Shatavari Asparagus Plant','Brahmi Bacopa Plant','Giloy Guduchi Plant',
  'Mint Peppermint Plant','Spearmint Plant','Apple Mint Plant','Chocolate Mint Plant',
  'Lemongrass East Indian Plant','Lemongrass West Indian Plant','Citronella Grass Plant','Palmarosa Plant',
  'Ginger Zingiber Plant','Turmeric Curcuma Plant','Galangal Thai Ginger Plant','Cardamom Plant',
  'Rosemary Upright Plant','Rosemary Trailing Plant','Rosemary Golden Plant','Chamomile German Plant',
  'Chamomile Roman Plant','Lavender Medicinal Plant','Stevia Sweet Leaf Plant','Stevia Bertoni Plant',
  'Kalanchoe Bryophyllum Plant','Kalanchoe Blossfeldiana Plant','Kalanchoe Pinnata Plant','Kalanchoe Tomentosa',
  'Ashoka Tree Sapling','Bael Bilva Plant','Harshringar Parijat Plant','Peepal Sacred Fig Sapling',
  'Mulethi Licorice Plant','Shatavari Climber Plant','Safed Musli Plant','Pudina Mentha Plant',
  'Adulsa Malabar Nut Plant','Night Jasmine Plant','Yarrow Achillea Plant','Echinacea Purple Plant',
  'Valerian Root Plant','Elderberry Sambucus Plant','Gotu Kola Centella Plant','Milk Thistle Plant',
  'Passionflower Passiflora Plant','Fenugreek Methi Plant','Bhringraj Eclipta Plant','Tejpata Bay Leaf',
  'Triphala Amla Plant','Ashwagandha Premium Plant','Sarpagandha Rauwolfia Plant','Punarnava Boerhavia',
  'Nagarmotha Cyperus Plant','Vidari Kand Plant','Bala Sida Cordifolia Plant','Organic Shatavari Plant',
].map(name => makePlant(name, 'Medicinal', 89, 'plant', MED_PLANTING, MED_PRECAUTIONS, 'Partial Shade / Morning Sun', 'Every 2–3 days', 'Year-round'));

// ── 80 SEEDS ─────────────────────────────────────────────────────────────
const seedProducts: PlantProduct[] = [
  'Basmati Rice Seeds','Jasmine Rice Seeds Pack','Brown Rice Organic Seeds','Red Rice Heritage Seeds',
  'Pusa Basmati 1121 Seeds','Sugandha Rice Seeds','Parboiled Rice Seeds','Short Grain Rice Seeds',
  'Wheat Sharbati Seeds','GW-322 Wheat Seeds','HI-8498 Wheat Seeds','Kharif Wheat Blend Seeds',
  'Sujata Wheat Seeds','K-9107 Wheat Seeds','Raj 4120 Wheat Seeds','Raj 3765 Wheat Seeds',
  'Corn Golden Bantam Seeds','Sweet Corn F1 Seeds','Hybrid Corn Navjot Seeds','Baby Corn Yellow Seeds',
  'American Sweet Corn Seeds','Popcorn Mushroom Seeds','Soybean JS-335 Seeds','Soybean MACS-450 Seeds',
  'Black Soybean Seeds','Yellow Soybean Seeds','Kalitur Soybean Seeds','JS 9560 Soybean Seeds',
  'Mustard Pusa Bold Seeds','Mustard Kranti Seeds','Yellow Mustard Seeds','Black Mustard Seeds',
  'Varuna Mustard Seeds','Rohini Mustard Seeds','Cotton Bollgard II Seeds','MCU-5 Cotton Seeds',
  'LRA-5166 Cotton Seeds','Coker Cotton Seeds','Groundnut TG-26 Seeds','Groundnut JL-24 Seeds',
  'Virginia Groundnut Seeds','Spanish Groundnut Seeds','TAG 24 Groundnut Seeds','Kadiri 3 Groundnut',
  'Sesame Nirmala Seeds','Sesame RT-351 Seeds','Black Sesame Seeds','White Sesame Seeds',
  'Flaxseed Organic Seeds','Golden Flax Seeds','Brown Flax Seeds','Linseed Garima Seeds',
  'Cumin Gujarat Seeds','Cumin RZ-19 Seeds','Organic Cumin Black Seeds','Medicinal Cumin Seeds',
  'Coriander CO-4 Seeds','Coriander Sudha Seeds','Hybrid Coriander Seeds','Slow Bolt Coriander Seeds',
  'Fennel Smriti Seeds','Sweet Fennel Seeds','Bronze Fennel Seeds','Fennel Gujarat-1 Seeds',
  'Mushroom Oyster Kit','Mushroom Button Kit','Shiitake Mushroom Kit','Lion\'s Mane Mushroom Kit',
  'Mixed Herb Garden Seeds','Microgreens Mix Seeds','Sprouting Seeds Mix','Salad Greens Mix Seeds',
  'Butterfly Garden Mix Seeds','Wildflower Seeds Mix','Pollinator Mix Heirloom Seeds','Meadow Flower Mix',
  'Vegetable Garden Seed Kit','Kitchen Garden Seed Set','Rooftop Garden Pack','Balcony Garden Combo Seeds',
  'Berry Mix Seeds Pack','Climber Vine Seeds Pack','Native Trees Mix Seeds','Fruit Tree Seeds Pack',
].map(name => makePlant(name, 'Seeds', 39, 'packet', SEED_PLANTING, SEED_PRECAUTIONS, 'Full Sun after germination', 'Moist until germination', 'Seasonal'));

export const ALL_PLANTS: PlantProduct[] = [
  ...fruitPlants,
  ...vegPlants,
  ...flowerPlants,
  ...medPlants,
  ...seedProducts,
];

export const CATEGORIES: PlantProduct['category'][] = ['Fruits', 'Vegetables', 'Flowers', 'Medicinal', 'Seeds'];

export const CATEGORY_ICONS: Record<PlantProduct['category'], string> = {
  Fruits: '🌳',
  Vegetables: '🥬',
  Flowers: '🌸',
  Medicinal: '🌿',
  Seeds: '🌾',
};

export const CATEGORY_COLORS: Record<PlantProduct['category'], string> = {
  Fruits: 'from-orange-400 to-red-500',
  Vegetables: 'from-green-400 to-emerald-600',
  Flowers: 'from-pink-400 to-rose-500',
  Medicinal: 'from-teal-400 to-cyan-600',
  Seeds: 'from-yellow-400 to-amber-500',
};
