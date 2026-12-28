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
  /** Official Apple India MRP in INR (inclusive of all taxes) */
  basePrice: number;
  tradeInUpTo: number;
  image: string;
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
  { id: 'all', label: 'Full Lineup', shortLabel: 'All' },
  { id: 'iphone', label: 'iPhone', shortLabel: 'iPhone' },
  { id: 'mac', label: 'Mac', shortLabel: 'Mac' },
  { id: 'ipad', label: 'iPad', shortLabel: 'iPad' },
  { id: 'watch', label: 'Apple Watch', shortLabel: 'Watch' },
  { id: 'audio', label: 'Audio & Home', shortLabel: 'Audio' },
  { id: 'accessories', label: 'Accessories', shortLabel: 'Gear' },
];

/**
 * Official Apple India MRP pricing (INR, inclusive of GST)
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'iphone-17-pro-max',
    category: 'iphone',
    name: 'iPhone 17 Pro Max',
    tagline: 'Aerospace titanium. Pro Fusion 48MP optics. Built for Apple Intelligence.',
    badge: 'Flagship MRP',
    basePrice: 149900,
    tradeInUpTo: 65000,
    image: '/images/iphone-pro.jpg',
    specs: ['6.9" Super Retina XDR 120Hz', 'A19 Pro Chip · Hardware Ray Tracing', 'Triple 48MP Pro Camera System'],
    finishes: [
      { name: 'Desert Titanium', hex: '#C6AE93', glow: 'rgba(198,174,147,0.34)' },
      { name: 'Natural Titanium', hex: '#A5A19A', glow: 'rgba(165,161,154,0.3)' },
      { name: 'Black Titanium', hex: '#38383B', glow: 'rgba(110,125,155,0.28)' },
      { name: 'White Titanium', hex: '#EAE8E4', glow: 'rgba(234,232,228,0.26)' },
    ],
    options: [
      { label: '256GB', priceDelta: 0 },
      { label: '512GB', priceDelta: 20000 },
      { label: '1TB', priceDelta: 40000 },
    ],
    inStock: true,
  },
  {
    id: 'iphone-17-air',
    category: 'iphone',
    name: 'iPhone Air & iPhone 17',
    tagline: 'Impossibly thin titanium silhouette with ProMotion OLED and 48MP Fusion camera.',
    badge: 'Ultra-Thin',
    basePrice: 119900,
    tradeInUpTo: 52000,
    image: '/images/iphone-air.jpg',
    specs: ['5.6mm Ultra-Slim Titanium Frame', '6.6" ProMotion OLED Display', '48MP Fusion Camera · USB-C'],
    finishes: [
      { name: 'Sky Titanium', hex: '#9DB8D1', glow: 'rgba(157,184,209,0.34)' },
      { name: 'Starlight', hex: '#E8E3D9', glow: 'rgba(232,227,217,0.28)' },
      { name: 'Space Black', hex: '#2D2E32', glow: 'rgba(120,130,160,0.26)' },
    ],
    options: [
      { label: 'iPhone 17 · 256GB', priceDelta: -37000 },
      { label: 'iPhone Air · 256GB', priceDelta: 0 },
      { label: 'iPhone 17 Pro · 256GB', priceDelta: 15000 },
    ],
    inStock: true,
  },
  {
    id: 'macbook-pro-m5',
    category: 'mac',
    name: 'MacBook Pro 14" & 16"',
    tagline: 'M5, M5 Pro & M5 Max silicon. Extreme Liquid Retina XDR brilliance for pro workflows.',
    badge: 'Pro Silicon',
    basePrice: 239900,
    tradeInUpTo: 78000,
    image: '/images/macbook-pro.jpg',
    specs: ['M5 / M5 Pro / M5 Max Chip', 'Liquid Retina XDR · 1600 nits Peak', 'Up to 24 Hours Battery Life'],
    finishes: [
      { name: 'Space Black', hex: '#2B2C30', glow: 'rgba(65,130,255,0.3)' },
      { name: 'Silver', hex: '#D6D8DC', glow: 'rgba(214,216,220,0.28)' },
    ],
    options: [
      { label: '14" M5 · 16GB/512GB', priceDelta: 0 },
      { label: '14" M5 Pro · 24GB/1TB', priceDelta: 60000 },
      { label: '16" M5 Pro · 24GB/1TB', priceDelta: 120000 },
    ],
    inStock: true,
  },
  {
    id: 'macbook-air-m4-m5',
    category: 'mac',
    name: 'MacBook Air 13" & 15"',
    tagline: 'Silent fanless speed. Featherlight aluminum built for students, creators, and business.',
    badge: 'India Bestseller',
    basePrice: 99900,
    tradeInUpTo: 55000,
    image: '/images/macbook-air.jpg',
    specs: ['M4 / M5 Apple Silicon · 16GB RAM', '13.6" or 15.3" Liquid Retina', '18-Hr Battery · MagSafe 3'],
    finishes: [
      { name: 'Midnight', hex: '#28303D', glow: 'rgba(64,120,220,0.32)' },
      { name: 'Starlight', hex: '#E3DACB', glow: 'rgba(227,218,203,0.28)' },
      { name: 'Sky Blue', hex: '#A5C2D8', glow: 'rgba(165,194,216,0.3)' },
      { name: 'Silver', hex: '#D4D6DA', glow: 'rgba(212,214,218,0.25)' },
    ],
    options: [
      { label: '13" M4 · 16GB/256GB', priceDelta: 0 },
      { label: '13" M5 · 16GB/512GB', priceDelta: 50000 },
      { label: '15" M5 · 16GB/512GB', priceDelta: 80000 },
    ],
    inStock: true,
  },
  {
    id: 'ipad-pro-oled',
    category: 'ipad',
    name: 'iPad Pro Tandem OLED',
    tagline: 'Thinnest Apple product ever made. Ultra Retina XDR clarity with Apple Pencil Pro.',
    badge: 'Tandem OLED',
    basePrice: 99900,
    tradeInUpTo: 42000,
    image: '/images/ipad-pro.jpg',
    specs: ['Ultra Retina XDR Tandem OLED', 'Apple M5 Pro Performance', '5.1mm Aerospace Aluminum'],
    finishes: [
      { name: 'Space Black', hex: '#2D2E32', glow: 'rgba(120,115,255,0.3)' },
      { name: 'Silver', hex: '#D8DADF', glow: 'rgba(216,218,223,0.26)' },
    ],
    options: [
      { label: '11" · 256GB Wi-Fi', priceDelta: 0 },
      { label: '13" · 256GB Wi-Fi', priceDelta: 30000 },
      { label: '13" · 1TB Nano-Texture', priceDelta: 120000 },
    ],
    inStock: true,
  },
  {
    id: 'apple-watch-ultra-3',
    category: 'watch',
    name: 'Apple Watch Ultra 3 & S11',
    tagline: 'Rugged Grade 5 titanium adventure watch with dual-frequency GPS and dive readiness.',
    badge: 'GPS + Cellular',
    basePrice: 89900,
    tradeInUpTo: 28000,
    image: '/images/apple-watch-ultra.jpg',
    specs: ['49mm Titanium · Flat Sapphire', '3000-Nit Always-On Retina', 'Multi-Day Battery · Action Button'],
    finishes: [
      { name: 'Natural Titanium', hex: '#B4B0A8', glow: 'rgba(255,122,41,0.34)' },
      { name: 'Black Titanium', hex: '#2F3033', glow: 'rgba(255,110,45,0.28)' },
    ],
    options: [
      { label: 'Series 11 · 42mm GPS', priceDelta: -43000 },
      { label: 'Ultra 3 · Alpine / Ocean', priceDelta: 0 },
      { label: 'Ultra 3 · Titanium Milanese', priceDelta: 10000 },
    ],
    inStock: true,
  },
  {
    id: 'airpods-pro-3',
    category: 'audio',
    name: 'AirPods Pro 3 & Max',
    tagline: 'Studio-grade Active Noise Cancellation, Personalized Spatial Audio, and workout vitals.',
    badge: 'Spatial Audio',
    basePrice: 24900,
    tradeInUpTo: 6500,
    image: '/images/airpods-audio.jpg',
    specs: ['2x Deeper Adaptive ANC', 'In-Ear Heart-Rate & Hearing Health', 'USB-C MagSafe & Find My Case'],
    finishes: [
      { name: 'Ceramic White', hex: '#F4F4F6', glow: 'rgba(90,165,255,0.3)' },
      { name: 'Midnight Max', hex: '#2A3140', glow: 'rgba(110,145,230,0.3)' },
      { name: 'Starlight Max', hex: '#DFD6C7', glow: 'rgba(223,214,199,0.28)' },
    ],
    options: [
      { label: 'AirPods 4 (ANC)', priceDelta: -7000 },
      { label: 'AirPods Pro 3 (USB-C)', priceDelta: 0 },
      { label: 'AirPods Max (USB-C)', priceDelta: 50000 },
    ],
    inStock: true,
  },
  {
    id: 'magsafe-official-gear',
    category: 'accessories',
    name: 'Genuine Apple Accessories',
    tagline: 'Official Apple MagSafe Chargers, Silicone Cases, Apple Pencil Pro, AirTag & Adapters.',
    badge: '100% Genuine',
    basePrice: 5290,
    tradeInUpTo: 0,
    image: '/images/accessories-magsafe.jpg',
    specs: ['Official Apple 25W MagSafe', 'Apple Pencil Pro · Haptic Feedback', 'Genuine Cases, Cables & AirTag'],
    finishes: [
      { name: 'Midnight Official', hex: '#252932', glow: 'rgba(80,150,255,0.28)' },
      { name: 'Silver & White', hex: '#E3E6EB', glow: 'rgba(211,214,219,0.26)' },
    ],
    options: [
      { label: 'MagSafe Charger (1m)', priceDelta: 0 },
      { label: 'Apple Pencil Pro', priceDelta: 6610 },
      { label: 'MagSafe + Case + Adapter Kit', priceDelta: 9610 },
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
      'Split your iPhone, MacBook, or iPad over 3 to 24 monthly installments with instant HDFC / ICICI / SBI card cashback and assured buyback plans.',
    highlights: ['Up to 24-month No-Cost EMI', 'Instant bank cashback & festive offers', 'Assured upgrade buyback options'],
    accent: '#2997FF',
    ctaLabel: 'Check EMI Offers',
    emailSubject: 'Inquiry: 0% No-Cost EMI & Bank Cashback Plans',
    emailBody: 'Hello Akhilesh Yadav,\n\nI would like to check the latest 0% No-Cost EMI, bank cashback, and assured buyback offers available for an Apple device purchase.\n\nPreferred Device:\nPreferred EMI Tenure (3/6/12/24 months):\n\nThank you!',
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
    emailBody: 'Hello Akhilesh Yadav,\n\nI would like to purchase or activate AppleCare+ protection for my Apple device.\n\nDevice Model:\nPurchase Date / Serial (if already owned):\n\nPlease share coverage details.',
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
    emailBody: 'Hello Akhilesh Yadav,\n\nI am a student / educator and would like to enquire about Education Store discounted pricing and current academic offers.\n\nDevice Interested In (Mac / iPad):\nCollege / University Name:\n\nThank you!',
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
    emailBody: 'Hello Akhilesh Yadav,\n\nWe are looking for Apple hardware and GST invoicing for our business.\n\nCompany Name:\nDevices & Quantity Needed:\nCustom Specs / Requirements:\n\nPlease share a corporate quotation.',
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
    emailBody: 'Hello Akhilesh Yadav,\n\nPlease share your current stock availability for Certified Pre-Owned / Open-Box Apple devices.\n\nModel Looking For:\nTarget Budget (INR):\n\nThank you!',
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
    emailBody: 'Hello Akhilesh Yadav,\n\nI would like to schedule a 1-on-1 Personal Setup / Data Transfer session at your store.\n\nOld Device -> New Device:\nPreferred Date & Time:\n\nThank you!',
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
 * Exhaustive catalog of ALL Apple device services — intentionally ZERO pricing displayed.
 * Every service connects directly to Akhilesh Yadav for transparent inspection & quote.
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
    description: 'Too busy to travel? Schedule a tamper-proof collection from your home or office and get your serviced Apple device delivered safely back.',
    turnaround: 'Same-Day Concierge',
    popular: true,
    includes: ['Tamper-evident protective transit box', 'Live WhatsApp & call updates from Akhilesh Yadav', 'Safe doorstep handover'],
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
  { id: 'ti-16pm', category: 'iPhone', name: 'iPhone 16 Pro Max', maxCredit: 65000 },
  { id: 'ti-16p', category: 'iPhone', name: 'iPhone 16 Pro', maxCredit: 56000 },
  { id: 'ti-15pm', category: 'iPhone', name: 'iPhone 15 Pro Max', maxCredit: 50000 },
  { id: 'ti-15', category: 'iPhone', name: 'iPhone 15 / 15 Plus', maxCredit: 36000 },
  { id: 'ti-14p', category: 'iPhone', name: 'iPhone 14 Pro / Pro Max', maxCredit: 34000 },
  { id: 'ti-13', category: 'iPhone', name: 'iPhone 13 Series', maxCredit: 23000 },
  { id: 'ti-mbp-m3', category: 'Mac', name: 'MacBook Pro (M3 / M4 Series)', maxCredit: 78000 },
  { id: 'ti-mba-m3', category: 'Mac', name: 'MacBook Air (M2 / M3 Series)', maxCredit: 52000 },
  { id: 'ti-ipad-pro', category: 'iPad', name: 'iPad Pro (M2 / M4)', maxCredit: 42000 },
  { id: 'ti-watch-u2', category: 'Apple Watch', name: 'Apple Watch Ultra 2 / Series 10', maxCredit: 28000 },
  { id: 'ti-android', category: 'Android Flagship', name: 'Samsung Galaxy S24 / S25 Ultra', maxCredit: 45000 },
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
    role: 'MacBook Pro Logic Board Repair & M5 Upgrade',
    quote:
      'నా MacBook Pro complete గా dead అయిపోయింది అనుకున్నా, కానీ Akhilesh Yadav garu & team 24 hours లో logic board repair చేసి 100% data safe గా ఇచ్చారు! Truly next-level Apple service & showroom experience.',
    rating: 5,
  },
  {
    name: 'Pravallika Chowdary',
    city: 'Gachibowli, Hyderabad',
    role: 'iPhone 17 Pro Max Trade-In Buyer',
    quote:
      'iPhone 17 Pro Max ఇక్కడే తీసుకున్నా. నా old iPhone కి instant best exchange value వచ్చింది, 0% No-Cost EMI 5 mins లో approve అయింది. Genuine sealed Apple product + full WhatsApp data transfer free గా చేశారు!',
    rating: 5,
  },
  {
    name: 'Karthikeya Sharma',
    city: 'HITEC City, Hyderabad',
    role: 'Startup Founder · 12-Unit MacBook Air B2B Order',
    quote:
      'మా office team కోసం 12 MacBook Air systems order చేశాం. Akhilesh garu direct గా corporate B2B deal & proper GST invoice same day arrange చేశారు. Sales అయినా service అయినా 100% trustworthy iStore!',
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
    role: 'iPad Pro Tandem OLED · Student Discount',
    quote:
      'iPad Pro & Apple Pencil Pro student education discount తో ఇక్కడ తీసుకున్నా. Store ambience pure Apple showroom లా ఉంది, staff చాలా polite గా అన్నీ explain చేశారు. Highly recommended for students!',
    rating: 5,
  },
  {
    name: 'Ananya Rao',
    city: 'Kondapur, Hyderabad',
    role: 'Apple Watch Ultra & AirPods Pro Service',
    quote:
      'నా Apple Watch screen crack అయితే doorstep pickup & drop ద్వారా same day neat గా fix చేసి పంపారు. Transparent communication & genuine quality — మీరు blind గా trust చేయొచ్చు!',
    rating: 5,
  },
];
