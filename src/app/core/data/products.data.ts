import { Category, Product } from '../models/product.model';

export const CATEGORIES_DATA: Category[] = [
  {
    id: 'air-conditioners',
    name: 'Air Conditioners',
    shortName: 'ACs',
    icon: 'ac_unit',
    image: '/assets/images/product_split_ac_studio_1796964816533.jpg',
    description: 'Split & Inverter ACs with 5-star energy saving & copper condensers',
    featured: true
  },
  {
    id: 'refrigerators',
    name: 'Refrigerators',
    shortName: 'Fridges',
    icon: 'kitchen',
    image: '/assets/images/product_refrigerator_studio_1796964815778.jpg',
    description: 'Single Door, Double Door, Side-by-Side & Frost Free Refrigerators',
    featured: true
  },
  {
    id: 'washing-machines',
    name: 'Washing Machines',
    shortName: 'Washing',
    icon: 'local_laundry_service',
    image: '/assets/images/wm_front_load_studio_1796965172065.jpg',
    description: 'Front Load, Top Load & Semi-Automatic with heater technology',
    featured: true
  },
  {
    id: 'led-tvs',
    name: 'Televisions & LED TVs',
    shortName: 'LED TVs',
    icon: 'tv',
    image: '/assets/images/smart_oled_tv_studio_1796965170705.jpg',
    description: 'Smart 4K UHD, OLED, QLED & Google TVs from 32" to 75"',
    featured: true
  },
  {
    id: 'air-coolers',
    name: 'Air Coolers',
    shortName: 'Coolers',
    icon: 'air',
    image: '/assets/images/air_cooler_studio_1796965184009.jpg',
    description: 'Desert Coolers, Tower Coolers & Honeycomb pad personal coolers',
    featured: true
  },
  {
    id: 'microwave-ovens',
    name: 'Microwave Ovens',
    shortName: 'Microwaves',
    icon: 'microwave',
    image: '/assets/images/microwave_oven_studio_1796965184252.jpg',
    description: 'Convection, Grill & Solo Microwaves with Indian auto-cook menus',
    featured: true
  },
  {
    id: 'kitchen-appliances',
    name: 'Kitchen Appliances',
    shortName: 'Kitchen',
    icon: 'blender',
    image: '/assets/images/mixer_grinder_studio_1796965197612.jpg',
    description: 'Mixer Grinders, Chimneys, Induction Cooktops & Air Fryers',
    featured: true
  },
  {
    id: 'water-purifiers',
    name: 'Water Purifiers',
    shortName: 'Purifiers',
    icon: 'water_drop',
    image: '/assets/images/water_purifier_studio_1796965197455.jpg',
    description: 'Advanced RO + UV + UF + Copper Alkaline technology purifiers',
    featured: true
  }
];

