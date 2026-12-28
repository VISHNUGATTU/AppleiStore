export type SalesCategoryId =
  | 'all'
  | 'iphone'
  | 'mac'
  | 'ipad'
  | 'watch'
  | 'audio'
  | 'accessories';

export interface ProductFinish {
  name: string;
  hex: string;
  glow: string;
  /** Local verified real product photograph stored inside public/assets/devices/ */
  image: string;
  /** Optional real finish / edition price difference in INR (e.g., Ceramic, Titanium, Glow-in-Dark, (PRODUCT)RED Strap) */
  priceDelta?: number;
  editionNote?: string;
}

export interface ProductOption {
  label: string;
  priceDelta: number;
}

export interface ProductItem {
  id: string;
  category: Exclude<SalesCategoryId, 'all'>;
  name: string;
  tagline: string;
  badge?: string;
  /** Official Apple India MRP in INR (inclusive of GST) */
  basePrice: number;
  tradeInUpTo: number;
  specs: string[];
  finishes: ProductFinish[];
  options: ProductOption[];
  inStock: boolean;
}

export interface SalesProgram {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  accent: string;
  ctaLabel: string;
  emailSubject: string;
  emailBody: string;
}

export type ServiceDeviceId = 'iphone' | 'mac' | 'ipad' | 'watch' | 'airpods' | 'specialty';

export interface RepairServiceItem {
  id: string;
  device: ServiceDeviceId;
  group: string;
  title: string;
  description: string;
  turnaround: string;
  popular?: boolean;
  includes: string[];
}

export interface TradeInDevice {
  id: string;
  category: 'iPhone' | 'Mac' | 'iPad' | 'Apple Watch' | 'Android Flagship';
  name: string;
  maxCredit: number;
}

export interface TradeInCondition {
  id: 'flawless' | 'good' | 'fair' | 'damaged';
  label: string;
  description: string;
  multiplier: number;
}

export interface ClientReview {
  name: string;
  city: string;
  role: string;
  quote: string;
  rating: number;
}

export const SALES_CATEGORIES: { id: SalesCategoryId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All Devices', shortLabel: 'All' },
  { id: 'iphone', label: 'iPhone', shortLabel: 'iPhone' },
  { id: 'mac', label: 'Mac', shortLabel: 'Mac' },
  { id: 'ipad', label: 'iPad', shortLabel: 'iPad' },
  { id: 'watch', label: 'Apple Watch', shortLabel: 'Watch' },
  { id: 'audio', label: 'Audio & Home', shortLabel: 'Audio' },
  { id: 'accessories', label: 'Cases & Protection', shortLabel: 'Protection' },
];

/**
 * Complete Official Apple India Lineup — Real-time INR MRPs (incl. GST)
 * Every color swatch maps to its own real local photo in /assets/devices/*.jpg
 * and accurately updates both the live photograph and INR price.
 */
