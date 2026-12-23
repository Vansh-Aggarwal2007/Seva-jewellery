// Original SÉVA Fine Jewelry showcase catalog
// Visual slots currently use temporary reference campaign URLs as requested for the client demo;
// swap each URL with your client's licensed photography before commercial launch.

export const HERO_MEDIA = {
  image:
    'https://seedjewelry.com/cdn/shop/files/seed-xmas-main-desktop-v3.webp?v=1796299072&width=2800',
  alt: 'SÉVA lab-grown diamond botanical jewelry campaign hero',
};

export const PROMISES = [
  {
    id: 'delivery',
    title: 'Complimentary delivery',
    description: 'Insured white-glove courier delivery to your door, anywhere in the world.',
    icon: 'globe',
  },
  {
    id: 'duties',
    title: 'No duties or taxes to pay',
    description: 'The price you see is the final price you pay. Every import cost is covered by SÉVA.',
    icon: 'shield',
  },
  {
    id: 'roots',
    title: 'A tree planted with every order',
    description: 'Every SÉVA creation plants geotagged trees in your name, tracked in your private ledger.',
    icon: 'tree',
  },
];

export const BEST_SELLERS = [
  {
    id: 'kamellia-reverse-ring',
    name: 'Kamellia Reverse Bloom Ring',
    collection: 'Kamellia',
    collectionId: 'kamellia',
    specs: '18K White Gold · 0.25 ct tw · D-E, VVS',
    price: 2400,
    compareAt: 3000,
    badge: 'Launch Price',
    convertible: false,
    trees: 6,
    origin: 'IGI Certified Lab-Grown',
    sizes: ['49', '51', '52', '54', '56'],
    description:
      'Sculpted with an inverted botanical petal profile, this delicate Kamellia ring cradles luminous D-E VVS diamonds that catch light from every angle.',
    images: {
      primary:
        'https://seedjewelry.com/cdn/shop/files/LGDKR0017_4d93e0fb-831a-4643-82c6-1efee76acf62.webp?v=1784466605&width=600',
      hover:
        'https://seedjewelry.com/cdn/shop/files/LGDKR0017.webp?v=1784466605&width=600',
    },
    metals: [
      { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'hue-rotate(0deg) saturate(1)' },
      { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
      { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
    ],
  },
  {
    id: 'lumiere-halo-earrings',
    name: 'Lumière Studs with Removable Halo',
    collection: 'Lumière',
    collectionId: 'volare',
    specs: '18K White Gold · 1.00 ct tw · D-E, VVS',
    price: 2150,
    compareAt: 2680,
    badge: 'Convertible',
    convertible: true,
    trees: 5,
    origin: 'IGI Certified Lab-Grown',
    sizes: ['One Size'],
    description:
      'Two silhouettes in a single heirloom. Wear the classic round solitaires for quiet daytime brilliance, or slip on the pavé halo jackets for evening radiance.',
    images: {
      primary:
        'https://seedjewelry.com/cdn/shop/files/0.5k.webp?v=1784493360&width=600',
      hover:
        'https://seedjewelry.com/cdn/shop/files/0.5kearrings.webp?v=1784749149&width=600',
    },
    metals: [
      { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'hue-rotate(0deg) saturate(1)' },
      { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
      { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
    ],
  },
  {
    id: 'lumiere-tennis-bracelet',
    name: 'Lumière Round Diamond Tennis Bracelet',
    collection: 'Lumière',
    collectionId: 'kamellia',
    specs: '18K Gold · 5.20 ct tw · E-F, VS1',
    price: 6890,
    compareAt: 8400,
    badge: 'Best Seller',
    convertible: false,
    trees: 14,
    origin: 'IGI Certified Lab-Grown',
    sizes: ['16 cm', '17 cm', '18 cm'],
    description:
      'A fluid ribbon of individually matched round brilliant lab-grown diamonds articulated in low-profile sculpted prongs that lie effortlessly against the wrist.',
    images: {
      primary:
        'https://seedjewelry.com/cdn/shop/files/p8_1.webp?v=1784493941&width=600',
      hover:
        'https://seedjewelry.com/cdn/shop/files/2025-05-07_11-41-19_A_R8_S4_hover.webp?v=1789299938&width=600',
    },
    metals: [
      { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'hue-rotate(0deg) saturate(1)' },
      { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
      { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
    ],
  },
  {
    id: 'foliage-leaf-earrings',
    name: 'Foliage Sculpted Leaf Earrings',
    collection: 'Foliage',
    collectionId: 'foliage',
    specs: '18K White Gold · 1.85 ct tw · Custom Cut',
    price: 3920,
    compareAt: 4750,
    badge: 'Signature Cut',
    convertible: false,
    trees: 9,
    origin: 'Atelier Proprietary Faceting',
    sizes: ['One Size'],
    description:
      'Inspired by translucent canopy leaves at sunrise, each earring pairs organic vein geometry with custom-faceted lab-grown diamonds.',
    images: {
      primary:
        'https://seedjewelry.com/cdn/shop/files/2026-03-17_21-41-28_B_R8_S4.webp?v=1784478760&width=600',
      hover:
        'https://seedjewelry.com/cdn/shop/files/2026-01-19_17-22-12_B_R8_S4.webp?v=1784478827&width=2048',
    },
    metals: [
      { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'hue-rotate(0deg) saturate(1)' },
      { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
      { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
    ],
  },
];

export const FEATURED_COLLECTIONS = [
  {
    id: 'volare',
    name: 'Volare',
    eyebrow: 'Collection 01',
    subtitle: 'Freedom begins with choice.',
    description:
      'Inspired by rare tropical birds — emblems of radiance, individuality, and unhurried grace — each creation conceals a signature-cut diamond that transforms from pendant to brooch in a single motion.',
    ctaLabel: 'Shop Volare Collection',
    layout: 'text-left',
    bgClass: 'bg-white',
    heroImage:
      'https://seedjewelry.com/cdn/shop/files/2._Be_Free_1400px_f0950762-1755-426e-9c1a-804a4286d459.webp?v=1785421131&width=2400',
    accentImage:
      'https://seedjewelry.com/cdn/shop/files/Be_Free_937d06b7-2cae-4524-9d90-1b77ba0a4548.webp?v=1785754246&width=800',
    products: [
      {
        id: 'volare-toucan-pendant',
        name: 'Volare Plume Pendant & Brooch',
        collection: 'Volare',
        specs: '18K White Gold · 1.10 ct · E color, VS1',
        price: 4480,
        compareAt: 5600,
        badge: 'Launch Price',
        convertible: true,
        trees: 10,
        origin: 'Signature Convertible Clasp',
        sizes: ['45 cm', '50 cm'],
        description:
          'Engineered with a hidden magnetic bayonet clasp, transitioning effortlessly from collarbone pendant to tailored lapel brooch.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2025-06-18_23-57-34_A_R8_S4__1.webp?v=1784130239&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2025-06-18_23-57-34_A_R8_S4__2_2.webp?v=1784130971&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
        ],
      },
      {
        id: 'volare-wing-earrings',
        name: 'Volare Crest Pendant & Pin',
        collection: 'Volare',
        specs: '18K White & Yellow Gold · 1.45 ct · E, VS1',
        price: 5120,
        compareAt: 6400,
        badge: 'Convertible',
        convertible: true,
        trees: 11,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['45 cm', '50 cm'],
        description:
          'Layered geometric feathers rendered in mirror-polished gold and custom kite-cut diamonds that sway delicately with movement.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2025-11-07_23-02-44_B_R8_S4_1.webp?v=1784123325&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2025-11-07_23-02-44_B_R8_S4.webp?v=1784123376&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
        ],
      },
      {
        id: 'volare-horizon-brooch',
        name: 'Volare Horizon Statement Brooch',
        collection: 'Volare',
        specs: '18K White Gold · 1.92 ct · D-E, VVS2',
        price: 6250,
        compareAt: 7600,
        badge: 'Limited Edition',
        convertible: true,
        trees: 13,
        origin: 'Atelier Numbered Piece',
        sizes: ['One Size'],
        description:
          'An architectural avian silhouette balancing weightless negative space with high-dispersion step-cut center diamonds.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2026-02-21_13-42-58_B_R8_S4_2.webp?v=1784132568&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2025-06-18_23-57-34_A_R8_S4__2_2_d1a7a428-fa30-463d-aef5-98c75536e7d7.webp?v=1784131897&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
        ],
      },
    ],
  },
  {
    id: 'foliage',
    name: 'Foliage',
    eyebrow: 'Collection 02',
    subtitle: 'True to your nature.',
    description:
      'As botanical leaves unfold, their delicate veins echo the exact geometry of our custom-cut diamonds. Foliage celebrates quiet authenticity — where living structure becomes wearable light.',
    ctaLabel: 'Shop Foliage Collection',
    layout: 'text-right',
    bgClass: 'bg-[#f5f1e6]',
    heroImage:
      'https://seedjewelry.com/cdn/shop/files/3._Be_True_1200px_1f2faae6-ea9c-4d1a-9f06-121766836085.webp?v=1785421153&width=2400',
    accentImage:
      'https://seedjewelry.com/cdn/shop/files/Be_True_22d6eeaf-ea5f-492e-aa63-dff242e5a3d6.webp?v=1785755729&width=800',
    products: [
      {
        id: 'foliage-azure-drops',
        name: 'Foliage Pear & Leaf Cut Earrings',
        collection: 'Foliage',
        specs: '2.25 & 2.27 ct · Fancy Vivid Blue · VS1-VVS2',
        price: 11800,
        compareAt: 14200,
        badge: 'High Jewelry',
        convertible: false,
        trees: 24,
        origin: 'One-of-a-Kind Matched Pair',
        sizes: ['One Size'],
        description:
          'Rare fancy vivid blue pear-shaped lab-grown diamonds suspended below sculpted leaf motifs that mirror dew slipping from morning foliage.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2026-01-19_17-22-12_B_R8_S4.webp?v=1784478827&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2026-01-19_17-22-02_B_R8_S4.webp?v=1784478827&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
        ],
      },
      {
        id: 'foliage-emerald-studs',
        name: 'Foliage Canopy Solitaire Drops',
        collection: 'Foliage',
        specs: '18K White Gold · 1.00 ct tw · Custom Cut',
        price: 3450,
        compareAt: 4180,
        badge: 'Launch Price',
        convertible: false,
        trees: 8,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['One Size'],
        description:
          'Sculptural asymmetry tuned for everyday poise. Subtle bevelled edges refract light gently without harsh glare.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/1_ct_933c4ae8-ed30-4ca5-8a21-cde1a5184a85.webp?v=1784636664&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/0.5_ct_0afbf040-82ca-4349-b8cc-01e46cd13dcf.webp?v=1784636663&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
        ],
      },
    ],
  },
  {
    id: 'kamellia',
    name: 'Kamellia',
    eyebrow: 'Collection 03',
    subtitle: 'The flower that endures.',
    description:
      'Delicate petals hold extraordinary resilience. Kamellia draws from the quiet strength of blooming hydrangeas and camellias — soft in silhouette, luminous in every season.',
    ctaLabel: 'Shop Kamellia Collection',
    layout: 'text-left',
    bgClass: 'bg-white',
    heroImage:
      'https://seedjewelry.com/cdn/shop/files/4._Kohana_1400px_38c351fe-f4c4-4eb1-8cfb-ac1b9a2a031f.webp?v=1785421180&width=2400',
    accentImage:
      'https://seedjewelry.com/cdn/shop/files/Kohana.webp?v=1785756218&width=800',
    products: [
      {
        id: 'kamellia-full-ring',
        name: 'Kamellia Grand Blossom Ring',
        collection: 'Kamellia',
        specs: '18K Tri-Tone Gold · 3.50 ct tw · D-E, VVS',
        price: 7200,
        compareAt: 8950,
        badge: 'Launch Price',
        convertible: false,
        trees: 16,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['49', '51', '52', '54', '56'],
        description:
          'Hand-assembled petals in warm yellow, rose, and crisp white 18K gold frame a dome of densely set VVS pavé diamonds.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/LGDKR0002.webp?v=1784465087&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/LGDKR0002_f7e04857-3910-4f25-95e7-89f8f85656f9.webp?v=1784465087&width=2048',
        },
        metals: [
          { id: 'tri', label: '18K Tri-Gold', hex: '#d8be8f', tint: 'none' },
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'saturate(0.3)' },
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'sepia(0.14) hue-rotate(-14deg) saturate(1.15)' },
        ],
      },
      {
        id: 'kamellia-pendant',
        name: 'Kamellia Dewdrop Pendant',
        collection: 'Kamellia',
        specs: '18K White & Yellow Gold · 1.20 ct tw · D-E, VVS',
        price: 3680,
        compareAt: 4450,
        badge: 'Collector Favorite',
        convertible: false,
        trees: 9,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['42 cm', '45 cm'],
        description:
          'An airy botanical medallion resting gently against the collarbone, designed for layering or standing softly alone.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/LGDKP0002_6e0f8050-fdce-4365-be00-a10d0b4f5b67.webp?v=1784551163&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/LGDKP0002_242249e3-65a6-4c37-9c73-fd49196cca2b.webp?v=1784551163&width=2048',
        },
        metals: [
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
        ],
      },
      {
        id: 'kamellia-petal-earrings',
        name: 'Kamellia Sculpted Petal Earrings',
        collection: 'Kamellia',
        specs: '18K Rose & White Gold · 2.05 ct tw · D-E, VVS',
        price: 4950,
        compareAt: 5980,
        badge: 'New Release',
        convertible: false,
        trees: 11,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['One Size'],
        description:
          'Curved dimensional petals hug the ear softly while hiding micro-pavé light channels along their inner crest.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/LGDKE00102.webp?v=1784558336&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/LGDKE001023_hover.webp?v=1788455055&width=2048',
        },
        metals: [
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'none' },
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'saturate(0.3)' },
        ],
      },
    ],
  },
  {
    id: 'apiary',
    name: 'Apiary',
    eyebrow: 'Collection 04',
    subtitle: 'Be free, be warm, be you.',
    description:
      'The honeybee tends to every petal, every bloom. Apiary honors this patient devotion — luminous pieces sculpted with precision, architectural openwork, and the golden warmth nature intended.',
    ctaLabel: 'Shop Apiary Collection',
    layout: 'text-right',
    bgClass: 'bg-[#f5f1e6]',
    heroImage:
      'https://seedjewelry.com/cdn/shop/files/5._Just_Bee_1400px_2dfa59e7-58ef-4469-aedb-8d1155cc7381.webp?v=1785421201&width=2400',
    accentImage:
      'https://seedjewelry.com/cdn/shop/files/Just_Bee_95d0ea17-eb3b-4d93-9af1-85468ad0fd0a.webp?v=1785757617&width=800',
    products: [
      {
        id: 'apiary-radiant-necklace',
        name: 'Apiary Radiant Solitaire Necklace',
        collection: 'Apiary',
        specs: '18K Tri-Gold · 5.03 ct Radiant · F, VS1',
        price: 9600,
        compareAt: 11900,
        badge: 'Launch Price',
        convertible: false,
        trees: 20,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['42 cm', '45 cm', '50 cm'],
        description:
          'A breathtaking 5.03-carat radiant-cut lab-grown center stone embraced by sculptural open-work wings echoing golden honeycomb geometry.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2025-07-21_18-17-33_A_R8_S4__rose.webp?v=1784496558&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2025-07-21_18-17-33_A_R8_S4__rose_zoom_2913be49-9ce2-4d3a-9b86-3bdb7cbc14b9.webp?v=1786274079&width=2048',
        },
        metals: [
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'sepia(0.18) saturate(1.22)' },
          { id: 'white', label: '18K White Gold', hex: '#d8dad9', tint: 'saturate(0.25)' },
        ],
      },
      {
        id: 'apiary-nectar-ring',
        name: 'Apiary Golden Comb Ring',
        collection: 'Apiary',
        specs: '18K Yellow Gold · 2.15 ct tw · F-G, VS1',
        price: 5340,
        compareAt: 6450,
        badge: 'Signature Piece',
        convertible: false,
        trees: 12,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['49', '51', '52', '54', '56'],
        description:
          'Mirror-warm yellow gold links interlock seamlessly around the finger, crowned with a sunlit diamond centerpiece.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2025-11-06_22-34-36_B_R8_S4__gold.webp?v=1784496424&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2025-11-06_22-34-47_B_R8_S4__gold.webp?v=1784496424&width=2048',
        },
        metals: [
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'none' },
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'hue-rotate(-14deg) saturate(1.08)' },
        ],
      },
      {
        id: 'apiary-dawn-earrings',
        name: 'Apiary Rose Wing Drops',
        collection: 'Apiary',
        specs: '18K Rose Gold · 1.60 ct tw · F, VS1',
        price: 4290,
        compareAt: 5150,
        badge: 'New Release',
        convertible: false,
        trees: 10,
        origin: 'IGI Certified Lab-Grown',
        sizes: ['One Size'],
        description:
          'Featherlight rose gold filigree frames tapered marquise diamonds designed to shimmer with every turn.',
        images: {
          primary:
            'https://seedjewelry.com/cdn/shop/files/2026-08-27_00-53-13_B_R8_S4__rose.webp?v=1788520215&width=2048',
          hover:
            'https://seedjewelry.com/cdn/shop/files/2026-08-27_00-53-57_B_R8_S4__rose.webp?v=1788520996&width=2048',
        },
        metals: [
          { id: 'rose', label: '18K Rose Gold', hex: '#dfb4a2', tint: 'none' },
          { id: 'yellow', label: '18K Yellow Gold', hex: '#e4c786', tint: 'hue-rotate(12deg) saturate(1.1)' },
        ],
      },
    ],
  },
];