export const POPULAR_BRANDS = [
  {
    name: 'LG',
    tag: 'Life\'s Good',
    logoText: 'LG',
    cardClass: 'bg-gradient-to-br from-[#FFF1F2] to-[#FFE4E6] border-[#FECDD3] hover:border-[#E11D48]',
    titleClass: 'text-[#9F1239]',
    tagClass: 'text-[#BE123C]'
  },
  {
    name: 'Samsung',
    tag: 'Smart Living',
    logoText: 'SAMSUNG',
    cardClass: 'bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border-[#BFDBFE] hover:border-[#2563EB]',
    titleClass: 'text-[#1E3A8A]',
    tagClass: 'text-[#1D4ED8]'
  },
  {
    name: 'Whirlpool',
    tag: 'Every Day Care',
    logoText: 'Whirlpool',
    cardClass: 'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-[#FDE68A] hover:border-[#D97706]',
    titleClass: 'text-[#92400E]',
    tagClass: 'text-[#B45309]'
  },
  {
    name: 'Daikin',
    tag: 'Perfecting the Air',
    logoText: 'DAIKIN',
    cardClass: 'bg-gradient-to-br from-[#ECFEFF] to-[#CFFAFE] border-[#A5F3FC] hover:border-[#0891B2]',
    titleClass: 'text-[#155E75]',
    tagClass: 'text-[#0E7490]'
  },
  {
    name: 'Sony',
    tag: 'Bravia Experience',
    logoText: 'SONY',
    cardClass: 'bg-gradient-to-br from-[#1C1917] to-[#292524] border-[#44403C] hover:border-[#B91C1C]',
    titleClass: 'text-white',
    tagClass: 'text-[#D6D3CD]'
  },
  {
    name: 'Voltas',
    tag: 'A Tata Product',
    logoText: 'VOLTAS',
    cardClass: 'bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border-[#C7D2FE] hover:border-[#4F46E5]',
    titleClass: 'text-[#312E81]',
    tagClass: 'text-[#4338CA]'
  },
  {
    name: 'Havells',
    tag: 'Making a Difference',
    logoText: 'HAVELLS',
    cardClass: 'bg-gradient-to-br from-[#FEF2F2] to-[#FEE2E2] border-[#FECACA] hover:border-[#DC2626]',
    titleClass: 'text-[#991B1B]',
    tagClass: 'text-[#B91C1C]'
  },
  {
    name: 'Philips',
    tag: 'Innovation & You',
    logoText: 'PHILIPS',
    cardClass: 'bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] border-[#BAE6FD] hover:border-[#0284C7]',
    titleClass: 'text-[#075985]',
    tagClass: 'text-[#0369A1]'
  },
  {
    name: 'IFB',
    tag: 'Set for 100% Care',
    logoText: 'IFB',
    cardClass: 'bg-gradient-to-br from-[#FDF2F8] to-[#FCE7F3] border-[#FBCFE8] hover:border-[#DB2777]',
    titleClass: 'text-[#831843]',
    tagClass: 'text-[#9D174D]'
  },
  {
    name: 'Bajaj',
    tag: 'Inspiring Trust',
    logoText: 'BAJAJ',
    cardClass: 'bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] border-[#FED7AA] hover:border-[#EA580C]',
    titleClass: 'text-[#9A3412]',
    tagClass: 'text-[#C2410C]'
  },
  {
    name: 'Symphony',
    tag: 'Cooling World',
    logoText: 'SYMPHONY',
    cardClass: 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] border-[#A7F3D0] hover:border-[#059669]',
    titleClass: 'text-[#065F46]',
    tagClass: 'text-[#047857]'
  },
  {
    name: 'Kent',
    tag: 'House of Purity',
    logoText: 'KENT',
    cardClass: 'bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border-[#BBF7D0] hover:border-[#16A34A]',
    titleClass: 'text-[#166534]',
    tagClass: 'text-[#15803D]'
  }
];

const pad2 = (n: number) => n.toString().padStart(2, '0');

const makeImgList = (prefix: string, count: number): string[] =>
  Array.from({ length: count }, (_, idx) => `/assets/images/catalog/${prefix}_${pad2(idx + 1)}.jpg`);