export const PRODUCTS: ProductItem[] = [
  // ==================== iPHONE LINEUP ====================
  {
    id: 'iphone-18-pro-max',
    category: 'iphone',
    name: 'iPhone 18 Pro Max',
    tagline: 'Signature Burgundy & Aerospace Titanium lineup. Triple 48MP Pro Fusion optics & A20 Pro.',
    badge: 'New Flagship',
    basePrice: 179900,
    tradeInUpTo: 92000,
    specs: ['6.9" Super Retina XDR 120Hz', 'A20 Pro Silicon · Apple Intelligence', '48MP Pro Fusion Triple Camera'],
    finishes: [
      {
        name: 'Burgundy',
        hex: '#692736',
        glow: 'rgba(138,44,68,0.36)',
        image: '/assets/devices/iphone-18-pro-max-burgundy.jpg',
        priceDelta: 5000,
        editionNote: 'Signature Launch Finish · Priority Stock',
      },
      {
        name: 'Glacier',
        hex: '#B8CDD9',
        glow: 'rgba(165,198,220,0.34)',
        image: '/assets/devices/iphone-18-pro-max-glacier.jpg',
        priceDelta: 2000,
        editionNote: 'Limited Glacier Finish',
      },
      {
        name: 'Black',
        hex: '#26272B',
        glow: 'rgba(95,115,150,0.28)',
        image: '/assets/devices/iphone-18-pro-max-black.jpg',
        priceDelta: 0,
      },
      {
        name: 'Silver',
        hex: '#E4E5E7',
        glow: 'rgba(220,224,230,0.28)',
        image: '/assets/devices/iphone-18-pro-max-silver.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
      { label: '1TB', priceDelta: 75000 },
      { label: '2TB', priceDelta: 150000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-18-pro',
    category: 'iphone',
    name: 'iPhone 18 Pro',
    tagline: 'Compact Pro powerhouse in Burgundy, Glacier, Silver & Black with A20 Pro performance.',
    badge: 'Pro Series',
    basePrice: 164900,
    tradeInUpTo: 82000,
    specs: ['6.3" ProMotion XDR OLED', 'A20 Pro Chip · Vapor Chamber Cooling', 'ProRAW & 4K120 Dolby Vision'],
    finishes: [
      {
        name: 'Burgundy',
        hex: '#692736',
        glow: 'rgba(138,44,68,0.36)',
        image: '/assets/devices/iphone-18-pro-burgundy.jpg',
        priceDelta: 5000,
        editionNote: 'Signature Launch Finish',
      },
      {
        name: 'Glacier',
        hex: '#B8CDD9',
        glow: 'rgba(165,198,220,0.34)',
        image: '/assets/devices/iphone-18-pro-glacier.jpg',
        priceDelta: 2000,
      },
      {
        name: 'Silver',
        hex: '#E4E5E7',
        glow: 'rgba(220,224,230,0.28)',
        image: '/assets/devices/iphone-18-pro-silver.jpg',
        priceDelta: 0,
      },
      {
        name: 'Black',
        hex: '#26272B',
        glow: 'rgba(95,115,150,0.28)',
        image: '/assets/devices/iphone-18-pro-black.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
      { label: '1TB', priceDelta: 75000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-duo',
    category: 'iphone',
    name: 'iPhone Duo (Foldable)',
    tagline: 'Apple’s breakthrough foldable display unfolding into a tablet canvas in your pocket.',
    badge: 'Foldable Flagship',
    basePrice: 299900,
    tradeInUpTo: 92000,
    specs: ['Crease-Free Dual ProMotion OLED', 'Zero-Gap Titanium Hinge', 'Multitasking Split-Screen iOS'],
    finishes: [
      {
        name: 'Star White',
        hex: '#EFECE6',
        glow: 'rgba(235,230,218,0.32)',
        image: '/assets/devices/iphone-duo-starwhite.jpg',
        priceDelta: 0,
      },
      {
        name: 'Night Sky',
        hex: '#222A3A',
        glow: 'rgba(65,115,215,0.34)',
        image: '/assets/devices/iphone-duo-nightsky.jpg',
        priceDelta: 5000,
        editionNote: 'Night Sky Titanium Finish',
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
      { label: '1TB', priceDelta: 75000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-air',
    category: 'iphone',
    name: 'iPhone Air',
    tagline: 'Impossibly thin 5.6mm titanium silhouette with edge-to-edge ProMotion OLED.',
    badge: 'Ultra-Thin',
    basePrice: 149900,
    tradeInUpTo: 70000,
    specs: ['5.6mm Featherlight Titanium Frame', '6.6" ProMotion 120Hz OLED', '48MP Fusion Camera · USB-C'],
    finishes: [
      {
        name: 'Sky Blue',
        hex: '#A7C8E2',
        glow: 'rgba(135,190,235,0.34)',
        image: '/assets/devices/iphone-air-skyblue.jpg',
        priceDelta: 0,
      },
      {
        name: 'Light Gold',
        hex: '#DFCFAF',
        glow: 'rgba(223,207,175,0.34)',
        image: '/assets/devices/iphone-air-lightgold.jpg',
        priceDelta: 2000,
        editionNote: 'Light Gold Finish',
      },
      {
        name: 'Cloud White',
        hex: '#F2F3F5',
        glow: 'rgba(230,234,240,0.28)',
        image: '/assets/devices/iphone-air-cloudwhite.jpg',
        priceDelta: 0,
      },
      {
        name: 'Space Black',
        hex: '#28292E',
        glow: 'rgba(105,120,155,0.28)',
        image: '/assets/devices/iphone-air-spaceblack.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
      { label: '1TB', priceDelta: 75000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-17',
    category: 'iphone',
    name: 'iPhone 17',
    tagline: 'Vibrant aerospace aluminum in 5 iconic colors with Dual 48MP Fusion & ProMotion display.',
    badge: 'India Bestseller',
    basePrice: 99900,
    tradeInUpTo: 56000,
    specs: ['6.3" Super Retina XDR 120Hz', 'Dual 48MP Fusion Camera System', 'All-Day Battery · Ceramic Shield'],
    finishes: [
      {
        name: 'Mist Blue',
        hex: '#89ACC8',
        glow: 'rgba(120,170,210,0.34)',
        image: '/assets/devices/iphone-17-mistblue.jpg',
        priceDelta: 0,
      },
      {
        name: 'Lavender',
        hex: '#C6B6DF',
        glow: 'rgba(190,165,230,0.34)',
        image: '/assets/devices/iphone-17-lavender.jpg',
        priceDelta: 0,
      },
      {
        name: 'Sage',
        hex: '#A7BA9F',
        glow: 'rgba(155,190,145,0.34)',
        image: '/assets/devices/iphone-17-sage.jpg',
        priceDelta: 0,
      },
      {
        name: 'White',
        hex: '#F2F2F4',
        glow: 'rgba(235,235,240,0.26)',
        image: '/assets/devices/iphone-17-white.jpg',
        priceDelta: 0,
      },
      {
        name: 'Black',
        hex: '#26272B',
        glow: 'rgba(105,115,135,0.26)',
        image: '/assets/devices/iphone-17-black.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-17e',
    category: 'iphone',
    name: 'iPhone 17e',
    tagline: 'Modern OLED, Apple Intelligence & USB-C at the sharpest entry price in the lineup.',
    badge: 'Value Pick',
    basePrice: 79900,
    tradeInUpTo: 42000,
    specs: ['6.1" Super Retina XDR OLED', '48MP 2-in-1 Fusion Camera', 'Apple Intelligence Ready · USB-C'],
    finishes: [
      {
        name: 'Soft Pink',
        hex: '#F0CFD8',
        glow: 'rgba(240,195,210,0.34)',
        image: '/assets/devices/iphone-17e-softpink.jpg',
        priceDelta: 0,
      },
      {
        name: 'White',
        hex: '#F3F3F5',
        glow: 'rgba(230,234,240,0.26)',
        image: '/assets/devices/iphone-17e-white.jpg',
        priceDelta: 0,
      },
      {
        name: 'Black',
        hex: '#25262A',
        glow: 'rgba(105,115,135,0.26)',
        image: '/assets/devices/iphone-17e-black.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 25000 },
    ],
    inStock: true,
  },

  // ==================== MAC LINEUP ====================
  {
    id: 'macbook-pro-m6',
    category: 'mac',
    name: 'MacBook Pro 14" & 16"',
    tagline: 'M6, M5 Pro & M5 Max silicon. Liquid Retina XDR & PROLED brilliance with 24-hr battery.',
    badge: 'Pro Silicon',
    basePrice: 239900,
    tradeInUpTo: 85000,
    specs: ['M6 / M5 Pro / M5 Max Chip', 'Liquid Retina XDR · 1600 nits Peak', 'Up to 24 Hours Battery · HDMI & SDXC'],
    finishes: [
      {
        name: 'Space Black',
        hex: '#282A2F',
        glow: 'rgba(65,130,255,0.32)',
        image: '/assets/devices/macbook-pro-spaceblack.jpg',
        priceDelta: 0,
      },
      {
        name: 'Silver',
        hex: '#D7D9DD',
        glow: 'rgba(215,217,221,0.3)',
        image: '/assets/devices/macbook-pro-silver.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '14" M6 · 16GB/512GB', priceDelta: 0 },
      { label: '14" M5 Pro · 24GB/1TB', priceDelta: 78000 },
      { label: '16" M5 Pro · 24GB/1TB', priceDelta: 138000 },
    ],
    inStock: true,
  },
  {
    id: 'macbook-air-m5',
    category: 'mac',
    name: 'MacBook Air (M5)',
    tagline: 'Silent fanless M5 speed in 4 iconic anodized finishes. Built for students, founders & travel.',
    badge: 'Top Seller',
    basePrice: 149900,
    tradeInUpTo: 58000,
    specs: ['Apple M5 Chip · 16GB Unified RAM', '13.6" or 15.3" Liquid Retina', '18-Hr Battery · MagSafe 3'],
    finishes: [
      {
        name: 'Sky Blue',
        hex: '#A7C5DD',
        glow: 'rgba(145,190,228,0.34)',
        image: '/assets/devices/macbook-air-skyblue.jpg',
        priceDelta: 0,
      },
      {
        name: 'Midnight',
        hex: '#263040',
        glow: 'rgba(65,120,220,0.32)',
        image: '/assets/devices/macbook-air-midnight.jpg',
        priceDelta: 0,
      },
      {
        name: 'Starlight',
        hex: '#E4DACB',
        glow: 'rgba(228,218,203,0.3)',
        image: '/assets/devices/macbook-air-starlight.jpg',
        priceDelta: 0,
      },
      {
        name: 'Silver',
        hex: '#D5D7DB',
        glow: 'rgba(213,215,219,0.28)',
        image: '/assets/devices/macbook-air-silver.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '13" · 16GB/512GB', priceDelta: 0 },
      { label: '15" · 16GB/512GB', priceDelta: 30000 },
    ],
    inStock: true,
  },
  {
    id: 'macbook-neo',
    category: 'mac',
    name: 'MacBook Neo 13"',
    tagline: 'Expressive all-new MacBook Neo in Indigo, Blush, Citrus & Silver at an everyday price.',
    badge: 'Student Favorite',
    basePrice: 79900,
    tradeInUpTo: 38000,
    specs: ['13" Liquid Retina Display', 'All-Day Battery · Featherlight', '4 Vibrant Aluminum Finishes'],
    finishes: [
      {
        name: 'Indigo',
        hex: '#4A5784',
        glow: 'rgba(90,108,175,0.34)',
        image: '/assets/devices/macbook-neo-indigo.jpg',
        priceDelta: 0,
      },
      {
        name: 'Blush',
        hex: '#E3B2BA',
        glow: 'rgba(227,178,186,0.34)',
        image: '/assets/devices/macbook-neo-blush.jpg',
        priceDelta: 0,
      },
      {
        name: 'Citrus',
        hex: '#DCE27A',
        glow: 'rgba(215,224,110,0.32)',
        image: '/assets/devices/macbook-neo-citrus.jpg',
        priceDelta: 0,
      },
      {
        name: 'Silver',
        hex: '#D7D9DD',
        glow: 'rgba(215,217,221,0.28)',
        image: '/assets/devices/macbook-neo-silver.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '13" · 256GB SSD', priceDelta: 0 },
      { label: '13" · 512GB SSD', priceDelta: 20000 },
    ],
    inStock: true,
  },
  {
    id: 'imac-24-m6',
    category: 'mac',
    name: 'iMac 24" (M6)',
    tagline: 'Ultra-thin 4.5K Retina all-in-one desktop in all 7 vibrant studio colors with matching keyboard & mouse.',
    badge: '7 Studio Colors',
    basePrice: 174900,
    tradeInUpTo: 65000,
    specs: ['24" 4.5K Retina Display (500 nits)', 'Apple M6 Silicon · 16GB RAM', '12MP Center Stage · Matching Accessories'],
    finishes: [
      { name: 'Blue', hex: '#4B79A8', glow: 'rgba(75,121,168,0.34)', image: '/assets/devices/imac-blue.jpg', priceDelta: 0 },
      { name: 'Purple', hex: '#7B6FA8', glow: 'rgba(123,111,168,0.34)', image: '/assets/devices/imac-purple.jpg', priceDelta: 0 },
      { name: 'Pink', hex: '#D86A7D', glow: 'rgba(216,106,125,0.34)', image: '/assets/devices/imac-pink.jpg', priceDelta: 0 },
      { name: 'Orange', hex: '#DF7A52', glow: 'rgba(223,122,82,0.34)', image: '/assets/devices/imac-orange.jpg', priceDelta: 0 },
      { name: 'Yellow', hex: '#E4C05A', glow: 'rgba(228,192,90,0.34)', image: '/assets/devices/imac-yellow.jpg', priceDelta: 0 },
      { name: 'Green', hex: '#4D8E72', glow: 'rgba(77,142,114,0.34)', image: '/assets/devices/imac-green.jpg', priceDelta: 0 },
      { name: 'Silver', hex: '#D6D8DC', glow: 'rgba(214,216,220,0.3)', image: '/assets/devices/imac-silver.jpg', priceDelta: 0 },
    ],
    options: [
      { label: '16GB / 256GB', priceDelta: 0 },
      { label: '16GB / 512GB', priceDelta: 25000 },
    ],
    inStock: true,
  },
  {
    id: 'mac-mini-studio',
    category: 'mac',
    name: 'Mac mini & Mac Studio',
    tagline: 'Ultra-compact Apple Silicon desktops engineered for AI developers, editors, and 3D studios.',
    badge: 'Desktop Power',
    basePrice: 99900,
    tradeInUpTo: 60000,
    specs: ['M6 / M5 Pro / M5 Max Silicon', 'Front & Back Thunderbolt 5 Ports', 'Whisper-Quiet Thermal Architecture'],
    finishes: [
      {
        name: 'Mac mini · Silver',
        hex: '#D6D8DC',
        glow: 'rgba(195,210,235,0.3)',
        image: '/assets/devices/mac-mini-silver.jpg',
        priceDelta: 0,
      },
      {
        name: 'Mac Studio · Silver',
        hex: '#BCC2CB',
        glow: 'rgba(90,155,255,0.32)',
        image: '/assets/devices/mac-studio-silver.jpg',
        priceDelta: 180000,
        editionNote: 'Mac Studio M5 Max Tower',
      },
    ],
    options: [
      { label: 'Base Storage', priceDelta: 0 },
      { label: 'Pro Config (+1TB)', priceDelta: 60000 },
    ],
    inStock: true,
  },

  // ==================== iPAD LINEUP ====================
  {
    id: 'ipad-pro-m5',
    category: 'ipad',
    name: 'iPad Pro (M5 OLED)',
    tagline: 'Impossibly thin 5.1mm aluminum enclosure with Ultra Retina XDR Tandem OLED brilliance.',
    badge: 'Tandem OLED',
    basePrice: 139900,
    tradeInUpTo: 55000,
    specs: ['11" or 13" Tandem OLED XDR', 'Apple M5 Chip · Apple Pencil Pro Ready', 'ProMotion 120Hz · Face ID'],
    finishes: [
      {
        name: 'Space Black',
        hex: '#2B2C30',
        glow: 'rgba(115,120,255,0.32)',
        image: '/assets/devices/ipad-pro-spaceblack.jpg',
        priceDelta: 0,
      },
      {
        name: 'Silver',
        hex: '#D8DADF',
        glow: 'rgba(216,218,223,0.28)',
        image: '/assets/devices/ipad-pro-silver.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '11" · 256GB Wi-Fi', priceDelta: 0 },
      { label: '11" · 512GB Wi-Fi', priceDelta: 24000 },
      { label: '13" · 256GB Wi-Fi', priceDelta: 60000 },
    ],
    inStock: true,
  },
  {
    id: 'ipad-air-m4',
    category: 'ipad',
    name: 'iPad Air (M4)',
    tagline: 'Supercharged by M4 in 4 signature colors with 11" and 13" Liquid Retina options.',
    badge: 'Creator Pick',
    basePrice: 89900,
    tradeInUpTo: 38000,
    specs: ['Apple M4 Silicon · Apple Intelligence', '11" or 13" Liquid Retina Display', 'Landscape 12MP Center Stage Camera'],
    finishes: [
      { name: 'Blue', hex: '#94B2CC', glow: 'rgba(130,175,215,0.32)', image: '/assets/devices/ipad-air-blue.jpg', priceDelta: 0 },
      { name: 'Purple', hex: '#BFB3D6', glow: 'rgba(180,165,220,0.32)', image: '/assets/devices/ipad-air-purple.jpg', priceDelta: 0 },
      { name: 'Starlight', hex: '#E5DCCD', glow: 'rgba(229,220,205,0.3)', image: '/assets/devices/ipad-air-starlight.jpg', priceDelta: 0 },
      { name: 'Space Gray', hex: '#63666D', glow: 'rgba(115,125,145,0.28)', image: '/assets/devices/ipad-air-spacegray.jpg', priceDelta: 0 },
    ],
    options: [
      { label: '11" · 128GB Wi-Fi', priceDelta: 0 },
      { label: '11" · 256GB Wi-Fi', priceDelta: 12000 },
      { label: '13" · 128GB Wi-Fi', priceDelta: 30000 },
    ],
    inStock: true,
  },
  {
    id: 'ipad-mini-oled',
    category: 'ipad',
    name: 'iPad mini (A20 Pro)',
    tagline: 'Ultra-portable OLED powerhouse that fits in one hand with Apple Pencil Pro support.',
    badge: 'Pocket OLED',
    basePrice: 82900,
    tradeInUpTo: 32000,
    specs: ['8.3" Liquid OLED Display', 'A20 Pro Chip · Apple Intelligence', 'USB-C · Wi-Fi 7 & 5G Options'],
    finishes: [
      { name: 'Midnight', hex: '#28303E', glow: 'rgba(70,120,210,0.32)', image: '/assets/devices/ipad-mini-midnight.jpg', priceDelta: 0 },
      { name: 'Starlight', hex: '#E4DACB', glow: 'rgba(228,218,203,0.3)', image: '/assets/devices/ipad-mini-starlight.jpg', priceDelta: 0 },
    ],
    options: [
      { label: '128GB Wi-Fi', priceDelta: 0 },
      { label: '256GB Wi-Fi', priceDelta: 12000 },
      { label: '512GB Wi-Fi', priceDelta: 36000 },
    ],
    inStock: true,
  },
  {
    id: 'ipad-standard',
    category: 'ipad',
    name: 'iPad (All-Screen)',
    tagline: 'Colorful, versatile everyday iPad for notes, streaming, study, and family productivity.',
    badge: 'Best Value',
    basePrice: 49900,
    tradeInUpTo: 22000,
    specs: ['11" Liquid Retina Display', 'Touch ID · USB-C · Landscape Camera', '4 Bright Aluminum Finishes'],
    finishes: [
      { name: 'Blue', hex: '#4B82C3', glow: 'rgba(75,130,195,0.34)', image: '/assets/devices/ipad-blue.jpg', priceDelta: 0 },
      { name: 'Pink', hex: '#DF6C8C', glow: 'rgba(223,108,140,0.34)', image: '/assets/devices/ipad-pink.jpg', priceDelta: 0 },
      { name: 'Yellow', hex: '#E8C54C', glow: 'rgba(232,197,76,0.34)', image: '/assets/devices/ipad-yellow.jpg', priceDelta: 0 },
      { name: 'Silver', hex: '#D6D8DC', glow: 'rgba(214,216,220,0.28)', image: '/assets/devices/ipad-silver.jpg', priceDelta: 0 },
    ],
    options: [
      { label: '128GB Wi-Fi', priceDelta: 0 },
      { label: '256GB Wi-Fi', priceDelta: 12000 },
    ],
    inStock: true,
  },

  // ==================== APPLE WATCH LINEUP ====================
  {
    id: 'apple-watch-ultra-4',
    category: 'watch',
    name: 'Apple Watch Ultra 4',
    tagline: '49mm aerospace titanium adventure watch with dual-frequency GPS, dive computer & multi-day battery.',
    badge: 'GPS + Cellular',
    basePrice: 109900,
    tradeInUpTo: 32000,
    specs: ['49mm Titanium · Flat Sapphire Crystal', '3000-Nit Always-On Retina Display', '100m Water Resistance · Action Button'],
    finishes: [
      {
        name: 'Natural Titanium',
        hex: '#B4B0A8',
        glow: 'rgba(255,122,41,0.34)',
        image: '/assets/devices/watch-ultra4-hero.jpg',
        priceDelta: 0,
      },
      {
        name: 'Black Titanium',
        hex: '#2C2D31',
        glow: 'rgba(255,105,40,0.3)',
        image: '/assets/devices/watch-ultra4-black.jpg',
        priceDelta: 5000,
        editionNote: 'Black Titanium + Trail/Milanese',
      },
    ],
    options: [
      { label: 'Alpine / Ocean Band', priceDelta: 0 },
      { label: 'Titanium Milanese Loop', priceDelta: 10000 },
    ],
    inStock: true,
  },
  {
    id: 'apple-watch-series-12',
    category: 'watch',
    name: 'Apple Watch Series 12',
    tagline: 'Ultra-thin wide-angle OLED in Ceramic & Polished Titanium with advanced vitals & ECG.',
    badge: 'Ceramic & Titanium',
    basePrice: 79900,
    tradeInUpTo: 24000,
    specs: ['Wide-Angle LTPO OLED Display', 'ECG, Sleep Vitals & Blood Oxygen', 'Fast Charging · 50m Swimproof'],
    finishes: [
      {
        name: 'Ceramic Pearl White',
        hex: '#F2F0EC',
        glow: 'rgba(235,235,240,0.32)',
        image: '/assets/devices/watch-s12-pearl-white.jpg',
        priceDelta: 10000,
        editionNote: 'Ceramic Edition Finish',
      },
      {
        name: 'Ceramic Night Blue',
        hex: '#233657',
        glow: 'rgba(55,105,205,0.34)',
        image: '/assets/devices/watch-s12-night-blue.jpg',
        priceDelta: 10000,
        editionNote: 'Ceramic Edition Finish',
      },
      {
        name: 'Radiant Gold Titanium',
        hex: '#D6BE96',
        glow: 'rgba(214,190,150,0.34)',
        image: '/assets/devices/watch-s12-radiant-gold.jpg',
        priceDelta: 5000,
        editionNote: 'Polished Titanium',
      },
      {
        name: 'Natural Titanium',
        hex: '#B3AFA8',
        glow: 'rgba(185,180,175,0.3)',
        image: '/assets/devices/watch-s12-natural-titanium.jpg',
        priceDelta: 0,
        editionNote: 'Natural Titanium',
      },
    ],
    options: [
      { label: '42mm Case', priceDelta: 0 },
      { label: '46mm Case', priceDelta: 4000 },
    ],
    inStock: true,
  },
  {
    id: 'apple-watch-se-3',
    category: 'watch',
    name: 'Apple Watch SE 3',
    tagline: 'Essential fitness tracking, Crash Detection, heart-rate alerts, and seamless iPhone sync.',
    badge: 'Everyday Watch',
    basePrice: 29900,
    tradeInUpTo: 10000,
    specs: ['Retina Display · Swimproof 50m', 'Heart Rate, Sleep & Workout Tracking', 'Crash & Fall Detection'],
    finishes: [
      {
        name: 'Midnight',
        hex: '#28303D',
        glow: 'rgba(80,125,215,0.3)',
        image: '/assets/devices/watch-se3-hero.jpg',
        priceDelta: 0,
      },
      {
        name: 'Starlight',
        hex: '#E3DACB',
        glow: 'rgba(227,218,203,0.3)',
        image: '/assets/devices/watch-se3-alt.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '40mm GPS', priceDelta: 0 },
      { label: '44mm GPS', priceDelta: 3000 },
      { label: '44mm GPS + Cellular', priceDelta: 8000 },
    ],
    inStock: true,
  },

  // ==================== AUDIO & HOME LINEUP ====================
  {
    id: 'airpods-pro-3',
    category: 'audio',
    name: 'AirPods Pro 3',
    tagline: 'World-class Adaptive ANC, Hearing Health, workout vitals & (PRODUCT)RED Wrist Strap edition.',
    badge: 'Adaptive ANC',
    basePrice: 27900,
    tradeInUpTo: 7000,
    specs: ['2x Deeper Active Noise Cancellation', 'In-Ear Heart-Rate & Hearing Test', 'USB-C MagSafe Case · Find My'],
    finishes: [
      {
        name: 'Classic White',
        hex: '#F4F4F6',
        glow: 'rgba(110,170,255,0.3)',
        image: '/assets/devices/airpods-pro-3-white.jpg',
        priceDelta: 0,
      },
      {
        name: '(PRODUCT)RED + Wrist Strap',
        hex: '#D62839',
        glow: 'rgba(225,55,70,0.36)',
        image: '/assets/devices/airpods-pro-3-red-silicone.jpg',
        priceDelta: 2000,
        editionNote: 'Includes Official (PRODUCT)RED Strap',
      },
    ],
    options: [
      { label: 'AirPods Pro 3', priceDelta: 0 },
      { label: '+ AppleCare+ Audio', priceDelta: 4890 },
    ],
    inStock: true,
  },
  {
    id: 'airpods-max-2',
    category: 'audio',
    name: 'AirPods Max 2 (USB-C)',
    tagline: 'Lossless Hi-Fi over-ear studio acoustics in 6 anodized aluminum colors with Pro-level ANC.',
    badge: '6 Studio Colors',
    basePrice: 74900,
    tradeInUpTo: 18000,
    specs: ['Lossless USB-C Audio & Spatial Audio', 'Anodized Aluminum Ear Cups', '20-Hr Battery with ANC On'],
    finishes: [
      { name: 'Midnight', hex: '#283040', glow: 'rgba(70,115,215,0.32)', image: '/assets/devices/airpods-max-midnight.jpg', priceDelta: 0 },
      { name: 'Starlight', hex: '#E3DACB', glow: 'rgba(227,218,203,0.3)', image: '/assets/devices/airpods-max-starlight.jpg', priceDelta: 0 },
      { name: 'Blue', hex: '#5D86B0', glow: 'rgba(93,134,176,0.34)', image: '/assets/devices/airpods-max-blue.jpg', priceDelta: 0 },
      { name: 'Purple', hex: '#A99BC8', glow: 'rgba(169,155,200,0.34)', image: '/assets/devices/airpods-max-purple.jpg', priceDelta: 0 },
      { name: 'Orange', hex: '#E5956B', glow: 'rgba(229,149,107,0.34)', image: '/assets/devices/airpods-max-orange.jpg', priceDelta: 0 },
      {
        name: 'Silver (PRODUCT)RED',
        hex: '#D62839',
        glow: 'rgba(214,40,57,0.36)',
        image: '/assets/devices/airpods-max-red.jpg',
        priceDelta: 2000,
        editionNote: 'Special (PRODUCT)RED Edition',
      },
    ],
    options: [
      { label: 'Standard Smart Case', priceDelta: 0 },
      { label: '+ Extra Ear Cushions', priceDelta: 7500 },
    ],
    inStock: true,
  },
  {
    id: 'airpods-5',
    category: 'audio',
    name: 'AirPods 5',
    tagline: 'Open-ear comfort re-engineered with crisp acoustic clarity and USB-C / Wireless charging.',
    badge: 'Everyday Audio',
    basePrice: 14900,
    tradeInUpTo: 3500,
    specs: ['Personalized Spatial Audio', 'Sweat & Water Resistant', 'Up to 30 Hours with Case'],
    finishes: [
      {
        name: 'USB-C Case',
        hex: '#E6E8EC',
        glow: 'rgba(140,185,255,0.28)',
        image: '/assets/devices/airpods-5-std.jpg',
        priceDelta: 0,
      },
      {
        name: 'Wireless Charging Case',
        hex: '#FFFFFF',
        glow: 'rgba(65,155,255,0.34)',
        image: '/assets/devices/airpods-5-wcc.jpg',
        priceDelta: 3000,
        editionNote: 'Includes Qi / Watch Wireless Case',
      },
    ],
    options: [
      { label: 'AirPods 5', priceDelta: 0 },
      { label: '+ AppleCare+ Audio', priceDelta: 3390 },
    ],
    inStock: true,
  },
  {
    id: 'homepod-lineup',
    category: 'audio',
    name: 'HomePod mini & HomePod',
    tagline: 'Room-filling 360° computational audio and Apple Home smart hub in 6 bold colors.',
    badge: 'Smart Home',
    basePrice: 18900,
    tradeInUpTo: 0,
    specs: ['360° Spatial Room-Sensing Audio', 'Siri Smart Home & Matter Hub', 'Stereo Pair Ready'],
    finishes: [
      { name: 'mini · (PRODUCT)RED', hex: '#D62839', glow: 'rgba(214,40,57,0.34)', image: '/assets/devices/homepod-mini-red.jpg', priceDelta: 0 },
      { name: 'mini · Midnight', hex: '#28303E', glow: 'rgba(70,120,210,0.32)', image: '/assets/devices/homepod-mini-midnight.jpg', priceDelta: 0 },
      { name: 'mini · White', hex: '#F0F1F3', glow: 'rgba(225,228,235,0.28)', image: '/assets/devices/homepod-mini-white.jpg', priceDelta: 0 },
      { name: 'mini · Blue', hex: '#3F6EA8', glow: 'rgba(63,110,168,0.34)', image: '/assets/devices/homepod-mini-blue.jpg', priceDelta: 0 },
      { name: 'mini · Green', hex: '#4B8E6E', glow: 'rgba(75,142,110,0.34)', image: '/assets/devices/homepod-mini-green.jpg', priceDelta: 0 },
      { name: 'mini · Pink', hex: '#DF7A94', glow: 'rgba(223,122,148,0.34)', image: '/assets/devices/homepod-mini-pink.jpg', priceDelta: 0 },
      {
        name: 'HomePod · Midnight',
        hex: '#191C22',
        glow: 'rgba(90,145,255,0.34)',
        image: '/assets/devices/homepod-midnight.jpg',
        priceDelta: 26000,
        editionNote: 'Full-Size HomePod (₹44,900)',
      },
      {
        name: 'HomePod · White',
        hex: '#E4E5E9',
        glow: 'rgba(220,224,235,0.3)',
        image: '/assets/devices/homepod-white.jpg',
        priceDelta: 26000,
        editionNote: 'Full-Size HomePod (₹44,900)',
      },
    ],
    options: [
      { label: 'Single Speaker', priceDelta: 0 },
      { label: 'Stereo Pair (2x)', priceDelta: 18900 },
    ],
    inStock: true,
  },
  {
    id: 'apple-tv-4k',
    category: 'audio',
    name: 'Apple TV 4K',
    tagline: 'Cinema-grade Dolby Vision, Dolby Atmos, Apple Intelligence & FaceTime on your big screen.',
    badge: '4K Dolby Vision',
    basePrice: 39900,
    tradeInUpTo: 0,
    specs: ['4K Dolby Vision & HDR10+', 'Siri Remote (USB-C) Included', 'Wi-Fi + Ethernet Thread Hub'],
    finishes: [
      {
        name: 'Matte Black',
        hex: '#202226',
        glow: 'rgba(90,145,255,0.3)',
        image: '/assets/devices/apple-tv-4k.jpg',
        priceDelta: 0,
      },
    ],
    options: [
      { label: '128GB Wi-Fi + Ethernet', priceDelta: 0 },
      { label: '256GB Pro Home Hub', priceDelta: 6000 },
    ],
    inStock: true,
  },

  // ==================== CASES & PROTECTION (INCLUDING AIRPODS SILICONE PROTECTIVE CASING!) ====================
  {
    id: 'airpods-silicone-armor',
    category: 'accessories',
    name: 'AirPods Protective Silicone Casing',
    tagline: 'Shockproof soft liquid-silicone armor cover with metal carabiner clip, dust-proof port seal & MagSafe wireless charging support.',
    badge: 'Owner Pick · 8 Colors',
    basePrice: 1490,
    tradeInUpTo: 0,
    specs: ['360° Drop & Scratch Liquid Silicone', 'Heavy-Duty Metal Carabiner Keychain', 'Front LED Visible · Wireless Charging Safe'],
    finishes: [
      { name: 'Black', hex: '#232428', glow: 'rgba(95,115,150,0.3)', image: '/assets/devices/airpods-silicone-black.jpg', priceDelta: 0 },
      { name: 'Dark Gray', hex: '#4B4E54', glow: 'rgba(110,118,130,0.3)', image: '/assets/devices/airpods-silicone-dark-gray.jpg', priceDelta: 0 },
      { name: 'Jean Indigo', hex: '#374867', glow: 'rgba(65,105,175,0.34)', image: '/assets/devices/airpods-silicone-jean-indigo.jpg', priceDelta: 0 },
      { name: 'Light Blue', hex: '#94BBD9', glow: 'rgba(135,185,225,0.34)', image: '/assets/devices/airpods-silicone-light-blue.jpg', priceDelta: 0 },
      { name: 'Mint', hex: '#B4DFD4', glow: 'rgba(155,220,205,0.34)', image: '/assets/devices/airpods-silicone-mint.jpg', priceDelta: 0 },
      { name: 'Lavender', hex: '#C2B4DA', glow: 'rgba(185,165,225,0.34)', image: '/assets/devices/airpods-silicone-lavender.jpg', priceDelta: 0 },
      { name: 'Lovely Pink', hex: '#F0BAC8', glow: 'rgba(240,180,198,0.34)', image: '/assets/devices/airpods-silicone-lovely-pink.jpg', priceDelta: 0 },
      {
        name: 'Nightglow Blue (Glow-in-Dark)',
        hex: '#7FD6E8',
        glow: 'rgba(105,225,245,0.42)',
        image: '/assets/devices/airpods-silicone-nightglow-blue.jpg',
        priceDelta: 300,
        editionNote: 'Luminous Glow-in-Dark Silicone',
      },
    ],
    options: [
      { label: 'AirPods Pro 3 / Pro 2', priceDelta: 0 },
      { label: 'AirPods 5 / 4', priceDelta: -200 },
      { label: 'Combo + Cleaning Kit', priceDelta: 500 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-magsafe-cases',
    category: 'accessories',
    name: 'Official Apple Protective Cases',
    tagline: 'Genuine Apple TechWoven & MagSafe protective cases precision-molded for iPhone 18 Pro Max & Duo.',
    badge: 'Genuine Apple',
    basePrice: 5900,
    tradeInUpTo: 0,
    specs: ['Built-in MagSafe Alignment Ring', 'Microfiber Lining · Raised Camera Lip', 'Zero-Yellowing Official Materials'],
    finishes: [
      {
        name: 'iPhone 18 Pro Max · Burgundy',
        hex: '#692736',
        glow: 'rgba(138,44,68,0.36)',
        image: '/assets/devices/case-iphone18-burgundy.jpg',
        priceDelta: 0,
      },
      {
        name: 'iPhone 18 Pro · Chambray Blue',
        hex: '#5F7996',
        glow: 'rgba(95,121,150,0.34)',
        image: '/assets/devices/case-iphone18-blue.jpg',
        priceDelta: 0,
      },
      {
        name: 'iPhone Duo · Navy Kickstand',
        hex: '#283854',
        glow: 'rgba(55,95,165,0.34)',
        image: '/assets/devices/case-iphone-duo-navy.jpg',
        priceDelta: 1000,
        editionNote: 'Integrated Folding Kickstand',
      },
    ],
    options: [
      { label: 'Case Only', priceDelta: 0 },
      { label: '+ Tempered Glass Guard', priceDelta: 1500 },
    ],
    inStock: true,
  },
  {
    id: 'apple-magsafe-pencil',
    category: 'accessories',
    name: 'MagSafe Charger & Apple Pencil Pro',
    tagline: 'Official Apple 25W braided MagSafe Charger and precision Apple Pencil Pro with haptics.',
    badge: 'Official Gear',
    basePrice: 5290,
    tradeInUpTo: 0,
    specs: ['Fast 25W Official MagSafe Charging', 'Apple Pencil Pro Squeeze & Barrel Roll', '1-Year Official Apple Warranty'],
    finishes: [
      {
        name: 'MagSafe Charger (1m)',
        hex: '#E6E8EC',
        glow: 'rgba(120,175,255,0.3)',
        image: '/assets/devices/magsafe-charger-official.jpg',
        priceDelta: 0,
      },
      {
        name: 'Apple Pencil Pro',
        hex: '#FFFFFF',
        glow: 'rgba(165,145,255,0.32)',
        image: '/assets/devices/apple-pencil-pro.jpg',
        priceDelta: 6610,
        editionNote: 'Official MRP ₹11,900',
      },
    ],
    options: [
      { label: 'Standard Retail Pack', priceDelta: 0 },
      { label: '+ 30W Official USB-C Adapter', priceDelta: 3800 },
    ],
    inStock: true,
  },
];

export const SALES_PROGRAMS: SalesProgram[] = [
  {
    id: 'emi-financing',
    eyebrow: 'Flexible Affordability',
    title: '0% No-Cost EMI & Bank Cashback',
    description:
      'Split your iPhone, MacBook, or iPad over 3 to 24 monthly installments with instant HDFC / ICICI / SBI / Axis card cashback and assured buyback plans.',
    highlights: ['Up to 24-month No-Cost EMI', 'Instant bank cashback & festive offers', 'Assured upgrade buyback options'],
    accent: '#2997FF',
    ctaLabel: 'Check EMI Offers',
    emailSubject: 'Inquiry: 0% No-Cost EMI & Bank Cashback Plans',
    emailBody: 'Hello Akhilesh Patel,\n\nI would like to check the latest 0% No-Cost EMI, bank cashback, and assured buyback offers available for an Apple device purchase.\n\nPreferred Device:\nPreferred EMI Tenure (3/6/12/24 months):\n\nThank you!',
  },
  {
    id: 'applecare-plus',
    eyebrow: 'Total Peace of Mind',
    title: 'AppleCare+ & Extended Protection',
    description:
      'Protect every Apple purchase against accidental drops, liquid spills, and battery wear with official extended protection coverage.',
    highlights: ['Accidental damage protection', 'Battery coverage below 80% health', 'Global Apple-certified support'],
    accent: '#30D158',
    ctaLabel: 'Add AppleCare+',
    emailSubject: 'Inquiry: AppleCare+ Protection Plan Activation',
    emailBody: 'Hello Akhilesh Patel,\n\nI would like to purchase or activate AppleCare+ protection for my Apple device.\n\nDevice Model:\nPurchase Date / Serial (if already owned):\n\nPlease share coverage details.',
  },
  {
    id: 'education-store',
    eyebrow: 'Students & Faculty',
    title: 'Education Store Discounts',
    description:
      'Exclusive academic pricing for college students, newly admitted scholars, teachers, and faculty across MacBook and iPad lineups.',
    highlights: ['Instant student discount on Mac & iPad', 'Seasonal AirPods / Apple Pencil bundles', 'Fast college ID verification in-store'],
    accent: '#BF5AF2',
    ctaLabel: 'Claim Student Price',
    emailSubject: 'Inquiry: Apple Education & Student Discount Pricing',
    emailBody: 'Hello Akhilesh Patel,\n\nI am a student / educator and would like to enquire about Education Store discounted pricing and current academic offers.\n\nDevice Interested In (Mac / iPad):\nCollege / University Name:\n\nThank you!',
  },
  {
    id: 'business-enterprise',
    eyebrow: 'B2B & Corporate',
    title: 'Apple at Work & GST Billing',
    description:
      'End-to-end fleet deployment for startups and enterprises: custom Build-to-Order Macs, Apple Business Manager zero-touch setup, and 18% GST input billing.',
    highlights: ['Full GST tax invoice for companies', 'Custom RAM / SSD Build-to-Order Macs', 'Volume pricing & MDM setup support'],
    accent: '#FF9F0A',
    ctaLabel: 'Request B2B Quote',
    emailSubject: 'Business Inquiry: Bulk Apple Order / GST Invoice',
    emailBody: 'Hello Akhilesh Patel,\n\nWe are looking for Apple hardware and GST invoicing for our business.\n\nCompany Name:\nDevices & Quantity Needed:\nCustom Specs / Requirements:\n\nPlease share a corporate quotation.',
  },
  {
    id: 'certified-preowned',
    eyebrow: 'Smart Value',
    title: 'Certified Open-Box & Pre-Owned',
    description:
      '72-point technician-inspected Apple devices with verified genuine parts, high battery health, spotless cosmetics, and dedicated store warranty.',
    highlights: ['72-point hardware & battery check', '100% genuine original components', 'Backed by iStore PRO warranty'],
    accent: '#64D2FF',
    ctaLabel: 'Check Available Stock',
    emailSubject: 'Inquiry: Certified Pre-Owned & Open-Box Apple Stock',
    emailBody: 'Hello Akhilesh Patel,\n\nPlease share your current stock availability for Certified Pre-Owned / Open-Box Apple devices.\n\nModel Looking For:\nTarget Budget (INR):\n\nThank you!',
  },
  {
    id: 'personal-setup',
    eyebrow: 'White-Glove Care',
    title: '1-on-1 Setup & Eco-Recycling',
    description:
      'Walk out ready to go. Our specialists migrate your photos, WhatsApp chats, contacts, and iCloud securely — plus recycle old electronics safely.',
    highlights: ['Complimentary iPhone/Mac data transfer', 'Apple Account, iCloud & Find My setup', 'Free certified e-waste recycling'],
    accent: '#FF375F',
    ctaLabel: 'Book Personal Setup',
    emailSubject: 'Inquiry: Personal Setup & Data Migration',
    emailBody: 'Hello Akhilesh Patel,\n\nI would like to schedule a 1-on-1 Personal Setup / Data Transfer session at your Hyderabad store.\n\nOld Device -> New Device:\nPreferred Branch & Time:\n\nThank you!',
  },
];

export const SERVICE_DEVICES: { id: ServiceDeviceId; label: string; subtitle: string; count: number }[] = [
  { id: 'iphone', label: 'iPhone', subtitle: 'Display · Battery · Board · Cameras', count: 14 },
  { id: 'mac', label: 'MacBook & Mac', subtitle: 'Screen · Logic Board · Thermal · OS', count: 13 },
  { id: 'ipad', label: 'iPad', subtitle: 'OLED Glass · Charging · Frame · Pencil', count: 10 },
  { id: 'watch', label: 'Apple Watch', subtitle: 'Sapphire · Battery · Crown · Sensors', count: 8 },
  { id: 'airpods', label: 'AirPods & Audio', subtitle: 'Single Pod · Case · ANC · Cleaning', count: 7 },
  { id: 'specialty', label: 'Lab & Software', subtitle: 'Liquid Rescue · Data Recovery · Concierge', count: 10 },
];

/**
 * Exhaustive catalog of ALL 62 Apple device services — strictly ZERO pricing displayed.
 */
export const REPAIR_SERVICES: RepairServiceItem[] = [
  // ==================== iPHONE (14 Complete Services) ====================
  {
    id: 'iphone-oled-display',
    device: 'iphone',
    group: 'Display & Glass',
    title: 'OLED / Super Retina XDR Display Replacement',
    description: 'Complete factory-calibrated display & touch panel replacement for cracked, dead, green-line, or flickering screens while preserving True Tone & ProMotion.',
    turnaround: '45 – 60 Mins',
    popular: true,
    includes: ['True Tone & Face ID alignment', 'Fresh OEM water-resistant seal', 'Full touch & brightness verification'],
  },
  {
    id: 'iphone-front-glass',
    device: 'iphone',
    group: 'Display & Glass',
    title: 'Outer Front Glass Refurbishment',
    description: 'Precision OCA cleanroom glass-only replacement when your original Apple OLED panel and touch still work perfectly with cracked outer glass.',
    turnaround: '2 – 3 Hours',
    includes: ['Retains your original Apple OLED', 'Dust-free vacuum lamination', 'Oleophobic smudge-resistant finish'],
  },
  {
    id: 'iphone-battery',
    device: 'iphone',
    group: 'Power & Battery',
    title: 'High-Health Battery Replacement',
    description: 'Eliminate rapid drain, overheating, swollen cells, or "Service" battery alerts with zero-cycle high-capacity cells and proper calibration.',
    turnaround: '30 – 45 Mins',
    popular: true,
    includes: ['Peak performance health restore', 'Charging current & power IC check', 'Safe old battery recycling'],
  },
  {
    id: 'iphone-back-glass',
    device: 'iphone',
    group: 'Body & Housing',
    title: 'Laser Back Glass Replacement',
    description: 'Clean laser-separated rear glass replacement restoring factory finish, camera ring seal, and MagSafe wireless alignment.',
    turnaround: '90 – 120 Mins',
    popular: true,
    includes: ['Exact color-matched rear glass', 'MagSafe magnet array check', 'Zero damage to internal coils'],
  },
  {
    id: 'iphone-housing-frame',
    device: 'iphone',
    group: 'Body & Housing',
    title: 'Full Titanium / Aluminum Frame & Housing Swap',
    description: 'Complete structural body restoration for bent, dented, or heavily scuffed iPhone frames with precision internal component transfer.',
    turnaround: '2 – 3 Hours',
    includes: ['Complete chassis alignment', 'Fresh adhesive & gasket reseal', 'All buttons & switches tested'],
  },
  {
    id: 'iphone-rear-camera',
    device: 'iphone',
    group: 'Cameras & Face ID',
    title: 'Rear Pro Camera Module & Sapphire Lens Glass',
    description: 'Fix blurry focus, camera shake/OIS jitter, black camera screen, dust spots, or cracked rear camera lens glass.',
    turnaround: '45 – 60 Mins',
    includes: ['Cleanroom optical installation', 'Macro, Telephoto & 4K video test', 'Dust-sealed sapphire lens rings'],
  },
  {
    id: 'iphone-faceid-truedepth',
    device: 'iphone',
    group: 'Cameras & Face ID',
    title: 'Front TrueDepth Camera & Face ID Repair',
    description: 'Specialized diagnostics and micro-precision servicing for "Face ID Is Not Available" errors, dot projector faults, and selfie camera issues.',
    turnaround: 'Same Day',
    includes: ['Flood illuminator & IR diagnostics', 'Micro-flex restoration', 'Secure biometric calibration'],
  },
  {
    id: 'iphone-charging-port',
    device: 'iphone',
    group: 'Power & Battery',
    title: 'USB-C / Lightning Charging Port & Fast-Charge IC',
    description: 'Resolve loose cables, slow/intermittent charging, "Liquid Detected" false alerts, or failed computer data sync.',
    turnaround: '60 Mins',
    includes: ['Port assembly or IC replacement', 'Fast-charge wattage test', 'USB data sync verification'],
  },
  {
    id: 'iphone-magsafe-nfc',
    device: 'iphone',
    group: 'Power & Battery',
    title: 'MagSafe Wireless Charging Coil & NFC Repair',
    description: 'Restore wireless MagSafe charging, reverse accessory power, and tap-to-pay NFC antenna connectivity.',
    turnaround: '60 – 90 Mins',
    includes: ['Wireless coil wattage test', 'NFC reader range verification', 'Thermal stability check'],
  },
  {
    id: 'iphone-audio-mic',
    device: 'iphone',
    group: 'Audio & Sensors',
    title: 'Earpiece, Loudspeaker & Microphone Service',
    description: 'Fix low/muffled call volume, crackling stereo speakers, Siri not hearing you, or silent voice recordings.',
    turnaround: '45 – 60 Mins',
    includes: ['Acoustic mesh ultrasonic clean', 'Multi-mic noise-cancellation test', 'Stereo speaker balance check'],
  },
  {
    id: 'iphone-buttons',
    device: 'iphone',
    group: 'Body & Housing',
    title: 'Power, Volume, Action & Camera Control Buttons',
    description: 'Repair jammed, sunken, unresponsive, or broken tactile flex cables for side power, volume, mute, Action, and Camera Control keys.',
    turnaround: '60 – 90 Mins',
    includes: ['OEM tactile flex replacement', 'Crisp click feedback check', 'Dust seal restoration'],
  },
  {
    id: 'iphone-taptic-sensors',
    device: 'iphone',
    group: 'Audio & Sensors',
    title: 'Taptic Engine & Proximity / Ambient Sensors',
    description: 'Fix missing haptics/vibration, screen staying lit during phone calls, or auto-brightness sensor failure.',
    turnaround: '60 Mins',
    includes: ['Taptic motor calibration', 'Call ear-proximity test', 'Auto-brightness verification'],
  },
  {
    id: 'iphone-network-sim',
    device: 'iphone',
    group: 'Connectivity & Board',
    title: 'Network, 5G/Wi-Fi/Bluetooth & SIM / eSIM Repair',
    description: 'Diagnose and repair "No Service", Searching stuck loops, weak Wi-Fi/GPS antennas, Bluetooth dropouts, and damaged SIM readers.',
    turnaround: 'Same Day – 24 Hrs',
    includes: ['Antenna flex & baseband check', '5G / Wi-Fi / GPS signal test', 'SIM tray & reader repair'],
  },
  {
    id: 'iphone-logic-board',
    device: 'iphone',
    group: 'Connectivity & Board',
    title: 'iPhone Motherboard Micro-Soldering (Dead / Boot Loop)',
    description: 'Chip-level stereo-microscope repair for completely dead iPhones, shorted power rails, Apple logo boot loops, and audio/charging ICs.',
    turnaround: '24 – 48 Hours',
    popular: true,
    includes: ['Board-level thermal imaging fault scan', 'Data-safe repair methodology', 'Multi-hour stability burn-in'],
  },

  // ==================== MACBOOK & MAC (13 Complete Services) ====================
  {
    id: 'mac-display',
    device: 'mac',
    group: 'Display & Lid',
    title: 'MacBook Retina / Liquid Retina XDR Display Swap',
    description: 'Complete factory display assembly replacement for cracked LCDs, vertical lines, backlight failure, dead pixels, or flexgate stage-light shadows.',
    turnaround: 'Same Day',
    popular: true,
    includes: ['True Tone & color profile check', 'FaceTime camera & lid sensor test', 'Smooth hinge alignment'],
  },
  {
    id: 'mac-battery',
    device: 'mac',
    group: 'Power & Battery',
    title: 'MacBook Battery Replacement',
    description: 'Safe removal of swollen, degraded, or "Service Recommended" batteries with calibrated high-cycle lithium packs.',
    turnaround: '90 Mins',
    popular: true,
    includes: ['Cycle count & wattage check', 'Internal dust blow-out', 'Trackpad clearance verification'],
  },
  {
    id: 'mac-logicboard',
    device: 'mac',
    group: 'Motherboard Lab',
    title: 'Mac Logic Board & Chip-Level Micro-Soldering',
    description: 'Precision component-level board repair for dead MacBooks, shorted USB-C CD3217/Power ICs, no-backlight circuits, and GPU/power rail failures.',
    turnaround: '24 – 48 Hours',
    popular: true,
    includes: ['Schematic-level rail diagnostics', 'Preserves existing SSD & data', 'Extended thermal stress test'],
  },
  {
    id: 'mac-ports',
    device: 'mac',
    group: 'Power & Battery',
    title: 'USB-C / Thunderbolt, MagSafe 3 & HDMI Port Repair',
    description: 'Replace loose, burnt, or non-charging MagSafe 3 boards, dead Thunderbolt ports, SD card readers, and audio jacks.',
    turnaround: '2 – 3 Hours',
    includes: ['100W/140W PD charging test', 'External monitor output check', 'High-speed data port verification'],
  },
  {
    id: 'mac-keyboard',
    device: 'mac',
    group: 'Input & Top Case',
    title: 'Keyboard, Individual Keycap & Backlight Repair',
    description: 'Fix double-typing, sticky spill-damaged keys, dead keyboard rows, broken scissor switches, or uneven key backlighting.',
    turnaround: '2 – 4 Hours',
    includes: ['Full key actuation check', 'Backlight uniformity test', 'Clean top-case assembly'],
  },
  {
    id: 'mac-trackpad-touchid',
    device: 'mac',
    group: 'Input & Top Case',
    title: 'Force Touch Trackpad & Touch ID Service',
    description: 'Repair cracked glass trackpads, unresponsive clicks, erratic cursor jumps, and Touch ID power button faults.',
    turnaround: '90 Mins',
    includes: ['Force Click haptic calibration', 'Multi-touch gesture check', 'Flex cable replacement'],
  },
  {
    id: 'mac-thermal-cooling',
    device: 'mac',
    group: 'Cooling & Performance',
    title: 'Thermal Paste, Fan Replacement & Deep Cleaning',
    description: 'Eliminate loud fan noise, thermal throttling, and overheating with ultrasonic dust removal and high-conductivity thermal compound.',
    turnaround: '60 – 90 Mins',
    includes: ['Heatsink & fan blade cleaning', 'Fresh thermal interface paste', 'CPU/GPU temp drop benchmark'],
  },
  {
    id: 'mac-hinge-enclosure',
    device: 'mac',
    group: 'Display & Lid',
    title: 'Hinge Tightening, Top Case & Aluminum Body Repair',
    description: 'Fix loose wobbly screens, creaking hinges, dented corners, and bent MacBook lids or bottom cases.',
    turnaround: '2 – 4 Hours',
    includes: ['Display clutch calibration', 'Precision chassis alignment', 'Rubber feet & screw replacement'],
  },
  {
    id: 'mac-audio-webcam',
    device: 'mac',
    group: 'Audio & Camera',
    title: 'MacBook Speakers, Studio Mics & Webcam Service',
    description: 'Fix blown/crackling speakers, dead FaceTime HD cameras, or muffled call microphones.',
    turnaround: '2 Hours',
    includes: ['Spatial audio stereo sweep', 'Mic array clarity test', 'Webcam & ambient light check'],
  },
  {
    id: 'mac-liquid-spill',
    device: 'mac',
    group: 'Motherboard Lab',
    title: 'Coffee, Tea & Liquid Spill Emergency Rescue',
    description: 'Immediate battery isolation, ultrasonic chemical board bath, and microscopic corrosion neutralization to save spilled Macs.',
    turnaround: '24 – 48 Hours',
    popular: true,
    includes: ['Ultrasonic oxidation removal', 'Shorted capacitor & IC swap', 'Full post-rescue stability check'],
  },
  {
    id: 'mac-software-os',
    device: 'mac',
    group: 'Software & Data',
    title: 'macOS Reinstall, Boot Recovery & Speed Optimization',
    description: 'Resolve flashing folder icons, stuck macOS updates, kernel panics, DFU Apple Silicon firmware revives, and sluggish performance.',
    turnaround: '60 – 120 Mins',
    includes: ['Apple Configurator DFU revive', 'Clean macOS install / upgrade', 'SSD SMART health verification'],
  },
  {
    id: 'mac-data-migration',
    device: 'mac',
    group: 'Software & Data',
    title: 'Mac SSD Data Recovery & Time Machine Migration',
    description: 'Recover important work folders, creative projects, and photos from non-booting Macs or migrate smoothly to a new MacBook.',
    turnaround: '24 – 72 Hours',
    includes: ['Encrypted offline data handling', 'Migration Assistant setup', 'External drive backup option'],
  },
  {
    id: 'mac-desktop-service',
    device: 'mac',
    group: 'Desktop Macs',
    title: 'iMac, Mac mini & Mac Studio Hardware Service',
    description: 'Power supply replacement, iMac Retina display service, cooling fan cleaning, and storage/diagnostics for desktop Apple workstations.',
    turnaround: '24 – 48 Hours',
    includes: ['PSU & voltage rail testing', 'Internal dust & thermal care', 'Full port & display diagnostics'],
  },

  // ==================== iPAD (10 Complete Services) ====================
  {
    id: 'ipad-oled-display',
    device: 'ipad',
    group: 'Display & Touch',
    title: 'Laminated Liquid Retina & Tandem OLED Display Swap',
    description: 'Complete factory-laminated display assembly replacement for iPad Pro, iPad Air, and iPad mini with seamless Apple Pencil precision.',
    turnaround: '2 – 4 Hours',
    popular: true,
    includes: ['Zero-gap optical lamination', 'ProMotion & True Tone check', 'Apple Pencil tilt & pressure test'],
  },
  {
    id: 'ipad-touch-glass',
    device: 'ipad',
    group: 'Display & Touch',
    title: 'Cracked Front Touch Glass / Digitizer Replacement',
    description: 'Clean glass digitizer replacement for non-laminated iPad models with cracked glass or ghost touch issues.',
    turnaround: '2 – 3 Hours',
    includes: ['Original LCD preserved intact', 'Touch ID / Home sensor transfer', 'Precision dust-free seal'],
  },
  {
    id: 'ipad-battery',
    device: 'ipad',
    group: 'Power & Charging',
    title: 'iPad Battery Replacement & Power Calibration',
    description: 'Restore multi-hour screen-on endurance for aging, swelling, or rapidly draining iPad batteries across all generations.',
    turnaround: '2 Hours',
    popular: true,
    includes: ['Full charge-cycle verification', 'Charging wattage check', 'Safe display resealing'],
  },
  {
    id: 'ipad-charging-port',
    device: 'ipad',
    group: 'Power & Charging',
    title: 'USB-C / Lightning Charging Port & Tristar IC Repair',
    description: 'Fix dead charging ports, bent pins, loose USB-C connections, or motherboard charging IC faults.',
    turnaround: '2 – 4 Hours',
    includes: ['Micro-soldered port or flex swap', 'Fast-charge & accessory data test', 'Power controller inspection'],
  },
  {
    id: 'ipad-frame-bend',
    device: 'ipad',
    group: 'Body & Buttons',
    title: 'Bent Frame Straightening & Housing Restoration',
    description: 'Precision frame reshaping for slightly bent iPad corners and aluminum bodies so new screens sit 100% flush without stress cracks.',
    turnaround: '2 – 3 Hours',
    includes: ['Precision corner & rail jigging', 'Flush glass seating test', 'Structural rigidity inspection'],
  },
  {
    id: 'ipad-buttons',
    device: 'ipad',
    group: 'Body & Buttons',
    title: 'Power / Touch ID & Volume Button Repair',
    description: 'Fix jammed, dented, or unresponsive top Power/Touch ID and side Volume buttons.',
    turnaround: '2 Hours',
    includes: ['Button flex & bracket repair', 'Tactile feedback alignment', 'Biometric safety handling'],
  },
  {
    id: 'ipad-pencil-connector',
    device: 'ipad',
    group: 'Accessories & I/O',
    title: 'Apple Pencil Magnetic Charger & Smart Connector Fix',
    description: 'Resolve Apple Pencil not pairing/charging on the magnetic rail or Magic Keyboard Smart Connector dropouts.',
    turnaround: 'Same Day',
    includes: ['Magnetic induction rail check', 'Smart Connector pin cleaning', 'Keyboard & Pencil pairing test'],
  },
  {
    id: 'ipad-camera-audio',
    device: 'ipad',
    group: 'Audio & Camera',
    title: 'Front Center Stage Camera, Rear Camera & Quad Speakers',
    description: 'Restore crystal-clear video calls, Center Stage framing, quad stereo sound, and studio microphones.',
    turnaround: '2 Hours',
    includes: ['Front & rear optics test', '4-speaker acoustic sweep', 'Microphone clarity check'],
  },
  {
    id: 'ipad-motherboard-liquid',
    device: 'ipad',
    group: 'Motherboard Lab',
    title: 'iPad Motherboard Micro-Soldering & Liquid Rescue',
    description: 'Board-level shorts, backlight filters, dead power circuits, and water-spill ultrasonic cleaning for all iPad models.',
    turnaround: '24 – 48 Hours',
    includes: ['Microscopic board inspection', 'Ultrasonic de-oxidation', 'Thermal stability check'],
  },
  {
    id: 'ipad-software',
    device: 'ipad',
    group: 'Software & Setup',
    title: 'iPadOS Restore, Boot-Loop Fix & Data Transfer',
    description: 'Recover frozen recovery-mode screens, failed iPadOS updates, storage errors, and seamless data migration.',
    turnaround: '60 Mins',
    includes: ['Update / restore diagnostics', 'iCloud & app sync setup', 'Apple ID guidance'],
  },

  // ==================== APPLE WATCH (8 Complete Services) ====================
  {
    id: 'watch-screen',
    device: 'watch',
    group: 'Display & Glass',
    title: 'Sapphire Crystal / Ion-X Glass & OLED Screen Swap',
    description: 'Repair shattered watch glass, unresponsive touch, or dead OLED displays across Ultra, Series, and SE models.',
    turnaround: 'Same Day',
    popular: true,
    includes: ['Factory-curved glass fitment', 'OLED brightness & touch check', 'Water-resistant seal adhesive'],
  },
  {
    id: 'watch-battery',
    device: 'watch',
    group: 'Power & Battery',
    title: 'Apple Watch Battery Replacement',
    description: 'Fix batteries that die before evening, fail to hold a charge, or push the screen up from swelling.',
    turnaround: '90 Mins',
    popular: true,
    includes: ['Battery health restoration', 'Magnetic puck charge test', 'Fresh perimeter adhesive seal'],
  },
  {
    id: 'watch-crown-buttons',
    device: 'watch',
    group: 'Controls & Haptics',
    title: 'Digital Crown, Side Button & Action Button Repair',
    description: 'Restore smooth Digital Crown scrolling, ECG electrode contact, and stuck Side or Ultra Action buttons.',
    turnaround: 'Same Day',
    includes: ['Ultrasonic crown debris clean', 'Rotary encoder & click test', 'ECG crown contact check'],
  },
  {
    id: 'watch-taptic-audio',
    device: 'watch',
    group: 'Controls & Haptics',
    title: 'Taptic Engine, Speaker & Microphone Service',
    description: 'Fix weak wrist notifications, silent Siri/dictation, muffled calls, or faulty water-ejection audio.',
    turnaround: 'Same Day',
    includes: ['Haptic pulse calibration', 'Speaker & mic clarity test', 'Acoustic vent cleaning'],
  },
  {
    id: 'watch-back-sensor',
    device: 'watch',
    group: 'Sensors & Health',
    title: 'Back Ceramic Crystal & Heart-Rate / ECG Sensor',
    description: 'Replace cracked rear ceramic/sapphire sensor domes and fix optical heart-rate, blood oxygen, or charging coil faults.',
    turnaround: 'Same Day – 24 Hrs',
    includes: ['Optical sensor calibration', 'Wireless charging alignment', 'Smooth skin-safe finish'],
  },
  {
    id: 'watch-reseal',
    device: 'watch',
    group: 'Protection',
    title: 'Water-Resistance Gasket Resealing & Pressure Check',
    description: 'Restore moisture protection gaskets on opened or aging Apple Watches for swim and workout peace of mind.',
    turnaround: '60 Mins',
    includes: ['Precision OEM adhesive gasket', 'Seal integrity inspection', 'Port & vent clearing'],
  },
  {
    id: 'watch-software',
    device: 'watch',
    group: 'Software & Pairing',
    title: 'watchOS Boot-Loop, Apple Logo Stuck & Pairing Fix',
    description: 'Resolve watches stuck on the Apple logo, failed watchOS updates, or iPhone pairing errors.',
    turnaround: '60 – 90 Mins',
    includes: ['Firmware diagnostics', 'Clean pairing with iPhone', 'Health & fitness sync check'],
  },
  {
    id: 'watch-case-latch',
    device: 'watch',
    group: 'Body & Finish',
    title: 'Band Latch Mechanism & Case Deep-Cleaning',
    description: 'Fix jammed watch strap release latches and perform gentle professional cleaning for Titanium & Aluminum enclosures.',
    turnaround: '45 Mins',
    includes: ['Band lock pin restoration', 'Ultrasonic crevice clean', 'Strap fitment test'],
  },

  // ==================== AIRPODS & AUDIO (7 Complete Services) ====================
  {
    id: 'airpods-single-pod',
    device: 'airpods',
    group: 'Replacements',
    title: 'Single Left or Right AirPod Replacement & Sync',
    description: 'Lost, damaged, or dead single earbud? Get an exact-generation genuine Left or Right AirPod paired cleanly to your existing case.',
    turnaround: '30 Mins',
    popular: true,
    includes: ['Exact generation match', 'Firmware version synchronization', 'Spatial Audio & ANC verification'],
  },
  {
    id: 'airpods-charging-case',
    device: 'airpods',
    group: 'Replacements',
    title: 'MagSafe / USB-C Charging Case Replacement',
    description: 'Replace lost, cracked, or non-charging AirPods Pro / AirPods cases including Find My speaker & MagSafe charging support.',
    turnaround: '30 Mins',
    popular: true,
    includes: ['Case battery & MagSafe check', 'Seamless AirPods pairing', 'Find My verification'],
  },
  {
    id: 'airpods-battery-contacts',
    device: 'airpods',
    group: 'Power & Charging',
    title: 'AirPods Charging Contact & Battery Diagnostics',
    description: 'Fix one earbud not charging inside the case, amber blinking LEDs, or uneven L/R battery drain.',
    turnaround: '30 – 45 Mins',
    includes: ['Gold charging pin restoration', 'Case & bud battery telemetry', 'Firmware reset & test'],
  },
  {
    id: 'airpods-anc-static',
    device: 'airpods',
    group: 'Acoustic Lab',
    title: 'Crackling Audio, Static Noise & ANC Mic Diagnostics',
    description: 'Troubleshoot rattling bass, wind-like ANC static, muffled Transparency mode, or call microphone dropouts.',
    turnaround: '30 Mins',
    includes: ['Frequency sweep audio test', 'ANC & Transparency calibration', 'Call mic voice check'],
  },
  {
    id: 'airpods-deep-clean',
    device: 'airpods',
    group: 'Acoustic Lab',
    title: 'Acoustic Mesh Deep-Cleaning & Sterilization',
    description: 'Restore lost volume and crystal-clear bass by safely clearing microscopic debris from speaker grilles, vents, and case wells.',
    turnaround: '20 – 30 Mins',
    includes: ['Anti-static safe acoustic tools', 'Ear-tip & grille sanitization', 'Volume restoration check'],
  },
  {
    id: 'airpods-max-service',
    device: 'airpods',
    group: 'AirPods Max',
    title: 'AirPods Max Headband, Cushions, Crown & Connectivity',
    description: 'Specialized care for AirPods Max including condensation/flex connection dropouts, battery service, Digital Crown, and magnetic cushions.',
    turnaround: 'Same Day – 24 Hrs',
    includes: ['Headband swivel flex diagnostics', 'Lossless USB-C & Bluetooth test', 'Acoustic cushion inspection'],
  },
  {
    id: 'airpods-pairing-reset',
    device: 'airpods',
    group: 'Software & Sync',
    title: 'Multi-Device Auto-Switch & Firmware Repair',
    description: 'Fix AirPods refusing to switch smoothly between iPhone, iPad, and Mac or stuck in mismatched firmware states.',
    turnaround: '20 Mins',
    includes: ['Clean firmware sync', 'iCloud auto-switch setup', 'Ear-tip fit test'],
  },

  // ==================== PRECISION LAB & SOFTWARE (10 Complete Services) ====================
  {
    id: 'lab-40pt-diagnostics',
    device: 'specialty',
    group: 'Diagnostics',
    title: '40-Point Official-Grade Hardware & Sensor Diagnostics',
    description: 'Complete multi-sensor, battery cycle, thermal, storage, charging current, and RF health check with a transparent assessment before any repair.',
    turnaround: '20 Mins',
    popular: true,
    includes: ['Full component health audit', 'No-obligation transparent advice', 'Battery & thermal report'],
  },
  {
    id: 'lab-liquid-rescue',
    device: 'specialty',
    group: 'Emergency Rescue',
    title: 'Emergency Liquid & Water Damage Ultrasonic Rescue',
    description: 'Rapid emergency service for water, rain, pool, tea, or coffee spills across iPhone, MacBook, iPad, and Watch using ultrasonic cleaning.',
    turnaround: '24 – 48 Hours',
    popular: true,
    includes: ['Immediate power isolation', 'Ultrasonic corrosion bath', 'Board-level short repair'],
  },
  {
    id: 'lab-data-recovery',
    device: 'specialty',
    group: 'Data & Privacy',
    title: 'Dead & Damaged Device Secure Data Recovery',
    description: 'Rescue irreplaceable photos, contacts, WhatsApp chats, and work documents from crushed, dead, boot-looping, or water-damaged devices.',
    turnaround: '24 – 72 Hours',
    popular: true,
    includes: ['100% offline strict privacy lab', 'Temporary board revival for data pull', 'Encrypted transfer to drive/new device'],
  },
  {
    id: 'lab-data-migration',
    device: 'specialty',
    group: 'Data & Privacy',
    title: 'Seamless Old-to-New Data & WhatsApp Migration',
    description: 'Move everything cleanly from Android or an older iPhone/Mac to your new Apple device with zero lost chats or photos.',
    turnaround: '45 – 90 Mins',
    includes: ['Android-to-iPhone / iPhone-to-iPhone', 'WhatsApp & photo library sync', 'App & banking re-verification guidance'],
  },
  {
    id: 'lab-icloud-security',
    device: 'specialty',
    group: 'Software & Security',
    title: 'Apple Account, iCloud Backup & Find My Setup',
    description: 'Proper Apple Account recovery guidance, iCloud Photos optimization, Family Sharing, and Stolen Device Protection configuration.',
    turnaround: '30 Mins',
    includes: ['2FA & Recovery Contact setup', 'iCloud storage optimization', 'Find My protection check'],
  },
  {
    id: 'lab-warranty-applecare',
    device: 'specialty',
    group: 'Warranty & Protection',
    title: 'AppleCare+ & Official Warranty Guidance',
    description: 'Check eligibility, inspect physical/liquid indicators, and get honest guidance on official warranty and AppleCare+ claim steps.',
    turnaround: '20 Mins',
    includes: ['Serial & coverage lookup', 'Pre-claim readiness check', 'Backup & Find My assistance'],
  },
  {
    id: 'lab-os-troubleshooting',
    device: 'specialty',
    group: 'Software & Security',
    title: 'iOS, iPadOS & macOS Crash / Boot-Loop Repair',
    description: 'Fix stuck Apple logos, Error 4013/1110 storage-full boot loops, frozen updates, and system lag without losing data whenever possible.',
    turnaround: '45 – 90 Mins',
    includes: ['Data-first update recovery', 'Storage optimization cleanup', 'System stability verification'],
  },
  {
    id: 'lab-express-walkin',
    device: 'specialty',
    group: 'Concierge',
    title: 'Express Same-Day Walk-In Repair Counter',
    description: 'Priority quick-turnaround workbench for urgent screen, battery, port, and diagnostic jobs while you relax in-store.',
    turnaround: '30 – 60 Mins',
    includes: ['Direct technician briefing', 'Live status updates', 'Same-day handover'],
  },
  {
    id: 'lab-doorstep-pickup',
    device: 'specialty',
    group: 'Concierge',
    title: 'Insured Doorstep Pickup & Drop Concierge',
    description: 'Too busy to travel? Schedule a tamper-proof collection from your home or office in Hyderabad and get your serviced Apple device delivered safely back.',
    turnaround: 'Same-Day Concierge',
    popular: true,
    includes: ['Tamper-evident protective transit box', 'Live WhatsApp & call updates from Akhilesh Patel', 'Safe doorstep handover'],
  },
  {
    id: 'lab-preowned-check',
    device: 'specialty',
    group: 'Inspection & Eco',
    title: 'Used Device Pre-Purchase Inspection & E-Waste Recycling',
    description: 'Verify authenticity, original parts, battery cycles, and lock status before buying a used Apple device — plus recycle old gear responsibly.',
    turnaround: '20 Mins',
    includes: ['Original display & battery verification', 'Activation Lock & carrier check', 'Eco-safe e-waste disposal'],
  },
];

export const PRE_SERVICE_CHECKLIST = [
  {
    id: 'backup',
    title: 'Back up your data first',
    detail: 'Use iCloud Backup or connect to a Mac/PC so your photos and chats stay 100% safe.',
  },
  {
    id: 'find-my',
    title: 'Know your Apple Account & turn off Find My',
    detail: 'Required before hardware diagnostics, display calibration, or unit swaps.',
  },
  {
    id: 'stolen-protection',
    title: 'Temporarily pause Stolen Device Protection',
    detail: 'On iPhone Settings → Face ID & Passcode, pause protection to avoid a 1-hour security delay.',
  },
  {
    id: 'invoice',
    title: 'Keep invoice handy for Warranty / AppleCare+',
    detail: 'Digital copy or photo on your phone speeds up official warranty verification.',
  },
];

/** Realistic Indian Rupee (INR) Trade-In maximum estimates */
export const TRADE_IN_DEVICES: TradeInDevice[] = [
  { id: 'ti-17pm', category: 'iPhone', name: 'iPhone 17 Pro Max', maxCredit: 92000 },
  { id: 'ti-17p', category: 'iPhone', name: 'iPhone 17 Pro', maxCredit: 78000 },
  { id: 'ti-16pm', category: 'iPhone', name: 'iPhone 16 Pro Max', maxCredit: 65000 },
  { id: 'ti-16p', category: 'iPhone', name: 'iPhone 16 Pro', maxCredit: 56000 },
  { id: 'ti-15pm', category: 'iPhone', name: 'iPhone 15 Pro Max', maxCredit: 48000 },
  { id: 'ti-15', category: 'iPhone', name: 'iPhone 15 / 15 Plus', maxCredit: 36000 },
  { id: 'ti-14p', category: 'iPhone', name: 'iPhone 14 Pro / Pro Max', maxCredit: 34000 },
  { id: 'ti-mbp-m4', category: 'Mac', name: 'MacBook Pro (M4 / M5 Series)', maxCredit: 85000 },
  { id: 'ti-mba-m4', category: 'Mac', name: 'MacBook Air (M3 / M4 Series)', maxCredit: 58000 },
  { id: 'ti-ipad-pro', category: 'iPad', name: 'iPad Pro (M4 / M5)', maxCredit: 55000 },
  { id: 'ti-watch-u3', category: 'Apple Watch', name: 'Apple Watch Ultra 3 / Ultra 2', maxCredit: 32000 },
  { id: 'ti-android', category: 'Android Flagship', name: 'Samsung Galaxy S25 / S26 Ultra', maxCredit: 48000 },
];

export const TRADE_IN_CONDITIONS: TradeInCondition[] = [
  {
    id: 'flawless',
    label: 'Flawless',
    description: 'No scratches, 85%+ battery health, all buttons & cameras perfect',
    multiplier: 1,
  },
  {
    id: 'good',
    label: 'Good',
    description: 'Light normal wear, zero cracks, everything works smoothly',
    multiplier: 0.84,
  },
  {
    id: 'fair',
    label: 'Fair',
    description: 'Noticeable scuffs or lower battery health, still powers on cleanly',
    multiplier: 0.65,
  },
  {
    id: 'damaged',
    label: 'Cracked / Needs Care',
    description: 'Cracked screen/back glass or minor fault — still eligible for exchange value!',
    multiplier: 0.38,
  },
];

/** Authentic Indian customer ratings written in combined Telugu + English */
export const CLIENT_REVIEWS: ClientReview[] = [
  {
    name: 'Sai Kiran Reddy',
    city: 'Jubilee Hills, Hyderabad',
    role: 'MacBook Pro Logic Board Repair & M6 Upgrade',
    quote:
      'నా MacBook Pro complete గా dead అయిపోయింది అనుకున్నా, కానీ Akhilesh Patel garu & team 24 hours లో logic board repair చేసి 100% data safe గా ఇచ్చారు! Truly next-level Apple service & showroom experience.',
    rating: 5,
  },
  {
    name: 'Pravallika Chowdary',
    city: 'Gachibowli, Hyderabad',
    role: 'iPhone 18 Pro Max Burgundy Buyer',
    quote:
      'iPhone 18 Pro Max Burgundy ఇక్కడే తీసుకున్నా. నా old iPhone కి instant best exchange value వచ్చింది, 0% No-Cost EMI 5 mins లో approve అయింది. Genuine sealed Apple product + full WhatsApp data transfer free గా చేశారు!',
    rating: 5,
  },
  {
    name: 'Karthikeya Sharma',
    city: 'HITEC City, Hyderabad',
    role: 'Startup Founder · 12-Unit MacBook Air B2B Order',
    quote:
      'మా office team కోసం 12 MacBook Air systems order చేశాం. Akhilesh Patel garu direct గా corporate B2B deal & proper GST invoice same day arrange చేశారు. Sales అయినా service అయినా 100% trustworthy iStore!',
    rating: 5,
  },
  {
    name: 'Sravani Naidu',
    city: 'Banjara Hills, Hyderabad',
    role: 'iPhone Liquid Damage Rescue & OLED Display',
    quote:
      'Water లో పడిపోయిన నా iPhone ని vere shops లో repair అవ్వదు అన్నారు, కానీ ఇక్కడ ultrasonic lab cleaning తో మళ్ళీ కొత్త ఫోన్ లా పని చేసేలా చేశారు. One click లో direct owner తో మాట్లాడటం super convenient!',
    rating: 5,
  },
  {
    name: 'Rohan Varma',
    city: 'Madhapur, Hyderabad',
    role: 'iPad Pro & AirPods Silicone Protection Case',
    quote:
      'iPad Pro student discount తో + AirPods కి silicone protective casing ఇక్కడ తీసుకున్నా. Store ambience pure Apple showroom లా ఉంది, staff చాలా polite గా అన్నీ explain చేశారు. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Ananya Rao',
    city: 'Kondapur, Hyderabad',
    role: 'Apple Watch Ultra 4 & AirPods Pro 3 Service',
    quote:
      'నా Apple Watch screen crack అయితే doorstep pickup & drop ద్వారా same day neat గా fix చేసి పంపారు. Transparent communication & genuine quality — మీరు blind గా trust చేయొచ్చు!',
    rating: 5,
  },
];
