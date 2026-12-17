export interface BeverageProduct {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  category: 'ginger' | 'bold' | 'fruity';
  unbsCertified: boolean;
  unbsCode?: string;
  isFlagship?: boolean;
  image: string;
  pedestalBg: string;
  accentColor: string;
  badgeText: string;
  description: string;
  tastingNotes: string[];
  serveTemp: string;
  packFormat: string;
  metrics: {
    botanicalSpice: number;
    crispness: number;
    bodyDepth: number;
  };
}

export interface BranchLocation {
  id: string;
  name: string;
  region: 'west-nile' | 'mid-west' | 'eastern' | 'cross-border';
  regionLabel: string;
  role: string;
  addressNote: string;
  corridorNote: string;
  isHQ?: boolean;
  lat: number;
  lng: number;
}

export const COMPANY_INFO = {
  legalName: 'Oyoma General Stores (U) Ltd',
  shortName: 'OGS',
  director: 'Mr. Bob Oyoma',
  hqAddress: 'Nyarugalu Central Ward, Alengo Road, Parombo Town Council, Nebbi District, Uganda',
  postalAddress: 'P.O. Box 295, Nebbi, Uganda',
  phones: ['+256 781 900 336', '+256 779 166 222'],
  whatsappNumber: '256781900336',
  email: 'oyomageneralstoresltd@gmail.com',
  unbsStandard: 'UNBS Certified',
  unbsValidity: 'Quality certified by the Uganda National Bureau of Standards',
  hqCoords: { lat: 2.2975, lng: 31.1197 },
  socials: {
    facebook: 'https://www.facebook.com/search/top/?q=Oyoma%20General%20Stores%20Ltd',
    tiktok: 'https://www.tiktok.com/search?q=Oyoma%20General%20Stores',
  },
};

export const IMPACT_STATS = [
  {
    value: '500+',
    label: 'Direct Employees',
    detail: 'Plant technicians, quality staff, drivers, and branch teams across Parombo and Uganda.',
  },
  {
    value: '200+',
    label: 'Indirect Livelihoods',
    detail: 'Local ginger growers, stockists, and transport partners across West Nile and Buliisa.',
  },
  {
    value: '13+',
    label: 'Regional Branches',
    detail: 'Wholesale depots serving West Nile, Albertine Graben, Bunyoro, Tooro, and Teso.',
  },
  {
    value: '6',
    label: 'Signature Drinks',
    detail: 'Kabisa, Gold Force, CHezo, Voyage, Riziki, and Nile Fun crafted in Parombo.',
  },
];