// Authentic, category-matched studio images ordered so neighboring cards always look distinct
const CATEGORY_IMAGE_POOLS = {
  ac: [
    ...Array.from({ length: 6 }, (_, k) => [
      `/assets/images/catalog/ac_${pad2((k % 7) + 1)}.jpg`,
      `/assets/images/catalog/ac_${pad2(((k + 7) % 14) + 8)}.jpg`
    ]).flat(),
    ...makeImgList('ac', 20)
  ].slice(0, 20),
  fridge: [
    '/assets/images/catalog/fridge_01.jpg',
    '/assets/images/catalog/fridge_07.jpg',
    '/assets/images/catalog/fridge_13.jpg',
    '/assets/images/catalog/fridge_02.jpg',
    '/assets/images/catalog/fridge_08.jpg',
    '/assets/images/catalog/fridge_14.jpg',
    '/assets/images/catalog/fridge_03.jpg',
    '/assets/images/catalog/fridge_09.jpg',
    '/assets/images/catalog/fridge_15.jpg',
    '/assets/images/catalog/fridge_04.jpg',
    '/assets/images/catalog/fridge_10.jpg',
    '/assets/images/catalog/fridge_16.jpg',
    '/assets/images/catalog/fridge_05.jpg',
    '/assets/images/catalog/fridge_11.jpg',
    '/assets/images/catalog/fridge_17.jpg',
    '/assets/images/catalog/fridge_06.jpg',
    '/assets/images/catalog/fridge_12.jpg',
    '/assets/images/catalog/fridge_18.jpg'
  ],
  wm: [
    '/assets/images/catalog/wm_01.jpg',
    '/assets/images/catalog/wm_07.jpg',
    '/assets/images/catalog/wm_02.jpg',
    '/assets/images/catalog/wm_08.jpg',
    '/assets/images/catalog/wm_03.jpg',
    '/assets/images/catalog/wm_09.jpg',
    '/assets/images/catalog/wm_04.jpg',
    '/assets/images/catalog/wm_10.jpg',
    '/assets/images/catalog/wm_05.jpg',
    '/assets/images/catalog/wm_11.jpg',
    '/assets/images/catalog/wm_06.jpg',
    '/assets/images/catalog/wm_12.jpg'
  ],
  tv: [
    '/assets/images/catalog/tv_01.jpg',
    '/assets/images/catalog/tv_08.jpg',
    '/assets/images/catalog/tv_15.jpg',
    '/assets/images/catalog/tv_21.jpg',
    '/assets/images/catalog/tv_02.jpg',
    '/assets/images/catalog/tv_09.jpg',
    '/assets/images/catalog/tv_16.jpg',
    '/assets/images/catalog/tv_22.jpg',
    '/assets/images/catalog/tv_03.jpg',
    '/assets/images/catalog/tv_10.jpg',
    '/assets/images/catalog/tv_17.jpg',
    '/assets/images/catalog/tv_23.jpg',
    '/assets/images/catalog/tv_04.jpg',
    '/assets/images/catalog/tv_11.jpg',
    '/assets/images/catalog/tv_18.jpg',
    '/assets/images/catalog/tv_24.jpg',
    '/assets/images/catalog/tv_05.jpg',
    '/assets/images/catalog/tv_12.jpg',
    '/assets/images/catalog/tv_19.jpg',
    '/assets/images/catalog/tv_25.jpg',
    '/assets/images/catalog/tv_06.jpg',
    '/assets/images/catalog/tv_13.jpg',
    '/assets/images/catalog/tv_20.jpg',
    '/assets/images/catalog/tv_26.jpg',
    '/assets/images/catalog/tv_07.jpg',
    '/assets/images/catalog/tv_14.jpg'
  ],
  cooler: makeImgList('cooler', 7),
  mw: [
    '/assets/images/catalog/mw_01.jpg',
    '/assets/images/catalog/mw_07.jpg',
    '/assets/images/catalog/mw_02.jpg',
    '/assets/images/catalog/mw_08.jpg',
    '/assets/images/catalog/mw_03.jpg',
    '/assets/images/catalog/mw_09.jpg',
    '/assets/images/catalog/mw_04.jpg',
    '/assets/images/catalog/mw_10.jpg',
    '/assets/images/catalog/mw_05.jpg',
    '/assets/images/catalog/mw_11.jpg',
    '/assets/images/catalog/mw_06.jpg',
    '/assets/images/catalog/mw_12.jpg'
  ],
  kitchen: [
    '/assets/images/catalog/kitchen_01.jpg',
    '/assets/images/catalog/kitchen_08.jpg',
    '/assets/images/catalog/kitchen_14.jpg',
    '/assets/images/catalog/kitchen_20.jpg',
    '/assets/images/catalog/kitchen_02.jpg',
    '/assets/images/catalog/kitchen_09.jpg',
    '/assets/images/catalog/kitchen_15.jpg',
    '/assets/images/catalog/kitchen_21.jpg',
    '/assets/images/catalog/kitchen_03.jpg',
    '/assets/images/catalog/kitchen_10.jpg',
    '/assets/images/catalog/kitchen_16.jpg',
    '/assets/images/catalog/kitchen_22.jpg',
    '/assets/images/catalog/kitchen_04.jpg',
    '/assets/images/catalog/kitchen_11.jpg',
    '/assets/images/catalog/kitchen_17.jpg',
    '/assets/images/catalog/kitchen_23.jpg',
    '/assets/images/catalog/kitchen_05.jpg',
    '/assets/images/catalog/kitchen_12.jpg',
    '/assets/images/catalog/kitchen_18.jpg',
    '/assets/images/catalog/kitchen_24.jpg',
    '/assets/images/catalog/kitchen_06.jpg',
    '/assets/images/catalog/kitchen_13.jpg',
    '/assets/images/catalog/kitchen_19.jpg',
    '/assets/images/catalog/kitchen_25.jpg',
    '/assets/images/catalog/kitchen_07.jpg'
  ],
  ro: makeImgList('ro', 6)
};

