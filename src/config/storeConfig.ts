export interface StoreBranch {
  id: string;
  isMain?: boolean;
  name: string;
  tag: string;
  area: string;
  address: string;
  landmark: string;
  hours: string;
  services: string[];
  /** Exact destination query or lat,lng passed to Google Maps Directions API */
  mapsDestination: string;
  /** Optional direct Google Maps place listing link */
  mapsPlaceUrl?: string;
}

/**
 * Centralized Store Owner & Branch Configuration
 * ----------------------------------------------
 * Update owner details or Hyderabad branch addresses in ONE place to update
 * every Call, Mail, WhatsApp, SMS, and Google Maps link across the entire site.
 */
export const STORE_CONFIG = {
  brandName: 'iStore',
  brandSuffix: 'PRO',
  tagline: 'Apple Sales & Precision Service Center',
  ownerName: 'Akhilesh Patel',
  ownerEmail: 'Akhileshaarey@gmail.com',
  ownerPhoneDisplay: '+91 7207207046',
  ownerPhoneRaw: '+917207207046',
  /** International digits only (no +, spaces, or dashes) for direct WhatsApp links */
  ownerWhatsApp: '917207207046',
  storeAddress: 'Apple iStore (Main Branch), Mansoorabad, Vanasthalipuram, L.B. Nagar',
  storeCity: 'Hyderabad, Telangana 500074, India',
  storeMainMapsDestination: '17.340662,78.5617115',
  storeHours: 'Mon – Sun · 10:00 AM – 9:00 PM IST',
  expressTurnaround: 'Same-Day Express Service',
  partsWarranty: 'Genuine-Grade Parts & Warranty',
  currencySymbol: '₹',
  optionalFormEndpoint: '',
} as const;

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: 'main-branch-vanasthalipuram',
    isMain: true,
    name: 'Apple iStore — Main Branch',
    tag: 'Main Branch · Flagship HQ',
    area: 'Mansoorabad · Vanasthalipuram, Hyderabad',
    address: 'Mansoorabad, Vanasthalipuram, L.B. Nagar, Hyderabad, Telangana 500074',
    landmark: 'Vanasthalipuram · L.B. Nagar Main Corridor',
    hours: 'Mon – Sun · 10:00 AM – 9:00 PM',
    services: ['Full Apple Sales', '60-Min Express Lab', 'Chip-Level Mac Repair', 'Instant Trade-In'],
    mapsDestination: '17.340662,78.5617115',
    mapsPlaceUrl:
      'https://www.google.com/maps/place/Apple+iStore/@17.340662,78.5617115,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb99e476a69f03:0x1bfc2f583883a878!8m2!3d17.340662!4d78.5617115!16s%2Fg%2F11nvy1b6gc?entry=ttu',
  },
  {
    id: 'jubilee-hills',
    name: 'Jubilee Hills Studio',
    tag: 'Sales & Express Service',
    area: 'Jubilee Hills, Hyderabad',
    address: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    landmark: 'Near Peddamma Gudi Metro Station',
    hours: 'Mon – Sun · 10:00 AM – 9:00 PM',
    services: ['iPhone 18 & Mac Studio', 'Same-Day Display Swap', 'AppleCare+ Desk', '1-on-1 Data Setup'],
    mapsDestination: 'Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
  },
  {
    id: 'hitec-city',
    name: 'HITEC City · Madhapur',
    tag: 'Tech Hub · B2B & Mac Lab',
    area: 'HITEC City, Hyderabad',
    address: 'Mindspace Main Road, HITEC City, Madhapur, Hyderabad, Telangana 500081',
    landmark: 'Near Raidurg Metro & Mindspace Gate',
    hours: 'Mon – Sun · 10:00 AM – 9:30 PM',
    services: ['Corporate & GST Billing', 'MacBook Pro Lab', 'Doorstep Pickup', 'AirPods & Silicone Cases'],
    mapsDestination: 'Mindspace Main Road, HITEC City, Madhapur, Hyderabad, Telangana 500081',
  },
  {
    id: 'banjara-hills',
    name: 'Banjara Hills Lounge',
    tag: 'Experience & Diagnostics Center',
    area: 'Banjara Hills, Hyderabad',
    address: 'Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
    landmark: 'Near GVK One Mall & Care Hospital',
    hours: 'Mon – Sun · 10:30 AM – 9:00 PM',
    services: ['Student & Education Offers', 'Liquid Damage Rescue', 'Data Recovery Lab', '0% EMI Counter'],
    mapsDestination: 'Road No. 12, Banjara Hills, Hyderabad, Telangana 500034',
  },
];

export function buildGoogleMapsDirectionsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