export const BEVERAGES: BeverageProduct[] = [
  {
    id: 'kabisa',
    name: 'Kabisa Kombucha',
    subtitle: 'Flagship Ginger Alcoholic Kombucha',
    tagline: 'Bold fresh ginger zest with a smooth, crisp fermented finish.',
    category: 'ginger',
    unbsCertified: true,
    unbsCode: 'US 2037:2024',
    isFlagship: true,
    image: '/images/bottles/kabisa.png',
    pedestalBg: 'from-[#F5ECD8] to-[#EAE0C9]',
    accentColor: '#A87914',
    badgeText: 'Flagship Brand',
    description:
      'Our flagship beverage produced in Parombo. Kabisa Kombucha blends fermented tea cultures with freshly prepared Ugandan ginger root for a warming spice, natural fizz, and rich amber body. Offered in both the classic Shield Crest and Heritage Oval editions.',
    tastingNotes: ['Fresh Ugandan Ginger', 'Warm Amber Malt', 'Crisp Botanical Tang', 'Clean Spiced Finish'],
    serveTemp: 'Serve Ice Cold (4°C – 6°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 5,
      crispness: 4,
      bodyDepth: 5,
    },
  },
  {
    id: 'gold-force',
    name: 'Gold Force',
    subtitle: 'Emerald Reserve Alcoholic Kombucha',
    tagline: 'Crisp, bold, and invigorating — housed in its signature emerald-green bottle.',
    category: 'bold',
    unbsCertified: true,
    unbsCode: 'US 2037:2024',
    image: '/images/bottles/gold-force.png',
    pedestalBg: 'from-[#E6EFE5] to-[#D7E6D5]',
    accentColor: '#196B27',
    badgeText: 'UNBS Certified',
    description:
      'Formulated for bold character and steady refreshment, Gold Force Alcoholic Kombucha delivers a clean herbal lift with lively carbonation. Instantly recognizable on shelves across West Nile and beyond in its emerald-green bottle.',
    tastingNotes: ['Crisp Herbal Lift', 'Zesty Citrus Edge', 'Balanced Fermentation', 'Invigorating Finish'],
    serveTemp: 'Serve Chilled (4°C – 6°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 4,
      crispness: 5,
      bodyDepth: 4,
    },
  },
  {
    id: 'chezo',
    name: 'CHezo (Chezza)',
    subtitle: 'Dark Berry Alcoholic Kombucha',
    tagline: 'Rich dark-grape and berry notes crafted for lively social gatherings.',
    category: 'fruity',
    unbsCertified: true,
    unbsCode: 'US 2037:2024',
    image: '/images/bottles/chezo.png',
    pedestalBg: 'from-[#F1E6EE] to-[#E6D4E0]',
    accentColor: '#8A1C5A',
    badgeText: 'UNBS Certified',
    description:
      'Registered under UNBS as Chezza Alcoholic Kombucha and widely known across retail outlets as CHezo, this dark-fruit kombucha pairs ripe grape and berry aromatics with a smooth, approachable fermented finish.',
    tastingNotes: ['Ripe Dark Grape', 'Sweet Berry Aroma', 'Smooth Body', 'Easy Social Finish'],
    serveTemp: 'Serve Chilled (4°C – 7°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 2,
      crispness: 4,
      bodyDepth: 4,
    },
  },
  {
    id: 'voyage',
    name: 'Voyage',
    subtitle: 'Lake & Nile Edition Alcoholic Kombucha',
    tagline: 'Smooth, refreshing amber kombucha inspired by Lake Albert and the Albert Nile.',
    category: 'bold',
    unbsCertified: true,
    unbsCode: 'US 2037:2024',
    image: '/images/bottles/voyage.png',
    pedestalBg: 'from-[#E4EEF5] to-[#D4E4F0]',
    accentColor: '#115A99',
    badgeText: 'UNBS Certified',
    description:
      'Bearing our red-sail maritime crest, Voyage pays tribute to the trade waters connecting Panyimur, Dei, Pakwach, and the Albert Nile. Clean, lightly spiced, and crisp from the first pour.',
    tastingNotes: ['Golden Tea Infusion', 'Light Caramel Note', 'Crisp Effervescence', 'Dry Clean Finish'],
    serveTemp: 'Serve Ice Cold (3°C – 6°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 3,
      crispness: 5,
      bodyDepth: 3,
    },
  },
  {
    id: 'riziki',
    name: 'Riziki Kombucha',
    subtitle: 'Celebration Series Alcoholic Kombucha',
    tagline: 'A balanced spiced kombucha honoring hard work, blessing, and hospitality.',
    category: 'ginger',
    unbsCertified: true,
    unbsCode: 'US 2037:2024',
    image: '/images/bottles/riziki.png',
    pedestalBg: 'from-[#F5EBE4] to-[#EBDAD0]',
    accentColor: '#C22620',
    badgeText: 'UNBS Certified',
    description:
      'Named after the Swahili word for blessing and daily abundance, Riziki Kombucha brings together warm spiced aromatics and bright kombucha tang — crafted for community milestones and everyday celebration.',
    tastingNotes: ['Warm Spice Blend', 'Golden Botanical Tea', 'Mild Sweet Balance', 'Lingering Warmth'],
    serveTemp: 'Serve Chilled (4°C – 6°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 4,
      crispness: 4,
      bodyDepth: 4,
    },
  },
  {
    id: 'nile-fun',
    name: 'Nile Fun',
    subtitle: 'West Nile Berry-Tinted Kombucha Drink',
    tagline: 'Bright, refreshing ruby-berry character crafted for vibrant moments.',
    category: 'fruity',
    unbsCertified: false,
    image: '/images/bottles/nile-fun.png',
    pedestalBg: 'from-[#F3E7EC] to-[#E9D6DF]',
    accentColor: '#9E1B4F',
    badgeText: 'Social Favorite',
    description:
      'Standing out with lively ruby color and crisp berry freshness, Nile Fun reflects the warmth and energy of West Nile hospitality. Lightly sparkling, smooth, and refreshingly distinct.',
    tastingNotes: ['Bright Ruby Berry', 'Light Crisp Sparkle', 'Refreshing Tartness', 'Lively Aftertaste'],
    serveTemp: 'Serve Ice Cold (3°C – 5°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: {
      botanicalSpice: 2,
      crispness: 5,
      bodyDepth: 3,
    },
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'parombo',
    name: 'Parombo (Headquarters & Plant)',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Manufacturing Plant & Corporate HQ',
    addressNote: 'Nyarugalu Central Ward, Alengo Road, Parombo Town Council, Nebbi District',
    corridorNote: 'Primary bottling & central dispatch hub',
    isHQ: true,
    lat: 2.2975,
    lng: 31.1197,
  },
  {
    id: 'nebbi',
    name: 'Nebbi Municipality',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'District Wholesale & Commercial Branch',
    addressNote: 'Nebbi Commercial Center · P.O. Box 295, Nebbi',
    corridorNote: 'Parombo – Nebbi Main Corridor (22 km)',
    lat: 2.4783,
    lng: 31.0889,
  },
  {
    id: 'paidha',
    name: 'Paidha',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Zombo Highland & Cross-Border Depot',
    addressNote: 'Paidha Town Council, Zombo District',
    corridorNote: 'Western Highland & DRC Border Link',
    lat: 2.4167,
    lng: 30.9853,
  },
  {
    id: 'goli',
    name: 'Goli Border Post',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Uganda–DR Congo Border Trade Outlet',
    addressNote: 'Goli Customs Corridor, Nebbi District',
    corridorNote: 'Direct Customs Gateway to Mahagi, DRC',
    lat: 2.4820,
    lng: 30.9370,
  },
  {
    id: 'panyimur',
    name: 'Panyimur',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Lake Albert Port & Market Depot',
    addressNote: 'Panyimur Town Council, Pakwach District',
    corridorNote: 'Southern Lake Albert Market Corridor',
    lat: 2.2175,
    lng: 31.2625,
  },
  {
    id: 'dei',
    name: 'Dei',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Lakefront Trade & Cross-Border Point',
    addressNote: 'Dei Landing & Trade Center, Pakwach District',
    corridorNote: 'Lake Albert & Ituri Border Landing',
    lat: 2.1422,
    lng: 31.2114,
  },
  {
    id: 'pakwach',
    name: 'Pakwach',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Albert Nile Gateway Distribution Hub',
    addressNote: 'Pakwach Town Council, Albert Nile Bridge Crossing',
    corridorNote: 'Main Highway Bridge Linking West Nile to Uganda',
    lat: 2.4619,
    lng: 31.4983,
  },
  {
    id: 'arua',
    name: 'Arua City',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Northern Regional Wholesale & Export Hub',
    addressNote: 'Arua City Commercial District',
    corridorNote: 'Nebbi – Arua Highway · DRC & South Sudan Hub',
    lat: 3.0201,
    lng: 30.9111,
  },
  {
    id: 'buliisa',
    name: 'Buliisa',
    region: 'mid-west',
    regionLabel: 'Albertine & Mid-West',
    role: 'Albertine Graben Supply Branch',
    addressNote: 'Buliisa Town Council, Lake Albert Corridor',
    corridorNote: 'Albertine Oil & Trade Corridor',
    lat: 2.1219,
    lng: 31.4142,
  },
  {
    id: 'bweyale',
    name: 'Bweyale',
    region: 'mid-west',
    regionLabel: 'Albertine & Mid-West',
    role: 'Highway Transit & Wholesale Depot',
    addressNote: 'Kiryandongo District, Kampala–Gulu Highway',
    corridorNote: 'Karuma – Kiryandongo Highway Route',
    lat: 1.9467,
    lng: 32.1419,
  },
  {
    id: 'masindi',
    name: 'Masindi',
    region: 'mid-west',
    regionLabel: 'Albertine & Mid-West',
    role: 'Bunyoro Regional Wholesale Branch',
    addressNote: 'Masindi Municipality, Western Region',
    corridorNote: 'Bunyoro Commercial Distribution Route',
    lat: 1.6744,
    lng: 31.7150,
  },
  {
    id: 'fort-portal',
    name: 'Fort Portal City',
    region: 'mid-west',
    regionLabel: 'Albertine & Mid-West',
    role: 'Tooro Tourism & Regional Distribution Branch',
    addressNote: 'Fort Portal City, Western Uganda',
    corridorNote: 'Mid-West – Hoima – Fort Portal Corridor',
    lat: 0.6710,
    lng: 30.2750,
  },
  {
    id: 'soroti',
    name: 'Soroti City',
    region: 'eastern',
    regionLabel: 'Eastern Uganda',
    role: 'Teso Regional Expansion Branch',
    addressNote: 'Soroti City, Eastern Uganda',
    corridorNote: 'Lira – Soroti Eastern Expansion Route',
    lat: 1.7146,
    lng: 33.6111,
  },
  {
    id: 'drc-corridor',
    name: 'DR Congo Export Corridor (Mahagi / Ituri)',
    region: 'cross-border',
    regionLabel: 'Cross-Border Trade',
    role: 'Regional Cross-Border Wholesale Supply',
    addressNote: 'Serving Eastern DR Congo partners via Goli, Paidha, Dei & Arua',
    corridorNote: 'Active Cross-Border General Trade & Beverage Supply',
    lat: 2.2980,
    lng: 30.8900,
  },
  {
    id: 'south-sudan-corridor',
    name: 'South Sudan Trade Corridor (Oraba / Kaya)',
    region: 'cross-border',
    regionLabel: 'Cross-Border Trade',
    role: 'Northern Export & General Merchandise Logistics',
    addressNote: 'Serving South Sudan trade partners via Arua & Koboko–Oraba corridor',
    corridorNote: 'Northern Regional Import / Export Corridor',
    lat: 3.5364,
    lng: 30.9225,
  },
];