function generateCategoryProducts(): Product[] {
  const brandsMap: Record<string, string[]> = {
    'air-conditioners': ['LG', 'Daikin', 'Voltas', 'Samsung', 'Blue Star', 'Carrier', 'Hitachi', 'Havells'],
    'refrigerators': ['Samsung', 'Whirlpool', 'LG', 'Godrej', 'Haier', 'Bosch', 'Panasonic'],
    'washing-machines': ['IFB', 'LG', 'Whirlpool', 'Samsung', 'Bosch', 'Panasonic', 'Godrej'],
    'led-tvs': ['Sony', 'Samsung', 'LG', 'TCL', 'Xiaomi', 'Vu', 'OnePlus', 'Panasonic'],
    'air-coolers': ['Symphony', 'Bajaj', 'Havells', 'Crompton', 'Kenstar', 'Orient', 'Usha'],
    'microwave-ovens': ['Samsung', 'IFB', 'LG', 'Panasonic', 'Godrej', 'Morphy Richards', 'Bajaj'],
    'kitchen-appliances': ['Philips', 'Havells', 'Bajaj', 'Prestige', 'Butterfly', 'Pigeon', 'Maharaja', 'Morphy Richards'],
    'water-purifiers': ['Kent', 'Aquaguard', 'HUL Pureit', 'LG', 'Havells', 'AO Smith', 'Kinjal']
  };

  const dealTags = ['Super Deal', 'Best Seller', 'Hot Seller', 'Top Rated', 'Value Pick', 'Mega Savings', 'Exclusive'];
  const products: Product[] = [];

  const buildSpec = (catId: string, i: number, brand: string) => {
    const imgPool =
      catId === 'air-conditioners' ? CATEGORY_IMAGE_POOLS.ac
      : catId === 'refrigerators' ? CATEGORY_IMAGE_POOLS.fridge
      : catId === 'washing-machines' ? CATEGORY_IMAGE_POOLS.wm
      : catId === 'led-tvs' ? CATEGORY_IMAGE_POOLS.tv
      : catId === 'air-coolers' ? CATEGORY_IMAGE_POOLS.cooler
      : catId === 'microwave-ovens' ? CATEGORY_IMAGE_POOLS.mw
      : catId === 'kitchen-appliances' ? CATEGORY_IMAGE_POOLS.kitchen
      : CATEGORY_IMAGE_POOLS.ro;

    const primaryImage = imgPool[(i - 1) % imgPool.length];
    const gallery2 = imgPool[i % imgPool.length];
    const gallery3 = imgPool[(i + 1) % imgPool.length];

    let name = '';
    let mrp = 35000;
    let specLabel = 'Capacity';
    let specValue = 'Standard';
    let modelPrefix = 'AA';
    let highlights: string[] = [];

    switch (catId) {
      case 'air-conditioners': {
        const tons = ['1.0 Ton', '1.5 Ton', '1.5 Ton', '2.0 Ton'][i % 4];
        const stars = i % 3 === 0 ? '3 Star' : '5 Star';
        const tech = ['AI Dual Inverter', 'Heavy Duty Inverter', 'Convertible 5-in-1', 'PM 2.5 Inverter', 'Turbo Cool'][i % 5];
        name = `${brand} ${tons} ${stars} ${tech} Split AC (Series ${100 + i})`;
        mrp = tons === '2.0 Ton' ? 78990 + (i % 7) * 2000 : tons === '1.5 Ton' ? 58990 + (i % 9) * 2100 : 44990 + (i % 6) * 1800;
        specLabel = 'Cooling Capacity';
        specValue = `${tons} (${stars} BEE Rating)`;
        modelPrefix = 'AC';
        highlights = [
          `${tons}, ${stars} BEE Energy Rating with 100% Copper Condenser`,
          `${tech} compressor engineered for up to 54°C Indore summer heat`,
          'Anti-Virus HD Dust Filter & Stabilizer-Free Operation'
        ];
        break;
      }
      case 'refrigerators': {
        const isSideBySide = primaryImage.includes('fridge_07') || primaryImage.includes('fridge_08') || primaryImage.includes('fridge_09') || primaryImage.includes('fridge_10') || primaryImage.includes('fridge_11') || primaryImage.includes('fridge_12');
        const isTopFreezer = primaryImage.includes('fridge_13') || primaryImage.includes('fridge_14') || primaryImage.includes('fridge_15') || primaryImage.includes('fridge_16') || primaryImage.includes('fridge_17') || primaryImage.includes('fridge_18');
        if (isSideBySide) {
          const cap = [580, 610, 655, 675][i % 4];
          name = `${brand} ${cap}L Matte Black Side-by-Side Refrigerator with Dispenser (#${i})`;
          mrp = 94990 + (i % 8) * 3500;
          specValue = `${cap} Litres · Side-by-Side Dispenser`;
        } else if (isTopFreezer) {
          const cap = [260, 290, 325, 345][i % 4];
          name = `${brand} ${cap}L 3 Star Brushed Steel Double Door Refrigerator (#${i})`;
          mrp = 36990 + (i % 8) * 2200;
          specValue = `${cap} Litres · Frost-Free Double Door`;
        } else {
          const cap = [235, 253, 272, 308][i % 4];
          name = `${brand} ${cap}L Convertible Inverter Frost-Free Refrigerator (#${i})`;
          mrp = 32990 + (i % 8) * 1900;
          specValue = `${cap} Litres · Convertible Frost-Free`;
        }
        specLabel = 'Net Capacity';
        modelPrefix = 'RF';
        highlights = [
          `${specValue} with Smart Digital Inverter Compressor`,
          'Toughened Glass Shelves & MoistFresh Vegetable Zone',
          'Auto-connect to home inverter during power cuts'
        ];
        break;
      }
      case 'washing-machines': {
        const isTopLoad = primaryImage.includes('wm_07') || primaryImage.includes('wm_08') || primaryImage.includes('wm_09') || primaryImage.includes('wm_10') || primaryImage.includes('wm_11') || primaryImage.includes('wm_12');
        const kg = ['6.5 Kg', '7.0 Kg', '8.0 Kg', '9.0 Kg'][i % 4];
        if (isTopLoad) {
          name = `${brand} ${kg} 5 Star Smart Inverter Top Load Washing Machine (Series ${i})`;
          mrp = 24990 + (i % 8) * 1600;
          specValue = `${kg} · Fully Automatic Top Load`;
        } else {
          name = `${brand} ${kg} 5 Star AI Steam Front Load Washing Machine (Series ${i})`;
          mrp = 38990 + (i % 8) * 2400;
          specValue = `${kg} · AI Heater Front Load (1200 RPM)`;
        }
        specLabel = 'Wash Capacity';
        modelPrefix = 'WM';
        highlights = [
          `${specValue} with 5-Star BEE Water & Power Rating`,
          'Hard-water treatment filter ideal for Indore borewell water',
          'Stainless steel drum with anti-bacterial hygiene wash'
        ];
        break;
      }
      case 'led-tvs': {
        const size = ['32 inch', '43 inch', '50 inch', '55 inch', '65 inch'][i % 5];
        const panel = size === '32 inch' ? 'HD Ready Smart LED' : i % 3 === 0 ? '4K QLED Frameless' : '4K Ultra HD Google';
        name = `${brand} ${size} ${panel} Smart TV (Edition ${i})`;
        mrp = size === '65 inch' ? 92990 + (i % 7) * 4000 : size === '55 inch' ? 68990 + (i % 7) * 2800 : size === '50 inch' ? 54990 + (i % 6) * 2200 : size === '43 inch' ? 42990 + (i % 6) * 1800 : 21990 + (i % 5) * 1200;
        specLabel = 'Display Panel';
        specValue = `${size} ${panel} · Dolby Audio`;
        modelPrefix = 'TV';
        highlights = [
          `${size} ${panel} display with HDR10+ & Vivid Color Engine`,
          'Voice-enabled Smart Remote with Netflix, Prime & YouTube built-in',
          'Free wall mount & authorized Indore doorstep setup'
        ];
        break;
      }
      case 'air-coolers': {
        const cap = ['35L Personal', '55L Tower', '75L Desert', '90L Jumbo Desert'][i % 4];
        name = `${brand} ${cap} Honeycomb Air Cooler with Ice Chamber (#${i})`;
        mrp = cap.includes('90L') ? 17990 + (i % 5) * 900 : cap.includes('75L') ? 14990 + (i % 5) * 800 : 10990 + (i % 5) * 700;
        specLabel = 'Tank Capacity';
        specValue = `${cap} · High Air Throw`;
        modelPrefix = 'ACLR';
        highlights = [
          `${cap} tank with 3-side anti-bacterial Honeycomb cooling pads`,
          'Powerful air throw built for dry Malwa & Indore summers',
          'Inverter compatible low-wattage pump & castor wheels'
        ];
        break;
      }
      case 'microwave-ovens': {
        const isSteel = primaryImage.includes('mw_07') || primaryImage.includes('mw_08') || primaryImage.includes('mw_09') || primaryImage.includes('mw_10') || primaryImage.includes('mw_11') || primaryImage.includes('mw_12');
        const cap = isSteel ? ['28L', '30L', '32L'][i % 3] : ['20L', '23L', '28L'][i % 3];
        const mType = isSteel ? 'Stainless Steel Convection' : i % 2 === 0 ? 'SlimFry Convection' : 'Solo & Grill';
        name = `${brand} ${cap} ${mType} Microwave Oven (Model ${100 + i})`;
        mrp = mType.includes('Convection') ? 18990 + (i % 7) * 1400 : 11490 + (i % 5) * 950;
        specLabel = 'Cavity Size';
        specValue = `${cap} · ${mType}`;
        modelPrefix = 'MW';
        highlights = [
          `${cap} ${mType} with 100+ Indian Auto-Cook & Tandoor recipes`,
          'Scratch-resistant antibacterial Ceramic Enamel interior cavity',
          'Child safety lock & express defrost modes'
        ];
        break;
      }
      case 'kitchen-appliances': {
        const isChimney = primaryImage.includes('kitchen_08') || primaryImage.includes('kitchen_09') || primaryImage.includes('kitchen_10') || primaryImage.includes('kitchen_11') || primaryImage.includes('kitchen_12') || primaryImage.includes('kitchen_13');
        const isMixer = primaryImage.includes('kitchen_01') || primaryImage.includes('kitchen_02') || primaryImage.includes('kitchen_03') || primaryImage.includes('kitchen_04') || primaryImage.includes('kitchen_05') || primaryImage.includes('kitchen_06') || primaryImage.includes('kitchen_07');
        if (isChimney) {
          const width = i % 2 === 0 ? '60cm' : '90cm';
          name = `${brand} ${width} 1250 m³/hr Auto-Clean Curved Glass Chimney (#${i})`;
          mrp = width === '90cm' ? 28990 + (i % 6) * 1500 : 21990 + (i % 6) * 1200;
          specValue = `${width} · Filterless Motion Sensor`;
        } else if (isMixer) {
          const watt = ['750W', '800W', '1000W'][i % 3];
          name = `${brand} ${watt} Heavy Duty Mixer Grinder with 4 Jars (#${i})`;
          mrp = 7490 + (i % 8) * 850;
          specValue = `${watt} Pure Copper Motor · 4 Jars`;
        } else {
          const itemType = i % 2 === 0 ? 'Digital Air Fryer & Cooktop Combo' : 'Modular Built-in Kitchen Appliance';
          name = `${brand} ${itemType} Edition ${i}`;
          mrp = 14990 + (i % 7) * 1400;
          specValue = itemType;
        }
        specLabel = 'Appliance Type';
        modelPrefix = 'KIT';
        highlights = [
          `${specValue} built for heavy daily Indian cooking`,
          'Food-grade stainless steel & toughened heatproof build',
          'Authorized service support across Indore city'
        ];
        break;
      }
      case 'water-purifiers':
      default: {
        const cap = ['7L', '9L', '10L', '12L'][i % 4];
        const tech = ['RO + UV + UF + Copper', 'RO + UV + Alkaline TDS', 'Mineral RO + UV LED'][i % 3];
        name = `${brand} ${cap} ${tech} Water Purifier (Gen ${i})`;
        mrp = 17990 + (i % 8) * 1300;
        specLabel = 'Purification';
        specValue = `${cap} Storage · ${tech}`;
        modelPrefix = 'WP';
        highlights = [
          `${tech} technology engineered for borewell & municipal water up to 2000 TDS`,
          `${cap} food-grade storage tank with in-tank UV purification`,
          'Free TDS testing & standard installation kit in Indore'
        ];
        break;
      }
    }

    return {
      primaryImage,
      galleryImages: [primaryImage, gallery2, gallery3],
      name,
      mrp,
      specLabel,
      specValue,
      modelPrefix,
      highlights
    };
  };

  Object.keys(brandsMap).forEach((catId) => {
    const brandList = brandsMap[catId];

    for (let i = 1; i <= 100; i++) {
      const brand = brandList[(i - 1) % brandList.length];
      const spec = buildSpec(catId, i, brand);
      const id = `${catId}-${brand.toLowerCase().replace(/[^a-z0-9]/g, '')}-${i}`;
      const discount = 22 + (i % 25);
      const price = Math.round((spec.mrp * (1 - discount / 100)) / 10) * 10 - 1;
      const rating = Number((4.0 + ((i % 9) * 0.1)).toFixed(1));
      const ratingCount = 180 + ((i * 43) % 4800);

      products.push({
        id,
        name: spec.name,
        brand,
        category: catId,
        modelNumber: `${brand.slice(0, 3).toUpperCase()}-${spec.modelPrefix}-${1000 + i}`,
        mrp: spec.mrp,
        price,
        discountPercent: discount,
        rating,
        ratingCount,
        inStock: true,
        expressDelivery: i % 2 === 1 || i % 3 === 0,
        isBestDeal: i <= 6,
        isFeatured: i <= 4,
        dealTag: i <= 15 ? dealTags[i % dealTags.length] : undefined,
        primaryImage: spec.primaryImage,
        galleryImages: spec.galleryImages,
        highlights: spec.highlights,
        warranty: `Official ${brand} Warranty (${(i % 4) + 1} Yr Comprehensive + ${(i % 3) + 8} Yr Motor/Compressor)`,
        indoreOffers: [
          'Extra Indore in-store exchange bonus on functional old appliances',
          'Same-day doorstep delivery & free demo across Indore',
          'Zero down payment 0% interest EMI via Bajaj Finserv & cards'
        ],
        description: `Authorized ${brand} showroom model available at ANIL APPLIANCES, 170 Jawahar Marg, Indore. ${spec.highlights.join('. ')}.`,
        specifications: [
          {
            group: 'Key Specifications',
            items: [
              { label: 'Brand', value: brand },
              { label: spec.specLabel, value: spec.specValue },
              { label: 'Warranty', value: 'Authorized Brand Pan-India Warranty' },
              { label: 'Store Availability', value: 'In Stock · 170 Jawahar Marg, Indore' }
            ]
          }
        ]
      });
    }
  });

  return products;
}