export const MISSION_MEDIA = {
  main: 'https://seedjewelry.com/cdn/shop/files/7._Our_Mission_2120px.webp?v=1785412517&width=2400',
  secondary:
    'https://seedjewelry.com/cdn/shop/files/Sustainability.webp?v=1785758023&width=800',
};

export const ROOTS_MEDIA = {
  main: 'https://seedjewelry.com/cdn/shop/files/8._EcoMatcher_1000px.webp?v=1785412517&width=2400',
  secondary:
    'https://seedjewelry.com/cdn/shop/files/Plant_Trees.webp?v=1785758391&width=800',
};

export const SAMPLE_TREES = [
  {
    id: 'SV-2026-8841',
    species: 'Acacia Tortilis',
    grove: 'Al Marmoom Reserve, UAE',
    coords: '24.8321° N, 55.6619° E',
    planted: '14 Nov 2026',
    co2: '22.4 kg / yr',
    height: '1.4 m',
  },
  {
    id: 'SV-2026-8842',
    species: 'Mangrove Avicennia',
    grove: 'Khor Kalba Sanctuary, UAE',
    coords: '25.0089° N, 56.3574° E',
    planted: '02 Dec 2026',
    co2: '34.8 kg / yr',
    height: '1.1 m',
  },
  {
    id: 'SV-2026-8843',
    species: 'European Silver Birch',
    grove: 'Valais Alpine Restoration, CH',
    coords: '46.2276° N, 7.3591° E',
    planted: '18 Dec 2026',
    co2: '28.1 kg / yr',
    height: '1.6 m',
  },
];

export const ALL_PRODUCTS = [
  ...BEST_SELLERS,
  ...FEATURED_COLLECTIONS.flatMap((c) => c.products),
];