export const PRODUCTS_DATA: Product[] = generateCategoryProducts();

export const WHY_CHOOSE_US = [
  {
    icon: 'verified_user',
    title: 'Indore\'s Trusted Store Since 1998',
    description: 'Serving over 75,000+ satisfied families across Indore and Malwa region with authentic appliances and honest advice.'
  },
  {
    icon: 'workspace_premium',
    title: '100% Authorized Brand Dealer',
    description: 'Direct partner for LG, Samsung, Whirlpool, Daikin, Sony, Voltas, and IFB with original company warranty.'
  },
  {
    icon: 'electric_bolt',
    title: 'Express Doorstep Delivery',
    description: 'Same-day delivery across Vijay Nagar, Palasia, Rajwada, Annapurna, Super Corridor, and Rau.'
  },
  {
    icon: 'handshake',
    title: 'Best Price & Exchange Bonus',
    description: 'Bring any old AC, fridge, TV, or cooler and get instant cash evaluation plus maximum exchange value on new models.'
  },
  {
    icon: 'support_agent',
    title: 'Direct WhatsApp Concierge',
    description: 'Chat directly with our store specialists for instant best price quotes, live showroom video tours, and model advice.'
  },
  {
    icon: 'build',
    title: 'Free Authorized Installation',
    description: 'We coordinate certified manufacturer technicians for fast unboxing, wall mounting, and seamless demonstration.'
  }
];

export const LATEST_OFFERS_BANNERS = [
  {
    title: 'Super Summer AC Fest 2025',
    subtitle: 'Beat the heat with 1.5 Ton 5-Star Split ACs starting @ ₹33,990',
    badge: 'Limited Period',
    ctaText: 'Explore AC Deals',
    category: 'air-conditioners',
    gradient: 'from-[#1C1917] to-[#292524]'
  },
  {
    title: 'Indore Grand Exchange Offer',
    subtitle: 'Get up to ₹8,000 Instant Value on old Refrigerators & TVs',
    badge: 'Store Exclusive',
    ctaText: 'Check Exchange',
    category: 'refrigerators',
    gradient: 'from-[#991B1B] to-[#7F1D1D]'
  },
  {
    title: 'Zero Down Payment 0% Interest EMI',
    subtitle: 'Available on all models via Bajaj Finserv & leading bank cards',
    badge: 'Easy Finance',
    ctaText: 'View All Appliances',
    category: 'all',
    gradient: 'from-[#292524] to-[#1C1917]'
  }
];
